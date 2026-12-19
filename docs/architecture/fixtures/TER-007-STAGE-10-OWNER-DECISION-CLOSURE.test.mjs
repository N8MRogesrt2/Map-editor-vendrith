import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const packet = read('TER-007-STAGE-10-OWNER-DECISION-CLOSURE-PACKET-2026-11-27.md');
const decisionA = read('TER-007-STAGE-10A-LOGICAL-OWNERSHIP-OWNER-APPROVAL-2026-11-27.md');
const approval = read('../asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/OWNER-APPROVAL-ADDENDUM.md');

test('existing asset-family approval is retained, not reopened', () => {
  assert.match(approval, /TER-007: OWNER APPROVED/);
  assert.match(packet, /is not being reopened/);
});

test('Decision A1 is explicitly approved with exact scope recorded', () => {
  assert.match(packet, /A1 APPROVED/);
  assert.match(decisionA, /Decision: \*\*A1 APPROVED\*\*/);
  assert.match(decisionA, /same feature and same validated perimeter continuation/);
  assert.match(decisionA, /not a persisted schema/);
  assert.match(decisionA, /Decision B and all other gates remain open/);
});

test('direction frame and all eight mappings remain unfilled', () => {
  for (const frame of ['R1', 'R2', 'R3', 'R4', 'R5', 'R6']) assert.match(packet, new RegExp(`\\| ${frame} \\|`));
  for (const pair of ['E \\| N', 'E \\| S', 'W \\| N', 'W \\| S', 'N \\| E', 'N \\| W', 'S \\| E', 'S \\| W']) assert.match(packet, new RegExp(`\\| ${pair} \\|`));
  assert.match(packet, /Reference frame: \*\*R1 APPROVED/);
  assert.match(packet, /Owner decision on all eight rows: \*\*PENDING\*\*/);
});

test('placement, suppression, renderer QA, rights and integration remain separate gates', () => {
  for (const term of ['TER-004', 'TER-003', 'TER-005', 'tileSize', 'License/provenance', 'integration authorization']) assert.ok(packet.includes(term), `missing ${term}`);
  assert.match(packet, /IMPLEMENTATION NOT AUTHORIZED/);
});

test('gameplay ownership and source orientation invariants are preserved', () => {
  assert.match(packet, /No second logical boundary owner/);
  assert.match(packet, /No asset rotation, flip/);
  assert.match(packet, /No changes to collision, navigation, passability, or walkability/);
});
