import test from 'node:test';
import assert from 'node:assert/strict';
import { createCombinedStateRevisionOwner } from '../core/combined-state-revision.mjs';
import { MapEditorCombinedStateRecovery } from '../core/combined-state-recovery.mjs';

const makeState = (tile = 'grass') => ({
  document: { id: 'map-recovery', version: 1, width: 1, height: 1, layers: [{ id: 'layer-1', cells: [{ tileId: tile }], objects: [] }] },
  hierarchyProvenance: { schema: 'vendrith.hierarchy-provenance', version: 1, mapId: 'map-recovery', entries: [] },
  terrainSemantics: null,
});
const makeOwner = (overrides = {}) => ({
  ...createCombinedStateRevisionOwner({ mapId: 'map-recovery', sessionId: 'session-recovery', epoch: 'epoch-a', revision: 7 }),
  ...overrides,
});
function harness({ validateState = async () => {} } = {}) {
  const store = new Map();
  let readbackOverride;
  const adapter = {
    async write({ mapId, journal }) { store.set(mapId, structuredClone(journal)); return { ok: true }; },
    async read({ mapId }) {
      if (!store.has(mapId)) return { ok: false, code: 'NOT_FOUND' };
      return { ok: true, journal: readbackOverride ?? structuredClone(store.get(mapId)) };
    },
    async delete({ mapId }) { store.delete(mapId); return { ok: true }; },
  };
  return { store, adapter, setReadback(value) { readbackOverride = value; },
    service: new MapEditorCombinedStateRecovery({ adapter, validateState }) };
}
const checkpoint = (service, overrides = {}) => service.checkpoint({ state: makeState('dirt'), revisionOwner: makeOwner({ localGeneration: 3 }), lastPersistedGeneration: 1, ...overrides });

test('checkpoint stores one complete Snapshot v4 journal and verifies atomic readback', async () => {
  const h = harness();
  const result = await checkpoint(h.service);
  assert.equal(result.checkpointed, true);
  assert.equal(result.status, 'dirty');
  assert.equal(result.journal.snapshot.schema, 'vandrith.map-document-v4');
  assert.deepEqual(result.journal.snapshot.combinedStateRevision, { epoch: 'epoch-a', revision: 7 });
  assert.equal(result.journal.snapshot.hierarchyProvenance.mapId, 'map-recovery');
  assert.equal(result.journal.localGeneration, 3);
  assert.equal('authoritativeRevision' in result.journal, false);
});

test('checkpoint distinguishes clean state from dirty local generation', async () => {
  const h = harness();
  const clean = await h.service.checkpoint({ state: makeState(), revisionOwner: makeOwner({ localGeneration: 4 }), lastPersistedGeneration: 4 });
  assert.equal(clean.status, 'clean');
  const dirty = await h.service.checkpoint({ state: makeState('dirt'), revisionOwner: makeOwner({ localGeneration: 5 }), lastPersistedGeneration: 4 });
  assert.equal(dirty.status, 'dirty');
});

test('inspect and recover restore full dirty state only when authoritative base still matches', async () => {
  const h = harness();
  await checkpoint(h.service);
  const inspected = await h.service.inspect({ mapId: 'map-recovery', sessionId: 'session-recovery', currentRevision: { epoch: 'epoch-a', revision: 7 } });
  assert.equal(inspected.status, 'dirty');
  let mounted;
  const recovered = await h.service.recover({ mapId: 'map-recovery', sessionId: 'session-recovery', revisionOwner: makeOwner(), replaceState: async (state) => { mounted = state; } });
  assert.equal(recovered.recovered, true);
  assert.equal(mounted.document.layers[0].cells[0].tileId, 'dirt');
  assert.equal(mounted.hierarchyProvenance.mapId, 'map-recovery');
  assert.equal(recovered.localGeneration, 3);
});

test('clean checkpoint can be restored without classifying it as dirty recovery', async () => {
  const h = harness();
  await h.service.checkpoint({ state: makeState(), revisionOwner: makeOwner({ localGeneration: 2 }), lastPersistedGeneration: 2 });
  let called = false;
  const result = await h.service.recover({ mapId: 'map-recovery', sessionId: 'session-recovery', revisionOwner: makeOwner(), replaceState: async () => { called = true; } });
  assert.equal(result.status, 'clean');
  assert.equal(called, true);
});

