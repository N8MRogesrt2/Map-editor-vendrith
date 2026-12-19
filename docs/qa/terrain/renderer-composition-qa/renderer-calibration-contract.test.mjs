import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const dir = path.dirname(new URL(import.meta.url).pathname);
const contract = JSON.parse(fs.readFileSync(path.join(dir, 'RENDERER-CALIBRATION-TEST-CONTRACT.json'), 'utf8'));
const report = fs.readFileSync(path.join(dir, 'RENDERER-COMPOSITION-QA-READINESS.md'), 'utf8');
const draft = fs.readFileSync(path.join(dir, 'CLIFF-OVERLAY-PLACEMENT-CONTRACT-DRAFT.md'), 'utf8');
const calibration = fs.readFileSync(path.join(dir, 'RENDERER-CALIBRATION-TEST-CONTRACT.md'), 'utf8');

test('contract remains explicitly blocked until a cliff overlay render path exists', () => {
  assert.equal(contract.status, 'BLOCKED_NO_CLIFF_OVERLAY_RENDER_PATH');
  assert.equal(contract.confirmed.cliffOverlayRenderBranch, false);
  assert.equal(contract.confirmed.cliffPlacementPlan, false);
  assert.match(report, /there is no runtime overlay placement path/i);
});

test('ground cell transform is recorded only as a ground reference', () => {
  assert.equal(contract.confirmed.groundCellOrigin, 'x * document.tileSize, y * document.tileSize');
  assert.equal(contract.confirmed.groundDestinationSize, 'document.tileSize × document.tileSize');
  assert.match(calibration, /not evidence for cliff placement/i);
  assert.match(draft, /Do not assume a 64×64 source image maps to a 32×32 logical tile/);
});

test('all cliff calibration fixtures are blocked rather than fabricated', () => {
  const cliff = contract.calibrationFixtures.filter(f => f.id.startsWith('CAL-CLIFF-'));
  assert.equal(cliff.length, 5);
  assert.ok(cliff.every(f => f.status.startsWith('BLOCKED')));
});

test('contract preserves unresolved geometry while recording owner-approved semantic draw order', () => {
  for (const item of ['cliff logical anchor convention', 'source crop rectangles', 'integer draw offsets', 'feature/map clipping policy', 'TER-007 corner role-to-band mapping and overlap rules'])
    assert.ok(contract.unresolved.includes(item), `missing unresolved field: ${item}`);
  assert.deepEqual(contract.ownerApprovedDrawOrderBackToFront, ['GROUND_BASE','CLIFF_FOOT','CLIFF_FACE','CLIFF_RIDGE_TOP','WORLD_OBJECTS','EDITOR_SELECTION_AND_DEBUG']);
  assert.ok(contract.prohibitedAssumptions.some(x => x.includes('TER-007 opaque composite')));
  assert.ok(contract.prohibitedAssumptions.some(x => x.includes('collision or walkability')));
});

test('exit criteria require actual Pixi output and multiple document tile sizes', () => {
  assert.ok(contract.exitCriteria.some(x => x.includes('actual renderer test')));
  assert.ok(contract.exitCriteria.some(x => x.includes('multiple document.tileSize')));
  assert.ok(contract.exitCriteria.some(x => x.includes('golden images')));
});

test('governance forbids runtime and integration changes in this staging task', () => {
  assert.equal(contract.governance.runtimeChanged, false);
  assert.equal(contract.governance.assetsChanged, false);
  assert.equal(contract.governance.assetBindingsChanged, false);
  assert.equal(contract.governance.assetIntegrationAuthorized, false);
});
