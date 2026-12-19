import test from 'node:test';
import assert from 'node:assert/strict';
import { createCombinedStateRevisionOwner } from '../core/combined-state-revision.mjs';
import { MapEditorCombinedStateHistory } from '../core/combined-state-history.mjs';

const initial = () => ({
  document: { id: 'map-history', version: 1, width: 2, height: 2, layers: [{ id: 'layer-a', cells: [null, null, null, null], objects: [] }] },
  terrainSemantics: null,
  hierarchyProvenance: { schema: 'vendrith.hierarchy-provenance', version: 1, mapId: 'map-history', entries: [] },
});
const owner = () => createCombinedStateRevisionOwner({ mapId: 'map-history', sessionId: 'session-history', epoch: 'epoch-history', revision: 3 });
const create = (options = {}) => MapEditorCombinedStateHistory.create({ initialState: initial(), revisionOwner: owner(), ...options });
const edited = (tileId) => {
  const state = initial();
  state.document.layers[0].cells[0] = { tileId };
  return state;
};

test('one history transaction captures document and all sidecars atomically', async () => {
  const history = await create();
  const result = await history.commit(edited('grass-a'));
  assert.equal(result.changed, true);
  assert.equal(history.currentState.document.layers[0].cells[0].tileId, 'grass-a');
  assert.deepEqual(history.currentState.hierarchyProvenance, initial().hierarchyProvenance);
  assert.equal(history.revisionOwner.localGeneration, 1);
  assert.equal(history.revisionOwner.authoritative.revision, 3);
});

test('provenance-only transition advances the same owner and is undoable with document state', async () => {
  const history = await create();
  const state = initial();
  state.hierarchyProvenance.entries.push({
    unit: { kind: 'object', objectId: 'object-1' }, ownership: 'manual', source: null,
    lastAppliedSourceRevision: null, tombstone: null,
  });
  await history.commit(state, { transition: 'provenance' });
  assert.equal(history.revisionOwner.localGeneration, 1);
  const undone = await history.undo();
  assert.equal(undone.state.hierarchyProvenance.entries.length, 0);
  assert.equal(history.revisionOwner.localGeneration, 2);
  assert.equal(history.revisionOwner.authoritative.revision, 3);
});

test('undo and redo restore whole snapshots while local generation remains monotonic', async () => {
  const history = await create();
  await history.commit(edited('grass-a'));
  await history.commit(edited('water-a'));
  const undo = await history.undo();
  assert.equal(undo.state.document.layers[0].cells[0].tileId, 'grass-a');
  assert.equal(undo.revisionOwner.localGeneration, 3);
  const redo = await history.redo();
  assert.equal(redo.state.document.layers[0].cells[0].tileId, 'water-a');
  assert.equal(redo.revisionOwner.localGeneration, 4);
  assert.equal(redo.revisionOwner.authoritative.revision, 3);
});

test('gesture stages many updates as one atomic history entry', async () => {
  const history = await create();
  await history.beginGesture('paint-stroke-1');
  await history.updateGesture('paint-stroke-1', edited('grass-a'));
  await history.updateGesture('paint-stroke-1', edited('grass-b'));
  assert.equal(history.revisionOwner.localGeneration, 0);
  await assert.rejects(history.undo(), /GESTURE_IN_PROGRESS/);
  const committed = await history.commitGesture('paint-stroke-1');
  assert.equal(committed.state.document.layers[0].cells[0].tileId, 'grass-b');
  assert.equal(history.revisionOwner.localGeneration, 1);
  assert.equal(history.exportHistory().entries.length, 2);
});

test('cancel gesture leaves canonical state and generation unchanged', async () => {
  const history = await create();
  await history.beginGesture('stroke-cancel');
  await history.updateGesture('stroke-cancel', edited('grass-a'));
  const cancelled = history.cancelGesture('stroke-cancel');
  assert.equal(cancelled.state.document.layers[0].cells[0], null);
  assert.equal(history.revisionOwner.localGeneration, 0);
  assert.equal(history.exportHistory().entries.length, 1);
});

test('invalid candidate never partially changes state or history', async () => {
  const history = await create({ validateState: async (state) => {
    if (state.document.width !== 2) throw new Error('DOCUMENT_INVALID');
  } });
  const invalid = edited('grass-a');
  invalid.document.width = 3;
  await assert.rejects(history.commit(invalid), /DOCUMENT_INVALID/);
  assert.equal(history.exportHistory().entries.length, 1);
  assert.equal(history.revisionOwner.localGeneration, 0);
});

test('cross-map and cross-provenance candidates are rejected', async () => {
  const history = await create();
  const wrongMap = edited('grass-a');
  wrongMap.document.id = 'map-other';
  await assert.rejects(history.commit(wrongMap), /HISTORY_MAP_IDENTITY_MISMATCH/);
  const wrongSidecar = edited('grass-a');
  wrongSidecar.hierarchyProvenance.mapId = 'map-other';
  await assert.rejects(history.commit(wrongSidecar), /HISTORY_PROVENANCE_IDENTITY_MISMATCH/);
});

