import test from 'node:test';
import assert from 'node:assert/strict';
import { buildComparison, FIXTURES, MODELS, TILE_SIZE_PROBES } from './build-candidate-plan-comparison.mjs';

test('comparison matrix is complete and deterministic', () => {
  const a = buildComparison(); const b = buildComparison();
  assert.equal(a.totalComparisons, 8 * 4 * 3);
  assert.deepEqual(a, b);
  assert.equal(a.comparisons.length, FIXTURES.length * TILE_SIZE_PROBES.length * MODELS.length);
});

test('all three candidate models are compared for every fixture and tile size', () => {
  for (const fixture of FIXTURES) for (const tileSize of TILE_SIZE_PROBES) {
    const rows = buildComparison().comparisons.filter(x => x.fixtureId === fixture.id && x.tileSizeProbe === tileSize);
    assert.deepEqual(rows.map(x => x.model).sort(), [...MODELS].sort());
  }
});

test('preferred model mapping is a comparison hint, never an approval', () => {
  const rows = buildComparison().comparisons;
  for (const row of rows) for (const placement of row.placements) {
    assert.equal(placement.preferredCandidate, placement.role.startsWith('CLIFF_CORNER_')
      ? row.model === 'FEATURE_BOUNDS' : row.model === 'FEATURE_BOUNDARY');
  }
  assert.equal(buildComparison().decision, 'NO_MODEL_SELECTED');
});

test('no candidate invents numeric geometry or a geometric verdict', () => {
  const result = buildComparison();
  assert.equal(result.numericGeometryAssigned, false);
  assert.ok(result.comparisons.every(x => x.status === 'SYMBOLIC_ONLY_BLOCKED_FOR_GEOMETRIC_VERDICT'));
  assert.ok(result.comparisons.every(x => x.placements.every(p => p.numeric === false)));
  assert.ok(result.comparisons.every(x => x.blockers.length >= 5));
});

test('required topology coverage includes joins, map edge and map corner', () => {
  const ids = FIXTURES.map(x => x.id);
  for (const id of ['STRAIGHT_RIDGE_FACE_FOOT', 'OUTER_LEFT', 'OUTER_RIGHT', 'INNER_LEFT', 'INNER_RIGHT', 'CORNER_TO_STRAIGHT_CONTINUATION', 'CLIFF_AT_MAP_EDGE', 'CLIFF_AT_MAP_CORNER']) assert.ok(ids.includes(id));
  assert.ok(FIXTURES.some(x => x.joins.includes('ridge-face') && x.joins.includes('face-foot')));
});

test('staging governance remains read-only with respect to runtime and integration', () => {
  const result = buildComparison();
  assert.equal(result.stagingOnly, true);
  assert.equal(result.sourceAssetsModified, false);
  assert.equal(result.plannerModified, false);
  assert.equal(result.runtimeModified, false);
  assert.equal(result.integrationPerformed, false);
});
