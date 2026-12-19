/**
 * Option B: a single owner for the revision of the complete editor state.
 * Local generations are session-scoped; server revisions are epoch-scoped.
 * They are deliberately different clocks and must never be substituted.
 */

const MAX_REVISION = Number.MAX_SAFE_INTEGER;

function requireNonEmpty(value, name) {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new TypeError(`${name} must be a non-empty string`);
  }
}

function requireRevision(value, name) {
  if (!Number.isSafeInteger(value) || value < 0 || value > MAX_REVISION) {
    throw new RangeError(`${name} must be a non-negative safe integer`);
  }
}

export function createCombinedStateRevisionOwner({ mapId, sessionId, epoch, revision = 0 }) {
  requireNonEmpty(mapId, 'mapId');
  requireNonEmpty(sessionId, 'sessionId');
  requireNonEmpty(epoch, 'epoch');
  requireRevision(revision, 'revision');
  return Object.freeze({
    mapId,
    sessionId,
    localGeneration: 0,
    authoritative: Object.freeze({ epoch, revision }),
  });
}

/** Increment once per accepted content OR provenance transition. */
export function advanceCombinedStateGeneration(owner, transition) {
  requireOwner(owner);
  if (!['command', 'gesture', 'undo', 'redo', 'provenance'].includes(transition)) {
    throw new TypeError('Unsupported combined-state transition');
  }
  if (owner.localGeneration === MAX_REVISION) throw new RangeError('LOCAL_GENERATION_EXHAUSTED');
  return Object.freeze({ ...owner, localGeneration: owner.localGeneration + 1 });
}

/** A save token binds the response to map, session, generation, and remote base. */
export function createSaveAttempt(owner) {
  requireOwner(owner);
  return Object.freeze({
    mapId: owner.mapId,
    sessionId: owner.sessionId,
    localGeneration: owner.localGeneration,
    expectedEpoch: owner.authoritative.epoch,
    expectedRevision: owner.authoritative.revision,
  });
}

/**
 * Accept only a response for the exact still-current editor state. Remote
 * revisions advance monotonically within an epoch. An epoch change requires
 * explicit map re-adoption, not an implicit save response.
 */
export function acceptSaveResult(owner, attempt, result) {
  requireOwner(owner);
  if (!attempt || !result || typeof result !== 'object') throw new TypeError('Save result is invalid');
  if (attempt.mapId !== owner.mapId || attempt.sessionId !== owner.sessionId ||
      attempt.localGeneration !== owner.localGeneration ||
      attempt.expectedEpoch !== owner.authoritative.epoch ||
      attempt.expectedRevision !== owner.authoritative.revision) {
    return Object.freeze({ accepted: false, code: 'STALE_SAVE_RESULT', owner });
  }
  if (result.ok !== true) {
    return Object.freeze({ accepted: false, code: result.code || 'SAVE_FAILED', owner });
  }
  requireNonEmpty(result.epoch, 'result.epoch');
  requireRevision(result.revision, 'result.revision');
  if (result.epoch !== owner.authoritative.epoch) {
    return Object.freeze({ accepted: false, code: 'REVISION_EPOCH_CHANGED', owner });
  }
  if (result.revision < owner.authoritative.revision) {
    return Object.freeze({ accepted: false, code: 'REVISION_REGRESSION', owner });
  }
  if (result.revision > owner.authoritative.revision + 1) {
    return Object.freeze({ accepted: false, code: 'REVISION_GAP', owner });
  }
  if (result.revision !== owner.authoritative.revision + 1) {
    return Object.freeze({ accepted: false, code: 'REVISION_NOT_ADVANCED', owner });
  }
  return Object.freeze({
    accepted: true,
    code: 'SAVE_ACCEPTED',
    owner: Object.freeze({
      ...owner,
      authoritative: Object.freeze({ epoch: result.epoch, revision: result.revision }),
    }),
  });
}

/** A map replacement starts a new session and resets only the local clock. */
export function adoptCombinedState({ mapId, sessionId, epoch, revision }) {
  return createCombinedStateRevisionOwner({ mapId, sessionId, epoch, revision });
}

function requireOwner(owner) {
  if (!owner || typeof owner !== 'object') throw new TypeError('Revision owner is invalid');
  requireNonEmpty(owner.mapId, 'owner.mapId');
  requireNonEmpty(owner.sessionId, 'owner.sessionId');
  requireRevision(owner.localGeneration, 'owner.localGeneration');
  if (!owner.authoritative || typeof owner.authoritative !== 'object') throw new TypeError('Authoritative revision is missing');
  requireNonEmpty(owner.authoritative.epoch, 'owner.authoritative.epoch');
  requireRevision(owner.authoritative.revision, 'owner.authoritative.revision');
}
