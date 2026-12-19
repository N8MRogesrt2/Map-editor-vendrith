# TER-007 Stage 10R — Eight-Turn Role Assignment Audit

**Date:** 2026-11-27  
**Repository:** `Map-editor-vendrith`  
**Status:** **EIGHT TURN CLASSES AND ELIGIBLE FAMILIES VERIFIED — EXACT A/B/C/D ASSIGNMENT NOT DERIVABLE — ALL EIGHT ROWS OPEN — NO IMPLEMENTATION AUTHORIZED**

## 1. Purpose and decision boundary

Stage 10R reconciles the owner-approved R1 observer frame, x-east/y-south raster axes, original-artwork landmark review, approved native-pixel traces, and Stage 10Q normative paired-composition relationships against all eight directed 90-degree turns.

This is a documentation/evidence audit. It may confirm geometric class and restrict the eligible semantic family. It must not guess a specific filename, treat a source edge as a topology ray, infer a logical vertex from an image edge, or authorize placement/renderer implementation.

## 2. Binding decisions and evidence

- **A1:** feature-owned turn-at-vertex ownership remains approved.
- **R1:** observer faces along the incoming directed segment toward the shared vertex; traveler-left = `(dy,-dx)`, traveler-right = `(-dy,dx)`.
- **Boundary orientation:** canonical directed cliff boundaries keep high-ground on their left.
- **Raster axes:** source +X = East and +Y = South; all PNGs remain in authored orientation with no transform.
- **Semantic families:** A/B are outer/convex; C/D are inner/concave. A = outer-left, B = outer-right, C = inner-left, D = inner-right as authored labels.
- **Visual landmarks:** A/B use the projecting D4/D5 outer arris; C/D use the recessed D0/D1 inner gully crease. The four sparse native-pixel traces were approved unchanged by the owner in Stage 10N.
- **Stage 10P:** Option B approved; `V`, `R-in`, and `R-out` are topology-owned, with a separate future renderer-neutral visual attachment datum.
- **Stage 10Q:** four source-edge joins are normative paired asset-composition relationships, not preview-only adjacency. They are not topology-ray definitions.

## 3. Eight-turn classification matrix

Directions are map compass directions in the approved x-east/y-south grid. The outgoing-side column is computed in the R1 traveler frame. Geometric class follows the verified high-ground-left directed-boundary convention.

| # | Incoming | Outgoing | R1 outgoing side | Class | Eligible source family | Exact source | Pair/attachment consequence |
|---:|---|---|---|---|---|---|---|
| 1 | E | N | Traveler-left | Convex / outer | A or B | **OPEN** | Cannot select A/B without source-edge-to-turn attachment |
| 2 | E | S | Traveler-right | Concave / inner | C or D | **OPEN** | Cannot select C/D without source-edge-to-turn attachment |
| 3 | W | N | Traveler-right | Concave / inner | C or D | **OPEN** | Cannot select C/D without source-edge-to-turn attachment |
| 4 | W | S | Traveler-left | Convex / outer | A or B | **OPEN** | Cannot select A/B without source-edge-to-turn attachment |
| 5 | N | E | Traveler-right | Concave / inner | C or D | **OPEN** | Cannot select C/D without source-edge-to-turn attachment |
| 6 | N | W | Traveler-left | Convex / outer | A or B | **OPEN** | Cannot select A/B without source-edge-to-turn attachment |
| 7 | S | E | Traveler-left | Convex / outer | A or B | **OPEN** | Cannot select A/B without source-edge-to-turn attachment |
| 8 | S | W | Traveler-right | Concave / inner | C or D | **OPEN** | Cannot select C/D without source-edge-to-turn attachment |

**Verified counts:** 4 convex/outer rows (1, 4, 6, 7) and 4 concave/inner rows (2, 3, 5, 8). No row is declared unsupported; support cannot yet be proven or disproven.

## 4. Stage 10Q pair constraints reconciled against the matrix

Stage 10Q establishes the following source-art compatibility constraints:

- A.right ↔ B.left: horizontal outer/headland composition.
- C.right ↔ D.left: horizontal inner/alcove composition.
- C.bottom ↔ B.top: C-above-B vertical composition.
- D.bottom ↔ A.top: D-above-A vertical composition.

