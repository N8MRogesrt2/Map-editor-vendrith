# TER-005 A–D — Visual Landmark Nomination Review

**Status:** OWNER-APPROVED SOURCE-EDGE DATUMS — RENDERER GEOMETRY PENDING  
**Visual review:** four native 64×64 RGBA assets, inspected at 8× nearest-neighbor scale with an 8-pixel source grid.  
**Logical ownership:** Owner-approved Model A derived transition, shared across A–D.  
**Authority:** source-art landmark proposal only; no renderer anchor or geometry approval.

## 1. Visual finding

TER-005 A–D are fully opaque and use the complete 64×64 canvas. No unique internal semantic landmark or silhouette boundary is isolated consistently across the four variants. The visible internal rock/strata texture varies by variant and does not provide a defensible shared point anchor.

The only defensible landmarks are the two authored horizontal connection edges. They are nominated as edge loci (64 source pixels each), not as single points:

| Landmark | Source locus | Meaning | Evidence |
|---|---|---|---|
| FOOT_UPPER_JOIN_EDGE | x=0..63, y=0 | TER-005 upper source edge; authored continuation from TER-003 face | All 16 TER-003×TER-005 row comparisons measured; all pass VMA-SEAM-01; no pairing selected |
| FOOT_GROUND_JOIN_EDGE | x=0..63, y=63 | TER-005 lower source edge; authored transition into TER-002-v2 ground | All 4 variants exact RGBA match across 64/64 pixels to TER-002-v2 top row |

## 2. Per-variant record

| Variant | Upper edge locus | Upper mean RGB L1 range across 4 face variants | Lower edge locus | Lower exact RGBA match |
|---|---|---:|---|---:|
| TER-005-A | x=0..63, y=0 | 7.7240–12.9740 | x=0..63, y=63 | 64/64 |
| TER-005-B | x=0..63, y=0 | 5.9583–12.8021 | x=0..63, y=63 | 64/64 |
| TER-005-C | x=0..63, y=0 | 7.7656–11.6823 | x=0..63, y=63 | 64/64 |
| TER-005-D | x=0..63, y=0 | 8.8229–12.1771 | x=0..63, y=63 | 64/64 |

## 3. Interpretation and approval gate

1. These two loci describe where the source art connects to neighboring bands; they do not say where the renderer places the image.
2. The upper edge is a valid authored seam datum, but its color-similarity screen does not select a matching TER-003 variant.
3. The lower edge is pixel-exact to the one TER-002-v2 source row for every TER-005 variant; this does not create a variant-pairing rule.
4. No internal pixel, center point, or palette boundary is nominated as an anchor.
5. Owner approved both source-edge datum loci on 2026-11-23. Approval is limited to the source-art loci; it does not approve renderer anchor points, scale, destination bounds, offsets, clipping, overlap, or Pixi output.

## 4. Explicitly not approved

- Point anchor coordinates or logical attachment points.
- Source crop, destination rectangle, scale, offset, overhang, clipping, overlap, or footprint.
- Renderer composition, golden renders, collision, passability, or walkability.
- Source asset modification, runtime/planner/MapDocument changes, or World-of-vendrith integration.

## 5. Reproducibility

- Native source measurements: TER-005-VISUAL-LANDMARK-MEASUREMENTS.json.
- Upper seam evidence: TER-003-TER-005-EDGE-COMPATIBILITY.json.
- Lower seam evidence: TER-005-TER-002-EDGE-COMPATIBILITY.json.
- Visual contact sheet: TER-005-VISUAL-LANDMARK-REVIEW.png.
- Source PNG SHA-256 and per-row RGBA SHA-256 are recorded per variant in the JSON.

## 6. Owner approval record

APPROVED — 2026-11-23: FOOT_UPPER_JOIN_EDGE and FOOT_GROUND_JOIN_EDGE are accepted for TER-005 A–D as 64-pixel horizontal source-edge loci. They remain distinct from renderer anchor points and destination geometry.
