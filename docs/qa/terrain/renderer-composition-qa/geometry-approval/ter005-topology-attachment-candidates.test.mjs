import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeTer005AttachmentCandidates as analyze } from './analyze-ter005-topology-attachment-candidates.mjs';

const feature = { id: 'cliff-main', elevation: 4 };
const edges = [
  { id: 'edge-north', ownerFeatureId: 'cliff-main', adjacentFeatureId: null, from: { x: 2, y: 1 }, to: { x: 1, y: 1 }, lowSideElevation: 0 },
  { id: 'edge-east', ownerFeatureId: 'cliff-main', adjacentFeatureId: 'low-east', from: { x: 2, y: 2 }, to: { x: 2, y: 1 }, lowSideElevation: 1 },
  { id: 'edge-south', ownerFeatureId: 'cliff-main', adjacentFeatureId: null, from: { x: 1, y: 2 }, to: { x: 2, y: 2 }, lowSideElevation: 0 },
  { id: 'edge-west', ownerFeatureId: 'cliff-main', adjacentFeatureId: null, from: { x: 1, y: 1 }, to: { x: 1, y: 2 }, lowSideElevation: 0 },
  { id: 'equal-shared', ownerFeatureId: 'cliff-main', adjacentFeatureId: 'equal-neighbor', from: { x: 3, y: 2 }, to: { x: 3, y: 1 }, lowSideElevation: 4 },
  { id: 'owned-by-higher-neighbor', ownerFeatureId: 'high-neighbor', adjacentFeatureId: 'cliff-main', from: { x: 3, y: 1 }, to: { x: 3, y: 2 }, lowSideElevation: 1 }
];

test('enumerates only cliff-emitting edges canonically owned by the requested feature', () => {
  const result = analyze(feature, edges);
  assert.equal(result.status, 'CANDIDATES_ONLY_NOT_A_RESOLVER');
  assert.equal(result.ownedBoundaryCount, 5);
  assert.equal(result.cliffEmittingCandidateCount, 4);
  assert.deepEqual(result.candidates.map(x => x.boundarySegmentId), ['edge-north', 'edge-east', 'edge-south', 'edge-west']);
  assert.ok(result.candidates.every(x => x.ownerFeatureId === feature.id && feature.elevation > x.lowSideElevation));
});
test('does not reassign a shared edge owned by a higher adjacent feature', () => {
  const result = analyze(feature, edges);
  assert.ok(!result.candidates.some(x => x.boundarySegmentId === 'owned-by-higher-neighbor'));
});
test('suppresses equal-height shared edges from cliff-emitting candidates', () => {
  const result = analyze(feature, edges);
  assert.ok(!result.candidates.some(x => x.boundarySegmentId === 'equal-shared'));
});
test('does not invent upper/lower attachment assignments when multiple candidates exist', () => {
  const result = analyze(feature, edges);
  assert.equal(result.upperAttachment, null);
  assert.equal(result.lowerAttachment, null);
  assert.ok(result.unresolved.some(x => x.includes('upperAttachment')));
  assert.ok(result.unresolved.some(x => x.includes('lowerAttachment')));
});
test('fails closed for incomplete feature or map boundary input', () => {
  assert.equal(analyze(null, edges).status, 'INVALID_INPUT');
  assert.equal(analyze(feature, null).status, 'INVALID_INPUT');
});
