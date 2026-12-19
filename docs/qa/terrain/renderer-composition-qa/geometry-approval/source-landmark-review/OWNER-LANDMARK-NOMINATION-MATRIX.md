# Owner Review — Semantic Landmark Nomination Matrix

**Status:** TER-005 EDGE DATUMS OWNER-APPROVED — NO POINT ANCHOR APPROVED  
**Related evidence:** `SOURCE-LANDMARK-EVIDENCE-REVIEW.md`, `SOURCE-LANDMARK-MEASUREMENTS.json`, `../TER-SOURCE-COORDINATE-REVIEW-BOARD.svg`.

This matrix translates measured source observations into review questions. TER-005 source-edge loci are proposed for owner confirmation; they are not numeric point anchors and do not infer renderer placement.

| Role / asset | Observable source reference | Landmark concept to review | Question that must be answered | Not implied |
|---|---|---|---|---|
| TER-004 A–D ridge | Owner-approved Option A: one ridge placement attached to the cliff feature’s authoritative top boundary. Row `y=0` matches `TER-001/grass_base.png` row `y=0` exactly; per-column lower grass-palette envelope measured separately for A–D (see `TER-004-VISUAL-LANDMARK-MEASUREMENTS.md`) | Turf-surface continuity reference; cliff-facing grass-mask lower-envelope profile | Are these measured internal visual references named and interpreted correctly while remaining subordinate to the single logical ridge placement? | Neither row `y=0` nor any lower-envelope Y value is an approved placement anchor, crop, or destination bound |
| TER-003 A–D face | Full opaque source canvas; upper and lower source edges participate in measured adjacency | `FACE_UPPER_JOIN` / `FACE_LOWER_JOIN` | Should face placement be referenced to the ridge/face seam, face/foot seam, or both as separate constraints? | Source edge y=0/63 is not a renderer origin or destination size |
| TER-005 A–D foot | Owner-approved Model A derived transition; upper source row measured against all TER-003 bottom rows; lower source row exact to TER-002-v2 top row | FOOT_UPPER_JOIN_EDGE (x=0..63,y=0) / FOOT_GROUND_JOIN_EDGE (x=0..63,y=63) | OWNER-APPROVED 2026-11-23: both source-edge loci are visual seam datums; no internal point landmark was visually isolated | Edge loci are not point anchors; no walkability, collision, or destination bounds inferred |
| TER-007-A outer-left | Authored right-edge join to TER-007-B left; right-edge join to TER-004 ridge documented | `OUTER_LEFT_CORNER_JUNCTION` | Which logical outer turn vertex/boundary pair does the composite attach to? | Grass mask bbox `[36,0,63,27]` is not a footprint |
| TER-007-B outer-right | Authored left-edge join to TER-007-A right; left-edge join to TER-004 ridge documented | `OUTER_RIGHT_CORNER_JUNCTION` | Which logical outer turn vertex/boundary pair does the composite attach to? | Grass mask bbox `[0,0,27,27]` is not a footprint |
| TER-007-C inner-left | Authored right-edge join to TER-007-D left; bottom-edge join to TER-007-B top | `INNER_LEFT_CORNER_JUNCTION` | Which logical concave turn vertex/boundary pair does the composite attach to? | Full-canvas grass bbox is non-discriminating; not a footprint |
| TER-007-D inner-right | Authored left-edge join to TER-007-C right; bottom-edge join to TER-007-A top | `INNER_RIGHT_CORNER_JUNCTION` | Which logical concave turn vertex/boundary pair does the composite attach to? | Full-canvas grass bbox is non-discriminating; not a footprint |

## Approval sequence

1. Confirm or rename the semantic landmark concepts above.
2. For each role, identify the logical feature boundary/vertex that owns the landmark.
3. Only after the concept is approved, record exact source coordinates from the coordinate review board; allow variant-specific coordinates where contours differ.
4. Keep source anchor, logical attachment, destination rectangle, and clipping as separate fields.
5. Leave any unclear role marked `UNRESOLVED`; do not fill gaps with center/bottom-center defaults.

## Current decision state

- TER-004 turf-surface continuity and cliff-facing lower-envelope references: measured per variant; visual-only, not anchor nominations. Other role landmark names remain proposed for discussion only.
- Exact source landmark coordinates: not nominated / not approved.
- Logical attachment points: not nominated / not approved.
- Anchor model: none selected.
- Scale, destination bounds, offsets, crop, clipping, overlap: unresolved.
- Runtime and repository integration: not authorized or performed.
