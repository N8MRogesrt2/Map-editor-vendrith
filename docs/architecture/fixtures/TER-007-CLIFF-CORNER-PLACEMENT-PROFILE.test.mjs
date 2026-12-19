import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const dir = dirname(fileURLToPath(import.meta.url));
const profile = readFileSync(join(dir, '../TER-007-CLIFF-CORNER-PLACEMENT-PROFILE-2026-11-27.md'), 'utf8');
const matrix = readFileSync(join(dir, 'TER-007-CLIFF-CORNER-PLACEMENT-REGRESSION-MATRIX-2026-11-27.md'), 'utf8');
const assetDir = join(dir, '../../asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/TER-007');
const expected = {
  A: 'c5dc70f2b052622bfd5d932bf0bcc124603176f1d261e2891f8637aa563a8c7c',
  B: '8c6f9f897b18a099957173ea36b8ec9e106e928d37903cbcaf9feac4cf57080c',
  C: '317058624f7eac6bd47e21f2312a38b5d0fa2d944202de5519b7911e48e9ad48',
  D: '93ddcd9187b95a4115ad5d73fddeb95dec09613a9e20a76ea27a8546e627cf54',
};

test('TER-007 A-D source hashes match the candidate binaries', () => {
  for (const [variant, digest] of Object.entries(expected)) {
    const bytes = readFileSync(join(assetDir, `TER-007-${variant}.png`));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), digest);
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(bytes.readUInt32BE(16), 64);
    assert.equal(bytes.readUInt32BE(20), 64);
    assert.equal(bytes[24], 8);
    assert.equal(bytes[25], 6);
    assert.ok(profile.includes(digest));
  }
});

test('TER-007 semantic roles remain fixed and authored', () => {
  for (const token of ['A: outer-left convex', 'B: outer-right convex', 'C: inner-left concave', 'D: inner-right concave']) {
    assert.ok(profile.includes(token), token);
  }
  assert.match(profile, /Do not mirror, rotate, crop, or decompose/);
});

test('TER-007 documented corner joins and source metrics are recorded', () => {
  for (const token of ['2.43', '3.16', '10.90', '12.02', '4.70', '4.21', '4.06', '4.68']) {
    assert.ok(profile.includes(token), token);
    assert.ok(matrix.includes(token), token);
  }
});

test('TER-007 remains an opaque composite, not independent ridge-face-foot layers', () => {
  assert.match(profile, /fully opaque/);
  assert.match(profile, /one opaque composite placement per resolved corner role/);
  assert.match(profile, /do not mirror, rotate, crop, or decompose a corner into TER-004 ridge, TER-003 face, and TER-005 foot placements/i);
});

test('TER-007 logical vertex ownership, footprint and suppression remain open', () => {
  assert.match(profile, /logical vertex\/boundary owner.*remain open/i);
  assert.match(profile, /composite footprint.*remain open/i);
  assert.match(profile, /suppression of straight placements.*remain open/i);
  assert.match(matrix, /Logical vertex ownership.*OPEN/);
  assert.match(matrix, /Composite footprint.*OPEN/);
});

test('TER-007 renderer geometry and runtime integration remain blocked', () => {
  assert.match(profile, /Destination rectangle \/ size.*Unresolved/);
  assert.match(profile, /Anchor \/ pivot.*Unresolved/);
  assert.match(profile, /Clipping \/ overlap \/ occlusion.*Unresolved/);
  assert.match(profile, /does not approve TER-007 runtime placement or integration/);
  assert.match(matrix, /RENDERER TESTS OPEN/);
});

test('flip metric discrepancy is disclosed without rewriting source QA', () => {
  assert.match(profile, /63\.23%/);
  assert.match(profile, /75\.32%/);
  assert.match(profile, /63\.17%/);
  assert.match(profile, /75\.20%/);
});
