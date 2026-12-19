import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const file = new URL('./TER-005-TER-002-EDGE-COMPATIBILITY.json', import.meta.url);
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

test('all four TER-005 bottom rows exactly match TER-002-v2 top row', () => {
  assert.equal(data.status, 'ALL_FOUR_TER005_VARIANTS_PIXEL_EXACT_TO_TER002_TOP_EDGE');
  assert.equal(data.pairs.length, 4);
  for (const variant of 'ABCD') {
    const pair = data.pairs.find(p => p.foot === `TER-005-${variant}`);
    assert.ok(pair, `missing TER-005-${variant}`);
    assert.equal(pair.ground, 'TER-002-v2');
    assert.equal(pair.foot_bottom_row_y, 63);
    assert.equal(pair.ground_top_row_y, 0);
    assert.equal(pair.compared_pixels, 64);
    assert.equal(pair.exact_rgba_matches, 64);
    assert.equal(pair.exact_match_fraction, 1);
    assert.equal(pair.mean_rgb_l1_distance_per_channel, 0);
    assert.equal(pair.max_rgb_l1_distance_per_pixel, 0);
    assert.equal(pair.alpha_mismatches, 0);
    assert.equal(pair.authority, 'SOURCE_EDGE_PIXEL_EQUALITY_ONLY_NOT_RENDERER_OR_SEMANTIC_APPROVAL');
    assert.match(pair.foot_sha256, /^[a-f0-9]{64}$/);
    assert.match(pair.ground_sha256, /^[a-f0-9]{64}$/);
  }
});

test('exact edge equality does not create a TER-005 A-D pairing rule', () => {
  assert.ok(data.interpretation.includes('does not prove rendered seam continuity'));
  assert.ok(data.prohibitions.includes('do not infer TER-005 A-D to TER-002 variant pairing; TER-002 has one measured v2 source'));
});

test('source edge evidence does not approve geometry or gameplay semantics', () => {
  assert.ok(data.prohibitions.includes('do not infer offsets, anchors, scale, crop, destination bounds, clipping, overlap, or renderer placement'));
  assert.ok(data.prohibitions.includes('do not infer collision or walkability from artwork'));
  assert.ok(data.prohibitions.includes('do not edit or integrate source PNG assets from this measurement'));
});
