# Anchor / Footprint Candidate-Plan Comparison

**Contract:** `VMA-TER-ANCHOR-COMPARISON-001`  
**Status:** HARNESS_READY_SYMBOLIC_COMPARISON_ONLY  
**Comparisons:** 96 (8 fixtures × 4 tile-size probes × 3 models)

## Fixture matrix

| Fixture | Topology | Map position | Roles |
|---|---|---|---|
| STRAIGHT_RIDGE_FACE_FOOT | straight-stack | interior | CLIFF_RIDGE_TOP, CLIFF_FACE, CLIFF_FOOT |
| OUTER_LEFT | outer-corner | interior | CLIFF_CORNER_OUTER_LEFT |
| OUTER_RIGHT | outer-corner | interior | CLIFF_CORNER_OUTER_RIGHT |
| INNER_LEFT | inner-corner | interior | CLIFF_CORNER_INNER_LEFT |
| INNER_RIGHT | inner-corner | interior | CLIFF_CORNER_INNER_RIGHT |
| CORNER_TO_STRAIGHT_CONTINUATION | corner-continuation | interior | CLIFF_CORNER_OUTER_LEFT, CLIFF_RIDGE_TOP, CLIFF_FACE, CLIFF_FOOT |
| CLIFF_AT_MAP_EDGE | edge-termination | edge | CLIFF_RIDGE_TOP, CLIFF_FACE, CLIFF_FOOT |
| CLIFF_AT_MAP_CORNER | corner-termination | corner | CLIFF_CORNER_OUTER_RIGHT, CLIFF_FACE |

## Model comparison semantics

- `CELL_ORIGIN`: logical cell top-left is a named symbolic anchor; destination scale remains unresolved.
- `FEATURE_BOUNDARY`: role-specific feature boundary landmark is named, but its source coordinate and destination extent remain unresolved.
- `FEATURE_BOUNDS`: feature-relative rectangle is named, but approved bounds, source mapping and overhang remain unresolved.

## Tile-size probes

Values: `16`, `32`, `48`, `64`. These are coverage probes only, not defaults, recommendations, or a source-to-render scale decision.

## Outcome

The harness generates deterministic symbolic candidate plans for every fixture/model/tile-size combination. It deliberately does not invent anchor coordinates, destination dimensions, offsets, crop rectangles, clipping, or overlap ownership. Consequently every row remains blocked for a geometric or visual verdict until those independent inputs are approved and evidenced.

## Governance

- No model selected or approved.
- No numeric geometry assigned.
- Source assets, planner, runtime and asset bindings unchanged.
- No commit, push, pull request, merge, deployment or repository integration performed.

