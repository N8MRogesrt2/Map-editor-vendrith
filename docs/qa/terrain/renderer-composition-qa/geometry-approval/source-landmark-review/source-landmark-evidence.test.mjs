import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const p = new URL('./SOURCE-LANDMARK-MEASUREMENTS.json', import.meta.url);
const data = JSON.parse(fs.readFileSync(p, 'utf8'));
const by = new Map(data.assets.map(a => [a.asset, a]));

test('all sixteen native source assets have reproducible landmark records', () => {
  assert.equal(data.assets.length, 16);
  assert.equal(new Set(data.assets.map(a => a.sha256)).size, 16);
  for (const a of data.assets) {
    assert.deepEqual(a.canvas, [64, 64]);
    assert.deepEqual(a.alpha_values, [255]);
    assert.equal(a.landmark_authority, 'SOURCE_PIXEL_OBSERVATION_ONLY_NOT_ANCHOR_OR_FOOTPRINT');
    assert.equal(a.grass_mask_per_column.length, 64);
    assert.equal(a.grass_mask_per_row.length, 64);
  }
});

test('TER-003 and TER-005 do not contain the shared grass palette', () => {
  for (const role of ['TER-003', 'TER-005']) for (const suffix of ['A','B','C','D']) {
    const a = by.get(`${role}-${suffix}`);
    assert.equal(a.grass_palette_pixel_count, 0);
    assert.equal(a.grass_palette_bbox_inclusive, null);
  }
});

test('TER-004 records variant-specific irregular grass contour extents', () => {
  const expected = { A:31, B:29, C:30, D:31 };
  for (const [suffix, yMax] of Object.entries(expected)) {
    const a = by.get(`TER-004-${suffix}`);
    assert.deepEqual(a.grass_palette_bbox_inclusive, [0,0,63,yMax]);
    assert.ok(a.grass_palette_pixel_count > 0);
  }
});

test('TER-007 outer masks are side-local while inner masks span full canvas', () => {
  assert.deepEqual(by.get('TER-007-A').grass_palette_bbox_inclusive, [36,0,63,27]);
  assert.deepEqual(by.get('TER-007-B').grass_palette_bbox_inclusive, [0,0,27,27]);
  assert.deepEqual(by.get('TER-007-C').grass_palette_bbox_inclusive, [0,0,63,63]);
  assert.deepEqual(by.get('TER-007-D').grass_palette_bbox_inclusive, [0,0,63,63]);
});

test('source landmark evidence does not approve anchors, crop, scale or footprint', () => {
  assert.equal(data.status, 'SOURCE_PIXEL_LANDMARK_INVENTORY_COMPLETE_NO_ANCHORS_APPROVED');
  for (const phrase of ['no anchor assignment','no crop assignment','no destination bounds','no scale approval','no clipping or overlap ownership','no role footprint inference']) assert.ok(data.prohibitions.includes(phrase));
});


test('TER-004 internal visual references are measured for all four variants without creating anchors', () => {
  const visual = JSON.parse(fs.readFileSync(new URL('./TER-004-VISUAL-LANDMARK-MEASUREMENTS.json', import.meta.url), 'utf8'));
  assert.equal(visual.status, 'MEASURED_VISUAL_REFERENCES_ONLY_NO_ANCHORS_NOMINATED');
  assert.equal(visual.assets.length, 4);
  const expectedRanges = { A: [18,31], B: [16,29], C: [17,30], D: [21,31] };
  for (const suffix of ['A','B','C','D']) {
    const item = visual.assets.find(a => a.asset === `TER-004-${suffix}`);
    assert.ok(item, `missing TER-004-${suffix}`);
    assert.equal(item.turf_surface_reference.source_row_y, 0);
    assert.equal(item.turf_surface_reference.reference_row_y, 0);
    assert.equal(item.turf_surface_reference.exact_rgba_row_match, true);
    assert.equal(item.turf_surface_reference.pixel_width, 64);
    const profile = item.cliff_facing_grass_mask_lower_envelope;
    assert.equal(profile.last_grass_palette_y_by_column.length, 64);
    assert.deepEqual([profile.observed_y_min, profile.observed_y_max], expectedRanges[suffix]);
    assert.equal(profile.authority, 'PALETTE_MASK_PROFILE_ONLY_NOT_A_SEMANTIC_SILHOUETTE_OR_ANCHOR');
    const original = by.get(`TER-004-${suffix}`);
    for (let x = 0; x < 64; x++) {
      const spans = original.grass_mask_per_column[x].y_spans;
      const lastY = spans.length ? spans[spans.length - 1][1] : null;
      assert.equal(profile.last_grass_palette_y_by_column[x], lastY, `${suffix} x=${x}`);
    }
  }
  assert.ok(visual.prohibitions.includes('no logical anchor coordinates nominated'));
});
