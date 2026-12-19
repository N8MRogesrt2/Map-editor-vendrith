/**
 * Diagnostic only: enumerates cliff-emitting boundary records owned by a
 * feature. It deliberately does NOT assign upper/lower TER-005 semantics.
 */
export function analyzeTer005AttachmentCandidates(feature, mapBoundarySegments) {
  if (!feature?.id || !Number.isInteger(feature.elevation) || !Array.isArray(mapBoundarySegments)) {
    return { status: 'INVALID_INPUT', featureId: feature?.id ?? null, candidates: [], unresolved: ['feature identity/elevation and map-wide boundarySegments are required'] };
  }
  const owned = mapBoundarySegments.filter(segment => segment?.ownerFeatureId === feature.id);
  const eligible = owned.filter(segment => Number.isInteger(segment.lowSideElevation) && feature.elevation > segment.lowSideElevation);
  const candidates = eligible.map(segment => ({
    boundarySegmentId: segment.id,
    ownerFeatureId: segment.ownerFeatureId,
    adjacentFeatureId: segment.adjacentFeatureId ?? null,
    from: segment.from,
    to: segment.to,
    lowSideElevation: segment.lowSideElevation
  }));
  const duplicateIds = candidates.map(x => x.boundarySegmentId).filter((id, i, all) => all.indexOf(id) !== i);
  const unresolved = [
    'upperAttachment semantic selector is not defined by the approved logical geometry contract',
    'lowerAttachment semantic selector is not defined by the approved logical geometry contract',
    'source edge loci are image-space constraints and cannot select a logical boundary ID'
  ];
  if (duplicateIds.length) unresolved.push('duplicate candidate boundarySegmentId values exist');
  return {
    status: 'CANDIDATES_ONLY_NOT_A_RESOLVER',
    featureId: feature.id,
    ownedBoundaryCount: owned.length,
    cliffEmittingCandidateCount: candidates.length,
    candidates,
    upperAttachment: null,
    lowerAttachment: null,
    unresolved
  };
}
