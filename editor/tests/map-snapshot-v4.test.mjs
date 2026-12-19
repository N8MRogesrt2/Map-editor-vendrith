import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAP_SNAPSHOT_V4_SCHEMA,
  serializeMapSnapshotV4,
  parseMapSnapshot,
  migrateV1ToV4,
  migrateV2ToV4,
  migrateV3ToV4,
} from '../core/map-snapshot-v4.mjs';

const document = { id: 'map-a', version: 1, mapType: 'world', width: 1, height: 1, layers: [] };
const provenance = { schema: 'vendrith.hierarchy-provenance', version: 1, mapId: 'map-a', entries: [] };
const terrain = { schema: 'vandrith.terrain-semantics', version: 1, cells: [] };

test('v1 migrates to v4 without fabricating terrain, provenance, or combined revision', () => {
  const result = parseMapSnapshot({ schema: 'vandrith.map-document', version: 1, document }, { mapId: 'map-a' });
  assert.equal(result.formatVersion, 1);
  assert.equal(result.state.schema, MAP_SNAPSHOT_V4_SCHEMA);
  assert.equal(result.state.terrainSemanticsState, 'absent');
  assert.equal(result.state.hierarchyProvenanceState, 'unknown');
  assert.equal(result.state.combinedStateRevision, null);
  assert.equal('terrainSemantics' in result.state, false);
  assert.equal('hierarchyProvenance' in result.state, false);
});

test('v2 migration preserves terrain semantics and leaves provenance unknown', () => {
  const result = migrateV2ToV4({ schema: 'vandrith.map-document-v2', version: 2, document, terrainSemantics: terrain });
  assert.equal(result.terrainSemanticsState, 'present');
  assert.deepEqual(result.terrainSemantics, terrain);
  assert.equal(result.hierarchyProvenanceState, 'unknown');
});

test('v3 migration preserves validated hierarchy provenance and terrain', () => {
  const result = migrateV3ToV4({
    schema: 'vandrith.map-document-v3', version: 3, document,
    terrainSemantics: terrain, hierarchyProvenance: provenance,
  });
  assert.equal(result.hierarchyProvenanceState, 'present');
  assert.deepEqual(result.hierarchyProvenance, provenance);
  assert.deepEqual(result.terrainSemantics, terrain);
});

test('v3 malformed provenance rejects the entire migration', () => {
  assert.throws(() => migrateV3ToV4({
    schema: 'vandrith.map-document-v3', version: 3, document,
    terrainSemantics: terrain,
    hierarchyProvenance: { ...provenance, mapId: 'map-b' },
  }), /PROVENANCE_MAP_IDENTITY_MISMATCH/);
});

test('v4 serialization is deterministic regardless of object key insertion order', () => {
  const left = { document, terrainSemantics: { schema: 'vandrith.terrain-semantics', version: 1, cells: [{ x: 0, y: 0, surface: 'land', flags: { bridge: true, shallowWalkable: false } }] }, hierarchyProvenance: provenance };
  const right = {
    hierarchyProvenance: provenance,
    terrainSemantics: { cells: [{ surface: 'land', y: 0, flags: { shallowWalkable: false, bridge: true }, x: 0 }], version: 1, schema: 'vandrith.terrain-semantics' },
    document,
  };
  const revision = { epoch: 'epoch-a', revision: 7 };
  assert.deepEqual(serializeMapSnapshotV4(left, revision), serializeMapSnapshotV4(right, revision));
});

test('v4 requires a valid combined revision pair or explicit null', () => {
  const valid = serializeMapSnapshotV4({ document }, {});
  assert.equal(valid.combinedStateRevision, null);
  assert.throws(() => serializeMapSnapshotV4({ document }, { epoch: 'epoch-a' }), /SNAPSHOT_COMBINED_REVISION_INVALID/);
  assert.throws(() => serializeMapSnapshotV4({ document }, { epoch: '', revision: 0 }), /SNAPSHOT_COMBINED_REVISION_INVALID/);
});

test('v4 rejects map identity mismatch', () => {
  const snapshot = serializeMapSnapshotV4({ document });
  assert.throws(() => parseMapSnapshot(snapshot, { mapId: 'map-b' }), /SNAPSHOT_MAP_IDENTITY_MISMATCH/);
});

test('v4 rejects a sidecar payload whose state marker says absent or unknown', () => {
  const snapshot = serializeMapSnapshotV4({ document });
  assert.throws(() => parseMapSnapshot({ ...snapshot, terrainSemantics: terrain }, { mapId: 'map-a' }), /SNAPSHOT_TERRAIN_ABSENCE_MISMATCH/);
  assert.throws(() => parseMapSnapshot({ ...snapshot, hierarchyProvenance: provenance }, { mapId: 'map-a' }), /SNAPSHOT_PROVENANCE_UNKNOWN_MISMATCH/);
});

test('v4 rejects missing payloads for present sidecars', () => {
  const snapshot = serializeMapSnapshotV4({ document });
  assert.throws(() => parseMapSnapshot({ ...snapshot, terrainSemanticsState: 'present' }, { mapId: 'map-a' }), /SNAPSHOT_TERRAIN_PAYLOAD_MISSING/);
  assert.throws(() => parseMapSnapshot({ ...snapshot, hierarchyProvenanceState: 'present' }, { mapId: 'map-a' }), /SNAPSHOT_PROVENANCE_PAYLOAD_MISSING/);
});

test('v4 rejects unknown top-level fields and unsupported versions', () => {
  const snapshot = serializeMapSnapshotV4({ document });
  assert.throws(() => parseMapSnapshot({ ...snapshot, mystery: true }, { mapId: 'map-a' }), /SNAPSHOT_V4_ENVELOPE_INVALID/);
  assert.throws(() => parseMapSnapshot({ ...snapshot, version: 5 }, { mapId: 'map-a' }), /SNAPSHOT_VERSION_UNSUPPORTED/);
});

test('legacy parsers reject unsupported keys rather than silently dropping them', () => {
  assert.throws(() => migrateV1ToV4({ schema: 'vandrith.map-document', version: 1, document, hierarchyProvenance: provenance }), /LEGACY_SNAPSHOT_ENVELOPE_INVALID/);
  assert.throws(() => migrateV2ToV4({ schema: 'vandrith.map-document-v2', version: 2, document, terrainSemantics: terrain, hierarchyProvenance: provenance }), /LEGACY_SNAPSHOT_ENVELOPE_INVALID/);
});

test('terrain validator failure blocks complete snapshot adoption', () => {
  const snapshot = migrateV2ToV4({ schema: 'vandrith.map-document-v2', version: 2, document, terrainSemantics: terrain });
  assert.throws(() => parseMapSnapshot(snapshot, {
    mapId: 'map-a',
    validateTerrainSemantics: () => { throw new Error('TERRAIN_INVALID'); },
  }), /TERRAIN_INVALID/);
});

test('snapshot rejects non-JSON and non-finite document values', () => {
  assert.throws(() => serializeMapSnapshotV4({ document: { ...document, invalid: Number.NaN } }), /SNAPSHOT_NON_FINITE_NUMBER/);
  const circular = { ...document };
  circular.self = circular;
  assert.throws(() => serializeMapSnapshotV4({ document: circular }), /SNAPSHOT_CIRCULAR_VALUE/);
});

test('v1 migration does not invent a remote revision from document version', () => {
  const snapshot = migrateV1ToV4({ schema: 'vandrith.map-document', version: 1, document });
  assert.equal(snapshot.combinedStateRevision, null);
});