test('new branch after undo truncates redo without creating a second timeline', async () => {
  const history = await create();
  await history.commit(edited('grass-a'));
  await history.commit(edited('water-a'));
  await history.undo();
  await history.commit(edited('dirt-a'));
  assert.equal(history.canRedo, false);
  assert.equal(history.exportHistory().entries.length, 3);
  assert.equal(history.currentState.document.layers[0].cells[0].tileId, 'dirt-a');
});

test('bounded history evicts oldest snapshots without rewinding local generation', async () => {
  const history = await create({ maxEntries: 2 });
  await history.commit(edited('grass-a'));
  await history.commit(edited('water-a'));
  assert.equal(history.exportHistory().entries.length, 2);
  assert.equal(history.canUndo, true);
  await history.undo();
  assert.equal(history.revisionOwner.localGeneration, 3);
  assert.equal(history.canUndo, false);
});

test('no-op commit does not create an entry or advance generation', async () => {
  const history = await create();
  const result = await history.commit(initial());
  assert.equal(result.changed, false);
  assert.equal(history.exportHistory().entries.length, 1);
  assert.equal(history.revisionOwner.localGeneration, 0);
});

test('history export preserves complete state and contains no durable local clock claim', async () => {
  const history = await create();
  await history.commit(edited('grass-a'));
  const exported = history.exportHistory();
  assert.equal(exported.schema, 'vendrith.combined-state-history');
  assert.equal(exported.entries[1].state.terrainSemantics, null);
  assert.equal(exported.entries[1].state.hierarchyProvenance.mapId, 'map-history');
  assert.equal('authoritativeRevision' in exported, false);
  assert.equal('epoch' in exported, false);
});


test('history accepts exactly one authoritative save revision without resetting local generation', async () => {
  const history = await create();
  await history.commit(edited('grass-a'));
  const before = history.revisionOwner;
  const persisted = Object.freeze({ ...before, authoritative: Object.freeze({ epoch: 'epoch-history', revision: 4 }) });
  history.acceptPersistenceRevision(persisted);
  assert.equal(history.revisionOwner.localGeneration, 1);
  assert.equal(history.revisionOwner.authoritative.revision, 4);
  assert.throws(() => history.acceptPersistenceRevision({ ...persisted, authoritative: { epoch: 'epoch-history', revision: 6 } }), /HISTORY_PERSISTENCE_REVISION_MISMATCH/);
  assert.throws(() => history.acceptPersistenceRevision({ ...persisted, localGeneration: 0 }), /HISTORY_PERSISTENCE_REVISION_MISMATCH/);
});

test('initial state is validated before history factory returns', async () => {
  await assert.rejects(create({ validateState: async () => { throw new Error('INITIAL_STATE_INVALID'); } }), /INITIAL_STATE_INVALID/);
});


test('history refuses circular, sparse, and non-finite state rather than losing data', async () => {
  const history = await create();
  const circular = edited('grass-a');
  circular.futureSidecar = circular;
  await assert.rejects(history.commit(circular), /HISTORY_STATE_CIRCULAR/);
  const nonFinite = edited('grass-a');
  nonFinite.futureSidecar = { amount: Number.NaN };
  await assert.rejects(history.commit(nonFinite), /HISTORY_STATE_NON_FINITE_NUMBER/);
  const sparse = edited('grass-a');
  sparse.futureSidecar = new Array(2);
  await assert.rejects(history.commit(sparse), /HISTORY_STATE_SPARSE_ARRAY/);
  assert.equal(history.revisionOwner.localGeneration, 0);
});


test('history restore validates and restores the complete timeline before adoption', async () => {
  const source = await create();
  await source.commit(edited('grass-a'));
  await source.commit(edited('water-a'));
  await source.undo();
  const serialized = source.exportHistory();
  const restored = await MapEditorCombinedStateHistory.restore({ serialized, revisionOwner: owner() });
  assert.equal(restored.currentState.document.layers[0].cells[0].tileId, 'grass-a');
  assert.equal(restored.canRedo, true);
  assert.equal(restored.revisionOwner.localGeneration, 0);
  assert.equal('generation' in serialized.entries[1], false);
  const redo = await restored.redo();
  assert.equal(redo.state.document.layers[0].cells[0].tileId, 'water-a');
  assert.equal(restored.revisionOwner.localGeneration, 1);
});

test('history restore rejects malformed or cross-session timelines without returning partial history', async () => {
  const source = await create();
  await source.commit(edited('grass-a'));
  const serialized = source.exportHistory();
  await assert.rejects(MapEditorCombinedStateHistory.restore({
    serialized: { ...serialized, sessionId: 'other-session' }, revisionOwner: owner(),
  }), /HISTORY_SESSION_IDENTITY_MISMATCH/);
  const malformed = structuredClone(serialized);
  malformed.entries[1].state.hierarchyProvenance.mapId = 'other-map';
  await assert.rejects(MapEditorCombinedStateHistory.restore({ serialized: malformed, revisionOwner: owner() }), /HISTORY_PROVENANCE_IDENTITY_MISMATCH/);
  assert.equal(source.currentState.document.id, 'map-history');
});
