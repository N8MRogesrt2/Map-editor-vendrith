import test from 'node:test';
import assert from 'node:assert/strict';
import { validateTer005FeatureBoundaryPlacement as validate } from './validate-ter005-feature-boundary-placement.mjs';

const dto = () => ({
  contractId: 'VMA-TER-005-FEATURE-BOUNDARY-PLACEMENT-DTO-001',
  role: 'CLIFF_FOOT', drawBand: 'CLIFF_FOOT',
  documentRef: { documentId: 'doc-fixture', sourceRevision: 'rev-1' },
  featureRef: { featureId: 'cliff-fixture', featureRevision: 'feature-rev-1' },
  featureSegmentRef: {
    upperAttachment: { boundarySegmentId: 'edge-upper', ownerFeatureId: 'cliff-fixture' },
    lowerAttachment: { boundarySegmentId: 'edge-lower', ownerFeatureId: 'cliff-fixture' }
  },
  geometryResolution: { status: 'UNRESOLVED' }
});
const boundaries = [
  { id: 'edge-upper', ownerFeatureId: 'cliff-fixture', adjacentFeatureId: null, from: { x: 2, y: 3 }, to: { x: 3, y: 3 }, lowSideElevation: 0 },
  { id: 'edge-lower', ownerFeatureId: 'cliff-fixture', adjacentFeatureId: null, from: { x: 2, y: 4 }, to: { x: 3, y: 4 }, lowSideElevation: 0 }
];

test('accepts a DTO whose two refs resolve to unique map-wide boundary records owned by the feature', () => {
  assert.deepEqual(validate(dto(), boundaries), { valid: true, errors: [] });
});
test('rejects a missing map-wide boundary reference', () => {
  const value = dto(); value.featureSegmentRef.upperAttachment.boundarySegmentId = 'missing';
  assert.ok(validate(value, boundaries).errors.some(e => e.code === 'BOUNDARY_REF_NOT_FOUND'));
});
test('rejects duplicate IDs in the map-wide boundary collection', () => {
  assert.ok(validate(dto(), [...boundaries, { ...boundaries[0] }]).errors.some(e => e.code === 'BOUNDARY_REF_AMBIGUOUS'));
});
test('rejects boundary ownership that differs from the logical feature owner', () => {
  const value = dto(); value.featureSegmentRef.lowerAttachment.ownerFeatureId = 'other-feature';
  assert.ok(validate(value, boundaries).errors.some(e => e.code === 'BOUNDARY_OWNER_MISMATCH'));
});
test('rejects malformed, diagonal, or multi-cell boundary geometry', () => {
  const malformed = boundaries.map(x => ({ ...x })); malformed[0] = { ...malformed[0], to: { x: 4, y: 4 } };
  assert.ok(validate(dto(), malformed).errors.some(e => e.code === 'BOUNDARY_EDGE_INVALID'));
});
test('rejects premature numeric geometry resolution and gameplay fields', () => {
  const value = { ...dto(), collision: true, geometryResolution: { status: 'RESOLVED' } };
  const codes = validate(value, boundaries).errors.map(e => e.code);
  assert.ok(codes.includes('GEOMETRY_MUST_REMAIN_UNRESOLVED'));
  assert.ok(codes.includes('GAMEPLAY_FIELD_FORBIDDEN'));
});
