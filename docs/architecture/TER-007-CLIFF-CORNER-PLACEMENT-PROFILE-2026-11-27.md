# Stage 8D — TER-007 Cliff Corner Placement Profile

Date: 2026-11-27
Repository: `Map-editor-vendrith`
Status: **SOURCE ROLE / AUTHORED ORIENTATION APPROVED — LOGICAL CORNER OWNERSHIP OPEN — RENDERER PLACEMENT BLOCKED — NOT IMPLEMENTED**
Asset: `TER-007` — Dirt Cliff Corner Transitions v1.0, variants A–D.

## 1. Executive disposition

TER-007 is a family of four fixed-orientation, opaque composite corner artworks for 90-degree cliff turns. The package and owner semantic board define:
- A: outer-left convex corner;
- B: outer-right convex corner;
- C: inner-left concave corner;
- D: inner-right concave corner.

The exact authored PNG must be used for each role. Do not mirror, rotate, crop, or decompose a corner into TER-004 ridge, TER-003 face, and TER-005 foot placements. The semantic role and authored adjacency mapping are approved. The logical vertex/boundary owner, composite footprint, suppression of straight placements, and overlap/clipping ownership remain open.

Each source is a 64×64, 8-bit RGBA PNG, fully opaque. The source canvas is the only evidenced source rectangle. No pixel mask or grass-palette bounding box is an approved logical footprint, anchor, crop, or destination bound.

**TER-007 is not runtime-ready.** Owner asset approval dated 2026-11-23 is recorded in the owner addendum, but license status remains unknown; runtime testing and repository integration remain absent. This profile documents source and topology constraints without inventing renderer placement.

| Item | Disposition |
|---|---|
| Asset identity | TER-007 A–D; exact source digest required |
| Native source | 64×64 RGBA8; fully opaque |
| A / B | Outer-left / outer-right convex corners |
| C / D | Inner-left / inner-right concave corners |
| Orientation | Fixed authored orientation; no transforms |
| Composition | One opaque composite placement per resolved corner role |
| Authored joins | Four documented edge relationships; source scanline values reproduced below |
| Logical corner vertex / boundary owner | OPEN |
| Composite logical footprint | OPEN |
| Straight ridge/face/foot suppression | OPEN |
| Source crop / destination / anchor / clip | OPEN |
| Runtime eligibility | Not approved; no integration |

## 2. Source identity and integrity

The four primary files were read directly from the candidate repository and independently checked during this audit.

| Variant | Role | Colors | Alpha | SHA-256 |
|---|---|---:|---|---|
| A | Outer-left | 15 | 255 throughout | `c5dc70f2b052622bfd5d932bf0bcc124603176f1d261e2891f8637aa563a8c7c` |
| B | Outer-right | 15 | 255 throughout | `8c6f9f897b18a099957173ea36b8ec9e106e928d37903cbcaf9feac4cf57080c` |
| C | Inner-left | 14 | 255 throughout | `317058624f7eac6bd47e21f2312a38b5d0fa2d944202de5519b7911e48e9ad48` |
| D | Inner-right | 14 | 255 throughout | `93ddcd9187b95a4115ad5d73fddeb95dec09613a9e20a76ea27a8546e627cf54` |

All files are 64×64, bit depth 8, PNG color type 6 (RGBA). The hash values match the candidate metadata and source manifest. Preserve all four binaries byte-for-byte.

The native source bounds are [0,64)×[0,64). This is a file-canvas bound only. It does not approve a renderer source crop or destination rectangle.

## 3. Authored topology and fixed orientation

The approved semantic lookup is:

| Variant | Semantic role | Turn class | Required source |
|---|---|---|---|
| A | `CLIFF_CORNER_OUTER_LEFT` | Convex outer-left | TER-007-A exactly |
| B | `CLIFF_CORNER_OUTER_RIGHT` | Convex outer-right | TER-007-B exactly |
| C | `CLIFF_CORNER_INNER_LEFT` | Concave inner-left | TER-007-C exactly |
| D | `CLIFF_CORNER_INNER_RIGHT` | Concave inner-right | TER-007-D exactly |

These labels identify authored artwork roles. They do not by themselves identify the logical vertex coordinate, directed boundary pair, owning feature, or placement footprint.

The logical geometry baseline uses integer grid cells and directed unit boundary segments, with the high-ground footprint on the directed edge's left side in x-east/y-south coordinates. Segment direction is topology/ownership data, not a sprite rotation instruction. TER-007 selection must be derived from validated cliff-feature topology, not a generic ground-terrain neighbor mask.

