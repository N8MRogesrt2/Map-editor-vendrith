# TER Topology Stress Fixture — Source-Edge Compatibility

**Status:** STAGING SOURCE-TOPOLOGY QA ONLY — NOT RENDERER GOLDEN — NO NUMERIC PLANNER GEOMETRY APPROVED

## Method

Each panel places complete native 64×64 opaque source canvases at exact edge contact. No resampling, cropping, clipping, overlap, rotation, mirroring, alpha masking, or logical-cell conversion is applied. Gold outlines are inspection guides only.

## Topologies exercised

| Topology | Documented relation |
|---|---|
| Outer headland | TER-007-A right → TER-007-B left |
| Inner alcove | TER-007-C right → TER-007-D left |
| Left turn | TER-007-C bottom → TER-007-B top |
| Right turn | TER-007-D bottom → TER-007-A top |
| Outer-left straight continuation | TER-007-A right → TER-004-A left |
| Outer-right straight continuation | TER-004-A right → TER-007-B left |
| Inner-left straight continuation | TER-007-C right → TER-004-A left |
| Inner-right straight continuation | TER-004-A right → TER-007-D left |
| Straight vertical cliff | TER-004-A → TER-003-A → TER-005-A → TER-002 V2 |

The four corner pairings are independent authored topology patterns, not an inferred 2×2 corner grid. TER-007 composites are never layered with other opaque cliff roles.

## Measured edge compatibility

| Join | Mean RGB delta | Max channel delta | Exact matching edge pixels |
|---|---:|---:|---:|
| OUTER-HEADLAND-A-TO-B | 2.43 | 42 | 51/64 |
| INNER-ALCOVE-C-TO-D | 3.16 | 16 | 44/64 |
| LEFT-TURN-C-OVER-B | 10.90 | 67 | 12/64 |
| RIGHT-TURN-D-OVER-A | 12.02 | 77 | 16/64 |
| OUTER-LEFT-CORNER-TO-RIDGE | 4.70 | 42 | 40/64 |
| OUTER-RIGHT-CORNER-TO-RIDGE | 4.21 | 32 | 39/64 |
| INNER-LEFT-CORNER-TO-RIDGE | 4.06 | 32 | 41/64 |
| INNER-RIGHT-CORNER-TO-RIDGE | 4.68 | 32 | 36/64 |
| RIDGE-TO-FACE | 0.00 | 0 | 64/64 |
| FACE-TO-FOOT | 10.27 | 44 | 14/64 |
| FOOT-TO-WALKABLE-DIRT | 0.00 | 0 | 64/64 |

## Interpretation

- The four authored TER-007 pairings are measured against the exact directed edges documented in the TER-007 diagnostic.
- The horizontal corner-to-ridge relations are checked at the correct edge for each left/right role. The bottom 12 px of TER-007 are a taper into foot/apron strata; a single edge mean does not establish that the entire 64×64 bands are identical.
- The vertical R→F→T→G chain tests the straight cliff transition independently of corner composites. TER-004 is directional and must not self-stack vertically.
- Numerical edge deltas are compatibility diagnostics, not a complete perceptual acceptance test. Review the comparison board for band continuity, texture frequency, silhouette, and accidental visual duplication.

## Gate

**PASS:** deterministic fixture generation, source hash capture, exact documented edge registration, 11 directed edge measurements, and topology test coverage.

**NOT APPROVED / NOT TESTED:** logical occupancy, renderer geometry, anchors, offsets, overlap ownership, clipping, draw-band interleaving, collision, walkability, or runtime golden images.

**Governance:** staging only. No runtime files, asset bindings, MapDocument schema, branches, commits, pushes, PRs, merges, or deployments changed.
