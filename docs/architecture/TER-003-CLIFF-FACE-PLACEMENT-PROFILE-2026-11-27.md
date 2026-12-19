# Stage 8B — TER-003 Cliff Face Placement Profile

Date: 2026-11-27  
Repository: `Map-editor-vendrith`  
Status: **EVIDENCE-BASED ROLE PROFILE — PROPOSAL ONLY — OWNER RATIFICATION PENDING — NOT IMPLEMENTED**  
Asset: `TER-003` — Dirt Cliff Face v4, variants A–D.

## 1. Executive disposition

TER-003 is the vertical soil-wall visual role of a cliff. It is derived from the same logical `CliffFeature` that owns the cliff footprint and boundary topology. TER-003 does not own a second footprint, boundary segment, collision shape, or gameplay surface.

Its source package provides four 64×64 opaque RGBA variants. The four variants are non-directional texture variants, not compass orientations. Source diagnostics establish seamless image-edge behavior within and across variants, but do not establish the renderer's destination dimensions, anchor, offset, crop, overhang, clipping, or draw order.

**Placement remains blocked.** The package status is candidate / pending project owner review; it is not integrated into this repository's runtime assets.

## 2. Source identity and integrity

Source files: `dirt_cliff_face_A_v4.png` through `dirt_cliff_face_D_v4.png`.

| Variant | Dimensions / encoding | SHA-256 |
|---|---|---|
| A | 64×64 PNG, RGBA8, opaque, 8 colors | `fa0c6d81a2738edc174e7326b079ff2f1128a48a99015bc8089284d58d29eb53` |
| B | 64×64 PNG, RGBA8, opaque, 8 colors | `baa3ac5ab5ff474a6f3cb24b82aabf623069143962a7e1a346c2c1258709d238` |
| C | 64×64 PNG, RGBA8, opaque, 8 colors | `b48ce454545585bba191557ce475beef6d5ee041c893192125e648b47b655774` |
| D | 64×64 PNG, RGBA8, opaque, 8 colors | `aa91957329845e13a902b673857b994bee2b1ad816a05c6bc7a9a62b39e5e195` |

The source package metadata and SHA256SUMS identify these reviewed binaries. Preserve them byte-for-byte. Do not resize, re-encode, recolor, rotate, mirror, or mutate them during registry loading.

The package's reference archive label says v3 while its delivered image revision is v4. Preserve this historical metadata discrepancy; do not silently rewrite provenance. Resolve the archive/revision naming at a separate provenance reconciliation gate.

## 3. Source-space and semantic role

Coordinate convention: source origin top-left, +X right, +Y down; integer pixel indices.

- Native image bounds are [0,64)×[0,64).
- The source pixels are fully opaque. Alpha does not define wall collision or the logical cliff boundary.
- A–D are texture variations. They are not directional and have no compass-specific semantics.
- The face is the vertical wall visual below TER-004 ridge and above TER-005 foot band in the documented cliff composition.
- No source row is approved as a renderer anchor, pivot, crop boundary, or logical height datum by this profile.

The full 64×64 source bounds are known as file bounds only. They are not an approved renderer `sourceRect`; a future crop would require a measured role-specific contract.

## 4. Seam and adjacency evidence

### 4.1 Individual self-tiling

For each of A, B, C, and D, the seam diagnostic reports:
- horizontal x=63 → x=0: mean RGB delta 0.00;
- vertical y=63 → y=0: mean RGB delta 0.00;
- four-corner continuity: maximum pairwise corner RGB mean delta 0.00.

This supports source-image edge continuity for self-repetition in both axes. It does not establish that a 64×64 face should be placed as a full logical cell, or that vertical repetition is appropriate for every cliff height/topology.

### 4.2 Mixed variants

The seam diagnostic's 4×4 matrix reports:
- horizontal A–D transitions: mean RGB delta 0.00–9.40;
- vertical A–D transitions: mean RGB delta 0.00–13.56.

Same-letter pairings are 0.00. Cross-variant transitions are not pixel-identical, but the source report classifies its measured edge transitions as technically acceptable. Resolver logic must not assume same-letter pairing is mandatory.

### 4.3 TER-004 upper adjacency

The TER-004 seam report measures all 16 TER-004 bottom-edge y=63 → TER-003 v4 top-edge y=0 combinations:
- mean RGB delta range 0.00–13.56;
- all 16 are classified TECHNICAL PASS;
- no fixed same-letter pairing is required by that matrix.

This is scanline evidence only. It is not a renderer-backed proof that the ridge and wall overlap correctly or that the visual silhouette has no gap.

### 4.4 TER-005 lower adjacency

