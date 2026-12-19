import test from 'node:test';
import assert from 'node:assert/strict';
import { MapEditorPersistenceService } from '../core/persistence-service.mjs';
import { createCombinedStateRevisionOwner, createSaveAttempt, advanceCombinedStateGeneration } from '../core/combined-state-revision.mjs';

const state = { document: { id: 'map-a', mapType: 'world', width: 1, height: 1, layers: [] }, terrainSemantics: null, hierarchyProvenance: { schema: 'vendrith.hierarchy-provenance', version: 1, mapId: 'map-a', entries: [] } };
const owner = () => createCombinedStateRevisionOwner({ mapId: 'map-a', sessionId: 'session-a', epoch: 'epoch-a', revision: 0 });

function fixture({ failRead = false, failDeserialize = false } = {}) {
  let persisted = null;
  let replaced = null;
  const adapter = {
    async commit(input) {
      persisted = input.snapshot;
      return { ok: true, epoch: 'epoch-a', revision: 1 };
    },
    async read() {
      return failRead ? { ok: false, code: 'READ_FAILED' } : { ok: true, snapshot: persisted, epoch: 'epoch-a', revision: 1 };
    },
  };
  const service = new MapEditorPersistenceService({
    adapter,
    validateState: async (value) => { if (!value?.document?.id) throw new Error('INVALID_STATE'); },
    serialize: async (value) => JSON.parse(JSON.stringify(value)),
    deserialize: async (value, mapId) => {
      if (failDeserialize) throw new Error('DESERIALIZE_FAILED');
      if (value.document.id !== mapId) throw new Error('IDENTITY_MISMATCH');
      return value;
    },
    replaceState: async (value) => { replaced = value; },
  });
  return { service, getReplaced: () => replaced };
}

test('single save entry supports Quick Save mode and verifies authoritative read-back', async () => {
  const f = fixture();
  const result = await f.service.save({ mode: 'quick', state, revisionOwner: owner() });
  assert.equal(result.accepted, true);
  assert.equal(result.verified, true);
});

test('single save entry supports Save Slot mode with bounded slot number', async () => {
  const f = fixture();
  const result = await f.service.save({ mode: 'slot', slotNumber: 12, state, revisionOwner: owner() });
  assert.equal(result.accepted, true);
  await assert.rejects(() => f.service.save({ mode: 'slot', slotNumber: 13, state, revisionOwner: owner() }), /INVALID_SLOT/);
});

test('read-back failure never reports a verified save', async () => {
  const f = fixture({ failRead: true });
  const result = await f.service.save({ mode: 'quick', state, revisionOwner: owner() });
  assert.equal(result.accepted, false);
  assert.equal(result.code, 'AUTHORITATIVE_READBACK_MISMATCH');
});

test('single load entry supports latest and replaces only after validation', async () => {
  const f = fixture();
  await f.service.save({ mode: 'quick', state, revisionOwner: owner() });
  const loaded = await f.service.load({ mode: 'latest', mapId: 'map-a' });
  assert.equal(loaded.loaded, true);
  assert.equal(f.getReplaced().document.id, 'map-a');
});

test('failed load leaves mounted editor untouched', async () => {
  const f = fixture({ failDeserialize: true });
  await f.service.save({ mode: 'quick', state, revisionOwner: owner() });
  await assert.rejects(() => f.service.load({ mode: 'latest', mapId: 'map-a' }), /DESERIALIZE_FAILED/);
  assert.equal(f.getReplaced(), null);
});

test('invalid mode and slot requests are rejected rather than forking APIs', async () => {
  const f = fixture();
  await assert.rejects(() => f.service.save({ mode: 'quick', slotNumber: 1, state, revisionOwner: owner() }), /QUICK_SAVE_MUST_NOT_SPECIFY_SLOT/);
  await assert.rejects(() => f.service.load({ mode: 'slot', slotNumber: 0, mapId: 'map-a' }), /INVALID_SLOT/);
});

test('stale generation is checked before commit and cannot be marked saved', async () => {
  const f = fixture();
  const nextOwner = advanceCombinedStateGeneration(owner(), 'command');
  let committed = false;
  const adapter = {
    async commit() { committed = true; return { ok: true, epoch: 'epoch-a', revision: 1 }; },
    async read() { return { ok: true, snapshot: state }; },
  };
  const service = new MapEditorPersistenceService({
    adapter,
    validateState: async () => {},
    serialize: async (value) => value,
    deserialize: async (value) => value,
    replaceState: async () => {},
  });
  const result = await service.save({ mode: 'quick', state, revisionOwner: owner(), isCurrent: () => nextOwner.localGeneration === 0 });
  assert.equal(result.code, 'STALE_SAVE_ATTEMPT');
  assert.equal(committed, false);
});

test('save rejects a document or sidecar belonging to another map', async () => {
  const f = fixture();
  const wrongMap = { ...state, document: { ...state.document, id: 'map-b' } };
  await assert.rejects(() => f.service.save({ mode: 'quick', state: wrongMap, revisionOwner: owner() }), /MAP_DOCUMENT_IDENTITY_MISMATCH/);
  const wrongSidecar = { ...state, hierarchyProvenance: { ...state.hierarchyProvenance, mapId: 'map-b' } };
  await assert.rejects(() => f.service.save({ mode: 'quick', state: wrongSidecar, revisionOwner: owner() }), /HIERARCHY_PROVENANCE_IDENTITY_MISMATCH/);
});

test('load slot uses the canonical load entry point', async () => {
  let replaced = null;
  const service = new MapEditorPersistenceService({
    adapter: { async commit() { throw new Error('not used'); }, async read(input) { assert.equal(input.mode, 'slot'); assert.equal(input.slotNumber, 2); return { ok: true, snapshot: state, epoch: 'epoch-a', revision: 1 }; } },
    validateState: async () => {}, serialize: async (v) => v,
    deserialize: async (v) => v, replaceState: async (v) => { replaced = v; },
  });
  const result = await service.load({ mode: 'slot', slotNumber: 2, mapId: 'map-a' });
  assert.equal(result.loaded, true);
  assert.equal(replaced.document.id, 'map-a');
});
