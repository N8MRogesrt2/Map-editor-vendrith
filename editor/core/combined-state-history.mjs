import { advanceCombinedStateGeneration } from './combined-state-revision.mjs';

export const COMBINED_HISTORY_SCHEMA = 'vendrith.combined-state-history';
export const COMBINED_HISTORY_VERSION = 1;
const TRANSITIONS = new Set(['command', 'gesture', 'provenance']);

function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function canonical(value, seen = new Set()) {
  if (value === null) return 'null';
  if (typeof value === 'string' || typeof value === 'boolean') return JSON.stringify(value);
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new Error('HISTORY_STATE_NON_FINITE_NUMBER');
    return JSON.stringify(value);
  }
  if (typeof value !== 'object') throw new Error('HISTORY_STATE_NOT_JSON');
  if (seen.has(value)) throw new Error('HISTORY_STATE_CIRCULAR');
  seen.add(value);
  let encoded;
  if (Array.isArray(value)) {
    const items = [];
    for (let index = 0; index < value.length; index += 1) {
      if (!(index in value)) throw new Error('HISTORY_STATE_SPARSE_ARRAY');
      items.push(canonical(value[index], seen));
    }
    encoded = `[${items.join(',')}]`;
  } else {
    const prototype = Object.getPrototypeOf(value);
    if (prototype !== Object.prototype && prototype !== null) throw new Error('HISTORY_STATE_MUST_BE_PLAIN_JSON');
    encoded = `{${Object.keys(value).sort().map((key) => {
      if (['__proto__', 'constructor', 'prototype'].includes(key)) throw new Error('HISTORY_UNSAFE_STATE_KEY');
      return `${JSON.stringify(key)}:${canonical(value[key], seen)}`;
    }).join(',')}}`;
  }
  seen.delete(value);
  return encoded;
}

function cloneState(value) {
  const encoded = canonical(value);
  if (encoded === undefined) throw new Error('HISTORY_STATE_NOT_SERIALIZABLE');
  return JSON.parse(encoded);
}

function assertIdentity(state, mapId) {
  if (!isRecord(state) || !isRecord(state.document) || state.document.id !== mapId) {
    throw new Error('HISTORY_MAP_IDENTITY_MISMATCH');
  }
  if (state.hierarchyProvenance && state.hierarchyProvenance.mapId !== mapId) {
    throw new Error('HISTORY_PROVENANCE_IDENTITY_MISMATCH');
  }
}

/**
 * One atomic timeline for MapDocument and every sidecar carried by editor state.
 * Undo/redo restore content, while localGeneration remains monotonic.
 * The class owns the same Option B revision owner used by canonical Save.
 */
export class MapEditorCombinedStateHistory {
  #owner;
  #entries;
  #cursor;
  #validate;
  #maxEntries;
  #gesture;

  constructor({ initialState, revisionOwner, validateState = async () => {}, maxEntries = 100 }) {
    if (!revisionOwner || typeof revisionOwner.mapId !== 'string' || typeof revisionOwner.sessionId !== 'string') {
      throw new TypeError('HISTORY_REVISION_OWNER_REQUIRED');
    }
    if (!Number.isInteger(maxEntries) || maxEntries < 2 || maxEntries > 10_000) {
      throw new RangeError('HISTORY_MAX_ENTRIES_INVALID');
    }
    if (typeof validateState !== 'function') throw new TypeError('HISTORY_VALIDATOR_REQUIRED');
    this.#owner = revisionOwner;
    this.#validate = validateState;
    this.#maxEntries = maxEntries;
    this.#gesture = null;
    const initial = cloneState(initialState);
    assertIdentity(initial, revisionOwner.mapId);
    this.#entries = [{ state: initial, transition: 'initial' }];
    this.#cursor = 0;
  }

  static async create(options) {
    const history = new MapEditorCombinedStateHistory(options);
    await history.#validate(history.currentState);
    return history;
  }

  static async restore({ serialized, revisionOwner, validateState = async () => {}, maxEntries = 100 }) {
    const allowed = ['schema', 'version', 'mapId', 'sessionId', 'cursor', 'entries'];
    if (!isRecord(serialized) || Object.keys(serialized).some((key) => !allowed.includes(key)) ||
        serialized.schema !== COMBINED_HISTORY_SCHEMA || serialized.version !== COMBINED_HISTORY_VERSION) {
      throw new Error('HISTORY_ENVELOPE_INVALID');
    }
    if (serialized.mapId !== revisionOwner?.mapId || serialized.sessionId !== revisionOwner?.sessionId) {
      throw new Error('HISTORY_SESSION_IDENTITY_MISMATCH');
    }
    if (!Array.isArray(serialized.entries) || serialized.entries.length < 1 ||
        serialized.entries.length > maxEntries || !Number.isInteger(serialized.cursor) ||
        serialized.cursor < 0 || serialized.cursor >= serialized.entries.length) {
      throw new Error('HISTORY_TIMELINE_SHAPE_INVALID');
    }
    const restored = [];
    for (let index = 0; index < serialized.entries.length; index += 1) {
      const entry = serialized.entries[index];
      const validTransition = index === 0 ? entry?.transition === 'initial' :
        ['command', 'gesture', 'provenance'].includes(entry?.transition);
      if (!isRecord(entry) || Object.keys(entry).sort().join(',') !== 'state,transition' || !validTransition) {
        throw new Error('HISTORY_ENTRY_INVALID');
      }
      const candidate = cloneState(entry.state);
      assertIdentity(candidate, revisionOwner.mapId);
      await validateState(candidate);
      restored.push({ state: candidate, transition: entry.transition });
    }
    const history = new MapEditorCombinedStateHistory({
      initialState: restored[0].state, revisionOwner, validateState, maxEntries,
    });
    history.#entries = restored;
    history.#cursor = serialized.cursor;
    return history;
  }