The TER-005 calibration compares TER-003 y=63 → TER-005 y=0 for all 16 combinations:
- VMA-SEAM-01 threshold: mean RGB delta ≤14.76 with exact alpha equality;
- 16/16 PASS;
- mean RGB delta range 5.9583–12.9740.

The lower edge is therefore within the calibrated source-pixel gate for every A–D combination. It does not establish a fixed variant pairing or destination placement.

### 4.5 Conflicting QA summary values

The TER-003 visual QA report summarizes cross-variant boundary ranges as horizontal 0.00–6.05 and vertical 0.00–5.98. The detailed seam diagnostic reports maxima of 9.40 and 13.56 respectively. These figures are not consistent as written and the QA summary does not explain a different measurement scope or threshold.

For architecture decisions, retain the detailed 4×4 seam matrix as the explicit per-pair evidence and record the summary discrepancy as unresolved. Do not silently choose the more favorable range. Reconciliation should reproduce both calculations from the original PNGs and update the authoritative QA report without altering source assets.

## 5. Proposed placement record

Proposed semantic role: `cliff.face`.

A resolved placement record must keep these concepts separate:
- exact `assetId` and `sourceDigest`;
- integer `sourceRect`;
- integer logical-pixel `destinationRect`;
- named `anchor`;
- integer `offset`;
- explicit `clipRect`, if any;
- explicit `overhangFootprint`, if any;
- sampling policy;
- semantic render band.

| Field | Evidence / disposition |
|---|---|
| Asset / digest | Known per A–D; exact digest mandatory |
| Source bounds | 64×64 file bounds known |
| Source crop | Unresolved; no crop approved |
| Destination rectangle | Unresolved |
| Anchor / pivot | Unresolved |
| Offset / draw origin | Unresolved |
| Clipping / occlusion | Unresolved |
| Overhang footprint | Unresolved |
| Sampling | Nearest-neighbor is Stage 7 proposal only; owner ratification and renderer tests pending |
| Semantic band | `cliff.face`; numeric z-index/order unresolved |

Stage 7's 32×32 logical-cell / 2× source-density convention remains a proposal, not an implemented fact or approved TER-003 destination transform. Do not equate the 64×64 file bounds with a 32×32 destination rectangle.

## 6. Topology and gameplay ownership

- The `CliffFeature` owns logical footprint and elevation.
- The map-wide `boundarySegments` collection represents each boundary edge once.
- TER-003 is a visual projection of the owning cliff boundary; it is not a second edge owner.
- TER-003's opaque pixels do not define collision, navigation, passability, or walkability.
- TER-004 ridge and TER-005 foot are visual roles adjacent to the same cliff feature; they must not create duplicate geometry or gameplay surfaces.
- The visual sequence `TER-004 → TER-003 → TER-005` is semantic adjacency, not numeric renderer z-order.
- Wall height, vertical repeat count, and destination span must derive from approved map/editor semantics, not be inferred from the 64-pixel artwork alone.

## 7. Renderer and QA acceptance gates

Before runtime placement:
1. Owner reviews TER-003 v4 and separately approves asset use.
2. License/provenance clearance is recorded.
3. Renderer framework and Stage 7 coordinate baseline are ratified.
4. A coordinate-grid fixture shows source and destination pixel rulers.
5. A placement profile defines face destination span from cliff topology/elevation.
6. Capture TER-004→TER-003 and TER-003→TER-005 joins across all 16 variant combinations at renderer output.
7. Test short, tall, adjacent, stepped, and multi-segment cliff walls.
8. Test horizontal/vertical repeats and mixed A–D transitions; ensure no unintended seams, gaps, or visual banding.
9. Define explicit clipping, overlap, overhang and draw-order behavior.
10. Verify deterministic variant selection across save/reload, undo/redo, and camera movement.
11. Verify visual art cannot mutate footprint, boundary ownership, collision, navigation, or walkability.
12. Approve golden captures and pixel-diff tolerances.

## 8. Blocking decisions

- Project owner approval of TER-003 v4.
- License/provenance clearance and archive/revision label reconciliation.
- Reproduction of the conflicting QA seam summary.
- Renderer selection and owner ratification of coordinate/sampling baseline.
- Face destination span, anchor, offset, crop, clipping, overhang, and draw order.
- Cliff height-to-face placement mapping and repeat policy.
- Deterministic A–D resolver policy.
- Renderer-backed composed visual QA.

## 9. Final disposition

**TER-003 FACE ROLE AND SOURCE ADJACENCY PROFILE DOCUMENTED; RENDERER PLACEMENT BLOCKED.**

This is a documentation-only profile. It does not approve TER-003 for runtime use and does not authorize drawing it with guessed transforms. No PNG, runtime asset, editor implementation, map schema, database, or World-of-vendrith repository was changed. No commit, push, PR, merge, branch operation, or deployment was performed.
