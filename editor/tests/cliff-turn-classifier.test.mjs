import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyCliffTurn,
  getCardinalDirectionVector,
} from '../core/cliff-turn-classifier.mjs';

const expected = [
  ['E', 'N', -1, 'convex', 'outer', ['A', 'B']],
  ['E', 'S', 1, 'concave', 'inner', ['C', 'D']],
  ['W', 'N', 1, 'concave', 'inner', ['C', 'D']],
  ['W', 'S', -1, 'convex', 'outer', ['A', 'B']],
  ['N', 'E', 1, 'concave', 'inner', ['C', 'D']],
  ['N', 'W', -1, 'convex', 'outer', ['A', 'B']],
  ['S', 'E', -1, 'convex', 'outer', ['A', 'B']],
  ['S', 'W', 1, 'concave', 'inner', ['C', 'D']],
];

test('classifies all eight directed right-angle turns under +X East / +Y South', () => {
  for (const [incoming, outgoing, cross, classification, family, candidates] of expected) {
    const result = classifyCliffTurn(incoming, outgoing);
    assert.equal(result.valid, true, `${incoming}→${outgoing}`);
    assert.equal(result.cross, cross);
    assert.equal(result.classification, classification);
    assert.equal(result.eligibleFamily, family);
    assert.deepEqual(result.candidateVariants, candidates);
    assert.equal(result.exactVariantResolved, false);
    assert.equal(result.resolutionCode, 'EXACT_VARIANT_LOOKUP_UNAPPROVED');
  }
});

test('does not select a specific source variant', () => {
  for (const [incoming, outgoing] of expected) {
    const result = classifyCliffTurn(incoming, outgoing);
    assert.equal('variant' in result, false);
    assert.equal('sourcePath' in result, false);
  }
});

test('rejects invalid direction labels', () => {
  assert.deepEqual(classifyCliffTurn('Q', 'N'), {
    valid: false,
    code: 'INVALID_DIRECTION',
  });
  assert.deepEqual(classifyCliffTurn('E', null), {
    valid: false,
    code: 'INVALID_DIRECTION',
  });
});

test('rejects straight continuation and reversal as non-corner turns', () => {
  for (const [incoming, outgoing] of [['N', 'N'], ['E', 'W'], ['S', 'S'], ['W', 'E']]) {
    const result = classifyCliffTurn(incoming, outgoing);
    assert.equal(result.valid, false);
    assert.equal(result.code, 'STRAIGHT_OR_REVERSED_TURN');
    assert.equal(result.cross, 0);
  }
});

test('direction vectors match the approved raster basis', () => {
  assert.deepEqual(getCardinalDirectionVector('E'), { dx: 1, dy: 0 });
  assert.deepEqual(getCardinalDirectionVector('S'), { dx: 0, dy: 1 });
  assert.deepEqual(getCardinalDirectionVector('W'), { dx: -1, dy: 0 });
  assert.deepEqual(getCardinalDirectionVector('N'), { dx: 0, dy: -1 });
  assert.equal(getCardinalDirectionVector('NE'), null);
});