### 3.1 Fixed source orientation

- Do not horizontally or vertically flip A–D.
- Do not rotate A–D by 90°, 180°, or 270°.
- Do not synthesize a missing authored role from another variant.
- If topology cannot resolve one unique supported role, fail closed or use an explicit non-corner fallback policy approved separately. Never guess a transform.

The candidate QA reports that left/right variants are not simple mirrors. A fresh pixel-by-pixel comparison against a horizontally flipped counterpart found 63.23% differing pixels for A vs flipped B and 75.32% for C vs flipped D. The original QA reports 63.17% and 75.20%, respectively. Because the historical report does not specify its exact difference metric, these figures are retained as a measurement-method reconciliation note, not treated as a failed asset gate. Both independent results support the same conclusion: the variants are not mirror-equivalent.

## 4. Authored adjacency evidence

The source seam diagnostic records four corner-to-corner joins and four corner-to-ridge joins. The four corner-to-corner edge comparisons were independently decoded and recalculated from the current native RGBA PNGs in this audit. Mean RGB delta is the arithmetic mean of absolute RGB channel differences across the 64 corresponding edge pixels; alpha was fully opaque in all source images.

### 4.1 Corner-to-corner joins

| Authored join | Edge comparison | Mean RGB delta | Source result |
|---|---|---:|---|
| Outer headland | A right → B left | 2.43 | Reproduced |
| Inner alcove | C right → D left | 3.16 | Reproduced |
| Inner-left to outer-right | C bottom → B top | 10.90 | Reproduced |
| Inner-right to outer-left | D bottom → A top | 12.02 | Reproduced |

These are source-edge compatibility observations. They do not prove renderer alignment, no-gap composition, placement offsets, or which logical boundary records own the corner.

### 4.2 Corner-to-ridge joins

The existing TER-007 seam diagnostic reports these comparisons against TER-004-A:

| Corner edge | TER-004-A edge | Mean RGB delta | Evidence status |
|---|---|---:|---|
| A right | Left | 4.70 | Existing source report |
| B left | Right | 4.21 | Existing source report |
| C right | Left | 4.06 | Existing source report |
| D left | Right | 4.68 | Existing source report |

These four values were cross-checked against the candidate diagnostic but were not independently recalculated in this pass. The diagnostic describes exact turf-band agreement on rows y=0..25 for these joins, with the lower corner artwork tapering into cliff-foot/lower-ground content. This remains source-art evidence only.

### 4.3 Documented pair rules

- A right ↔ B left forms the authored outer headland pair.
- C right ↔ D left forms the authored inner alcove pair.
- C bottom ↔ B top and D bottom ↔ A top are the two documented vertical pairings.
- These relationships do not create permission to repeat, mirror, rotate, or auto-compose corners outside their documented source topology.
- No complete corner-to-TER-003 face or corner-to-TER-005 foot pixel matrix is established by these joins.

## 5. Opaque composite behavior

All four variants are fully opaque across all 4,096 pixels. TER-007 is therefore not an alpha-cutout overlay.

The owner semantic board explicitly approves one opaque composite placement per resolved corner role and prohibits automatic decomposition into separate ridge/face/foot layers. The renderer must not silently stack the full TER-007 composite on top of all straight TER-004/003/005 placements if that creates duplicate opaque artwork or hides required neighboring segments.

However, the exact suppression/replacement footprint is not approved. The following remain unresolved:
- whether a corner is attached to one logical turn vertex or a pair of directed boundary segments;
- whether A/B or C/D represent separate placements in a larger authored pair or independent corner topology objects;
- which straight ridge, face, and foot placements are suppressed or replaced;
- how neighboring straight segments meet the composite;
- whether any overlap is intentional and which feature owns clipping at a junction.

Do not infer the footprint from opaque pixels, grass-palette bounds, visual center, source canvas edges, or preview-sheet placement.

## 6. Logical ownership boundary

The normative cliff model provides:
- one stable logical footprint and elevation per `CliffFeature`;
- one map-wide `boundarySegments` collection;
- exactly one owner per geometric edge;
- higher-feature ownership for unequal-height shared edges;
- deterministic record ownership but no cliff art for equal-height shared edges;
- topology-derived convex/concave turns.

The existing owner semantic board approves TER-007's four visual roles and authored adjacency, but explicitly leaves the logical vertex/boundary owner and composite footprint OPEN for A–D. The broad geometry audit's statement that TER-007 is selected from directed boundary turn topology must not be misread as approval of a particular vertex-to-asset attachment or footprint.

