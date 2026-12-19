import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const dir = path.dirname(new URL(import.meta.url).pathname);
const spec = JSON.parse(fs.readFileSync(path.join(dir, 'CLIFF-OVERLAY-RENDER-PATH-IMPLEMENTATION-SPEC.json'), 'utf8'));
const md = fs.readFileSync(path.join(dir, 'CLIFF-OVERLAY-RENDER-PATH-IMPLEMENTATION-SPEC.md'), 'utf8');
const decisions = fs.readFileSync(path.join(dir, 'OWNER-DECISIONS-CLIFF-OVERLAY.md'), 'utf8');

test('spec remains design-only and does not authorize runtime work', () => {
  assert.equal(spec.status, 'DESIGN_ONLY_NOT_IMPLEMENTED');
  for (const key of ['runtimeChanged', 'assetsChanged', 'bindingsChanged', 'productionIntegration', 'commitPushPRMergeDeploy']) assert.equal(spec.governance[key], false);
});
test('semantic draw order exactly matches owner-approved order', () => {
  const expected = ['GROUND_BASE', 'CLIFF_FOOT', 'CLIFF_FACE', 'CLIFF_RIDGE_TOP', 'WORLD_OBJECTS', 'EDITOR_SELECTION_AND_DEBUG'];
  assert.deepEqual(spec.ownerApprovedDrawOrderBackToFront, expected);
  assert.match(decisions, /APPROVED — back to front/);
  assert.match(md, /The owner-approved back-to-front semantic order is/);
});
test('pipeline separates logical feature, pure planning, geometry validation and Pixi rendering', () => {
  assert.deepEqual(spec.pipeline, ['logical-feature-validation', 'pure-placement-planner', 'approved-geometry-profile-resolution', 'placement-plan-validation', 'Pixi-adapter', 'semantic-render-containers']);
  assert.match(md, /Pixi must not decide topology or invent placement geometry/);
});
test('geometry fields remain blockers and no fallback defaults are permitted', () => {
  for (const term of ['per-role anchor', 'draw offsets', 'destination bounds and overhang', 'clip policy and bounds']) assert.ok(spec.hardBlockers.includes(term));
  assert.ok(spec.safeguards.includes('no geometry fallback defaults'));
  assert.match(md, /No default profile may be activated/);
});
test('TER-007 band/overlap mapping is explicitly unresolved, not silently inherited from planner', () => {
  assert.ok(spec.hardBlockers.includes('TER-007 corner band/overlap mapping'));
  assert.match(md, /current staging planner.s mapping of all corner roles into `CLIFF_FACE` is a provisional test-planner choice/);
});
test('no forced MapDocument v1 or MapLayerKind migration is prescribed', () => {
  assert.ok(spec.safeguards.includes('no MapDocument v1 mutation'));
  assert.ok(spec.safeguards.includes('no MapLayerKind change prescribed'));
  assert.match(md, /must not silently migrate or mutate MapDocument v1/);
});
test('actual Pixi golden renders are gated on approved geometry and adapter tests', () => {
  assert.ok(spec.safeguards.includes('actual Pixi golden renders only'));
  assert.match(md, /GF-CLIFF-001…009/);
});
