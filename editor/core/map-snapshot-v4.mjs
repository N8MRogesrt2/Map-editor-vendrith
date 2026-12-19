import { parseHierarchyProvenanceSidecar } from './hierarchy-provenance-sidecar.mjs';
import { validateMapObjectCollections } from './map-object-contract.mjs';

export const MAP_SNAPSHOT_V4_SCHEMA = 'vandrith.map-document-v4';
export const MAP_SNAPSHOT_V4_VERSION = 4;

const isRecord = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);
const nonEmpty = (value) => typeof value === 'string' && value.trim().length > 0;
const hasOwn = (value, key) => Object.prototype.hasOwnProperty.call(value, key);

function assertJsonValue(value, seen = new Set()) {
  if (value === null || typeof value === 'string' || typeof value === 'boolean') return;
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new Error('SNAPSHOT_NON_FINITE_NUMBER');
    return;
  }
  if (typeof value !== 'object') throw new Error('SNAPSHOT_NON_JSON_VALUE');
  if (seen.has(value)) throw new Error('SNAPSHOT_CIRCULAR_VALUE');
  seen.add(value);
  if (Array.isArray(value)) {
    for (const item of value) assertJsonValue(item, seen);
  } else {
    const proto = Object.getPrototypeOf(value);
    if (proto !== Object.prototype && proto !== null) throw new Error('SNAPSHOT_NON_PLAIN_OBJECT');
    for (const key of Object.keys(value)) {
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') throw new Error('SNAPSHOT_UNSAFE_KEY');
      assertJsonValue(value[key], seen);
    }
  }
  seen.delete(value);
}

