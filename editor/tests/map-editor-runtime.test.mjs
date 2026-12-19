import test from 'node:test';
import assert from 'node:assert/strict';
import { createCombinedStateRevisionOwner } from '../core/combined-state-revision.mjs';
import { MapEditorRuntime } from '../core/map-editor-runtime.mjs';

const state = (tile = 'grass') => ({
  document: { id: 'runtime-map', version: 1, width: 1, height: 1, layers: [{ id: 'layer-1', cells: [{ tileId: tile }], objects: [] }] },
  hierarchyProvenance: { schema: 'vendrith.hierarchy-provenance', version: 1, mapId: 'runtime-map', entries: [] },
  terrainSemantics: null,
});
const owner = () => createCombinedStateRevisionOwner({ mapId: 'runtime-map', sessionId: 'session-1', epoch: 'epoch-1', revision: 4 });
function adapters() {
  const recovery = new Map();
  let snapshot = null;
  let revision = 4;
  const persistenceAdapter = {
    async commit(input) {
      snapshot = structuredClone(input.snapshot);
      revision += 1;
      return { ok: true, epoch: 'epoch-1', revision };
    },
    async read() {
      return snapshot ? { ok: true, snapshot: structuredClone(snapshot), epoch: 'epoch-1', revision } : { ok: false, code: 'EMPTY' };
    },
  };
  const recoveryAdapter = {
    async write({ mapId, journal }) { recovery.set(mapId, structuredClone(journal)); return { ok: true }; },
    async read({ mapId }) { return recovery.has(mapId) ? { ok: true, journal: structuredClone(recovery.get(mapId)) } : { ok: false, code: 'EMPTY' }; },
    async delete({ mapId }) { recovery.delete(mapId); return { ok: true }; },
  };
  return { persistenceAdapter, recoveryAdapter, setRemote(snapshotValue, rev = 12) { snapshot = structuredClone(snapshotValue); revision = rev; }, get recovery() { return recovery; } };
}
const validateState = async (candidate) => {
  if (!candidate?.document?.id) throw new Error('STATE_INVALID');
};
async function createRuntime({ initial = state(), store = adapters(), applied = [], sessionIds = ['session-2', 'session-3'] } = {}) {
  let index = 0;
  const runtime = await MapEditorRuntime.create({
    initialState: initial, revisionOwner: owner(), persistenceAdapter: store.persistenceAdapter,
    recoveryAdapter: store.recoveryAdapter, validateState,
    applyState: async (candidate, metadata) => { applied.push({ candidate: structuredClone(candidate), metadata }); },
    sessionIdFactory: () => sessionIds[index++] || `session-${index + 1}`,
  });
  return { runtime, store, applied };
}

test('one runtime coordinates commit, undo, redo and applies complete states', async () => {
  const h = await createRuntime();
  const changed = await h.runtime.commit(state('water'));
  assert.equal(changed.changed, true);
  assert.equal(h.runtime.revisionOwner.localGeneration, 1);
  assert.equal(h.applied.at(-1).metadata.reason, 'commit');
  await h.runtime.undo();
  assert.equal(h.runtime.currentState.document.layers[0].cells[0].tileId, 'grass');
  assert.equal(h.runtime.revisionOwner.localGeneration, 2);
  await h.runtime.redo();
  assert.equal(h.runtime.currentState.document.layers[0].cells[0].tileId, 'water');
  assert.equal(h.runtime.revisionOwner.localGeneration, 3);
});


test('layer ordering is one atomic command and undo/redo restores exact render order', async () => {
  const initial = {
    document: { id: 'runtime-map', version: 1, width: 1, height: 1, layers: [
      { id: 'ground', cells: [{ x: 0, y: 0, tileId: 'grass' }], objects: [{ opaque: 'keep-ground' }] },
      { id: 'details', cells: [{ x: 0, y: 0, tileId: 'water' }], objects: [{ opaque: 'keep-details' }] },
      { id: 'canopy', cells: [], objects: [{ opaque: 'keep-canopy' }] },
    ] },
    hierarchyProvenance: { schema: 'vendrith.hierarchy-provenance', version: 1, mapId: 'runtime-map', entries: [] },
    terrainSemantics: null,
  };
  const h = await createRuntime({ initial });
  const reordered = structuredClone(h.runtime.currentState);
  const [top] = reordered.document.layers.splice(2, 1);
  reordered.document.layers.splice(0, 0, top);
  const committed = await h.runtime.commit(reordered);
  assert.equal(committed.changed, true);
  assert.deepEqual(h.runtime.currentState.document.layers.map((layer) => layer.id), ['canopy', 'ground', 'details']);
  assert.deepEqual(h.runtime.currentState.document.layers.map((layer) => layer.objects[0].opaque),
    ['keep-canopy', 'keep-ground', 'keep-details']);
  assert.equal(h.runtime.revisionOwner.localGeneration, 1);

  await h.runtime.undo();
  assert.deepEqual(h.runtime.currentState.document.layers.map((layer) => layer.id), ['ground', 'details', 'canopy']);
  assert.deepEqual(h.runtime.currentState.document.layers.map((layer) => layer.objects[0].opaque),
    ['keep-ground', 'keep-details', 'keep-canopy']);
  assert.equal(h.runtime.revisionOwner.localGeneration, 2);

  await h.runtime.redo();
  assert.deepEqual(h.runtime.currentState.document.layers.map((layer) => layer.id), ['canopy', 'ground', 'details']);
  assert.deepEqual(h.runtime.currentState.document.layers.map((layer) => layer.objects[0].opaque),
    ['keep-canopy', 'keep-ground', 'keep-details']);
  assert.equal(h.runtime.revisionOwner.localGeneration, 3);
});

