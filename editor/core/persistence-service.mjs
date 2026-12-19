import { createSaveAttempt, acceptSaveResult } from './combined-state-revision.mjs';
import { serializeMapSnapshotV4, parseMapSnapshot } from './map-snapshot-v4.mjs';

const VALID_SAVE_MODES = new Set(['quick', 'slot']);
const VALID_LOAD_MODES = new Set(['latest', 'slot']);

function validateSlot(slotNumber) {
  if (!Number.isInteger(slotNumber) || slotNumber < 1 || slotNumber > 12) {
    throw new RangeError('INVALID_SLOT: slot number must be between 1 and 12');
  }
}

function assertStateIdentity(state, mapId) {
  if (!state || typeof state !== 'object' || !state.document || state.document.id !== mapId) {
    throw new Error('MAP_DOCUMENT_IDENTITY_MISMATCH');
  }
  if (state.hierarchyProvenance && state.hierarchyProvenance.mapId !== mapId) {
    throw new Error('HIERARCHY_PROVENANCE_IDENTITY_MISMATCH');
  }
}

function stableJson(value) {
  if (Array.isArray(value)) return `[${value.map(stableJson).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableJson(value[key])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}

/** One canonical save/load owner. Modes select behavior; they do not fork APIs. */
export class MapEditorPersistenceService {
  #adapter;
  #validateState;
  #serialize;
  #deserialize;
  #replaceState;

  constructor({ adapter, validateState, serialize = (state, revision) => serializeMapSnapshotV4(state, revision), deserialize = (snapshot, mapId) => parseMapSnapshot(snapshot, { mapId }).state, replaceState }) {
    if (!adapter || typeof adapter.commit !== 'function' || typeof adapter.read !== 'function') {
      throw new TypeError('Persistence adapter must implement commit() and read()');
    }
    for (const [name, fn] of Object.entries({ validateState, serialize, deserialize, replaceState })) {
      if (typeof fn !== 'function') throw new TypeError(`${name} must be a function`);
    }
    this.#adapter = adapter;
    this.#validateState = validateState;
    this.#serialize = serialize;
    this.#deserialize = deserialize;
    this.#replaceState = replaceState;
  }

  async save({ mode, slotNumber = null, state, revisionOwner, isCurrent = () => true }) {
    if (!VALID_SAVE_MODES.has(mode)) throw new TypeError('INVALID_SAVE_MODE');
    if (mode === 'slot') validateSlot(slotNumber);
    if (mode === 'quick' && slotNumber !== null) throw new TypeError('QUICK_SAVE_MUST_NOT_SPECIFY_SLOT');
    await this.#validateState(state);
    assertStateIdentity(state, revisionOwner?.mapId);
    const attempt = createSaveAttempt(revisionOwner);
    if (attempt.expectedRevision === Number.MAX_SAFE_INTEGER) throw new RangeError('COMBINED_STATE_REVISION_EXHAUSTED');
    const snapshot = await this.#serialize(state, {
      epoch: attempt.expectedEpoch,
      revision: attempt.expectedRevision + 1,
    });
    if (typeof isCurrent !== 'function' || !isCurrent(attempt)) {
      return { accepted: false, code: 'STALE_SAVE_ATTEMPT', owner: revisionOwner };
    }
    const committed = await this.#adapter.commit({
      mode,
      slotNumber,
      mapId: attempt.mapId,
      expectedEpoch: attempt.expectedEpoch,
      expectedRevision: attempt.expectedRevision,
      localGeneration: attempt.localGeneration,
      snapshot,
    });
    const accepted = acceptSaveResult(revisionOwner, attempt, committed);
    if (!accepted.accepted) return accepted;
    if (!isCurrent(attempt)) return { accepted: false, code: 'STALE_SAVE_RESULT', owner: revisionOwner };

    // Read-after-write verification is mandatory before reporting persisted success.
    const readBack = await this.#adapter.read({ mode: 'latest', mapId: attempt.mapId });
    if (!isCurrent(attempt)) return { accepted: false, code: 'STALE_SAVE_RESULT', owner: revisionOwner };
    if (!readBack || readBack.ok !== true || readBack.epoch !== committed.epoch ||
        readBack.revision !== committed.revision || stableJson(readBack.snapshot) !== stableJson(snapshot)) {
      return { accepted: false, code: 'AUTHORITATIVE_READBACK_MISMATCH', owner: revisionOwner };
    }
    return { ...accepted, verified: true };
  }

  async load({ mode, slotNumber = null, mapId }) {
    if (!VALID_LOAD_MODES.has(mode)) throw new TypeError('INVALID_LOAD_MODE');
    if (mode === 'slot') validateSlot(slotNumber);
    if (mode === 'latest' && slotNumber !== null) throw new TypeError('LOAD_LATEST_MUST_NOT_SPECIFY_SLOT');
    if (typeof mapId !== 'string' || mapId.trim().length === 0) throw new TypeError('INVALID_MAP_ID');
    const result = await this.#adapter.read({ mode, slotNumber, mapId });
    if (!result || result.ok !== true) return { loaded: false, code: result?.code || 'LOAD_FAILED' };
    const candidate = await this.#deserialize(result.snapshot, mapId);
    await this.#validateState(candidate);
    assertStateIdentity(candidate, mapId);
    if (Object.prototype.hasOwnProperty.call(candidate, 'combinedStateRevision')) {
      const embedded = candidate.combinedStateRevision;
      if (embedded === null) {
        return { loaded: false, code: 'LEGACY_COMBINED_REVISION_UNASSIGNED', readOnly: true, state: candidate };
      }
      if (embedded.epoch !== result.epoch || embedded.revision !== result.revision) {
        return { loaded: false, code: 'COMBINED_STATE_REVISION_MISMATCH', state: candidate };
      }
    }
    // The currently mounted editor is replaced only after complete validation and lineage match.
    await this.#replaceState(candidate, { mapId, epoch: result.epoch, revision: result.revision });
    return { loaded: true, state: candidate, epoch: result.epoch, revision: result.revision };
  }
}