Therefore this profile does not define a TER-007-owned footprint, duplicate boundary, collision shape, navigation surface, or walkability rule. The authoritative cliff feature and map-wide boundary model remain the only logical geometry authorities. A future explicit owner decision must identify how each corner composite attaches to that topology and what straight placements it replaces.

## 7. Proposed visual placement record — unresolved fields

Proposed semantic role family: `cliff.corner`, with the four fixed subroles above.

| Placement field | Evidence / disposition |
|---|---|
| Asset ID / digest | Known per A–D; exact digest required |
| Source bounds | Full 64×64 canvas known |
| Source crop | Unresolved; no smaller crop evidenced |
| Logical feature owner | Unresolved at the corner vertex / boundary-pair level |
| Logical attachment | Unresolved; no vertex or boundary pair nominated |
| Composite footprint | Unresolved |
| Destination rectangle / size | Unresolved |
| Anchor / pivot | Unresolved |
| Scale / tile-size conversion | Unresolved; TER-007's stated 32×32 / 2× authoring convention is not a universal renderer approval |
| Offset / origin | Unresolved |
| Straight-role suppression | Unresolved |
| Clipping / overlap / occlusion | Unresolved |
| Sampling | Nearest-neighbor is a package convention/proposal; renderer ratification pending |
| Semantic draw band | Corner role is visual; exact ordering relative to ridge/face/foot requires composition approval |
| Collision / navigation | Separate logical/gameplay authority; never inferred from art |

## 8. QA caveats and provenance limits

1. The TER-007 owner addendum records asset owner approval on 2026-11-23. It does not clear license/provenance; license status remains UNKNOWN.
2. The candidate metadata and visual QA report record 64×64 RGBA, palette counts, full opacity, and fixed corner roles. The package itself remains not integrated.
3. The four corner-to-corner edge metrics were reproduced from native PNGs in this audit. Corner-to-ridge metrics remain sourced from the existing seam diagnostic.
4. The source QA's flip-difference percentages differ slightly from a fresh pixel-inequality calculation. The historical metric definition is not stated, so both results are recorded without rewriting the source QA.
5. Preview 3×3 and 5×5 sheets are authored mock compositions, not renderer golden images or proof of topology resolver behavior.
6. The logical geometry fixture's TER-007 checks verify role lookup and source hashes, not a production topology-to-art resolver.
7. Renderer, collision, navigation, persistence, undo/redo, and actual map-editor integration tests were not run.

## 9. Renderer acceptance gates

Before TER-007 runtime placement:
1. Obtain an explicit owner decision for each role's logical vertex/boundary-pair ownership.
2. Define whether each source corner is a single placement or part of a paired composite construction.
3. Approve the composite logical footprint and the exact straight ridge/face/foot suppression rules.
4. Define source-to-destination geometry: crop, destination bounds, anchor, scale, offset, overhang, clipping, and overlap.
5. Resolve how the profile respects the active document's `tileSize`; do not hardcode 32×32 from package metadata.
6. Test all four authored corner-to-corner joins and all four corner-to-ridge joins in the actual renderer.
7. Test corner-to-face and corner-to-foot transitions where the composition requires them.
8. Test outer headlands, inner alcoves, stepped turns, adjacent features, map edges, and multi-segment cliff boundaries.
9. Verify exactly one logical owner per boundary edge and no duplicate visual placements at a shared junction.
10. Verify deterministic role selection across save/reload and undo/redo.
11. Verify visual corner art cannot mutate ground, footprint, collision, navigation, passability, or walkability.
12. Capture renderer golden images and approve pixel-diff tolerances.

## 10. Blocking decisions

- Logical vertex/boundary ownership for TER-007 A–D.
- Composite footprint and straight-placement suppression/replacement.
- Source landmark nomination after logical attachment is decided.
- Destination scale, bounds, anchor, offset, crop, clip, and overlap.
- Numeric draw ordering and renderer integration.
- License/provenance clearance.
- Actual renderer composition and golden QA.

## 11. Final disposition

**TER-007 SEMANTIC ROLES, FIXED AUTHORED ORIENTATION, SOURCE IDENTITY, AND DOCUMENTED SOURCE ADJACENCIES RECORDED; LOGICAL CORNER OWNERSHIP AND RENDERER PLACEMENT BLOCKED.**

This is a documentation-only profile. It does not approve TER-007 runtime placement or integration. No source PNG, candidate archive, staging file, renderer, planner, MapDocument, map schema, database, or World-of-vendrith repository was changed. No commit, push, PR, merge, branch operation, or deployment was performed.
