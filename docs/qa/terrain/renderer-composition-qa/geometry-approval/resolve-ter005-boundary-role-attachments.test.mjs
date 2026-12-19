import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveTer005BoundaryRoleAttachments as resolve } from './resolve-ter005-boundary-role-attachments.mjs';

const feature = { id: 'cliff-main', segmentId: 'segment-01', elevation: 4 };
const pair = () => [
  { id: 'edge-upper', ownerFeatureId: feature.id, featureSegmentId: feature.segmentId, boundaryRole: 'upper_attachment', lowSideElevation: 1 },
  { id: 'edge-lower', ownerFeatureId: feature.id, featureSegmentId: feature.segmentId, boundaryRole: 'lower_attachment', lowSideElevation: 0 }
];

test('resolves both roles only from explicit canonical annotations', () => {
  const result = resolve(feature, pair());
  assert.equal(result.status, 'RESOLVED_EXPLICIT_BOUNDARY_ROLES');
  assert.deepEqual(result.upperAttachment, { boundarySegmentId: 'edge-upper', ownerFeatureId: feature.id });
  assert.deepEqual(result.lowerAttachment, { boundarySegmentId: 'edge-lower', ownerFeatureId: feature.id });
});

test('is deterministic when canonical boundary record order changes', () => {
  const edges = pair();
  assert.deepEqual(resolve(feature, edges), resolve(feature, [...edges].reverse()));
});

test('fails closed when either role annotation is missing', () => {
  const result = resolve(feature, [pair()[0]]);
  assert.equal(result.status, 'FAIL_CLOSED');
  assert.equal(result.upperAttachment, null);
  assert.equal(result.lowerAttachment, null);
  assert.ok(result.errors.some(error => error.includes('missing lower_attachment')));
});

test('fails closed when a role has multiple candidate records', () => {
  const edges = [...pair(), { ...pair()[0], id: 'edge-upper-duplicate' }];
  const result = resolve(feature, edges);
  assert.equal(result.status, 'FAIL_CLOSED');
  assert.equal(result.upperAttachment, null);
  assert.ok(result.errors.some(error => error.includes('ambiguous upper_attachment')));
});

test('does not infer roles from unannotated eligible edges', () => {
  const edges = pair().map(({ boundaryRole, ...edge }) => edge);
  const result = resolve(feature, edges);
  assert.equal(result.status, 'FAIL_CLOSED');
  assert.ok(result.errors.some(error => error.includes('missing upper_attachment')));
  assert.ok(result.errors.some(error => error.includes('missing lower_attachment')));
});

test('does not accept annotations owned by another feature or feature segment', () => {
  const edges = pair().map(edge => ({ ...edge, ownerFeatureId: 'other-feature' }));
  const result = resolve(feature, edges);
  assert.equal(result.status, 'FAIL_CLOSED');
});

test('rejects one canonical edge assigned to both roles', () => {
  const edges = [{ ...pair()[0], boundaryRole: 'upper_attachment' }, { ...pair()[0], boundaryRole: 'lower_attachment' }];
  const result = resolve(feature, edges);
  assert.equal(result.status, 'FAIL_CLOSED');
  assert.ok(result.errors.some(error => error.includes('cannot carry both')));
});

test('rejects duplicate canonical IDs even when role labels differ', () => {
  const edges = pair().map(edge => ({ ...edge, id: 'duplicate-id' }));
  const result = resolve(feature, edges);
  assert.equal(result.status, 'FAIL_CLOSED');
  assert.ok(result.errors.some(error => error.includes('globally unique')));
});

test('rejects unknown role labels and invalid elevation relationships', () => {
  const unknown = pair().map(edge => ({ ...edge }));
  unknown[0].boundaryRole = 'sideways';
  assert.equal(resolve(feature, unknown).status, 'FAIL_CLOSED');
  const equalHeight = pair().map(edge => ({ ...edge, lowSideElevation: feature.elevation }));
  assert.equal(resolve(feature, equalHeight).status, 'FAIL_CLOSED');
});

test('scopes annotations to the requested logical feature segment', () => {
  const edges = pair().map(edge => ({ ...edge, featureSegmentId: 'different-segment' }));
  const result = resolve(feature, edges);
  assert.equal(result.status, 'FAIL_CLOSED');
  assert.ok(result.errors.some(error => error.includes('missing upper_attachment')));
});

test('fails closed for incomplete feature or boundary collection input', () => {
  assert.equal(resolve(null, pair()).status, 'INVALID_INPUT');
  assert.equal(resolve(feature, null).status, 'INVALID_INPUT');
});

test('keeps disconnected cliff runs isolated by stable featureSegmentId', () => {
  const firstRun = pair();
  const secondRun = firstRun.map(edge => ({
    ...edge,
    id: edge.id + '-run-2',
    featureSegmentId: 'segment-02'
  }));
  const first = resolve(feature, [...firstRun, ...secondRun]);
  const second = resolve({ ...feature, segmentId: 'segment-02' }, [...firstRun, ...secondRun]);
  assert.equal(first.status, 'RESOLVED_EXPLICIT_BOUNDARY_ROLES');
  assert.equal(second.status, 'RESOLVED_EXPLICIT_BOUNDARY_ROLES');
  assert.equal(first.upperAttachment.boundarySegmentId, 'edge-upper');
  assert.equal(second.upperAttachment.boundarySegmentId, 'edge-upper-run-2');
});
