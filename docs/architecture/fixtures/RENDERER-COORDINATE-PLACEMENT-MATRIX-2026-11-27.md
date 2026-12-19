# Stage 7 — Coordinate & Placement Resolution Matrix

Date: 2026-11-27  
Status: **DOCUMENTED — NOT IMPLEMENTED — OWNER RATIFICATION PENDING**  
Related record: `../RENDERER-COORDINATE-PLACEMENT-DECISION-2026-11-27.md`

## A. Coordinate baseline

| ID | Rule | Evidence | Disposition |
|---|---|---|---|
| COORD-01 | +X east, +Y south | Owner-approved cliff geometry contract | Adopt existing convention |
| COORD-02 | Integer grid vertices/cells | Geometry contract and fixtures | Adopt for geometry v1 |
| COORD-03 | One grid cell = one logical map unit | Geometry model | Adopt |
| COORD-04 | 32×32 logical pixel projection | World Builder spec + TER-007 metadata | Proposed; owner ratification pending |
| COORD-05 | 64×64 source = 2× source density | Source dimensions + candidate metadata | Proposed; not runtime-proven |
| COORD-06 | Nearest-neighbor sampling | World Builder spec + TER-007 metadata | Proposed; renderer verification pending |
| COORD-07 | Source image origin top-left, x right, y down | Pixel calibration convention | Adopt source-space convention |
| COORD-08 | Half-open source/destination rectangles | Prevents shared-edge double coverage | Proposed; implementation test required |
| COORD-09 | Camera transform separate from map topology | Renderer architecture boundary | Adopt as design principle |
| COORD-10 | Integer logical placement | Existing pixel-art specification | Proposed baseline; verify renderer |

## B. Per-role placement gate

| Role | Full source dimensions | Full-cell draw approved? | Anchor/offset/crop | Runtime status |
|---|---:|---|---|---|
| VMA-GRASS-003 | 64×64 | Not yet renderer-verified | Unresolved | Existing runtime asset; conditional owner approval |
| TER-002 | 64×64 | No | Unresolved | Candidate-only |
| TER-003 A–D | 64×64 | No | Unresolved | Candidate-only |
| TER-004 A–D | 64×64 | No | Unresolved | Candidate-only |
| TER-005 A–D | 64×64 | No | Unresolved | Candidate-only |
| TER-007 A–D | 64×64 | No | Unresolved | Candidate-only |

## C. Regression requirements

| ID | Test | Expected result |
|---|---|---|
| PLACE-01 | Grid coordinate (0,0) | Logical origin is top-left; no camera offset leaks into map data |
| PLACE-02 | Adjacent cells (0,0), (1,0) | Half-open bounds share one edge without overlap ownership |
| PLACE-03 | Negative / fractional logical coordinates | Rejected for geometry v1 placements unless explicit viewport-only transform |
| PLACE-04 | 64×64 source at 2× density | Sampling maps to nominal 32×32 logical footprint without source mutation |
| PLACE-05 | Nearest-neighbor diagnostic pattern | No blended/interpolated colors introduced by sampling |
| PLACE-06 | Camera pan/zoom | Does not alter feature IDs, boundary ownership, resolver output or persistence |
| PLACE-07 | TER-003/004/005 composition | No guessed same-origin full-image stacking |
| PLACE-08 | TER-005 y=0/y=63 datums | Remain source-space join constraints, not destination anchors |
| PLACE-09 | TER-007 A/B/C/D | Correct authored orientation; no mirroring or rotation |
| PLACE-10 | Render at 1×/2×/4× | Stable topology and deterministic pixel output under approved scale policy |
| PLACE-11 | Save/load/undo/redo | No transform or derived render placement is persisted accidentally |
| PLACE-12 | Candidate-only asset | Renderer refuses draw; no fallback substitution |

## D. Blocking owner decisions

1. Ratify/reject 32×32 logical cell baseline.
2. Ratify/reject 2× source density for the standard 64×64 asset family.
3. Ratify/reject nearest-neighbor as default pixel-art sampling policy.
4. Approve renderer framework and viewport coordinate transform.
5. Approve per-role source/destination rectangles, anchors and offsets.
6. Approve clipping, overhang, occlusion and semantic draw bands.
7. Define TER-007 multi-edge junction composition.
8. Keep gameplay collision/navigation decisions separate.

## E. Stage 7 exit status

Coordinate conventions and documentary evidence are reconciled. Per-role transforms and runtime validation remain blocked. No implementation or asset integration is authorized by this matrix.
