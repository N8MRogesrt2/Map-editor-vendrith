/**
 * Staging-only contract validator. This validates the DTO against a supplied
 * map-wide logical boundary fixture; it is not an application/runtime planner.
 */
export function validateTer005FeatureBoundaryPlacement(dto, mapBoundarySegments) {
  const errors = [];
  const add = (code, message) => errors.push({ code, message });
  if (!dto || typeof dto !== 'object') return { valid: false, errors: [{ code: 'DTO_INVALID', message: 'DTO must be an object.' }] };
  if (dto.contractId !== 'VMA-TER-005-FEATURE-BOUNDARY-PLACEMENT-DTO-001') add('CONTRACT_ID_INVALID', 'Unexpected DTO contractId.');
  if (dto.role !== 'CLIFF_FOOT') add('ROLE_INVALID', 'Role must be CLIFF_FOOT.');
  if (!dto.documentRef?.documentId || !dto.documentRef?.sourceRevision) add('DOCUMENT_REF_MISSING', 'Document identity and source revision are required.');
  if (!dto.featureRef?.featureId || !dto.featureRef?.featureRevision) add('FEATURE_REF_MISSING', 'Feature identity and revision are required.');
  const attachments = dto.featureSegmentRef;
  if (!attachments?.upperAttachment?.boundarySegmentId || !attachments?.lowerAttachment?.boundarySegmentId) {
    add('ATTACHMENT_REF_MISSING', 'Both upper and lower boundarySegmentId references are required.');
  } else {
    const records = Array.isArray(mapBoundarySegments) ? mapBoundarySegments : [];
    for (const [name, ref] of [['upperAttachment', attachments.upperAttachment], ['lowerAttachment', attachments.lowerAttachment]]) {
      const matches = records.filter(segment => segment?.id === ref.boundarySegmentId);
      if (matches.length !== 1) {
        add(matches.length ? 'BOUNDARY_REF_AMBIGUOUS' : 'BOUNDARY_REF_NOT_FOUND', `${name} must resolve to exactly one map-wide boundary segment.`);
        continue;
      }
      const segment = matches[0];
      if (segment.ownerFeatureId !== dto.featureRef.featureId || ref.ownerFeatureId !== dto.featureRef.featureId) {
        add('BOUNDARY_OWNER_MISMATCH', `${name} owner must match featureRef.featureId.`);
      }
      const a = segment.from, b = segment.to;
      const integerVertex = p => p && Number.isInteger(p.x) && Number.isInteger(p.y);
      if (!integerVertex(a) || !integerVertex(b)) {
        add('BOUNDARY_VERTEX_INVALID', `${name} must resolve to integer grid vertices.`);
      } else {
        const dx = Math.abs(a.x - b.x), dy = Math.abs(a.y - b.y);
        if (!((dx === 1 && dy === 0) || (dx === 0 && dy === 1))) add('BOUNDARY_EDGE_INVALID', `${name} must resolve to one axis-aligned grid edge.`);
      }
      if (!Number.isInteger(segment.lowSideElevation)) add('LOW_SIDE_ELEVATION_INVALID', `${name} must resolve to an integer lowSideElevation.`);
    }
  }
  if (dto.geometryResolution?.status !== 'UNRESOLVED') add('GEOMETRY_MUST_REMAIN_UNRESOLVED', 'Numeric geometry remains blocked until a complete profile is approved.');
  if (dto.drawBand !== 'CLIFF_FOOT') add('DRAW_BAND_INVALID', 'Semantic draw band must be CLIFF_FOOT.');
  if ('collision' in dto || 'walkability' in dto) add('GAMEPLAY_FIELD_FORBIDDEN', 'Visual DTO cannot own collision or walkability.');
  return { valid: errors.length === 0, errors };
}
