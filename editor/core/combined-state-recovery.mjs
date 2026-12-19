import { serializeMapSnapshotV4, parseMapSnapshot } from './map-snapshot-v4.mjs';

export const COMBINED_RECOVERY_SCHEMA = 'vendrith.combined-state-recovery';
export const COMBINED_RECOVERY_VERSION = 1;

const isRecord = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);
const nonEmpty = (value) => typeof value === 'string' && value.trim().length > 0;

function assertRevision(value, label) {
  if (!isRecord(value) || Object.keys(value).sort().join(',') !== 'epoch,revision' || !nonEmpty(value.epoch) ||
      !Number.isSafeInteger(value.revision) || value.revision < 0) throw new Error(`RECOVERY_${label}_REVISION_INVALID`);
  return { epoch: value.epoch, revision: value.revision };
}
function assertOwner(owner) {
  if (!isRecord(owner) || !nonEmpty(owner.mapId) || !nonEmpty(owner.sessionId) ||
      !Number.isSafeInteger(owner.localGeneration) || owner.localGeneration < 0) throw new Error('RECOVERY_REVISION_OWNER_INVALID');
  return { mapId: owner.mapId, sessionId: owner.sessionId, localGeneration: owner.localGeneration,
    authoritative: assertRevision(owner.authoritative, 'AUTHORITATIVE') };
}
function stableJson(value) {
  if (Array.isArray(value)) return `[${value.map(stableJson).join(',')}]`;
  if (isRecord(value)) return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableJson(value[key])}`).join(',')}}`;
  return JSON.stringify(value);
}
function validateJournal(journal, { mapId, sessionId } = {}) {
  const allowed = ['schema', 'version', 'mapId', 'sessionId', 'sourceRevision', 'localGeneration', 'lastPersistedGeneration', 'snapshot'];
  if (!isRecord(journal) || Object.keys(journal).some((key) => !allowed.includes(key)) ||
      journal.schema !== COMBINED_RECOVERY_SCHEMA || journal.version !== COMBINED_RECOVERY_VERSION) throw new Error('RECOVERY_JOURNAL_ENVELOPE_INVALID');
  if (!nonEmpty(journal.mapId) || (mapId !== undefined && journal.mapId !== mapId)) throw new Error('RECOVERY_MAP_IDENTITY_MISMATCH');
  if (!nonEmpty(journal.sessionId) || (sessionId !== undefined && journal.sessionId !== sessionId)) throw new Error('RECOVERY_SESSION_IDENTITY_MISMATCH');
  assertRevision(journal.sourceRevision, 'SOURCE');
  if (!Number.isSafeInteger(journal.localGeneration) || journal.localGeneration < 0 ||
      !Number.isSafeInteger(journal.lastPersistedGeneration) || journal.lastPersistedGeneration < 0 ||
      journal.lastPersistedGeneration > journal.localGeneration) throw new Error('RECOVERY_GENERATION_METADATA_INVALID');
  if (!isRecord(journal.snapshot) || journal.snapshot.schema !== 'vandrith.map-document-v4' || journal.snapshot.version !== 4) throw new Error('RECOVERY_SNAPSHOT_V4_REQUIRED');
  if (journal.snapshot.document?.id !== journal.mapId) throw new Error('RECOVERY_SNAPSHOT_MAP_IDENTITY_MISMATCH');
  const embedded = journal.snapshot.combinedStateRevision;
  if (!embedded || embedded.epoch !== journal.sourceRevision.epoch || embedded.revision !== journal.sourceRevision.revision) throw new Error('RECOVERY_SNAPSHOT_BASE_REVISION_MISMATCH');
  return journal;
}
function classify(journal, currentRevision) {
  const current = assertRevision(currentRevision, 'CURRENT');
  const base = journal.sourceRevision;
  if (current.epoch !== base.epoch) return { status: 'blocked', code: 'RECOVERY_EPOCH_CHANGED', readOnly: true };
  if (current.revision !== base.revision) return { status: 'stale', code: 'RECOVERY_REMOTE_REVISION_DIVERGED', readOnly: true };
  if (journal.localGeneration === journal.lastPersistedGeneration) return { status: 'clean', code: 'RECOVERY_CLEAN_CHECKPOINT', readOnly: false };
  return { status: 'dirty', code: 'RECOVERY_DIRTY_LOCAL_STATE', readOnly: false };
}

