import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const review = JSON.parse(fs.readFileSync(path.join(here, 'ROLE-SPECIFIC-ANCHOR-MODEL-REVIEW.json'), 'utf8'));
test('all seven cliff roles have exactly one scoped candidate model', () => {
  assert.equal(review.roles.length, 7);
  assert.equal(new Set(review.roles.map(x => x.role)).size, 7);
  for (const role of review.roles) assert.ok(['FEATURE_BOUNDARY', 'FEATURE_BOUNDS'].includes(role.candidateModel));
});
test('straight cliff roles use boundary candidates and TER-007 composites use bounds candidates', () => {
  for (const role of review.roles.filter(x => ['CLIFF_RIDGE_TOP','CLIFF_FACE','CLIFF_FOOT'].includes(x.role))) assert.equal(role.candidateModel, 'FEATURE_BOUNDARY');
  for (const role of review.roles.filter(x => x.role.startsWith('CLIFF_CORNER_'))) assert.equal(role.candidateModel, 'FEATURE_BOUNDS');
});
test('candidate matrix does not approve any model or numeric geometry', () => {
  assert.equal(review.status, 'ROLE_SPECIFIC_CANDIDATE_MODEL_REVIEW_COMPLETE_NO_MODEL_APPROVED');
  assert.equal(review.governance.numericGeometryAssigned, false);
  assert.equal(review.governance.runtimeModified, false);
  assert.equal(review.governance.integrationPerformed, false);
  assert.ok(review.roles.every(x => x.notApproved.length >= 5));
});
test('TER-004 single ridge placement and TER-007 opaque composite constraints are explicit', () => {
  assert.ok(review.globalConstraints.some(x => x.includes('one-ridge-placement')));
  assert.ok(review.globalConstraints.some(x => x.includes('opaque')));
});
