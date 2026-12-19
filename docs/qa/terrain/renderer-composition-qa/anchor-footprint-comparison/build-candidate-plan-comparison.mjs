import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const outJson = path.join(here, 'ANCHOR-FOOTPRINT-COMPARISON-RESULTS.json');
const outMd = path.join(here, 'ANCHOR-FOOTPRINT-COMPARISON-REPORT.md');

// Probe values only: these are not defaults or approved document tile sizes.
export const TILE_SIZE_PROBES = Object.freeze([16, 32, 48, 64]);
export const MODELS = Object.freeze(['CELL_ORIGIN', 'FEATURE_BOUNDARY', 'FEATURE_BOUNDS']);
export const FIXTURES = Object.freeze([
  { id: 'STRAIGHT_RIDGE_FACE_FOOT', topology: 'straight-stack', roles: ['CLIFF_RIDGE_TOP', 'CLIFF_FACE', 'CLIFF_FOOT'], mapPosition: 'interior', joins: ['ridge-face', 'face-foot'] },
  { id: 'OUTER_LEFT', topology: 'outer-corner', roles: ['CLIFF_CORNER_OUTER_LEFT'], mapPosition: 'interior', joins: ['corner-ridge', 'corner-face'] },
  { id: 'OUTER_RIGHT', topology: 'outer-corner', roles: ['CLIFF_CORNER_OUTER_RIGHT'], mapPosition: 'interior', joins: ['corner-ridge', 'corner-face'] },
  { id: 'INNER_LEFT', topology: 'inner-corner', roles: ['CLIFF_CORNER_INNER_LEFT'], mapPosition: 'interior', joins: ['corner-ridge', 'corner-face'] },
  { id: 'INNER_RIGHT', topology: 'inner-corner', roles: ['CLIFF_CORNER_INNER_RIGHT'], mapPosition: 'interior', joins: ['corner-ridge', 'corner-face'] },
  { id: 'CORNER_TO_STRAIGHT_CONTINUATION', topology: 'corner-continuation', roles: ['CLIFF_CORNER_OUTER_LEFT', 'CLIFF_RIDGE_TOP', 'CLIFF_FACE', 'CLIFF_FOOT'], mapPosition: 'interior', joins: ['corner-ridge', 'ridge-face', 'face-foot'] },
  { id: 'CLIFF_AT_MAP_EDGE', topology: 'edge-termination', roles: ['CLIFF_RIDGE_TOP', 'CLIFF_FACE', 'CLIFF_FOOT'], mapPosition: 'edge', joins: ['ridge-face', 'face-foot'] },
  { id: 'CLIFF_AT_MAP_CORNER', topology: 'corner-termination', roles: ['CLIFF_CORNER_OUTER_RIGHT', 'CLIFF_FACE'], mapPosition: 'corner', joins: ['corner-face'] },
]);

const featureRoleModel = Object.freeze({
  CLIFF_RIDGE_TOP: 'FEATURE_BOUNDARY', CLIFF_FACE: 'FEATURE_BOUNDARY', CLIFF_FOOT: 'FEATURE_BOUNDARY',
  CLIFF_CORNER_OUTER_LEFT: 'FEATURE_BOUNDS', CLIFF_CORNER_OUTER_RIGHT: 'FEATURE_BOUNDS',
  CLIFF_CORNER_INNER_LEFT: 'FEATURE_BOUNDS', CLIFF_CORNER_INNER_RIGHT: 'FEATURE_BOUNDS',
});

function placementExpression(model, role) {
  if (model === 'CELL_ORIGIN') return { anchorRef: 'logical-cell.top-left', boundsRef: 'source-canvas-unscaled', numeric: false };
  if (model === 'FEATURE_BOUNDARY') return { anchorRef: `feature-boundary.${role}.landmark`, boundsRef: 'role-destination-bounds-unresolved', numeric: false };
  return { anchorRef: `feature-bounds.${role}.origin`, boundsRef: `feature-bounds.${role}.rectangle`, numeric: false };
}

