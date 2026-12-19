export const HIERARCHY_PROVENANCE_SCHEMA = 'vendrith.hierarchy-provenance';
export const HIERARCHY_PROVENANCE_VERSION = 1;
export const HIERARCHY_PROVENANCE_MAX_ENTRIES = 100_000;

const isRecord = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);
const nonEmpty = (value) => typeof value === 'string' && value.trim().length > 0;
const validRevision = (value) => Number.isSafeInteger(value) && value >= 0;

function parseUnit(value) {
  if (!isRecord(value)) throw new Error('PROVENANCE_UNIT_INVALID');
  if (value.kind === 'cell') {
    if (Object.keys(value).some((key) => !['kind', 'layerId', 'x', 'y'].includes(key)) ||
        !nonEmpty(value.layerId) || !Number.isSafeInteger(value.x) || !Number.isSafeInteger(value.y) || value.x < 0 || value.y < 0) {
      throw new Error('PROVENANCE_CELL_IDENTITY_INVALID');
    }
    return { kind: 'cell', layerId: value.layerId, x: value.x, y: value.y };
  }
  if (value.kind === 'object') {
    if (Object.keys(value).some((key) => !['kind', 'objectId'].includes(key)) || !nonEmpty(value.objectId)) {
      throw new Error('PROVENANCE_OBJECT_IDENTITY_INVALID');
    }
    return { kind: 'object', objectId: value.objectId };
  }
  throw new Error('PROVENANCE_UNIT_KIND_INVALID');
}

const unitKey = (unit) => unit.kind === 'cell'
  ? JSON.stringify(['cell', unit.layerId, unit.x, unit.y])
  : JSON.stringify(['object', unit.objectId]);

function parseEntry(value) {
  if (!isRecord(value) || Object.keys(value).some((key) => !['unit', 'ownership', 'source', 'lastAppliedSourceRevision', 'tombstone'].includes(key))) {
    throw new Error('PROVENANCE_ENTRY_INVALID');
  }
  const unit = parseUnit(value.unit);
  const ownership = value.ownership;
  if (!['manual', 'projected', 'unknown'].includes(ownership)) throw new Error('PROVENANCE_OWNERSHIP_INVALID');

  let source = null;
  if (value.source !== null) {
    if (!isRecord(value.source) || Object.keys(value.source).some((key) => !['mapId', 'authoritativeRevision'].includes(key)) ||
        !nonEmpty(value.source.mapId) || !validRevision(value.source.authoritativeRevision)) {
      throw new Error('PROVENANCE_SOURCE_INVALID');
    }
    source = { mapId: value.source.mapId, authoritativeRevision: value.source.authoritativeRevision };
  }

  const lastAppliedSourceRevision = value.lastAppliedSourceRevision;
  if (lastAppliedSourceRevision !== null && !validRevision(lastAppliedSourceRevision)) throw new Error('PROVENANCE_LAST_APPLIED_REVISION_INVALID');

  let tombstone = null;
  if (value.tombstone !== null) {
    const candidate = value.tombstone;
    if (!isRecord(candidate) || Object.keys(candidate).some((key) => !['sourceMapId', 'sourceRevision', 'reason'].includes(key)) ||
        !nonEmpty(candidate.sourceMapId) || !validRevision(candidate.sourceRevision) ||
        !['projected-delete', 'manual-delete'].includes(candidate.reason)) throw new Error('PROVENANCE_TOMBSTONE_INVALID');
    if ((candidate.reason === 'manual-delete' && ownership !== 'manual') ||
        (candidate.reason === 'projected-delete' && ownership !== 'projected')) throw new Error('PROVENANCE_TOMBSTONE_OWNERSHIP_MISMATCH');
    tombstone = { sourceMapId: candidate.sourceMapId, sourceRevision: candidate.sourceRevision, reason: candidate.reason };
  }
  return { unit, ownership, source, lastAppliedSourceRevision, tombstone };
}

/** Validate a sparse ledger against the exact document it accompanies. */
export function parseHierarchyProvenanceSidecar(input, document) {
  if (!isRecord(document) || !nonEmpty(document.id) || !Number.isSafeInteger(document.width) ||
      !Number.isSafeInteger(document.height) || document.width < 1 || document.height < 1 || !Array.isArray(document.layers)) {
    throw new Error('PROVENANCE_DOCUMENT_INVALID');
  }
  if (!isRecord(input) || Object.keys(input).some((key) => !['schema', 'version', 'mapId', 'entries'].includes(key))) {
    throw new Error('PROVENANCE_SIDECAR_INVALID');
  }
  if (input.schema !== HIERARCHY_PROVENANCE_SCHEMA || input.version !== HIERARCHY_PROVENANCE_VERSION) throw new Error('PROVENANCE_VERSION_UNSUPPORTED');
  if (input.mapId !== document.id) throw new Error('PROVENANCE_MAP_IDENTITY_MISMATCH');
  if (!Array.isArray(input.entries) || input.entries.length > HIERARCHY_PROVENANCE_MAX_ENTRIES) throw new Error('PROVENANCE_ENTRY_LIMIT_OR_SHAPE');

  const layers = new Map(document.layers.map((layer) => [layer.id, layer]));
  const objectIds = new Set(document.layers.flatMap((layer) => Array.isArray(layer.objects) ? layer.objects.map((object) => object.id) : []));
  const seen = new Set();
  const entries = input.entries.map((candidate) => {
    const entry = parseEntry(candidate);
    const key = unitKey(entry.unit);
    if (seen.has(key)) throw new Error('PROVENANCE_DUPLICATE_UNIT');
    seen.add(key);
    if (entry.unit.kind === 'cell') {
      const layer = layers.get(entry.unit.layerId);
      if (!layer || entry.unit.x >= document.width || entry.unit.y >= document.height || !Array.isArray(layer.cells)) throw new Error('PROVENANCE_CELL_REFERENCE_INVALID');
      const cell = layer.cells[entry.unit.y * document.width + entry.unit.x];
      if (!cell || (entry.tombstone && cell.tileId !== null)) throw new Error('PROVENANCE_CELL_TOMBSTONE_INVALID');
    } else {
      const exists = objectIds.has(entry.unit.objectId);
      if ((exists && entry.tombstone) || (!exists && !entry.tombstone)) throw new Error('PROVENANCE_OBJECT_TOMBSTONE_INVALID');
    }
    return entry;
  });
  return Object.freeze({ schema: HIERARCHY_PROVENANCE_SCHEMA, version: HIERARCHY_PROVENANCE_VERSION, mapId: document.id, entries: Object.freeze(entries) });
}

/** Missing ledger rows are unknown/protected, never implicitly manual/projected. */
export function resolveHierarchyProvenance(sidecar, unit) {
  const key = unitKey(parseUnit(unit));
  return sidecar.entries.find((entry) => unitKey(entry.unit) === key) ?? {
    unit: { ...unit }, ownership: 'unknown', source: null, lastAppliedSourceRevision: null, tombstone: null,
  };
}
