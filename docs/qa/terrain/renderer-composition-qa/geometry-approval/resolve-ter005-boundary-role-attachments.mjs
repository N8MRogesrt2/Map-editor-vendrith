/**
 * Staging-only Model A resolver for TER-005.
 * Requires explicit role metadata on canonical map-wide boundary records.
 * Fails closed unless exactly one valid edge resolves for each role.
 */
const ROLES = new Set(['upper_attachment', 'lower_attachment']);

export function resolveTer005BoundaryRoleAttachments(feature, boundarySegments) {
  if (!feature?.id || !feature?.segmentId || !Number.isInteger(feature.elevation) || !Array.isArray(boundarySegments)) {
    return { status: 'INVALID_INPUT', upperAttachment: null, lowerAttachment: null, errors: ['feature id, segmentId, integer elevation, and map-wide boundarySegments are required'] };
  }

  const owned = boundarySegments.filter(edge =>
    edge?.ownerFeatureId === feature.id && edge?.featureSegmentId === feature.segmentId
  );
  const ids = boundarySegments.map(edge => edge?.id).filter(Boolean);
  const duplicateIds = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
  const errors = [];
  if (duplicateIds.length) errors.push('canonical boundarySegmentId values must be globally unique');

  for (const edge of owned) {
    if (edge.boundaryRole != null && !ROLES.has(edge.boundaryRole)) {
      errors.push(`unsupported boundaryRole on ${edge.id ?? '<missing-id>'}`);
    }
    if (edge.boundaryRole != null && !edge.id) errors.push('role-annotated boundary records require a stable id');
    if (edge.boundaryRole != null && !Number.isInteger(edge.lowSideElevation)) {
      errors.push(`role-annotated boundary ${edge.id ?? '<missing-id>'} requires integer lowSideElevation`);
    }
    if (edge.boundaryRole != null && Number.isInteger(edge.lowSideElevation) && feature.elevation <= edge.lowSideElevation) {
      errors.push(`role-annotated boundary ${edge.id} does not satisfy strict cliff emission elevation`);
    }
  }

  const select = role => {
    const matches = owned.filter(edge =>
      edge?.boundaryRole === role &&
      typeof edge.id === 'string' &&
      Number.isInteger(edge.lowSideElevation) &&
      feature.elevation > edge.lowSideElevation
    );
    if (matches.length === 0) return { value: null, error: `missing ${role} boundary annotation` };
    if (matches.length !== 1) return { value: null, error: `ambiguous ${role}: expected exactly one canonical boundary record, found ${matches.length}` };
    return {
      value: { boundarySegmentId: matches[0].id, ownerFeatureId: matches[0].ownerFeatureId },
      error: null
    };
  };

  const upper = select('upper_attachment');
  const lower = select('lower_attachment');
  if (upper.error) errors.push(upper.error);
  if (lower.error) errors.push(lower.error);

  if (upper.value && lower.value && upper.value.boundarySegmentId === lower.value.boundarySegmentId) {
    errors.push('one canonical boundary record cannot carry both TER-005 attachment roles');
  }

  const valid = errors.length === 0 && upper.value && lower.value;
  return {
    status: valid ? 'RESOLVED_EXPLICIT_BOUNDARY_ROLES' : 'FAIL_CLOSED',
    featureId: feature.id,
    featureSegmentId: feature.segmentId,
    upperAttachment: valid ? upper.value : null,
    lowerAttachment: valid ? lower.value : null,
    errors
  };
}