  get revisionOwner() { return this.#owner; }

  acceptPersistenceRevision(nextOwner) {
    if (!nextOwner || nextOwner.mapId !== this.#owner.mapId ||
        nextOwner.sessionId !== this.#owner.sessionId ||
        nextOwner.localGeneration !== this.#owner.localGeneration ||
        !nextOwner.authoritative ||
        nextOwner.authoritative.epoch !== this.#owner.authoritative.epoch ||
        nextOwner.authoritative.revision !== this.#owner.authoritative.revision + 1) {
      throw new Error('HISTORY_PERSISTENCE_REVISION_MISMATCH');
    }
    this.#owner = nextOwner;
    return this.#owner;
  }
  get canUndo() { return this.#cursor > 0 && this.#gesture === null; }
  get canRedo() { return this.#cursor < this.#entries.length - 1 && this.#gesture === null; }
  get isGestureActive() { return this.#gesture !== null; }

  get currentState() { return cloneState(this.#current().state); }

  async commit(nextState, { transition = 'command' } = {}) {
    if (this.#gesture) throw new Error('HISTORY_GESTURE_IN_PROGRESS');
    if (!TRANSITIONS.has(transition) || transition === 'gesture') throw new TypeError('HISTORY_TRANSITION_INVALID');
    const candidate = await this.#validatedClone(nextState);
    if (canonical(candidate) === canonical(this.#current().state)) {
      return { changed: false, state: cloneState(this.#current().state), revisionOwner: this.#owner };
    }
    return this.#append(candidate, transition);
  }

  async beginGesture(gestureId) {
    if (this.#gesture) throw new Error('HISTORY_GESTURE_ALREADY_ACTIVE');
    if (typeof gestureId !== 'string' || !gestureId.trim()) throw new TypeError('HISTORY_GESTURE_ID_REQUIRED');
    this.#gesture = { id: gestureId, baseline: cloneState(this.#current().state), latest: cloneState(this.#current().state) };
    return { started: true, state: cloneState(this.#gesture.latest) };
  }

  async updateGesture(gestureId, nextState) {
    this.#assertGesture(gestureId);
    const candidate = await this.#validatedClone(nextState);
    this.#gesture.latest = candidate;
    return { staged: true, state: cloneState(candidate), revisionOwner: this.#owner };
  }

  async commitGesture(gestureId) {
    this.#assertGesture(gestureId);
    const candidate = this.#gesture.latest;
    if (canonical(candidate) === canonical(this.#current().state)) {
      this.#gesture = null;
      return { changed: false, state: cloneState(this.#current().state), revisionOwner: this.#owner };
    }
    const result = this.#append(candidate, 'gesture');
    this.#gesture = null;
    return result;
  }

  cancelGesture(gestureId) {
    this.#assertGesture(gestureId);
    const baseline = cloneState(this.#gesture.baseline);
    this.#gesture = null;
    return { cancelled: true, state: baseline, revisionOwner: this.#owner };
  }

  async undo() {
    if (this.#gesture) throw new Error('HISTORY_GESTURE_IN_PROGRESS');
    if (!this.canUndo) return { changed: false, code: 'HISTORY_AT_START', state: this.currentState, revisionOwner: this.#owner };
    const target = await this.#validatedClone(this.#entries[this.#cursor - 1].state);
    this.#owner = advanceCombinedStateGeneration(this.#owner, 'undo');
    this.#cursor -= 1;
    return { changed: true, state: target, revisionOwner: this.#owner };
  }

  async redo() {
    if (this.#gesture) throw new Error('HISTORY_GESTURE_IN_PROGRESS');
    if (!this.canRedo) return { changed: false, code: 'HISTORY_AT_END', state: this.currentState, revisionOwner: this.#owner };
    const target = await this.#validatedClone(this.#entries[this.#cursor + 1].state);
    this.#owner = advanceCombinedStateGeneration(this.#owner, 'redo');
    this.#cursor += 1;
    return { changed: true, state: target, revisionOwner: this.#owner };
  }

  /** Export one coherent timeline; no second revision clock is serialized. */
  exportHistory() {
    if (this.#gesture) throw new Error('HISTORY_GESTURE_IN_PROGRESS');
    return {
      schema: COMBINED_HISTORY_SCHEMA,
      version: COMBINED_HISTORY_VERSION,
      mapId: this.#owner.mapId,
      sessionId: this.#owner.sessionId,
      cursor: this.#cursor,
      entries: this.#entries.map((entry) => ({
        transition: entry.transition,
        state: cloneState(entry.state),
      })),
    };
  }

  async #validatedClone(state) {
    const candidate = cloneState(state);
    assertIdentity(candidate, this.#owner.mapId);
    await this.#validate(candidate);
    return candidate;
  }

  #append(candidate, transition) {
    const nextOwner = advanceCombinedStateGeneration(this.#owner, transition);
    const nextEntries = this.#entries.slice(0, this.#cursor + 1);
    nextEntries.push({ state: candidate, transition });
    if (nextEntries.length > this.#maxEntries) nextEntries.shift();
    this.#entries = nextEntries;
    this.#cursor = nextEntries.length - 1;
    this.#owner = nextOwner;
    return { changed: true, state: cloneState(candidate), revisionOwner: this.#owner };
  }

  #current() { return this.#entries[this.#cursor]; }

  #assertGesture(gestureId) {
    if (!this.#gesture || this.#gesture.id !== gestureId) throw new Error('HISTORY_GESTURE_ID_MISMATCH');
  }
}