/** One local journal for the complete Option B state boundary; adapter writes must be atomic. */
export class MapEditorCombinedStateRecovery {
  #adapter; #validateState; #serialize; #parse;
  constructor({ adapter, validateState, serialize = (state, revision) => serializeMapSnapshotV4(state, revision),
    parse = (snapshot, mapId) => parseMapSnapshot(snapshot, { mapId }).state }) {
    if (!adapter || typeof adapter.write !== 'function' || typeof adapter.read !== 'function' || typeof adapter.delete !== 'function') throw new TypeError('RECOVERY_ADAPTER_MUST_IMPLEMENT_WRITE_READ_DELETE');
    if (typeof validateState !== 'function' || typeof serialize !== 'function' || typeof parse !== 'function') throw new TypeError('RECOVERY_VALIDATION_AND_CODEC_REQUIRED');
    this.#adapter = adapter; this.#validateState = validateState; this.#serialize = serialize; this.#parse = parse;
  }
  async checkpoint({ state, revisionOwner, lastPersistedGeneration }) {
    const owner = assertOwner(revisionOwner);
    if (!Number.isSafeInteger(lastPersistedGeneration) || lastPersistedGeneration < 0 || lastPersistedGeneration > owner.localGeneration) throw new Error('RECOVERY_GENERATION_METADATA_INVALID');
    await this.#validateState(state);
    if (!isRecord(state) || !isRecord(state.document) || state.document.id !== owner.mapId) throw new Error('RECOVERY_STATE_MAP_IDENTITY_MISMATCH');
    if (state.hierarchyProvenance && state.hierarchyProvenance.mapId !== owner.mapId) throw new Error('RECOVERY_STATE_PROVENANCE_IDENTITY_MISMATCH');
    const snapshot = await this.#serialize(state, owner.authoritative);
    const journal = { schema: COMBINED_RECOVERY_SCHEMA, version: COMBINED_RECOVERY_VERSION, mapId: owner.mapId,
      sessionId: owner.sessionId, sourceRevision: owner.authoritative, localGeneration: owner.localGeneration,
      lastPersistedGeneration, snapshot };
    validateJournal(journal, { mapId: owner.mapId, sessionId: owner.sessionId });
    const written = await this.#adapter.write({ mapId: owner.mapId, journal });
    if (!written || written.ok !== true) return { checkpointed: false, code: written?.code || 'RECOVERY_JOURNAL_WRITE_FAILED' };
    const readBack = await this.#adapter.read({ mapId: owner.mapId });
    if (!readBack || readBack.ok !== true || stableJson(readBack.journal) !== stableJson(journal)) return { checkpointed: false, code: 'RECOVERY_JOURNAL_READBACK_MISMATCH' };
    return { checkpointed: true, journal, status: lastPersistedGeneration === owner.localGeneration ? 'clean' : 'dirty' };
  }
  async inspect({ mapId, sessionId, currentRevision }) {
    if (!nonEmpty(mapId)) throw new TypeError('RECOVERY_MAP_ID_REQUIRED');
    const result = await this.#adapter.read({ mapId });
    if (!result || result.ok !== true) return { found: false, code: result?.code || 'RECOVERY_JOURNAL_NOT_FOUND' };
    const journal = validateJournal(result.journal, { mapId, ...(sessionId === undefined ? {} : { sessionId }) });
    const state = await this.#parse(journal.snapshot, mapId);
    await this.#validateState(state);
    return { found: true, ...classify(journal, currentRevision), journal: structuredClone(journal), state };
  }
  async recover({ mapId, sessionId, revisionOwner, replaceState }) {
    const owner = assertOwner(revisionOwner);
    if (owner.mapId !== mapId || owner.sessionId !== sessionId) throw new Error('RECOVERY_OWNER_IDENTITY_MISMATCH');
    if (typeof replaceState !== 'function') throw new TypeError('RECOVERY_REPLACE_STATE_REQUIRED');
    const inspected = await this.inspect({ mapId, sessionId, currentRevision: owner.authoritative });
    if (!inspected.found) return { recovered: false, code: inspected.code };
    if (inspected.status !== 'dirty' && inspected.status !== 'clean') return { recovered: false, code: inspected.code, readOnly: true, status: inspected.status };
    const candidate = await this.#parse(inspected.journal.snapshot, mapId);
    await this.#validateState(candidate);
    if (candidate.document?.id !== owner.mapId || candidate.combinedStateRevision?.epoch !== owner.authoritative.epoch ||
        candidate.combinedStateRevision?.revision !== owner.authoritative.revision) return { recovered: false, code: 'RECOVERY_FINAL_LINEAGE_CHECK_FAILED' };
    await replaceState(candidate, { mapId, sessionId, localGeneration: inspected.journal.localGeneration,
      lastPersistedGeneration: inspected.journal.lastPersistedGeneration, sourceRevision: inspected.journal.sourceRevision });
    return { recovered: true, status: inspected.status, state: candidate, localGeneration: inspected.journal.localGeneration,
      lastPersistedGeneration: inspected.journal.lastPersistedGeneration, sourceRevision: inspected.journal.sourceRevision };
  }
  async discard({ mapId }) {
    if (!nonEmpty(mapId)) throw new TypeError('RECOVERY_MAP_ID_REQUIRED');
    const result = await this.#adapter.delete({ mapId });
    if (!result || result.ok !== true) return { discarded: false, code: result?.code || 'RECOVERY_JOURNAL_DELETE_FAILED' };
    return { discarded: true };
  }
}
