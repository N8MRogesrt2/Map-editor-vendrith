import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = dirname(fileURLToPath(import.meta.url));
const contract = JSON.parse(readFileSync(join(dir, 'TER-005-FEATURE-BOUNDARY-PLACEMENT-DTO.json'), 'utf8'));
const markdown = readFileSync(join(dir, 'TER-005-FEATURE-BOUNDARY-PLACEMENT-DTO.md'), 'utf8');
test('DTO records the owner-approved FEATURE_BOUNDARY model and logical owner', () => {
  assert.equal(contract.ownerDecision.model, 'FEATURE_BOUNDARY');
  assert.equal(contract.ownerDecision.status, 'APPROVED');
  assert.equal(contract.scope.logicalOwner, 'CliffFeature');
  assert.equal(contract.dtoFields.role.const, 'CLIFF_FOOT');
});
test('one placement carries both topology attachments and both source datums', () => {
  assert.match(contract.cardinality, /exactly one/);
  assert.deepEqual(contract.dtoFields.featureSegmentRef.requiredFields, ['featureSegmentId', 'upperAttachment', 'lowerAttachment']);
  assert.equal(contract.dtoFields.featureSegmentRef.featureSegmentId.required, true);
  assert.deepEqual(contract.dtoFields.sourceConstraints.upper.locus, { x: [0, 63], y: 0 });
  assert.deepEqual(contract.dtoFields.sourceConstraints.lower.locus, { x: [0, 63], y: 63 });
  assert.ok(contract.invariants.includes('two source datums never create two placements'));
});
test('topology references remain logical directed boundaries and add no persistence schema', () => {
  assert.equal(contract.topologySemantics.collectionScope, 'map-wide sidecar boundarySegments collection; not nested or duplicated per feature');
  assert.deepEqual(contract.topologySemantics.canonicalRecordFields, ['id', 'ownerFeatureId', 'featureSegmentId', 'boundaryRole', 'adjacentFeatureId', 'from', 'to', 'lowSideElevation']);
  assert.deepEqual(contract.topologySemantics.boundaryRoleContract.allowedValues, ['upper_attachment', 'lower_attachment']);
  assert.equal(contract.topologySemantics.boundaryRoleContract.requiresUniqueRecordPerRole, true);
  assert.equal(contract.topologySemantics.boundaryRoleContract.requiresDistinctRecordsForRoles, true);
  assert.equal(contract.topologySemantics.boundaryRoleContract.oneToManyAttachmentsAllowed, false);
  assert.equal(contract.topologySemantics.attachmentSelectionStatus, 'OWNER_APPROVED_EXPLICIT_BOUNDARY_ROLE_DESIGN_NOT_PERSISTED_OR_INTEGRATED');
  assert.deepEqual(contract.topologySemantics.attachmentReferenceFields, ['boundarySegmentId', 'ownerFeatureId']);
  assert.equal(contract.topologySemantics.bothAttachmentsMustResolveToFeatureOwner, true);
  assert.equal(contract.reconciliation.status, 'design-contract-only; no persisted TypeScript schema or runtime implementation');
  assert.match(markdown, /map-scoped `boundarySegments` collection/);
});
test('source datum coordinates remain in source pixels and never become logical anchors', () => {
  assert.equal(contract.dtoFields.sourceConstraints.upper.coordinateSpace, 'source-image-pixels');
  assert.equal(contract.dtoFields.sourceConstraints.lower.coordinateSpace, 'source-image-pixels');
  assert.ok(contract.invariants.includes('source pixel loci are not logical map anchors'));
  assert.match(markdown, /logical point anchor/);
});
test('numeric geometry cannot be resolved without a complete approved profile', () => {
  assert.equal(contract.dtoFields.geometryResolution.status, 'UNRESOLVED');
  for (const field of ['sourceCrop', 'scaleConversion', 'namedAnchor', 'drawOffset', 'destinationBounds', 'overhang', 'clipPolicy', 'clipBounds', 'profileRevisionAndApproval']) assert.ok(contract.dtoFields.geometryResolution.requiredBeforePixi.includes(field));
  assert.ok(contract.invariants.includes('no 0.5x or 32x32 geometry assumption'));
});
test('visual placement cannot own collision or walkability', () => {
  assert.ok(contract.invariants.includes('collision and walkability remain outside visual placement DTO'));
  assert.match(markdown, /not copied from TER-005 pixels/);
});
test('Pixi remains blocked and this is staging-only', () => {
  assert.equal(contract.pixiGate.requiresFullyApprovedGeometryProfile, true);
  assert.equal(contract.governance.stagingOnly, true);
  assert.equal(contract.governance.runtimeChanged, false);
  assert.equal(contract.governance.plannerImplementationChanged, false);
  assert.equal(contract.governance.worldOfVendrithChanged, false);
});
