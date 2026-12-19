import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const board = readFileSync(new URL('./OWNER-SEMANTIC-DECISION-BOARD.md', import.meta.url), 'utf8');
const packet = readFileSync(new URL('./OWNER-LOGICAL-ATTACHMENT-REVIEW-PACKET.md', import.meta.url), 'utf8');

test('semantic decision board covers all required TER roles and variants', () => {
  for (const token of [
    'TER-004-A', 'TER-004-B', 'TER-004-C', 'TER-004-D',
    'TER-003-A', 'TER-003-B', 'TER-003-C', 'TER-003-D',
    'TER-005-A', 'TER-005-B', 'TER-005-C', 'TER-005-D',
    'TER-007-A', 'TER-007-B', 'TER-007-C', 'TER-007-D',
    'CLIFF_RIDGE_TOP', 'CLIFF_FACE', 'CLIFF_FOOT',
    'CLIFF_CORNER_OUTER_LEFT', 'CLIFF_CORNER_OUTER_RIGHT',
    'CLIFF_CORNER_INNER_LEFT', 'CLIFF_CORNER_INNER_RIGHT',
  ]) assert.ok(board.includes(token), `missing ${token}`);
});

test('semantic role and topology approvals are reconciled while logical geometry stays open', () => {
  assert.match(board, /SEMANTIC ROLE MAPPING APPROVED — TER-003 AND TER-005 LOGICAL OWNERSHIP DECIDED; TER-007 LOGICAL OWNERSHIP OPEN/);
  assert.match(board, /Option A/);
  assert.match(board, /TER-003-A.*APPROVED — derived from one cliff feature/);
  assert.match(board, /Model A, `DERIVED_FROM_ONE_CLIFF_FEATURE`/);
  assert.match(board, /TER-003 remains one face segment, never two placements/);
  assert.match(board, /TER-005-A.*APPROVED — Model A derived transition/);
  assert.match(board, /TER-007-A.*OPEN/);
  assert.match(board, /TER-007-C.*OPEN/);
  assert.match(board, /No source coordinate, anchor point, scale, destination bounds/);
  assert.match(board, /No runtime, MapDocument, planner geometry, asset binding, or World-of-vendrith integration change is authorized/);
  assert.ok(!/\b(?:anchor|scale|offset|crop|footprint)\s*[:=]\s*\d/i.test(board));
});

test('owner packet asks only unresolved logical ownership questions', () => {
  for (const token of ['TER-003 — Model A APPROVED', 'TER-005 — foot seam ownership', 'TER-007-A/B — outer-turn vertex ownership', 'TER-007-C/D — inner-turn vertex ownership', 'Model A APPROVED', 'Derived from one cliff feature', 'Two explicit boundary constraints', 'opaque composite', 'UNRESOLVED']) {
    assert.ok(packet.includes(token), `missing ${token}`);
  }
  assert.match(packet, /TER-004 A–D.*authoritative top boundary/);
  assert.match(packet, /Model A — Derived from one cliff feature/);
  assert.match(packet, /shared across A–D/);
  assert.match(packet, /Do not choose source pixel coordinates/);
});
