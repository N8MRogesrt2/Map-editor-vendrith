import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const file = new URL('./TER-004-TER-003-EDGE-COMPATIBILITY.json', import.meta.url);
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const expectedExact = [
  [64,39,34,14],
  [39,64,42,17],
  [34,42,64,11],
  [14,17,11,64],
];

test('all sixteen TER-004 bottom to TER-003 top source-row combinations are measured', () => {
  assert.equal(data.status, 'ALL_VARIANT_PAIRS_MEASURED_NO_PAIRING_SELECTED');
  assert.equal(data.pairs.length, 16);
  for (const ridge of 'ABCD') for (const face of 'ABCD') {
    const pair = data.pairs.find(p => p.ridge === `TER-004-${ridge}` && p.face === `TER-003-${face}`);
    assert.ok(pair, `missing ${ridge}/${face}`);
    assert.equal(pair.compared_pixels, 64);
    assert.equal(pair.ridge_bottom_row_y, 63);
    assert.equal(pair.face_top_row_y, 0);
    assert.equal(pair.exact_rgba_matches, expectedExact[ridge.charCodeAt(0)-65][face.charCodeAt(0)-65]);
    assert.equal(pair.authority, 'EDGE_PIXEL_SIMILARITY_ONLY_NOT_PAIRING_OR_PLACEMENT_EVIDENCE');
  }
});

test('same-suffix source edge rows are byte-identical without approving variant pairing', () => {
  for (const variant of 'ABCD') {
    const pair = data.pairs.find(p => p.ridge === `TER-004-${variant}` && p.face === `TER-003-${variant}`);
    assert.equal(pair.exact_rgba_matches, 64);
    assert.equal(pair.mean_rgb_l1_distance, 0);
  }
  assert.ok(data.prohibitions.includes('do not select a variant pairing from these scores'));
  assert.equal(data.status, 'ALL_VARIANT_PAIRS_MEASURED_NO_PAIRING_SELECTED');
});

test('edge screen does not authorize renderer geometry or walkability', () => {
  for (const phrase of [
    'do not infer offsets, anchors, scale, crop, destination bounds, clipping, overlap, or walkability',
    'all TER-003 semantic ownership decisions remain open',
  ]) assert.ok(data.prohibitions.includes(phrase));
});
