import test from 'node:test';
import assert from 'node:assert/strict';
import { parseHierarchyProvenanceSidecar, resolveHierarchyProvenance, HIERARCHY_PROVENANCE_SCHEMA } from '../core/hierarchy-provenance-sidecar.mjs';

const document = {
  id: 'map-a', width: 2, height: 1,
  layers: [{ id: 'ground', cells: [{ tileId: 'grass' }, { tileId: null }], objects: [{ id: 'house-1' }] }],
};
const sidecar = (entries = []) => ({ schema: HIERARCHY_PROVENANCE_SCHEMA, version: 1, mapId: 'map-a', entries });
const entry = (unit, ownership = 'manual', tombstone = null) => ({ unit, ownership, source: null, lastAppliedSourceRevision: null, tombstone });

test('sparse omission resolves as unknown and protected', () => {
  const parsed = parseHierarchyProvenanceSidecar(sidecar(), document);
  assert.equal(resolveHierarchyProvenance(parsed, { kind: 'cell', layerId: 'ground', x: 0, y: 0 }).ownership, 'unknown');
});

test('valid cell provenance is accepted', () => {
  const parsed = parseHierarchyProvenanceSidecar(sidecar([entry({ kind: 'cell', layerId: 'ground', x: 0, y: 0 })]), document);
  assert.equal(parsed.entries.length, 1);
});

test('duplicate identities and out-of-bounds references are rejected', () => {
  const cell = { kind: 'cell', layerId: 'ground', x: 0, y: 0 };
  assert.throws(() => parseHierarchyProvenanceSidecar(sidecar([entry(cell), entry(cell)]), document), /DUPLICATE/);
  assert.throws(() => parseHierarchyProvenanceSidecar(sidecar([entry({ kind: 'cell', layerId: 'ground', x: 2, y: 0 })]), document), /REFERENCE/);
});

test('deleted object requires a correctly owned tombstone', () => {
  const deleted = { kind: 'object', objectId: 'removed-house' };
  const tombstone = { sourceMapId: 'parent-map', sourceRevision: 9, reason: 'manual-delete' };
  assert.equal(parseHierarchyProvenanceSidecar(sidecar([entry(deleted, 'manual', tombstone)]), document).entries.length, 1);
  assert.throws(() => parseHierarchyProvenanceSidecar(sidecar([entry(deleted)]), document), /TOMBSTONE/);
  assert.throws(() => parseHierarchyProvenanceSidecar(sidecar([entry(deleted, 'projected', tombstone)]), document), /OWNERSHIP/);
});

test('existing object cannot carry a tombstone and unknown fields fail closed', () => {
  const tombstone = { sourceMapId: 'parent-map', sourceRevision: 9, reason: 'manual-delete' };
  assert.throws(() => parseHierarchyProvenanceSidecar(sidecar([entry({ kind: 'object', objectId: 'house-1' }, 'manual', tombstone)]), document), /TOMBSTONE/);
  assert.throws(() => parseHierarchyProvenanceSidecar({ ...sidecar(), surprise: true }, document), /INVALID/);
});