export function buildComparison() {
  const comparisons = [];
  for (const fixture of FIXTURES) for (const tileSize of TILE_SIZE_PROBES) for (const model of MODELS) {
    const placements = fixture.roles.map(role => ({ role, assetFamily: role.includes('CORNER') ? 'TER-007' : ({ CLIFF_RIDGE_TOP: 'TER-004', CLIFF_FACE: 'TER-003', CLIFF_FOOT: 'TER-005' })[role], ...placementExpression(model, role), preferredCandidate: featureRoleModel[role] === model }));
    comparisons.push({ fixtureId: fixture.id, topology: fixture.topology, mapPosition: fixture.mapPosition, joins: fixture.joins, tileSizeProbe: tileSize, model, placements, status: 'SYMBOLIC_ONLY_BLOCKED_FOR_GEOMETRIC_VERDICT', blockers: [
      'source-to-destination scale is not approved',
      'role-specific source landmark coordinates are not approved or measured',
      'destination footprint and overhang bounds are unresolved',
      'edge and corner clip policy is unresolved',
      'opaque overlap ownership and pixel-level seam tolerances are unresolved',
    ] });
  }
  return {
    contractId: 'VMA-TER-ANCHOR-COMPARISON-001',
    status: 'HARNESS_READY_SYMBOLIC_COMPARISON_ONLY',
    stagingOnly: true,
    tileSizeProbes: [...TILE_SIZE_PROBES],
    tileSizeProbePolicy: 'coverage probes only; not defaults and not evidence of approved scale',
    modelIds: [...MODELS],
    fixtureIds: FIXTURES.map(x => x.id),
    totalComparisons: comparisons.length,
    decision: 'NO_MODEL_SELECTED',
    numericGeometryAssigned: false,
    sourceAssetsModified: false,
    plannerModified: false,
    runtimeModified: false,
    integrationPerformed: false,
    comparisons,
  };
}

const result = buildComparison();
fs.writeFileSync(outJson, `${JSON.stringify(result, null, 2)}\n`);
const lines = [
  '# Anchor / Footprint Candidate-Plan Comparison', '',
  `**Contract:** \`${result.contractId}\`  `,
  `**Status:** ${result.status}  `,
  `**Comparisons:** ${result.totalComparisons} (${FIXTURES.length} fixtures × ${TILE_SIZE_PROBES.length} tile-size probes × ${MODELS.length} models)`, '',
  '## Fixture matrix', '',
  '| Fixture | Topology | Map position | Roles |', '|---|---|---|---|',
  ...FIXTURES.map(f => `| ${f.id} | ${f.topology} | ${f.mapPosition} | ${f.roles.join(', ')} |`), '',
  '## Model comparison semantics', '',
  '- `CELL_ORIGIN`: logical cell top-left is a named symbolic anchor; destination scale remains unresolved.',
  '- `FEATURE_BOUNDARY`: role-specific feature boundary landmark is named, but its source coordinate and destination extent remain unresolved.',
  '- `FEATURE_BOUNDS`: feature-relative rectangle is named, but approved bounds, source mapping and overhang remain unresolved.', '',
  '## Tile-size probes', '',
  `Values: ${TILE_SIZE_PROBES.map(x => `\`${x}\``).join(', ')}. These are coverage probes only, not defaults, recommendations, or a source-to-render scale decision.`, '',
  '## Outcome', '',
  'The harness generates deterministic symbolic candidate plans for every fixture/model/tile-size combination. It deliberately does not invent anchor coordinates, destination dimensions, offsets, crop rectangles, clipping, or overlap ownership. Consequently every row remains blocked for a geometric or visual verdict until those independent inputs are approved and evidenced.', '',
  '## Governance', '',
  '- No model selected or approved.', '- No numeric geometry assigned.', '- Source assets, planner, runtime and asset bindings unchanged.', '- No commit, push, pull request, merge, deployment or repository integration performed.', '',
];
fs.writeFileSync(outMd, `${lines.join('\n')}\n`);
console.log(`Wrote ${result.totalComparisons} symbolic comparisons to ${path.basename(outJson)} and ${path.basename(outMd)}`);
