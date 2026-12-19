import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const dir = dirname(fileURLToPath(import.meta.url));
const profile = readFileSync(join(dir, '../TER-005-CLIFF-FOOT-PLACEMENT-PROFILE-2026-11-27.md'), 'utf8');
const matrix = readFileSync(join(dir, 'TER-005-CLIFF-FOOT-PLACEMENT-REGRESSION-MATRIX-2026-11-27.md'), 'utf8');
const metadataPath = join(dir, '../../asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/TER-005/TER-005_metadata.txt');
const metadata = readFileSync(metadataPath, 'utf8');

test('TER-005 profile preserves the approved Model A ownership and one visual band', () => {
  assert.match(profile, /Model A derived-transition model/i);
  assert.match(profile, /one visual `CLIFF_FOOT` transition band/i);
  assert.match(profile, /does not own a second footprint/i);
  assert.match(profile, /same logical `CliffFeature`/);
});

test('TER-005 source datums remain horizontal source-edge loci, not renderer anchors', () => {
  assert.match(profile, /FOOT_UPPER_JOIN_EDGE/);
  assert.match(profile, /FOOT_GROUND_JOIN_EDGE/);
  assert.match(profile, /x=0\.\.63, y=0/);
  assert.match(profile, /x=0\.\.63, y=63/);
  assert.match(profile, /not a point/i);
  assert.match(profile, /renderer anchor/i);
});

test('TER-005 upper and lower adjacency evidence is recorded without variant pairing', () => {
  assert.match(profile, /16\/16 PASS/);
  assert.match(profile, /5\.9583–12\.9740/);
  assert.match(profile, /4\/4 variants exact/);
  assert.match(profile, /64\/64/);
  assert.match(profile, /No A–D pairing is selected or required/);
});

test('TER-005 binary identities match the current metadata contract', () => {
  for (const digest of [
    '9f511bc375027cf6ed1b84e2ac4a2adc2bb2114b52272fa028b2502a1c856a50',
    '21bc169b89a3de39db8b17ca74519c6f01e32c34478c5cc5f3df63f7f008efa3',
    'fb9bac3c40c56d332524d751b626d3edc297a239d95e143e4c1b99f262e30da3',
    'd2942161db58e2a0be8d04c3e757460c69f6719c9fc2eecd509c3359de3870c9',
  ]) {
    assert.ok(profile.includes(digest));
    assert.ok(metadata.includes(digest));
  }
});

test('topology design remains separate from persistence and runtime implementation', () => {
  assert.match(profile, /featureSegmentId/);
  assert.match(profile, /upper_attachment/);
  assert.match(profile, /lower_attachment/);
  assert.match(profile, /producer\/enforcement point and any persisted sidecar\/schema migration plan are unresolved/);
  assert.match(profile, /Collision, navigation, passability, and walkability remain sourced from logical map\/feature data/);
});

test('all renderer geometry and runtime gates remain blocked', () => {
  for (const token of ['Destination rectangle', 'Anchor / pivot', 'Scale / tile-size conversion', 'Clipping / overlap / occlusion', 'numeric z-index/order unresolved']) {
    assert.ok(profile.includes(token), token);
  }
  assert.match(profile, /does not approve TER-005 for runtime use or integration/);
  assert.match(matrix, /RENDERER TESTS NOT EXECUTED/);
  assert.match(matrix, /64×64 source bounds do not approve a 32×32 destination/);
});

test('documentation discrepancy is explicit and not silently rewritten', () => {
  assert.match(profile, /conflicts with the existing/);
  assert.match(profile, /source reports have not been rewritten/);
  assert.match(matrix, /Datum approval record consistency/);
});
