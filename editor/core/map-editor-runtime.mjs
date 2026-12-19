import { MapEditorCombinedStateHistory } from './combined-state-history.mjs';
import { MapEditorCombinedStateRecovery } from './combined-state-recovery.mjs';
import { MapEditorPersistenceService } from './persistence-service.mjs';
import { adoptCombinedState } from './combined-state-revision.mjs';

function sameOwner(left, right) {
  return left && right && left.mapId === right.mapId && left.sessionId === right.sessionId &&
    left.localGeneration === right.localGeneration && left.authoritative?.epoch === right.authoritative?.epoch &&
    left.authoritative?.revision === right.authoritative?.revision;
}

/**
 * Framework-neutral lifecycle coordinator for the future responsive editor UI.
 * It owns exactly one History instance, one canonical Persistence service, and
 * one Recovery journal service. UI adapters render the complete state supplied
 * to applyState; they must apply each state atomically.
 */
export class MapEditorRuntime {
  #history;
  #persistence;
  #recovery;
  #validateState;
  #applyState;
  #sessionIdFactory;
  #maxEntries;
  #lastPersistedGeneration;
  #loading = false;
  #recovering = false;

  constructor({ history, persistence, recovery, validateState, applyState, sessionIdFactory, maxEntries, lastPersistedGeneration }) {
    this.#history = history;
    this.#persistence = persistence;
    this.#recovery = recovery;
    this.#validateState = validateState;
    this.#applyState = applyState;
    this.#sessionIdFactory = sessionIdFactory;
    this.#maxEntries = maxEntries;
    this.#lastPersistedGeneration = lastPersistedGeneration;
  }

