import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const report = fs.readFileSync(path.join(dir, 'TER-005-SEAM-OWNERSHIP-AUDIT.md'), 'utf8');
const lower = JSON.parse(fs.readFileSync(path.join(dir, 'TER-005-TER-002-EDGE-COMPATIBILITY.json'), 'utf8'));
const upper = JSON.parse(fs.readFileSync(path.join(dir, 'TER-003-TER-005-EDGE-COMPATIBILITY.json'), 'utf8'));

test('owner-approved decision board and audit record Model A for all TER-005 variants', () => {
  assert.match(report, /APPROVED — Model A, derived transition/);
  assert.match(report, /OWNER APPROVED — MODEL A DERIVED TRANSITION/);
  assert.match(report, /TER-003 Model A remains approved and closed/);
  const board = fs.readFileSync(path.join(dir, 'OWNER-SEMANTIC-DECISION-BOARD.md'), 'utf8');
  assert.match(board, /TER-005 LOGICAL OWNERSHIP DECIDED/);
  assert.match(board, /APPROVED — Model A, DERIVED_TRANSITION/);
  assert.equal((board.match(/APPROVED — Model A derived transition/g) || []).length, 4);
});

test('all four TER-005 lower edges are exact to the single TER-002-v2 ground edge', () => {
  assert.equal(lower.pairs.length, 4);
  for (const pair of lower.pairs) {
    assert.equal(pair.exact_rgba_matches, 64, pair.foot);
    assert.equal(pair.mean_rgb_l1_distance_per_channel, 0, pair.foot);
    assert.equal(pair.alpha_mismatches, 0, pair.foot);
  }
});

test('all sixteen upper face-to-foot combinations remain measured without selecting a pairing', () => {
  assert.equal(upper.pairs.length, 16);
  assert.equal(upper.status, 'ALL_VARIANT_PAIRS_MEASURED_NO_PAIRING_SELECTED');
  assert.match(report, /No pairing is selected/);
});

test('audit does not authorize coordinates, renderer geometry, gameplay semantics, or integration', () => {
  for (const phrase of ['source pixel landmark nomination', 'collision/passability', 'clipping', 'No commit, push']) {
    assert.ok(report.includes(phrase), `missing guardrail: ${phrase}`);
  }
});
