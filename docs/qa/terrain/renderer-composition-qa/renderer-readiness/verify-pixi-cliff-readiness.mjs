import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const md = readFileSync(new URL('./PIXI-CLIFF-RENDERER-READINESS.md', import.meta.url), 'utf8');
const json = JSON.parse(readFileSync(new URL('./PIXI-CLIFF-RENDERER-READINESS.json', import.meta.url), 'utf8'));

test('audit is pinned to the inspected World-of-vendrith snapshot', () => {
  assert.equal(json.sourceCommit, 'ffb9d5b987c16264b33e45a1b36d8239604b4300');
  assert.match(md, /rakarakaa775\/World-of-vendrith/);
});

test('Pixi ground renderer is distinguished from cliff overlay support', () => {
  assert.equal(json.pixiDependency, '^8.19.0');
  assert.equal(json.cliffPlacementPlan, 'ABSENT');
  assert.equal(json.cliffPixiRenderBranch, 'ABSENT');
  assert.match(md, /Ground transform/);
  assert.match(md, /does \*\*not\*\* define the future cliff overlay ordering/);
});

test('unapproved geometry remains unresolved and no golden is claimed', () => {
  assert.equal(json.roleAnchorsOffsetsBounds, 'UNRESOLVED');
  assert.equal(json.clipOverhangPolicy, 'UNRESOLVED');
  assert.equal(json.actualCliffPixiRender, 'NOT_RUN');
  assert.match(md, /GOLDEN_RENDER_BLOCKED/);
});

test('governance remains staging-only', () => {
  assert.match(md, /No runtime or source assets were changed/);
  assert.match(md, /no MapDocument\/MapLayerKind changes/);
});
