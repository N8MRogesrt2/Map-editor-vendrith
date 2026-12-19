import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const report = readFileSync(join(here, 'REPOSITORY-CONTRACT-RECONCILIATION.md'), 'utf8');
const board = readFileSync(join(here, 'OWNER-SEMANTIC-DECISION-BOARD.md'), 'utf8');
const worksheet = readFileSync(join(here, 'SOURCE-COORDINATE-NOMINATION-WORKSHEET.md'), 'utf8');

test('All semantic role mappings are reconciled; logical attachment ownership remains scoped', () => {
  assert.match(report, /TER-003 AND TER-005 MODEL A OWNER-APPROVED; TER-007 LOGICAL OWNERSHIP OPEN/);
  assert.match(board, /TER-004-A \| APPROVED — one ridge placement/);
  assert.match(board, /TER-004-D \| APPROVED — one ridge placement/);
  assert.match(board, /TER-003-A \| Ridge-to-face adjacency APPROVED \| Face-to-foot adjacency APPROVED \| APPROVED — derived from one cliff feature/);
  assert.match(board, /TER-005-A \| Face-to-foot adjacency APPROVED \| Foot-to-TER-002 adjacency APPROVED \| APPROVED — Model A derived transition/);
  assert.match(board, /TER-007-A \| Outer-left convex turn APPROVED \| OPEN \| OPEN/);
});

test('TER-004 is not assigned two independent anchors by inference', () => {
  assert.match(report, /one ridge placement attached to the cliff feature’s authoritative top boundary/);
  assert.match(report, /Model A — Derived from one cliff feature/);
  assert.match(report, /TER-003 remains one face segment with no independent logical anchor/);
  assert.match(report, /not separate logical boundaries/);
  assert.match(worksheet, /BLOCKED/);
});

test('visual bands remain separate from collision and passability', () => {
  assert.match(report, /Sprite pixels do not define collision or passability/);
  assert.match(report, /collision\/walkability intent remains explicitly separate/);
});

test('TER-007 authored topology roles remain fixed and untransformed', () => {
  assert.match(report, /outer-left, outer-right, inner-left, inner-right/);
  assert.match(report, /No new directional interpretation, transform, or coordinate is proposed/);
});

test('reconciliation does not authorize runtime or repository integration', () => {
  assert.match(report, /Runtime changes or World-of-vendrith integration \| NOT AUTHORIZED; NONE PERFORMED/);
  assert.match(report, /does not nominate or approve source pixels/);
});
