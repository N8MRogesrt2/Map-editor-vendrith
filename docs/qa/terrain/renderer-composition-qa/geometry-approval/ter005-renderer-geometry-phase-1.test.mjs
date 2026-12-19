import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const dir = dirname(fileURLToPath(import.meta.url));
const report = readFileSync(join(dir, 'TER-005-RENDERER-GEOMETRY-PHASE-1.md'), 'utf8');
const data = JSON.parse(readFileSync(join(dir, 'source-landmark-review/TER-005-VISUAL-LANDMARK-MEASUREMENTS.json'), 'utf8'));
const fixture = JSON.parse(readFileSync(join(dir, 'TER-005-FEATURE-BOUNDARY-CALIBRATION-FIXTURE.json'), 'utf8'));
test('owner-approved source datums remain edge loci, not point anchors', () => {
  assert.match(data.ownerDecision, /APPROVED/);
  for (const a of data.assets) {
    assert.deepEqual(a.upperJoin.sourcePixelLocus, { x: [0, 63], y: 0 });
    assert.deepEqual(a.groundJoin.sourcePixelLocus, { x: [0, 63], y: 63 });
  }
  assert.match(report, /not point anchors/);
});
test('FEATURE_BOUNDARY is explicitly owner-approved', () => {
  assert.equal(data.ownerRendererGeometryDecision.model, 'FEATURE_BOUNDARY');
  assert.equal(data.ownerRendererGeometryDecision.status, 'OWNER_APPROVED');
  assert.equal(fixture.ownerDecision.status, 'APPROVED');
  assert.match(report, /FEATURE_BOUNDARY_OWNER_APPROVED/);
});
test('FEATURE_BOUNDARY keeps TER-005 as one topology-owned visual placement', () => {
  assert.equal(fixture.placementInvariant.visualBand, 'CLIFF_FOOT');
  assert.equal(fixture.placementInvariant.placementCardinality, 'one placement per logical CliffFeature segment');
  assert.equal(fixture.placementInvariant.topologySource, 'authoritative CliffFeature topology');
  assert.match(report, /Two source datums do not imply two placements/);
});
test('both approved datums constrain opposite ends of the same band', () => {
  assert.deepEqual(fixture.placementInvariant.sourceDatums.upper, { name: 'FOOT_UPPER_JOIN_EDGE', x: [0, 63], y: 0 });
  assert.deepEqual(fixture.placementInvariant.sourceDatums.lower, { name: 'FOOT_GROUND_JOIN_EDGE', x: [0, 63], y: 63 });
  assert.match(fixture.placementInvariant.datumSemantics, /one visual band/);
});
test('numeric renderer geometry remains unapproved', () => {
  for (const token of ['numeric point anchor', 'source-to-destination scale', 'destination bounds', 'offset', 'overhang', 'clipping', 'numeric z-index']) assert.ok(data.ownerRendererGeometryDecision.doesNotApprove.includes(token));
  assert.match(report, /0.5× remains a candidate/);
  assert.match(report, /no numeric z-index/);
});
test('calibration fixture covers all required renderer evidence', () => {
  const ids = fixture.calibrationCases.map(c => c.id);
  for (const id of ['straight-chain', 'multi-cell-face', 'tile-size-variation', 'map-edge-clipping', 'stable-feature-identity', 'draw-band-overlap', 'logical-gameplay-data']) assert.ok(ids.includes(id));
  for (const capture of ['placement DTO', 'actual Pixi render output', 'document.tileSize']) assert.ok(fixture.requiredCapture.includes(capture));
});
test('renderer calibration remains blocked because no Pixi cliff overlay path exists', () => {
  assert.equal(fixture.implementationState.startsWith('NOT_IMPLEMENTED'), true);
  assert.match(report, /no cliff-overlay placement path/);
  assert.match(report, /PIXI_CALIBRATION_BLOCKED/);
});
test('collision and walkability are sourced from logical feature data', () => {
  assert.equal(fixture.placementInvariant.collisionWalkabilitySource, 'logical feature data only');
  assert.match(report, /Collision\/walkability/);
});
