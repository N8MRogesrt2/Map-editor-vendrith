import test from 'node:test';
import assert from 'node:assert/strict';
import { MapEditorPersistenceService } from '../core/persistence-service.mjs';
import { createCombinedStateRevisionOwner } from '../core/combined-state-revision.mjs';
import { MapEditorCombinedStateHistory } from '../core/combined-state-history.mjs';

const state = {
  document: { id: 'map-v4', version: 1, width: 1, height: 1, layers: [] },
  hierarchyProvenance: { schema: 'vendrith.hierarchy-provenance', version: 1, mapId: 'map-v4', entries: [] },
};

test('canonical persistence defaults serialize and load Snapshot v4 with one combined revision', async () => {
  let stored;
  let replaced;
  const adapter = {
    async commit(input) {
      stored = input.snapshot;
      return { ok: true, epoch: 'epoch-v4', revision: 5 };
    },
    async read() {
      return { ok: true, snapshot: stored, epoch: 'epoch-v4', revision: 5 };
    },
  };
  const service = new MapEditorPersistenceService({
    adapter,
    validateState: async (candidate) => { assert.equal(candidate.document.id, 'map-v4'); },
    replaceState: async (candidate) => { replaced = candidate; },
  });
  const revisionOwner = createCombinedStateRevisionOwner({
    mapId: 'map-v4', sessionId: 'session-v4', epoch: 'epoch-v4', revision: 4,
  });
  const saved = await service.save({ mode: 'quick', state, revisionOwner });
  assert.equal(saved.accepted, true);
  assert.equal(saved.verified, true);
  assert.equal(stored.schema, 'vandrith.map-document-v4');
  assert.deepEqual(stored.combinedStateRevision, { epoch: 'epoch-v4', revision: 5 });
  const loaded = await service.load({ mode: 'latest', mapId: 'map-v4' });
  assert.equal(loaded.loaded, true);
  assert.equal(replaced.document.id, 'map-v4');
  assert.equal(replaced.hierarchyProvenance.entries.length, 0);
});

test('canonical load refuses legacy snapshot adoption without a combined revision', async () => {
  let replaced = false;
  const legacy = { schema: 'vandrith.map-document', version: 1, document: state.document };
  const service = new MapEditorPersistenceService({
    adapter: {
      async commit() { throw new Error('not used'); },
      async read() { return { ok: true, snapshot: legacy, epoch: 'document-epoch', revision: 2 }; },
    },
    validateState: async () => {},
    replaceState: async () => { replaced = true; },
  });
  const result = await service.load({ mode: 'latest', mapId: 'map-v4' });
  assert.equal(result.loaded, false);
  assert.equal(result.readOnly, true);
  assert.equal(result.code, 'LEGACY_COMBINED_REVISION_UNASSIGNED');
  assert.equal(replaced, false);
});

test('canonical load rejects envelope and adapter revision disagreement', async () => {
  const snapshot = {
    schema: 'vandrith.map-document-v4',
    version: 4,
    document: state.document,
    terrainSemanticsState: 'absent',
    hierarchyProvenanceState: 'present',
    hierarchyProvenance: state.hierarchyProvenance,
    combinedStateRevision: { epoch: 'epoch-a', revision: 8 },
  };
  let replaced = false;
  const service = new MapEditorPersistenceService({
    adapter: {
      async commit() { throw new Error('not used'); },
      async read() { return { ok: true, snapshot, epoch: 'epoch-a', revision: 9 }; },
    },
    validateState: async () => {},
    replaceState: async () => { replaced = true; },
  });
  const result = await service.load({ mode: 'latest', mapId: 'map-v4' });
  assert.equal(result.loaded, false);
  assert.equal(result.code, 'COMBINED_STATE_REVISION_MISMATCH');
  assert.equal(replaced, false);
});


test('one history owner flows through canonical Save and accepts the returned authoritative revision', async () => {
  const history = await MapEditorCombinedStateHistory.create({
    initialState: state,
    revisionOwner: createCombinedStateRevisionOwner({ mapId: 'map-v4', sessionId: 'session-v4', epoch: 'epoch-v4', revision: 4 }),
  });
  let stored;
  const service = new MapEditorPersistenceService({
    adapter: {
      async commit(input) {
        stored = input.snapshot;
        return { ok: true, epoch: 'epoch-v4', revision: 5 };
      },
      async read() { return { ok: true, snapshot: stored, epoch: 'epoch-v4', revision: 5 }; },
    },
    validateState: async () => {},
    replaceState: async () => {},
  });
  const saved = await service.save({ mode: 'quick', state: history.currentState, revisionOwner: history.revisionOwner });
  assert.equal(saved.accepted, true);
  assert.equal(saved.verified, true);
  history.acceptPersistenceRevision(saved.owner);
  assert.equal(history.revisionOwner.authoritative.revision, 5);
  assert.equal(history.revisionOwner.localGeneration, 0);
});