These constraints do not identify which member of A/B or C/D belongs to a given incoming/outgoing turn. They describe adjacency between two source images, not the two directed rays of one logical turn. They also do not imply that every turn must emit both members of a pair, nor that a pair represents exactly one topology turn. Pair cardinality relative to topology remains OPEN.

The fact that A/B and C/D are not mirror-equivalent is material: no unapproved flip/mirror operation can be used to fill the missing half of a lookup.

## 5. Why the eight exact assignments remain OPEN

1. R1 gives a reproducible observer/traveler-left/right basis, but the authored suffixes `left` and `right` have not been normatively bound to that basis.
2. The raster-axis approval fixes compass orientation, but not the translation/anchor between each 64×64 source canvas and logical vertex `V`.
3. The approved D4/D5 and D0/D1 traces are visible feature centerlines, not `V`, `R-in`, `R-out`, or named source-edge attachment points.
4. Stage 10Q's normative pairs are source composition constraints and do not map source edges to the incoming/outgoing rays of a single turn.
5. Turf bounds and shading/overhang cues are supporting visual evidence, not approved logical footprints or vertex anchors.
6. No supplied source construction record proves a unique correspondence for any one row. Therefore assigning even a single row by intuition would be an unsupported convention, not a verified result.

## 6. Closed and open gates

| Gate | Stage 10R result |
|---|---|
| Eight directed 90-degree geometric classes | **CLOSED / VERIFIED** |
| R1 traveler-side calculation | **CLOSED / VERIFIED** |
| Convex rows restricted to A/B | **CLOSED / VERIFIED** |
| Concave rows restricted to C/D | **CLOSED / VERIFIED** |
| Four normative source-edge pair joins | **CLOSED by Stage 10Q** |
| Exact A vs B per convex row | **OPEN** |
| Exact C vs D per concave row | **OPEN** |
| Whether a paired composition is one or multiple topology placements | **OPEN** |
| `V`, `R-in`, `R-out` topology values and attachment record | **OPEN / topology-owned** |
| Source-to-destination anchor/transform/footprint | **OPEN** |
| Unsupported-row policy and fallback | **OPEN** |
| Renderer placement, runtime QA, implementation, integration | **NOT AUTHORIZED** |

## 7. Minimum evidence needed for a future exact lookup

A future stage must provide an explicit, reviewable attachment record for each source role (or a justified shared family contract) that identifies:

1. the source datum or named source boundary corresponding to `V` or explicitly states that `V` is topology-only;
2. which ordered source boundary/feature is associated with `R-in` and which with `R-out`, or explicitly states that the PNG does not encode those rays;
3. the high-ground side registration to source artwork without promoting heuristic color bounds into logical geometry;
4. how the source-art left/right landmark labels map into the R1 frame;
5. the exact supported row-to-file mapping, with unsupported rows and fallbacks explicitly owner-approved;
6. how the normative Stage 10Q image pairs relate to placements without assuming pair cardinality.

The owner-approved Option B permits `V` to remain topology-only. Therefore this evidence need not invent a pixel coordinate for `V`; it must instead define the future separate placement datum sufficiently to make attachment deterministic. No numeric placement values should be fabricated in this audit.

## 8. Change boundary and verification

- Added this Stage 10R audit report and its machine-readable matrix.
- No source PNG, archive, staging file, previously approved trace, existing renderer/editor implementation, tests, schema, database, or `World-of-vendrith` content was modified.
- No commit, push, PR, merge, branch operation, deployment, hosted database operation, or integration was performed.
- Existing dirty and untracked worktree content was preserved.
- This report does not claim runtime tests or renderer verification.

## 9. Stage 10R disposition

**ALL EIGHT TURNS ARE CLASSIFIED AND THEIR ELIGIBLE SOURCE FAMILIES ARE KNOWN. NONE OF THE EIGHT CAN YET BE ASSIGNED UNIQUELY TO A/B/C/D FROM APPROVED EVIDENCE. STAGE 10Q PAIR SEMANTICS DO NOT CLOSE THE TURN LOOKUP. KEEP ALL EXACT FILE ASSIGNMENTS OPEN; DO NOT INVENT V/RAY PIXELS OR TRANSFORMS; RENDERER IMPLEMENTATION REMAINS NOT AUTHORIZED.**
