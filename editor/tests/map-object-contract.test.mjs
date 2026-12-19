import test from 'node:test';
import assert from 'node:assert/strict';
import { validateMapObjectCollections } from '../core/map-object-contract.mjs';
import { serializeMapSnapshotV4, parseMapSnapshot } from '../core/map-snapshot-v4.mjs';

const baseDocument = (layers) => ({ id: 'map-a', version: 1, width: 8, height: 6, layers });
const snapshot = (document) => serializeMapSnapshotV4({ document });

test('accepts typed objects inside their owning layer and preserves opaque type payloads', () => {
  const document = baseDocument([{ id: 'props', cells: [], objects: [
    { id: 'oak-1', type: 'flora.tree.oak', speciesData: { canopy: 'broad', custom: [1, true, null] } },
    { id: 'house-1', type: 'structure.house.unknown-to-editor', futurePayload: { schema: 9, flags: ['a', 'b'] } },
  ] }]);
  assert.equal(validateMapObjectCollections(document), document);
  const parsed = parseMapSnapshot(snapshot(document), { mapId: 'map-a' });
  assert.deepEqual(parsed.state.document, document);
});

test('rejects missing or blank object identity and type', () => {
  for (const object of [{ type: 'flora.tree' }, { id: 'oak-1' }, { id: ' ', type: 'flora.tree' }, { id: 'oak-1', type: '  ' }]) {
    assert.throws(() => snapshot(baseDocument([{ id: 'props', objects: [object] }])), /MAP_OBJECT_(ID|TYPE)_INVALID/);
  }
});

test('rejects duplicate object ids across different layers', () => {
  const document = baseDocument([
    { id: 'props-a', objects: [{ id: 'shared-id', type: 'flora.tree' }] },
    { id: 'props-b', objects: [{ id: 'shared-id', type: 'structure.house' }] },
  ]);
  assert.throws(() => snapshot(document), /MAP_OBJECT_ID_DUPLICATE/);
});

test('rejects malformed object collections and non-record entries', () => {
  assert.throws(() => snapshot(baseDocument([{ id: 'props', objects: {} }])), /MAP_OBJECT_COLLECTION_INVALID/);
  assert.throws(() => snapshot(baseDocument([{ id: 'props', objects: ['oak'] }])), /MAP_OBJECT_RECORD_INVALID/);
  assert.throws(() => snapshot(baseDocument([null])), /MAP_OBJECT_LAYER_INVALID/);
});

test('accepts legacy layers with no objects property as empty object collections', () => {
  const document = baseDocument([{ id: 'legacy-ground', cells: [] }]);
  assert.deepEqual(parseMapSnapshot(snapshot(document), { mapId: 'map-a' }).state.document, document);
});

test('does not invent layer collections for documents that omit layers', () => {
  const document = { id: 'map-a', version: 1, width: 8, height: 6 };
  assert.equal(validateMapObjectCollections(document), document);
});