test('runtime coalesces gesture preview into one history commit and blocks save mid-gesture', async () => {
  const h = await createRuntime();
  await h.runtime.beginGesture('stroke-1');
  await h.runtime.updateGesture('stroke-1', state('dirt'));
  assert.equal(h.runtime.revisionOwner.localGeneration, 0);
  await assert.rejects(h.runtime.save(), /GESTURE_MUST_FINISH/);
  await h.runtime.commitGesture('stroke-1');
  assert.equal(h.runtime.revisionOwner.localGeneration, 1);
  assert.equal(h.runtime.currentState.document.layers[0].cells[0].tileId, 'dirt');
});

test('verified canonical Save advances the same history owner and checkpoint becomes clean', async () => {
  const h = await createRuntime();
  await h.runtime.commit(state('water'));
  const saved = await h.runtime.save({ mode: 'quick' });
  assert.equal(saved.accepted, true);
  assert.equal(saved.verified, true);
  assert.equal(h.runtime.revisionOwner.authoritative.revision, 5);
  assert.equal(h.runtime.lastPersistedGeneration, 1);
  const checkpoint = await h.runtime.checkpoint();
  assert.equal(checkpoint.checkpointed, true);
  assert.equal(checkpoint.status, 'clean');
});

test('runtime recovers a dirty checkpoint through the same history owner without revision rewind', async () => {
  const h = await createRuntime();
  await h.runtime.commit(state('dirt'));
  await h.runtime.checkpoint();
  await h.runtime.commit(state('water'));
  const recovered = await h.runtime.recover();
  assert.equal(recovered.recovered, true);
  assert.equal(h.runtime.currentState.document.layers[0].cells[0].tileId, 'dirt');
  assert.equal(h.runtime.revisionOwner.localGeneration, 2);
  assert.equal(h.runtime.revisionOwner.authoritative.revision, 4);
  assert.equal(h.applied.at(-1).metadata.reason, 'recovery');
});

test('canonical Load adopts a fresh session and exact authoritative revision atomically', async () => {
  const store = adapters();
  const snapshot = {
    schema: 'vandrith.map-document-v4', version: 4,
    document: state('stone').document,
    terrainSemanticsState: 'absent',
    hierarchyProvenanceState: 'present',
    hierarchyProvenance: state('stone').hierarchyProvenance,
    combinedStateRevision: { epoch: 'epoch-1', revision: 12 },
  };
  store.setRemote(snapshot, 12);
  const h = await createRuntime({ store });
  const loaded = await h.runtime.load({ mode: 'latest' });
  assert.equal(loaded.loaded, true);
  assert.equal(h.runtime.currentState.document.layers[0].cells[0].tileId, 'stone');
  assert.equal(h.runtime.revisionOwner.authoritative.revision, 12);
  assert.equal(h.runtime.revisionOwner.sessionId, 'session-2');
  assert.equal(h.runtime.revisionOwner.localGeneration, 0);
  assert.equal(h.applied.at(-1).metadata.reason, 'load');
});

test('runtime blocks editing during Load and never accepts a stale load replacement', async () => {
  let releaseRead;
  const store = adapters();
  store.persistenceAdapter.read = () => new Promise((resolve) => { releaseRead = () => resolve({ ok: true,
    snapshot: { schema: 'vandrith.map-document-v4', version: 4, document: state('stone').document,
      terrainSemanticsState: 'absent', hierarchyProvenanceState: 'present', hierarchyProvenance: state('stone').hierarchyProvenance,
      combinedStateRevision: { epoch: 'epoch-1', revision: 12 } }, epoch: 'epoch-1', revision: 12 }); });
  const h = await createRuntime({ store });
  const pending = h.runtime.load();
  await new Promise((resolve) => setImmediate(resolve));
  await assert.rejects(h.runtime.commit(state('water')), /RUNTIME_LOAD_IN_PROGRESS/);
  releaseRead();
  assert.equal((await pending).loaded, true);
});

test('recovery inspection and discard use one map-scoped journal', async () => {
  const h = await createRuntime();
  await h.runtime.commit(state('dirt'));
  await h.runtime.checkpoint();
  assert.equal((await h.runtime.inspectRecovery()).status, 'dirty');
  assert.equal((await h.runtime.discardRecovery()).discarded, true);
  assert.equal((await h.runtime.inspectRecovery()).found, false);
});
