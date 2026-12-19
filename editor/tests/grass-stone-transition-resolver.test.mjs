import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveGrassStoneTransition } from '../core/grass-stone-transition-resolver.mjs';

const cell = (x, y, tileId) => ({ x, y, tileId });
const map = (cells) => new Map(cells.map(({ x, y, tileId }) => [`${x},${y}`, tileId]));

test('selects each of the eight transition variants from one adjacent stone cell', () => {
  const cases = [
    ['north', 0, -1], ['northeast', 1, -1], ['east', 1, 0], ['southeast', 1, 1],
    ['south', 0, 1], ['southwest', -1, 1], ['west', -1, 0], ['northwest', -1, -1],
  ];
  for (const [expected, dx, dy] of cases) {
    assert.equal(resolveGrassStoneTransition(map([cell(0, 0, 'grass'), cell(dx, dy, 'stone')]), 0, 0), expected);
  }
});

test('selects a corner variant when adjacent stone cells occupy one corner sector', () => {
  assert.equal(resolveGrassStoneTransition(map([
    cell(0, 0, 'grass'), cell(0, -1, 'stone'), cell(1, -1, 'stone'), cell(1, 0, 'stone'),
  ]), 0, 0), 'northeast');
});

test('does not apply transitions to stone cells or grass without stone neighbors', () => {
  assert.equal(resolveGrassStoneTransition(map([cell(0, 0, 'stone'), cell(1, 0, 'stone')]), 0, 0), null);
  assert.equal(resolveGrassStoneTransition(map([cell(0, 0, 'grass'), cell(1, 0, 'grass')]), 0, 0), null);
});

test('fails closed for unsupported multi-direction adjacency patterns', () => {
  assert.equal(resolveGrassStoneTransition(map([
    cell(0, 0, 'grass'), cell(0, -1, 'stone'), cell(0, 1, 'stone'),
  ]), 0, 0), null);
});
