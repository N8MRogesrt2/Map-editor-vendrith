import test from 'node:test';
import assert from 'node:assert/strict';
import { validateCliffTurnInput } from '../core/cliff-turn-input.mjs';

const turn = {
  ownerFeatureId: 'feature-1',
  gridVertex: { x: 4, y: 4 },
  incomingBoundarySegmentId: 'edge-in',
  outgoingBoundarySegmentId: 'edge-out',
};

const segments = [
  {
    id: 'edge-in',
    ownerFeatureId: 'feature-1',
    start: { x: 3, y: 4 },
    end: { x: 4, y: 4 },
  },
  {
    id: 'edge-out',
    ownerFeatureId: 'feature-1',
    start: { x: 4, y: 4 },
    end: { x: 4, y: 3 },
  },
];

const confirmed = () => true;

test('accepts a feature-owned, connected, topology-confirmed right-angle turn', () => {
  const result = validateCliffTurnInput({
    turn, boundarySegments: segments,
    validatePerimeterContinuation: confirmed,
  });
  assert.equal(result.valid, true);
  assert.equal(result.incomingDirection, 'E');
  assert.equal(result.outgoingDirection, 'N');
  assert.equal(result.eligibleFamily, 'outer');
  assert.deepEqual(result.candidateVariants, ['A', 'B']);
  assert.equal(result.exactVariantResolved, false);
});

test('fails closed when authoritative perimeter continuation is not supplied', () => {
  const result = validateCliffTurnInput({ turn, boundarySegments: segments });
  assert.equal(result.code, 'AMBIGUOUS_PERIMETER_CONTINUATION');
});

test('rejects missing and duplicate boundary references', () => {
  assert.equal(
    validateCliffTurnInput({ turn, boundarySegments: [], validatePerimeterContinuation: confirmed }).code,
    'MISSING_BOUNDARY_REFERENCE',
  );
  assert.equal(
    validateCliffTurnInput({
      turn,
      boundarySegments: [...segments, { ...segments[0] }],
      validatePerimeterContinuation: confirmed,
    }).code,
    'DUPLICATE_BOUNDARY_REFERENCE',
  );
  assert.equal(
    validateCliffTurnInput({
      turn: { ...turn, outgoingBoundarySegmentId: turn.incomingBoundarySegmentId },
      boundarySegments: segments,
      validatePerimeterContinuation: confirmed,
    }).code,
    'DUPLICATE_BOUNDARY_REFERENCE',
  );
});

test('rejects owner mismatch and endpoint mismatch', () => {
  const wrongOwner = segments.map((segment, index) => (
    index === 1 ? { ...segment, ownerFeatureId: 'feature-2' } : segment
  ));
  assert.equal(
    validateCliffTurnInput({ turn, boundarySegments: wrongOwner, validatePerimeterContinuation: confirmed }).code,
    'OWNER_FEATURE_MISMATCH',
  );

  const disconnected = segments.map((segment, index) => (
    index === 1 ? { ...segment, start: { x: 5, y: 4 } } : segment
  ));
  assert.equal(
    validateCliffTurnInput({ turn, boundarySegments: disconnected, validatePerimeterContinuation: confirmed }).code,
    'BOUNDARY_ENDPOINT_MISMATCH',
  );
});

test('rejects non-cardinal segments and non-corner direction pairs', () => {
  const diagonal = segments.map((segment, index) => (
    index === 0 ? { ...segment, start: { x: 3, y: 3 } } : segment
  ));
  assert.equal(
    validateCliffTurnInput({ turn, boundarySegments: diagonal, validatePerimeterContinuation: confirmed }).code,
    'NON_CARDINAL_SEGMENT',
  );

  const straight = segments.map((segment, index) => (
    index === 1 ? { ...segment, end: { x: 5, y: 4 } } : segment
  ));
  assert.equal(
    validateCliffTurnInput({ turn, boundarySegments: straight, validatePerimeterContinuation: confirmed }).code,
    'STRAIGHT_OR_REVERSED_TURN',
  );
});

test('rejects a perimeter-continuation check that declines or throws', () => {
  assert.equal(
    validateCliffTurnInput({ turn, boundarySegments: segments, validatePerimeterContinuation: () => false }).code,
    'AMBIGUOUS_PERIMETER_CONTINUATION',
  );
  assert.equal(
    validateCliffTurnInput({ turn, boundarySegments: segments, validatePerimeterContinuation: () => { throw new Error('no proof'); } }).code,
    'AMBIGUOUS_PERIMETER_CONTINUATION',
  );
});