test('epoch change blocks recovery as read-only', async () => {
  const h = harness();
  await checkpoint(h.service);
  let called = false;
  const result = await h.service.recover({ mapId: 'map-recovery', sessionId: 'session-recovery', revisionOwner: makeOwner({ authoritative: { epoch: 'epoch-b', revision: 7 } }), replaceState: async () => { called = true; } });
  assert.equal(result.recovered, false);
  assert.equal(result.code, 'RECOVERY_EPOCH_CHANGED');
  assert.equal(result.readOnly, true);
  assert.equal(called, false);
});

test('remote revision divergence marks journal stale and never overwrites newer remote state', async () => {
  const h = harness();
  await checkpoint(h.service);
  let called = false;
  const result = await h.service.recover({ mapId: 'map-recovery', sessionId: 'session-recovery', revisionOwner: makeOwner({ authoritative: { epoch: 'epoch-a', revision: 8 } }), replaceState: async () => { called = true; } });
  assert.equal(result.recovered, false);
  assert.equal(result.code, 'RECOVERY_REMOTE_REVISION_DIVERGED');
  assert.equal(result.status, 'stale');
  assert.equal(called, false);
});

test('journal rejects wrong map, session, sidecar identity and corrupt envelope', async () => {
  const h = harness();
  await checkpoint(h.service);
  const journal = structuredClone(h.store.get('map-recovery'));
  journal.mapId = 'map-other';
  h.store.set('map-recovery', journal);
  await assert.rejects(h.service.inspect({ mapId: 'map-recovery', sessionId: 'session-recovery', currentRevision: { epoch: 'epoch-a', revision: 7 } }), /RECOVERY_MAP_IDENTITY_MISMATCH/);
  journal.mapId = 'map-recovery';
  journal.sessionId = 'session-other';
  h.store.set('map-recovery', journal);
  await assert.rejects(h.service.inspect({ mapId: 'map-recovery', sessionId: 'session-recovery', currentRevision: { epoch: 'epoch-a', revision: 7 } }), /RECOVERY_SESSION_IDENTITY_MISMATCH/);
  journal.sessionId = 'session-recovery';
  journal.snapshot.hierarchyProvenance.mapId = 'map-other';
  h.store.set('map-recovery', journal);
  await assert.rejects(h.service.inspect({ mapId: 'map-recovery', sessionId: 'session-recovery', currentRevision: { epoch: 'epoch-a', revision: 7 } }), /PROVENANCE/);
  journal.schema = 'tampered';
  h.store.set('map-recovery', journal);
  await assert.rejects(h.service.inspect({ mapId: 'map-recovery', sessionId: 'session-recovery', currentRevision: { epoch: 'epoch-a', revision: 7 } }), /RECOVERY_JOURNAL_ENVELOPE_INVALID/);
});

test('invalid state validation never replaces mounted state', async () => {
  const h = harness();
  await checkpoint(h.service);
  const guarded = new MapEditorCombinedStateRecovery({ adapter: h.adapter, validateState: async () => { throw new Error('RECOVERY_STATE_INVALID'); } });
  let called = false;
  await assert.rejects(guarded.recover({ mapId: 'map-recovery', sessionId: 'session-recovery', revisionOwner: makeOwner(), replaceState: async () => { called = true; } }), /RECOVERY_STATE_INVALID/);
  assert.equal(called, false);
});

test('checkpoint rejects invalid generation and map/sidecar identity before writing', async () => {
  const h = harness();
  await assert.rejects(checkpoint(h.service, { lastPersistedGeneration: 4 }), /RECOVERY_GENERATION_METADATA_INVALID/);
  const wrong = makeState(); wrong.hierarchyProvenance.mapId = 'map-other';
  await assert.rejects(h.service.checkpoint({ state: wrong, revisionOwner: makeOwner(), lastPersistedGeneration: 0 }), /RECOVERY_STATE_PROVENANCE_IDENTITY_MISMATCH/);
  assert.equal(h.store.size, 0);
});

test('checkpoint reports readback mismatch and discard removes the single journal', async () => {
  const h = harness();
  h.setReadback({ schema: 'corrupt' });
  const failed = await checkpoint(h.service);
  assert.equal(failed.checkpointed, false);
  assert.equal(failed.code, 'RECOVERY_JOURNAL_READBACK_MISMATCH');
  h.setReadback(undefined);
  const discarded = await h.service.discard({ mapId: 'map-recovery' });
  assert.equal(discarded.discarded, true);
  assert.equal((await h.service.inspect({ mapId: 'map-recovery', currentRevision: { epoch: 'epoch-a', revision: 7 } })).found, false);
});