function stableJson(value) {
  if (Array.isArray(value)) return `[${value.map(stableJson).join(',')}]`;
  if (isRecord(value)) {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableJson(value[key])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}

function validateDocument(document, expectedMapId) {
  if (!isRecord(document) || !nonEmpty(document.id)) throw new Error('SNAPSHOT_DOCUMENT_INVALID');
  if (document.id !== expectedMapId) throw new Error('SNAPSHOT_MAP_IDENTITY_MISMATCH');
  if (hasOwn(document, 'version') && document.version !== 1) throw new Error('SNAPSHOT_DOCUMENT_VERSION_UNSUPPORTED');
  assertJsonValue(document);
  validateMapObjectCollections(document);
  return document;
}

const TERRAIN_SCHEMA = 'vandrith.terrain-semantics';
const TERRAIN_FEATURES = new Set(['shoreline', 'river', 'lake', 'waterfall', 'ocean_sea', 'none']);
const TERRAIN_DEPTHS = new Set(['shallow', 'medium', 'deep', 'unknown']);
const TERRAIN_CURRENTS = new Set(['calm', 'moderate', 'strong', 'unknown']);
const TERRAIN_FLAGS = new Set(['shallowWalkable', 'bridge', 'crossingPoint']);

export function validateTerrainSemanticsSidecar(input, document) {
  if (!isRecord(input) || Object.keys(input).some((key) => !['schema', 'version', 'cells'].includes(key)) ||
      input.schema !== TERRAIN_SCHEMA || input.version !== 1 || !Array.isArray(input.cells)) {
    throw new Error('TERRAIN_SEMANTICS_ENVELOPE_INVALID');
  }
  if (!Number.isSafeInteger(document.width) || !Number.isSafeInteger(document.height) ||
      document.width < 1 || document.height < 1) throw new Error('TERRAIN_DOCUMENT_DIMENSIONS_INVALID');
  const seen = new Set();
  const cells = input.cells.map((cell) => {
    if (!isRecord(cell) || Object.keys(cell).some((key) => !['x', 'y', 'surface', 'feature', 'depth', 'current', 'flags'].includes(key)) ||
        !Number.isSafeInteger(cell.x) || !Number.isSafeInteger(cell.y) ||
        cell.x < 0 || cell.y < 0 || cell.x >= document.width || cell.y >= document.height ||
        !['land', 'water'].includes(cell.surface)) throw new Error('TERRAIN_SEMANTICS_CELL_INVALID');
    const key = `${cell.x},${cell.y}`;
    if (seen.has(key)) throw new Error('TERRAIN_SEMANTICS_DUPLICATE_CELL');
    seen.add(key);
    if (hasOwn(cell, 'feature') && !TERRAIN_FEATURES.has(cell.feature)) throw new Error('TERRAIN_SEMANTICS_FEATURE_INVALID');
    if (hasOwn(cell, 'depth') && !TERRAIN_DEPTHS.has(cell.depth)) throw new Error('TERRAIN_SEMANTICS_DEPTH_INVALID');
    if (hasOwn(cell, 'current') && !TERRAIN_CURRENTS.has(cell.current)) throw new Error('TERRAIN_SEMANTICS_CURRENT_INVALID');
    if (hasOwn(cell, 'flags')) {
      if (!isRecord(cell.flags) || Object.keys(cell.flags).some((key) => !TERRAIN_FLAGS.has(key)) ||
          Object.values(cell.flags).some((value) => typeof value !== 'boolean')) {
        throw new Error('TERRAIN_SEMANTICS_FLAGS_INVALID');
      }
    }
    return { ...cell, ...(cell.flags ? { flags: { ...cell.flags } } : {}) };
  });
  return Object.freeze({ schema: TERRAIN_SCHEMA, version: 1, cells: Object.freeze(cells) });
}

function validateRevision(revision) {
  if (revision === null) return null;
  if (!isRecord(revision) || Object.keys(revision).sort().join(',') !== 'epoch,revision' ||
      !nonEmpty(revision.epoch) || !Number.isSafeInteger(revision.revision) || revision.revision < 0) {
    throw new Error('SNAPSHOT_COMBINED_REVISION_INVALID');
  }
  return { epoch: revision.epoch, revision: revision.revision };
}

function validateSnapshotV4(input, { mapId, validateTerrainSemantics = validateTerrainSemanticsSidecar }) {
  const allowed = [
    'schema', 'version', 'document', 'terrainSemanticsState', 'terrainSemantics',
    'hierarchyProvenanceState', 'hierarchyProvenance', 'combinedStateRevision',
  ];
  if (!isRecord(input) || Object.keys(input).some((key) => !allowed.includes(key))) {
    throw new Error('SNAPSHOT_V4_ENVELOPE_INVALID');
  }
  if (input.schema !== MAP_SNAPSHOT_V4_SCHEMA || input.version !== MAP_SNAPSHOT_V4_VERSION) {
    throw new Error('SNAPSHOT_VERSION_UNSUPPORTED');
  }
  validateDocument(input.document, mapId);

  if (!['absent', 'present'].includes(input.terrainSemanticsState)) throw new Error('SNAPSHOT_TERRAIN_STATE_INVALID');
  if (input.terrainSemanticsState === 'absent') {
    if (hasOwn(input, 'terrainSemantics')) throw new Error('SNAPSHOT_TERRAIN_ABSENCE_MISMATCH');
  } else {
    if (!hasOwn(input, 'terrainSemantics') || input.terrainSemantics === null) throw new Error('SNAPSHOT_TERRAIN_PAYLOAD_MISSING');
    assertJsonValue(input.terrainSemantics);
    validateTerrainSemantics(input.terrainSemantics, input.document);
  }

  if (!['unknown', 'present'].includes(input.hierarchyProvenanceState)) throw new Error('SNAPSHOT_PROVENANCE_STATE_INVALID');
  if (input.hierarchyProvenanceState === 'unknown') {
    if (hasOwn(input, 'hierarchyProvenance')) throw new Error('SNAPSHOT_PROVENANCE_UNKNOWN_MISMATCH');
  } else {
    if (!hasOwn(input, 'hierarchyProvenance')) throw new Error('SNAPSHOT_PROVENANCE_PAYLOAD_MISSING');
    parseHierarchyProvenanceSidecar(input.hierarchyProvenance, input.document);
  }

  return Object.freeze({
    schema: MAP_SNAPSHOT_V4_SCHEMA,
    version: MAP_SNAPSHOT_V4_VERSION,
    document: input.document,
    terrainSemanticsState: input.terrainSemanticsState,
    ...(input.terrainSemanticsState === 'present' ? { terrainSemantics: input.terrainSemantics } : {}),
    hierarchyProvenanceState: input.hierarchyProvenanceState,
    ...(input.hierarchyProvenanceState === 'present' ? {
      hierarchyProvenance: parseHierarchyProvenanceSidecar(input.hierarchyProvenance, input.document),
    } : {}),
    combinedStateRevision: validateRevision(input.combinedStateRevision),
  });
}

/** Deterministic canonical serializer for the Option B v4 snapshot lineage. */
export function serializeMapSnapshotV4(state, { epoch, revision } = {}, options = {}) {
  if (!isRecord(state) || !isRecord(state.document)) throw new Error('SNAPSHOT_STATE_INVALID');
  const mapId = state.document.id;
  const terrainSemanticsState = state.terrainSemantics === undefined || state.terrainSemantics === null ? 'absent' : 'present';
  const hierarchyProvenanceState = state.hierarchyProvenance === undefined || state.hierarchyProvenance === null ? 'unknown' : 'present';
  const candidate = {
    schema: MAP_SNAPSHOT_V4_SCHEMA,
    version: MAP_SNAPSHOT_V4_VERSION,
    document: state.document,
    terrainSemanticsState,
    ...(terrainSemanticsState === 'present' ? { terrainSemantics: state.terrainSemantics } : {}),
    hierarchyProvenanceState,
    ...(hierarchyProvenanceState === 'present' ? { hierarchyProvenance: state.hierarchyProvenance } : {}),
    combinedStateRevision: validateRevision(epoch === undefined && revision === undefined ? null : { epoch, revision }),
  };
  const validated = validateSnapshotV4(candidate, { mapId, validateTerrainSemantics: options.validateTerrainSemantics ?? validateTerrainSemanticsSidecar });
  assertJsonValue(validated);
  return JSON.parse(stableJson(validated));
}

function validateLegacyEnvelope(input, schema, version, allowedKeys) {
  if (!isRecord(input) || input.schema !== schema || input.version !== version ||
      Object.keys(input).some((key) => !allowedKeys.includes(key))) {
    throw new Error('LEGACY_SNAPSHOT_ENVELOPE_INVALID');
  }
  if (!isRecord(input.document) || !nonEmpty(input.document.id)) throw new Error('SNAPSHOT_DOCUMENT_INVALID');
}

export function migrateV1ToV4(input, options = {}) {
  validateLegacyEnvelope(input, 'vandrith.map-document', 1, ['schema', 'version', 'document']);
  return serializeMapSnapshotV4({ document: input.document }, {}, options);
}

export function migrateV2ToV4(input, options = {}) {
  validateLegacyEnvelope(input, 'vandrith.map-document-v2', 2, ['schema', 'version', 'document', 'terrainSemantics']);
  if (!hasOwn(input, 'terrainSemantics') || input.terrainSemantics === null) throw new Error('LEGACY_TERRAIN_PAYLOAD_MISSING');
  return serializeMapSnapshotV4({ document: input.document, terrainSemantics: input.terrainSemantics }, {}, options);
}

export function migrateV3ToV4(input, options = {}) {
  validateLegacyEnvelope(input, 'vandrith.map-document-v3', 3, ['schema', 'version', 'document', 'terrainSemantics', 'hierarchyProvenance']);
  if (!hasOwn(input, 'terrainSemantics') || input.terrainSemantics === null ||
      !hasOwn(input, 'hierarchyProvenance')) throw new Error('LEGACY_V3_SIDECAR_MISSING');
  return serializeMapSnapshotV4({
    document: input.document,
    terrainSemantics: input.terrainSemantics,
    hierarchyProvenance: input.hierarchyProvenance,
  }, {}, options);
}

/** Parse v1-v4 without fabricating missing sidecars or a server revision. */
export function parseMapSnapshot(input, { mapId, validateTerrainSemantics = validateTerrainSemanticsSidecar } = {}) {
  if (!nonEmpty(mapId)) throw new TypeError('mapId is required');
  if (!isRecord(input)) throw new Error('SNAPSHOT_INPUT_INVALID');
  if (input.version === 4 && input.schema === MAP_SNAPSHOT_V4_SCHEMA) {
    return { formatVersion: 4, state: validateSnapshotV4(input, { mapId, validateTerrainSemantics }) };
  }
  let upgraded;
  if (input.version === 1 && input.schema === 'vandrith.map-document') upgraded = migrateV1ToV4(input, { validateTerrainSemantics });
  else if (input.version === 2 && input.schema === 'vandrith.map-document-v2') upgraded = migrateV2ToV4(input, { validateTerrainSemantics });
  else if (input.version === 3 && input.schema === 'vandrith.map-document-v3') upgraded = migrateV3ToV4(input, { validateTerrainSemantics });
  else throw new Error('SNAPSHOT_VERSION_UNSUPPORTED');
  return { formatVersion: input.version, state: validateSnapshotV4(upgraded, { mapId, validateTerrainSemantics }) };
}
