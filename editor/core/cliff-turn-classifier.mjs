/**
 * Renderer-neutral TER-007 turn classification.
 *
 * Coordinates follow the approved raster convention: +X East, +Y South.
 * This module classifies geometry only; it never selects a specific PNG or
 * calculates placement, footprint, suppression, or draw order.
 */

const DIRECTIONS = Object.freeze({
  N: Object.freeze({ dx: 0, dy: -1 }),
  E: Object.freeze({ dx: 1, dy: 0 }),
  S: Object.freeze({ dx: 0, dy: 1 }),
  W: Object.freeze({ dx: -1, dy: 0 }),
});

const OUTER_CANDIDATES = Object.freeze(['A', 'B']);
const INNER_CANDIDATES = Object.freeze(['C', 'D']);

export function classifyCliffTurn(incoming, outgoing) {
  const from = DIRECTIONS[incoming];
  const to = DIRECTIONS[outgoing];

  if (!from || !to) {
    return Object.freeze({ valid: false, code: 'INVALID_DIRECTION' });
  }

  const rawCross = from.dx * to.dy - from.dy * to.dx;
  const cross = rawCross === 0 ? 0 : rawCross;
  if (cross === 0) {
    return Object.freeze({
      valid: false,
      code: 'STRAIGHT_OR_REVERSED_TURN',
      cross,
    });
  }

  const classification = cross < 0 ? 'convex' : 'concave';
  const eligibleFamily = classification === 'convex' ? 'outer' : 'inner';
  const candidates = classification === 'convex' ? OUTER_CANDIDATES : INNER_CANDIDATES;

  return Object.freeze({
    valid: true,
    cross,
    classification,
    eligibleFamily,
    candidateVariants: candidates,
    exactVariantResolved: false,
    resolutionCode: 'EXACT_VARIANT_LOOKUP_UNAPPROVED',
  });
}

export function getCardinalDirectionVector(direction) {
  const vector = DIRECTIONS[direction];
  return vector ? Object.freeze({ dx: vector.dx, dy: vector.dy }) : null;
}
