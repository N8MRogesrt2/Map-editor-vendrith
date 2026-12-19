import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const report = read('TER-007-PRE-IMPLEMENTATION-GATE-AUDIT-2026-11-27.md');
const approval = read('../asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/OWNER-APPROVAL-ADDENDUM.md');
const profile = read('TER-007-CLIFF-CORNER-PLACEMENT-PROFILE-2026-11-27.md');
const direction = read('TER-007-DIRECTED-TURN-CLASSIFICATION-2026-11-27.md');
const ownership = read('TER-007-LOGICAL-CORNER-OWNERSHIP-AUDIT-2026-11-27.md');
const reconciliation = read('TER-007-OWNER-APPROVAL-RECONCILIATION-AUDIT-2026-11-27.md');

test('pre-implementation gate remains blocked without revoking asset approval', () => {
  assert.match(report, /NOT READY FOR IMPLEMENTATION/);
  assert.match(report, /PASS — retain approval/);
  assert.match(approval, /TER-007: OWNER APPROVED/);
  assert.match(approval, /License status remains UNKNOWN/);
});

test('directional selector is not approved or guessed', () => {
  assert.match(report, /left\/right reference frame/);
  assert.match(direction, /Exact A\/B mapping \| OPEN/);
  assert.match(direction, /Exact C\/D mapping \| OPEN/);
  assert.match(reconciliation, /Eight directed-turn variant lookup:\*\* NOT EVIDENCED \/ NOT APPROVED/);
});

test('logical corner attachment remains a candidate, not an approved schema', () => {
  assert.match(ownership, /PROPOSED, not approved/);
  assert.match(ownership, /Candidate attachment identity/);
  assert.match(report, /Owner logical-contract decision/);
});

test('opaque composite placement and straight-role suppression remain blocked', () => {
  assert.match(profile, /fully opaque/);
  assert.match(profile, /Straight ridge\/face\/foot suppression \| OPEN/);
  assert.match(report, /Exact ridge\/face\/foot placements to suppress\/replace/);
  assert.match(report, /active `tileSize`/);
});

test('gameplay geometry remains separate and integration is not authorized', () => {
  assert.match(report, /MUST NOT CHANGE/);
  assert.match(report, /NOT AUTHORIZED \/ NOT INTEGRATED/);
  assert.match(report, /commit, push, create a PR, merge/);
});

test('all eight turns are classified geometrically without assigning A/B/C/D', () => {
  assert.match(direction, /A supported 90-degree turn has perpendicular/);
  assert.match(direction, /A\/B left-right unresolved/);
  assert.match(direction, /C\/D left-right unresolved/);
  assert.match(report, /PASS — geometric class only/);
});
