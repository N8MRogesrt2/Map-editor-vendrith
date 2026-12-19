const DIRECTIONS = Object.freeze([
  ['north', 0, -1], ['northeast', 1, -1], ['east', 1, 0], ['southeast', 1, 1],
  ['south', 0, 1], ['southwest', -1, 1], ['west', -1, 0], ['northwest', -1, -1],
]);

const CORNERS = Object.freeze([
  { variant: 'northeast', members: new Set(['north', 'northeast', 'east']) },
  { variant: 'southeast', members: new Set(['east', 'southeast', 'south']) },
  { variant: 'southwest', members: new Set(['south', 'southwest', 'west']) },
  { variant: 'northwest', members: new Set(['west', 'northwest', 'north']) },
]);

export function resolveGrassStoneTransition(cellsByCoordinate, x, y) {
  const at = (cellX, cellY) => cellsByCoordinate.get(`${cellX},${cellY}`);
  if (at(x, y) !== 'grass') return null;

  const touching = DIRECTIONS
    .filter(([, dx, dy]) => at(x + dx, y + dy) === 'stone')
    .map(([name]) => name);

  if (touching.length === 0) return null;
  if (touching.length === 1) return touching[0];

  for (const corner of CORNERS) {
    if (touching.every((direction) => corner.members.has(direction)) &&
        touching.includes(corner.variant)) return corner.variant;
  }

  return null;
}
