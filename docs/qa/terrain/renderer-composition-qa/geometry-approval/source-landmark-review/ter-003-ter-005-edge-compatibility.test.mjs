import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const file = new URL('./TER-003-TER-005-EDGE-COMPATIBILITY.json', import.meta.url);
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
const expectedExact = [
  [14,27,20,26],
  [14,34,16,19],
  [11,31,14,14],
  [25,13,10,8],
];

test('all sixteen TER-003 bottom to TER-005 top source-row combinations are measured', () => {
  assert.equal(data.status, 'ALL_VARIANT_PAIRS_MEASURED_NO_PAIRING_SELECTED');
  assert.equal(data.pairs.length, 16);
  for (const face of 'ABCD') for (const foot of 'ABCD') {
    const pair = data.pairs.find(p => p.face === `TER-003-${face}` && p.foot === `TER-005-${foot}`);
    assert.ok(pair, `missing ${face}/${foot}`);
    assert.equal(pair.compared_pixels, 64);
    assert.equal(pair.face_bottom_row_y, 63);
    assert.equal(pair.foot_top_row_y, 0);
    assert.equal(pair.exact_rgba_matches, expectedExact[face.charCodeAt(0)-65][foot.charCodeAt(0)-65]);
    assert.equal(pair.authority, 'EDGE_PIXEL_SIMILARITY_ONLY_NOT_PAIRING_OR_PLACEMENT_EVIDENCE');
  }
});

test('face-to-foot edge screen selects no variant pairing', () => {
  assert.equal(Math.max(...data.pairs.map(p => p.exact_rgba_matches)), 34);
  assert.ok(data.prohibitions.includes('do not select a variant pairing from these scores'));
  assert.ok(data.prohibitions.includes('TER-005 collision and walkability remain independent of artwork'));
});

test('edge screen does not authorize renderer geometry or walkability', () => {
  assert.ok(data.prohibitions.includes('do not infer offsets, anchors, scale, crop, destination bounds, clipping, overlap, or walkability'));
  assert.ok(data.prohibitions.includes('TER-003 semantic ownership decisions remain open'));
});
