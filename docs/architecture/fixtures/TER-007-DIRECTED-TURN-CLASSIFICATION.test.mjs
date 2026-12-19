import test from 'node:test';
import assert from 'node:assert/strict';

const D = {
  E: { x: 1, y: 0 },
  S: { x: 0, y: 1 },
  W: { x: -1, y: 0 },
  N: { x: 0, y: -1 },
};

function classify(incoming, outgoing) {
  const a = D[incoming];
  const b = D[outgoing];
  if (!a || !b) return 'INVALID_DIRECTION';
  const cross = a.x * b.y - a.y * b.x;
  if (cross === 0) {
    if (a.x === -b.x && a.y === -b.y) return 'INVALID_REVERSAL';
    return 'STRAIGHT';
  }
  if (Math.abs(cross) !== 1) return 'INVALID_TURN';
  return cross < 0 ? 'CONVEX_OUTER' : 'CONCAVE_INNER';
}

test('all eight perpendicular directed turns classify under screen y-down convention', () => {
  const cases = [
    ['E','N','CONVEX_OUTER'], ['E','S','CONCAVE_INNER'],
    ['W','N','CONCAVE_INNER'], ['W','S','CONVEX_OUTER'],
    ['N','E','CONCAVE_INNER'], ['N','W','CONVEX_OUTER'],
    ['S','E','CONVEX_OUTER'], ['S','W','CONCAVE_INNER'],
  ];
  for (const [incoming, outgoing, expected] of cases) {
    assert.equal(classify(incoming, outgoing), expected, `${incoming} -> ${outgoing}`);
  }
});

test('classification produces four convex and four concave directed pairs', () => {
  const directions = Object.keys(D);
  const results = directions.flatMap(a => directions.map(b => classify(a,b)));
  assert.equal(results.filter(x => x === 'CONVEX_OUTER').length, 4);
  assert.equal(results.filter(x => x === 'CONCAVE_INNER').length, 4);
});

test('straight continuation is not a corner', () => {
  assert.equal(classify('E','E'), 'STRAIGHT');
  assert.equal(classify('N','N'), 'STRAIGHT');
});

test('reversal is invalid perimeter topology, not a corner', () => {
  assert.equal(classify('E','W'), 'INVALID_REVERSAL');
  assert.equal(classify('S','N'), 'INVALID_REVERSAL');
});

test('unknown direction fails closed', () => {
  assert.equal(classify('Q','N'), 'INVALID_DIRECTION');
});

test('turn class does not pretend to resolve left/right source variant', () => {
  for (const pair of [['E','N'],['W','S'],['N','W'],['S','E']]) {
    assert.match(classify(...pair), /^CONVEX_OUTER$/);
  }
  for (const pair of [['E','S'],['W','N'],['N','E'],['S','W']]) {
    assert.match(classify(...pair), /^CONCAVE_INNER$/);
  }
  // Deliberately no A/B/C/D mapping: its reference frame is not owner-approved.
});
