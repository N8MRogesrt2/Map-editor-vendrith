# Cliff Asset Visual-to-Logical Mapping — Proposal

Status: OWNER-APPROVED SEMANTIC MAPPING — STAGING PLANNER UPDATED
Scope: TER-003, TER-004, TER-005, TER-007 source candidates only.
Owner approval recorded 2026-11-23. Approval covers semantic roles, documented adjacency, and opaque composite-corner handling only; it does not grant asset final approval, runtime integration, or numeric placement geometry.

## 1. Evidence basis

This mapping is based on:
- Native inspection of all 16 primary PNGs (A–D for TER-003/004/005/007).
- `TER-003/dirt_cliff_face_visual_qa.md` and `dirt_cliff_face_seam_diagnostic.md`.
- `TER-004/metadata.json` and `TER-004/visual_qa_report.md`.
- `TER-005/TER-005_metadata.txt`, `TER-005_visual_qa.md`, and `TER-005_seam_diagnostic.md`.
- `TER-007/TER-007_metadata.txt`, `TER-007_visual_qa.md`, and `TER-007_seam_diagnostic.md`.
- Source pixel measurements in `source-art-measurements/TER-SOURCE-ART-GEOMETRY-REPORT.md`.

All primary images are opaque 64×64 RGBA composites. TER-007 metadata explicitly defines a 32×32 logical game cell and nearest-neighbor scaling. Thus 64×64 is a 2× source-art density relative to that logical cell, but this does not by itself determine runtime destination sizing or placement.

## 2. Proposed semantic role mapping

| Asset | Visual role supported by source | Logical feature relation | Variant interpretation | Confidence |
|---|---|---|---|---|
| TER-003 A–D | Vertical dirt cliff wall / face texture | Face segment below a ridge/top boundary and above foot transition | A–D are texture variants, not directional orientations. Their seams support mixed tiling; select deterministically from a variant pool. | High |
| TER-004 A–D | Grass edge / cliff-top transition with overhanging turf and attached cliff wall | Ridge/top boundary of a cliff feature; visual includes both turf lip and upper wall | A–D are visual variants of the same role, not left/right corner orientation. Metadata describes four different fringe/erosion looks. | High |
| TER-005 A–D | Dirt cliff-foot transition | Lower boundary below cliff face, connecting down into TER-002 walkable dirt ground | A–D are visual variants; source documentation does not define directional orientation. | High |
| TER-007-A | Outer corner — left; convex projecting earth mass | Left-facing convex 90° turn / headland corner | Fixed authored orientation; do not mirror or reinterpret as a generic variant. | High |
| TER-007-B | Outer corner — right; convex projecting earth mass | Right-facing convex 90° turn / headland corner | Fixed authored orientation; do not mirror or reinterpret as a generic variant. | High |
| TER-007-C | Inner corner — left; concave recessed corner | Left-facing concave 90° turn / alcove corner | Fixed authored orientation; pair vertically above TER-007-B per seam diagnostic. | High |
| TER-007-D | Inner corner — right; concave recessed corner | Right-facing concave 90° turn / alcove corner | Fixed authored orientation; pair vertically above TER-007-A per seam diagnostic. | High |

## 3. Evidence-backed adjacency rules

These are semantic adjacency relations from package diagnostics, not pixel placement instructions:

1. Straight vertical cliff stack:
   - TER-004 provides the upper grass/cliff-top transition.
   - TER-003 continues the vertical cliff face below the upper transition.
   - TER-005 continues the lower cliff-foot transition below TER-003.
   - TER-002 is the walkable dirt ground below TER-005.
   - This describes artwork continuity only; it does not assign collision or walkability.

2. Outer headland:
   - TER-007-A is the outer-left corner.
   - TER-007-B is the outer-right corner.
   - Their documented two-tile connection is A right edge to B left edge.
   - Connect horizontal straight ridge sections with TER-004 as described in the TER-007 seam diagnostic.

3. Inner alcove:
   - TER-007-C is the inner-left corner.
   - TER-007-D is the inner-right corner.
   - Their documented horizontal connection is C right edge to D left edge.
   - For the documented vertical turn pairing, C is above B (left turn), and D is above A (right turn).
   - Do not stack TER-007 corner tiles vertically against themselves beyond these documented pairings.

4. TER-003 mixed variants:
   - All 16 ordered A/B/C/D horizontal and vertical variant junctions were measured in its seam diagnostic.
   - Variant choice is not orientation. Avoid adjacent duplicate variants where the approved deterministic variant policy requires it, but do not invent a hard-coded A→B→C→D cycle.

5. TER-004 upper turf:
   - The shared grass row y=0 is pixel-identical to VMA-GRASS-003.
   - The visual QA describes the overhanging grass lip around y≈18–30 and cliff wall beginning around y≈31 in its report; TER-007 seam diagnostic reports boundary-band measurements with turf at side edges y=0..25 and interior overhang dipping lower.
   - These are descriptive source-art observations, not crop bounds. Do not crop the image to the grass mask.

## 4. Important composite-asset warning

TER-007 is not merely an isolated corner fragment with transparent cutouts. Each 64×64 image is fully opaque and visually contains multiple terrain bands: turf, cliff wall, cliff-foot transition, and lower dirt apron. Therefore:
- Do not place TER-007 as a transparent corner decal.
- Do not automatically stack TER-003/004/005 beneath or above TER-007 across its full canvas; that would double-compose opaque bands.
- Treat TER-007 as a composite corner role with explicit neighbor compatibility.
- Any overlap, clipping, masking, or draw-order interaction must be defined by an approved composition plan and validated with golden renders.

## 5. What this mapping does not decide

- Numeric source crop rectangle beyond the measured full source canvas [0,0,63,63].
- Logical anchor, source pivot, destination offset, overhang amount, destination bounds, clip rectangle, or clipping policy.
- Whether an asset should be drawn at 32×32 logical units, larger than one logical cell, or across multiple cells in the actual renderer.
- Exact feature footprint encoding or how boundary segments map to cell coordinates.
- TER-004/TER-007 overlap ownership and how opaque composite corners suppress underlying straight segments.
- Collision profile, walkability, or blocking behavior. Art never determines collision.
- Final candidate approval, licensing/provenance acceptance, or repository integration.

## 6. Proposed planner-level semantic labels

The following owner-approved labels are implemented in the staging-only renderer-neutral mapping table:
- `CLIFF_RIDGE_TOP`: TER-004.
- `CLIFF_FACE`: TER-003.
- `CLIFF_FOOT`: TER-005.
- `CLIFF_CORNER_OUTER_LEFT`: TER-007-A.
- `CLIFF_CORNER_OUTER_RIGHT`: TER-007-B.
- `CLIFF_CORNER_INNER_LEFT`: TER-007-C.
- `CLIFF_CORNER_INNER_RIGHT`: TER-007-D.

TER-007 corner roles are composite placements and must not be automatically decomposed into ridge/face/foot placements without an explicit topology rule.

## 7. Next approval gate

Owner approval received for:
1. The semantic role mapping in section 2.
2. The adjacency relations in section 3, especially TER-007-C above TER-007-B and TER-007-D above TER-007-A.
3. The composite-corner rule in section 4.

The staging planner now contains these semantic labels, fixed TER-007 orientation roles, and the approved vertical pairings (C above B; D above A). TER-007 placements are marked as opaque composites and are never auto-decomposed. Numeric geometry remains unresolved until a separate composition measurement/approval step. Pixi runtime, MapDocument v1, MapLayerKind, asset bindings, and repository integration remain unchanged.
