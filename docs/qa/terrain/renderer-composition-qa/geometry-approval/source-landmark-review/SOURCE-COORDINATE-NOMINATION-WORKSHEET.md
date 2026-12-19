# TER Source Coordinate Nomination Worksheet

**Status:** SEMANTIC ROLES APPROVED — TER-005 MODEL A LOGICAL OWNERSHIP CLOSED — TER-005 source-edge datum loci OWNER-APPROVED (2026-11-23); other source landmark nominations remain BLOCKED  
**Reference:** `../TER-SOURCE-COORDINATE-REVIEW-BOARD.svg`  
**Related owner gate:** `OWNER-SEMANTIC-DECISION-BOARD.md`  
**Purpose:** capture pixel-space landmark nominations only after the corresponding semantic role is explicitly approved.

## Gate rule

TER-004 A–D have owner approval for one ridge placement attached to the cliff feature’s authoritative top boundary. This semantic approval does not nominate either visible edge as a source coordinate. TER-003 Model A logical ownership is approved across A–D; TER-005 seam ownership and TER-007 vertex/footprint ownership remain `OPEN`; TER-004 logical ownership is already approved. Every nomination row below remains `BLOCKED` until its exact visual landmark is separately inspected and nominated with evidence. Do not fill a coordinate merely because a pixel looks visually central, touches a source edge, lies on a palette-mask contour, or aligns with the review-board grid.

For TER-004 A–D, record the family-level Option A decision reference, then identify and measure both visible internal art landmarks separately for each variant; neither measurement creates a second logical anchor. For TER-003, Model A ownership is closed but source landmark nomination is still a separate blocked gate. TER-005 Model A logical ownership is now approved. Its two source-edge landmark loci have been measured and proposed separately below; owner approval was recorded on 2026-11-23. TER-007 logical vertex/footprint ownership remains open. If a role is `REVISE` or `UNRESOLVED`, keep its rows blocked. A family approval does not automatically approve all A–D variants unless the owner explicitly says it applies to each variant.

## Coordinate convention

- Source image coordinate system: origin `(0,0)` at the top-left pixel.
- Coordinates identify pixel centers using integer pixel indices `x=0..63`, `y=0..63`.
- The review-board grid labels multiples of 8 for visual navigation only; a nominated point may be any source pixel and must be supported by visual/semantic evidence.
- Record the landmark as `(x,y)` and separately record the semantic edge/vertex it represents. Do not conflate a visible pixel, logical attachment, or destination rectangle.
- Do not infer scale, offsets, crop, destination bounds, clipping, overlap, or walkability from a coordinate nomination.

## Nomination register

TER-005 now has evidence-backed source-edge loci proposed for owner confirmation. The remaining non-TER-005 coordinates and evidence fields intentionally remain empty.

| Asset variant | Semantic role | Gate status | Owner decision reference | Landmark name | Source pixel `(x,y)` | Evidence / rationale |
|---|---|---|---|---|---|---|
| TER-004-A | Ridge/turf landmark(s) | BLOCKED | — | — | — | — |
| TER-004-B | Ridge/turf landmark(s) | BLOCKED | — | — | — | — |
| TER-004-C | Ridge/turf landmark(s) | BLOCKED | — | — | — | — |
| TER-004-D | Ridge/turf landmark(s) | BLOCKED | — | — | — | — |
| TER-003-A | Face upper/lower join(s) | BLOCKED | — | — | — | — |
| TER-003-B | Face upper/lower join(s) | BLOCKED | — | — | — | — |
| TER-003-C | Face upper/lower join(s) | BLOCKED | — | — | — | — |
| TER-003-D | Face upper/lower join(s) | BLOCKED | — | — | — | — |
| TER-005-A | Foot upper join | APPROVED SOURCE DATUM | Model A approved | FOOT_UPPER_JOIN_EDGE | x=0..63, y=0 | Authored TER-003 continuation; 4 face comparisons measured, VMA-SEAM-01 pass; no pairing selected |
| TER-005-A | Foot ground join | APPROVED SOURCE DATUM | Model A approved | FOOT_GROUND_JOIN_EDGE | x=0..63, y=63 | Exact 64/64 RGBA match to TER-002-v2 top edge |
| TER-005-B | Foot upper join | APPROVED SOURCE DATUM | Model A approved | FOOT_UPPER_JOIN_EDGE | x=0..63, y=0 | Authored TER-003 continuation; 4 face comparisons measured, VMA-SEAM-01 pass; no pairing selected |
| TER-005-B | Foot ground join | APPROVED SOURCE DATUM | Model A approved | FOOT_GROUND_JOIN_EDGE | x=0..63, y=63 | Exact 64/64 RGBA match to TER-002-v2 top edge |
| TER-005-C | Foot upper join | APPROVED SOURCE DATUM | Model A approved | FOOT_UPPER_JOIN_EDGE | x=0..63, y=0 | Authored TER-003 continuation; 4 face comparisons measured, VMA-SEAM-01 pass; no pairing selected |
| TER-005-C | Foot ground join | APPROVED SOURCE DATUM | Model A approved | FOOT_GROUND_JOIN_EDGE | x=0..63, y=63 | Exact 64/64 RGBA match to TER-002-v2 top edge |
| TER-005-D | Foot upper join | APPROVED SOURCE DATUM | Model A approved | FOOT_UPPER_JOIN_EDGE | x=0..63, y=0 | Authored TER-003 continuation; 4 face comparisons measured, VMA-SEAM-01 pass; no pairing selected |
| TER-005-D | Foot ground join | APPROVED SOURCE DATUM | Model A approved | FOOT_GROUND_JOIN_EDGE | x=0..63, y=63 | Exact 64/64 RGBA match to TER-002-v2 top edge |
| TER-007-A | Outer-left composite junction | BLOCKED | — | — | — | — |
| TER-007-B | Outer-right composite junction | BLOCKED | — | — | — | — |
| TER-007-C | Inner-left composite junction | BLOCKED | — | — | — | — |
| TER-007-D | Inner-right composite junction | BLOCKED | — | — | — | — |

## Separate downstream records — not part of source-coordinate nomination

For each approved landmark, a later geometry review must independently establish:

1. logical attachment boundary or vertex, including directed-edge ownership;
2. destination rectangle and logical feature footprint;
3. source-to-destination scale profile, per role and `document.tileSize` behavior;
4. offset / overhang;
5. clipping and overlap / occlusion ownership;
6. fixture-backed expected bounds and actual Pixi-rendered output.

These fields remain `OPEN` in `ROLE-GEOMETRY-APPROVAL-PACKET.json`. A coordinate nomination alone cannot close any of them.

## Governance

This worksheet is staging documentation only. It does not authorize source asset edits, planner values, runtime changes, MapDocument changes, asset binding, commit/push/PR/merge/deploy, or integration into World-of-vendrith.
