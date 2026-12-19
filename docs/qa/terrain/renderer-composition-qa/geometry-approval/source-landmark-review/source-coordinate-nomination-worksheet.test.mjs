import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const dir = new URL('.', import.meta.url);
const worksheet = readFileSync(new URL('./SOURCE-COORDINATE-NOMINATION-WORKSHEET.md', dir), 'utf8');
const semanticBoard = readFileSync(new URL('./OWNER-SEMANTIC-DECISION-BOARD.md', dir), 'utf8');
const packet = readFileSync(new URL('../ROLE-GEOMETRY-APPROVAL-PACKET.json', dir), 'utf8');

test('coordinate nomination worksheet covers all 16 source variants', () => {
  for (const role of ['TER-003', 'TER-004', 'TER-005', 'TER-007']) {
    for (const variant of ['A', 'B', 'C', 'D']) assert.ok(worksheet.includes(`${role}-${variant}`));
  }
});

test('no source coordinates are nominated by semantic approval alone', () => {
  assert.match(semanticBoard, /TER-004-A \| APPROVED — one ridge placement/);
  assert.match(semanticBoard, /No source coordinate, anchor point, scale/);
  assert.match(worksheet, /TER-005 MODEL A LOGICAL OWNERSHIP CLOSED/);
  assert.equal((worksheet.match(/\| BLOCKED \| — \| — \| — \| — \|/g) ?? []).length, 12);
  assert.equal((worksheet.match(/APPROVED SOURCE DATUM/g) ?? []).length, 8);
  assert.match(worksheet, /FOOT_UPPER_JOIN_EDGE/);
  assert.match(worksheet, /FOOT_GROUND_JOIN_EDGE/);
  assert.match(worksheet, /Do not infer scale, offsets, crop, destination bounds, clipping, overlap, or walkability/);
});

test('downstream geometry and governance remain separate and open', () => {
  assert.match(packet, /"approvedScale": null/);
  assert.match(packet, /"destinationBounds":null/);
  assert.match(packet, /"anchor":null/);
  assert.match(worksheet, /coordinate nomination alone cannot close any of them/);
  assert.match(worksheet, /does not authorize source asset edits, planner values, runtime changes/);
});