  static async create({ initialState, revisionOwner, persistenceAdapter, recoveryAdapter, validateState,
    applyState = async () => {}, sessionIdFactory, maxEntries = 100 }) {
    if (typeof validateState !== 'function') throw new TypeError('RUNTIME_VALIDATOR_REQUIRED');
    if (typeof applyState !== 'function') throw new TypeError('RUNTIME_APPLY_STATE_REQUIRED');
    if (typeof sessionIdFactory !== 'function') throw new TypeError('RUNTIME_SESSION_ID_FACTORY_REQUIRED');
    const history = await MapEditorCombinedStateHistory.create({ initialState, revisionOwner, validateState, maxEntries });
    const runtime = new MapEditorRuntime({ history, validateState, applyState, sessionIdFactory, maxEntries, lastPersistedGeneration: revisionOwner.localGeneration });

    runtime.#persistence = new MapEditorPersistenceService({
      adapter: persistenceAdapter,
      validateState,
      replaceState: async (candidate, metadata) => {
        if (!runtime.#loading || !runtime.#loadExpected || !sameOwner(runtime.#history.revisionOwner, runtime.#loadExpected)) {
          throw new Error('RUNTIME_LOAD_BECAME_STALE');
        }
        const nextOwner = adoptCombinedState({ mapId: metadata.mapId, sessionId: sessionIdFactory(), epoch: metadata.epoch, revision: metadata.revision });
        const nextHistory = await MapEditorCombinedStateHistory.create({ initialState: candidate, revisionOwner: nextOwner, validateState, maxEntries });
        await applyState(candidate, { reason: 'load', ...metadata, revisionOwner: nextOwner });
        runtime.#history = nextHistory;
        runtime.#lastPersistedGeneration = nextOwner.localGeneration;
      },
    });
    runtime.#recovery = new MapEditorCombinedStateRecovery({
      adapter: recoveryAdapter,
      validateState,
      replaceState: undefined,
    });
    return runtime;
  }

  #loadExpected = null;

  get revisionOwner() { return this.#history.revisionOwner; }
  get currentState() { return this.#history.currentState; }
  get canUndo() { return this.#history.canUndo; }
  get canRedo() { return this.#history.canRedo; }
  get isGestureActive() { return this.#history.isGestureActive; }
  get lastPersistedGeneration() { return this.#lastPersistedGeneration; }

  #assertEditable() {
    if (this.#loading) throw new Error('RUNTIME_LOAD_IN_PROGRESS');
    if (this.#recovering) throw new Error('RUNTIME_RECOVERY_IN_PROGRESS');
  }

  async #publish(result, reason) {
    if (result?.state) await this.#applyState(result.state, { reason, revisionOwner: result.revisionOwner ?? this.#history.revisionOwner });
    return result;
  }

  async commit(nextState, options) {
    this.#assertEditable();
    return this.#publish(await this.#history.commit(nextState, options), 'commit');
  }
  async beginGesture(id) { this.#assertEditable(); return this.#history.beginGesture(id); }
  async updateGesture(id, state) {
    this.#assertEditable();
    return this.#publish(await this.#history.updateGesture(id, state), 'gesture-preview');
  }
  async commitGesture(id) {
    this.#assertEditable();
    return this.#publish(await this.#history.commitGesture(id), 'gesture-commit');
  }
  async cancelGesture(id) { this.#assertEditable(); return this.#publish(this.#history.cancelGesture(id), 'gesture-cancel'); }
  async undo() { this.#assertEditable(); return this.#publish(await this.#history.undo(), 'undo'); }
  async redo() { this.#assertEditable(); return this.#publish(await this.#history.redo(), 'redo'); }

  async save({ mode = 'quick', slotNumber = null } = {}) {
    this.#assertEditable();
    if (this.#history.isGestureActive) throw new Error('RUNTIME_GESTURE_MUST_FINISH_BEFORE_SAVE');
    const history = this.#history;
    const owner = history.revisionOwner;
    const result = await this.#persistence.save({
      mode, slotNumber, state: history.currentState, revisionOwner: owner,
      isCurrent: (attempt) => this.#history === history && sameOwner(this.#history.revisionOwner, {
        mapId: attempt.mapId, sessionId: attempt.sessionId, localGeneration: attempt.localGeneration,
        authoritative: { epoch: attempt.expectedEpoch, revision: attempt.expectedRevision },
      }),
    });
    if (result.accepted && result.verified) {
      history.acceptPersistenceRevision(result.owner);
      this.#lastPersistedGeneration = owner.localGeneration;
    }
    return result;
  }

  async load({ mode = 'latest', slotNumber = null, mapId = this.#history.revisionOwner.mapId } = {}) {
    this.#assertEditable();
    if (this.#history.isGestureActive) throw new Error('RUNTIME_GESTURE_MUST_FINISH_BEFORE_LOAD');
    this.#loading = true;
    this.#loadExpected = this.#history.revisionOwner;
    try { return await this.#persistence.load({ mode, slotNumber, mapId }); }
    finally { this.#loading = false; this.#loadExpected = null; }
  }

  async checkpoint() {
    this.#assertEditable();
    if (this.#history.isGestureActive) throw new Error('RUNTIME_GESTURE_MUST_FINISH_BEFORE_CHECKPOINT');
    return this.#recovery.checkpoint({ state: this.#history.currentState, revisionOwner: this.#history.revisionOwner,
      lastPersistedGeneration: this.#lastPersistedGeneration });
  }

  async inspectRecovery() {
    return this.#recovery.inspect({ mapId: this.#history.revisionOwner.mapId, sessionId: this.#history.revisionOwner.sessionId,
      currentRevision: this.#history.revisionOwner.authoritative });
  }

  async recover() {
    this.#assertEditable();
    if (this.#history.isGestureActive) throw new Error('RUNTIME_GESTURE_MUST_FINISH_BEFORE_RECOVERY');
    this.#recovering = true;
    const expected = this.#history.revisionOwner;
    try {
      return await this.#recovery.recover({
        mapId: expected.mapId, sessionId: expected.sessionId, revisionOwner: expected,
        replaceState: async (candidate, metadata) => {
          if (!sameOwner(this.#history.revisionOwner, expected)) throw new Error('RUNTIME_RECOVERY_BECAME_STALE');
          const recoveredOwner = Object.freeze({ ...expected,
            localGeneration: Math.max(expected.localGeneration, metadata.localGeneration) });
          const nextHistory = await MapEditorCombinedStateHistory.create({ initialState: candidate,
            revisionOwner: recoveredOwner, validateState: this.#validateState, maxEntries: this.#maxEntries });
          await this.#applyState(candidate, { reason: 'recovery', ...metadata, revisionOwner: recoveredOwner });
          this.#history = nextHistory;
          this.#lastPersistedGeneration = metadata.lastPersistedGeneration;
        },
      });
    } finally { this.#recovering = false; }
  }

  async discardRecovery() {
    return this.#recovery.discard({ mapId: this.#history.revisionOwner.mapId });
  }
}
