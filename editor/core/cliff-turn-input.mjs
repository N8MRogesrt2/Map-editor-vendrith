/**
 * Renderer-neutral adapter contract for a feature-owned TER-007 turn.
 *
 * This module accepts normalized boundary records supplied by the topology
 * owner. It does not define or persist the map's canonical topology schema.
 * Perimeter continuity must be confirmed by an injected authoritative check.
 */
import { classifyCliffTurn } from './cliff-turn-classifier.mjs';

const fail = (code, details = {}) => Object.freeze({ valid: false, code, ...details });
const pointEquals = (a, b) => a?.x === b?.x && a?.y === b?.y;

function cardinalDirection(start, end) {
  const dx = end?.x - start?.x;
  const dy = end?.y - start?.y;
  if (!Number.isInteger(dx) || !Number.isInteger(dy)) return null;
  if (Math.abs(dx) + Math.abs(dy) !== 1) return null;
  if (dx === 1) return 'E';
  if (dx === -1) return 'W';
  if (dy === 1) return 'S';
  if (dy === -1) return 'N';
  return null;
}

/**
 * Validate a normalized turn tuple against caller-supplied boundary records.
 *
 * Required normalized segment shape:
 * { id, ownerFeatureId, start: {x,y}, end: {x,y} }
 *
 * validatePerimeterContinuation is deliberately mandatory. It must return
 * true only when the topology owner confirms that these directed segments
 * are the unique continuation of the same feature perimeter at the vertex.
 */
export function validateCliffTurnInput({
  turn,
  boundarySegments,
  validatePerimeterContinuation,
} = {}) {
  if (!turn || typeof turn !== 'object'
    || !turn.ownerFeatureId
    || !turn.incomingBoundarySegmentId
    || !turn.outgoingBoundarySegmentId
    || !turn.gridVertex
    || !Number.isInteger(turn.gridVertex.x)
    || !Number.isInteger(turn.gridVertex.y)) {
    return fail('MISSING_BOUNDARY_REFERENCE');
  }

  if (turn.incomingBoundarySegmentId === turn.outgoingBoundarySegmentId) {
    return fail('DUPLICATE_BOUNDARY_REFERENCE');
  }

  if (!Array.isArray(boundarySegments)) {
    return fail('MISSING_BOUNDARY_REFERENCE');
  }

  const incomingMatches = boundarySegments.filter(
    (segment) => segment?.id === turn.incomingBoundarySegmentId,
  );
  const outgoingMatches = boundarySegments.filter(
    (segment) => segment?.id === turn.outgoingBoundarySegmentId,
  );

  if (incomingMatches.length === 0 || outgoingMatches.length === 0) {
    return fail('MISSING_BOUNDARY_REFERENCE');
  }
  if (incomingMatches.length !== 1 || outgoingMatches.length !== 1) {
    return fail('DUPLICATE_BOUNDARY_REFERENCE');
  }

  const incoming = incomingMatches[0];
  const outgoing = outgoingMatches[0];
  if (incoming.ownerFeatureId !== turn.ownerFeatureId
    || outgoing.ownerFeatureId !== turn.ownerFeatureId) {
    return fail('OWNER_FEATURE_MISMATCH');
  }

  const vertex = turn.gridVertex;
  if (!pointEquals(incoming.end, vertex) || !pointEquals(outgoing.start, vertex)) {
    return fail('BOUNDARY_ENDPOINT_MISMATCH');
  }

  const incomingDirection = cardinalDirection(incoming.start, incoming.end);
  const outgoingDirection = cardinalDirection(outgoing.start, outgoing.end);
  if (!incomingDirection || !outgoingDirection) {
    return fail('NON_CARDINAL_SEGMENT');
  }

  const classification = classifyCliffTurn(incomingDirection, outgoingDirection);
  if (!classification.valid) {
    return fail(classification.code, { cross: classification.cross });
  }

  if (typeof validatePerimeterContinuation !== 'function') {
    return fail('AMBIGUOUS_PERIMETER_CONTINUATION');
  }

  let continuationConfirmed = false;
  try {
    continuationConfirmed = validatePerimeterContinuation(Object.freeze({
      ownerFeatureId: turn.ownerFeatureId,
      gridVertex: Object.freeze({ x: vertex.x, y: vertex.y }),
      incomingBoundarySegment: incoming,
      outgoingBoundarySegment: outgoing,
    })) === true;
  } catch {
    return fail('AMBIGUOUS_PERIMETER_CONTINUATION');
  }

  if (!continuationConfirmed) {
    return fail('AMBIGUOUS_PERIMETER_CONTINUATION');
  }

  return Object.freeze({
    valid: true,
    ownerFeatureId: turn.ownerFeatureId,
    gridVertex: Object.freeze({ x: vertex.x, y: vertex.y }),
    incomingBoundarySegmentId: incoming.id,
    outgoingBoundarySegmentId: outgoing.id,
    incomingDirection,
    outgoingDirection,
    cross: classification.cross,
    classification: classification.classification,
    eligibleFamily: classification.eligibleFamily,
    candidateVariants: classification.candidateVariants,
    exactVariantResolved: false,
    resolutionCode: classification.resolutionCode,
  });
}
