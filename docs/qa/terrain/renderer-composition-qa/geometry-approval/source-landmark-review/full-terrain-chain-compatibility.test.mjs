import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const dir = new URL('.', import.meta.url);
const read = name => JSON.parse(fs.readFileSync(new URL(name, dir), 'utf8'));
const chain = read('FULL-TERRAIN-CHAIN-COMPATIBILITY.json');

test('consolidated report covers the complete five-role terrain chain in order', () => {
  assert.deepEqual(chain.chain, ['TER-001/grass_base.png', 'TER-004 ridge', 'TER-003 face', 'TER-005 foot', 'TER-002/dirt_base_v2.png']);
  assert.equal(chain.links.length, 4);
  assert.equal(chain.overall.allDirectedLinksHaveMeasurements, true);
});
test('TER-001 to TER-004 evidence is four exact turf reference rows, not an anchor', () => {
  const link = chain.links[0]; assert.equal(link.exactRows, 4); assert.equal(link.pixelsPerVariant, 64); assert.match(link.classification, /not a placement anchor/);
});
test('TER-004 to TER-003 retains all 16 combinations and selects no pairing', () => {
  const link = chain.links[1]; assert.equal(link.compared, 16); assert.equal(link.exactPairs, 4); assert.equal(link.sameSuffixExactPairs, 4); assert.match(link.status, /NO_PAIRING_APPROVED/);
});
test('TER-003 to TER-005 retains all 16 non-exact combinations without selecting a winner', () => {
  const link = chain.links[2]; assert.equal(link.compared, 16); assert.equal(link.exactPairs, 0); assert.equal(link.maximumExactPixels, 34); assert.match(link.status, /NO_EXACT_PAIR/);
});
test('TER-005 to TER-002 confirms all four exact source rows against the single v2 ground asset', () => {
  const link = chain.links[3]; assert.equal(link.compared, 4); assert.equal(link.exactPairs, 4); assert.match(link.status, /SINGLE_TER002_V2/);
});
test('renderer geometry, gameplay semantics and integration remain explicitly unapproved', () => {
  assert.equal(chain.overall.rendererSeamValidation, 'PENDING'); assert.equal(chain.overall.geometry, 'UNRESOLVED'); assert.equal(chain.overall.runtimeIntegration, 'NOT_AUTHORIZED_AND_NOT_PERFORMED');
  assert.ok(chain.geometryNotApproved.includes('anchor coordinates')); assert.ok(chain.geometryNotApproved.includes('collision')); assert.ok(chain.governance.includes('No source asset edits'));
});
test('report references the four underlying evidence contracts', () => {
  assert.equal(chain.sourceContracts.length, 4);
  for (const name of ['TER-004-VISUAL-LANDMARK-MEASUREMENTS.json', 'TER-004-TER-003-EDGE-COMPATIBILITY.json', 'TER-003-TER-005-EDGE-COMPATIBILITY.json', 'TER-005-TER-002-EDGE-COMPATIBILITY.json']) assert.ok(fs.existsSync(new URL(name, dir)), `missing source evidence ${name}`);
});
