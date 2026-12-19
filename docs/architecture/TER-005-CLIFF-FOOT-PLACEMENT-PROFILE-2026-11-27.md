# Stage 8C — TER-005 Cliff Foot Placement Profile

Date: 2026-11-27
Repository: `Map-editor-vendrith`
Status: **EVIDENCE-BASED ROLE PROFILE — MODEL A / SOURCE DATUMS OWNER-APPROVED — RENDERER PLACEMENT BLOCKED — NOT IMPLEMENTED**
Asset: `TER-005` — Dirt Cliff Foot Transition v1.0, variants A–D.

## 1. Executive disposition

TER-005 is one visual `CLIFF_FOOT` transition band belonging to the same logical `CliffFeature` that owns the TER-003 `CLIFF_FACE`. Its upper and lower source-edge datums constrain the two ends of that one visual band. TER-005 does not own a second footprint, independent cliff feature, boundary segment, collision shape, navigation rule, or walkability surface.

The owner-approved Model A derived-transition model applies uniformly to variants A–D. The upper visual join derives from the same feature boundary used by TER-003. The lower visual join is constrained against the upper edge of TER-002-v2 walkable dirt ground. This is a semantic/topology relationship, not a pixel-to-world placement transform.

All four source images are 64×64 opaque RGBA PNGs. Their only approved source landmarks are the complete horizontal edge loci at y=0 and y=63. No consistent internal point anchor or silhouette boundary is supported across A–D.

**Placement remains blocked.** Source-edge calibration is complete, but no renderer anchor, crop, scale, destination bounds, offset, clipping, overhang, overlap, or numeric draw order is approved. The asset package remains a candidate and is not runtime-integrated.

| Item | Disposition |
|---|---|
| Asset identity | TER-005 A–D; exact source digest required |
| Native source | 64×64 RGBA8 PNG; fully opaque |
| Variant meaning | Texture variation; no direction or suffix-pairing semantics |
| Upper source datum | `FOOT_UPPER_JOIN_EDGE`, x=0..63, y=0 |
| Lower source datum | `FOOT_GROUND_JOIN_EDGE`, x=0..63, y=63 |
| Upper adjacency | TER-003 bottom → TER-005 top; 16/16 VMA-SEAM-01 pass |
| Lower adjacency | TER-005 bottom → TER-002-v2 top; 4/4 exact RGBA |
| Logical ownership | One `CliffFeature`, one `CLIFF_FOOT` visual band (Model A) |
| Runtime eligibility | Candidate only; not approved or integrated |
| Renderer geometry | Blocked |

## 2. Source identity and integrity

The candidate package identifies TER-005 as Dirt Cliff Foot Transition v1.0. The four primary source files are 64×64 RGBA, fully opaque, and within the 16-color limit.

| Variant | Unique colors | SHA-256 |
|---|---:|---|
| A | 8 | `9f511bc375027cf6ed1b84e2ac4a2adc2bb2114b52272fa028b2502a1c856a50` |
| B | 12 | `21bc169b89a3de39db8b17ca74519c6f01e32c34478c5cc5f3df63f7f008efa3` |
| C | 10 | `fb9bac3c40c56d332524d751b626d3edc297a239d95e143e4c1b99f262e30da3` |
| D | 8 | `d2942161db58e2a0be8d04c3e757460c69f6719c9fc2eecd509c3359de3870c9` |

The hashes above were independently checked against the current candidate PNGs in this audit. They match the package metadata and SHA256SUMS entries. Preserve the source binaries byte-for-byte: do not resize, re-encode, recolor, rotate, mirror, or paint diagnostic guides into them.

The full file bounds are [0,64)×[0,64). This describes the source canvas only; it is not an approved renderer `sourceRect` or crop.

## 3. Source-space landmarks

Coordinate convention: source origin at top-left; +X right; +Y down; zero-based integer pixel indices. Each datum is a 64-pixel horizontal edge locus, not a point.

| Datum | Source locus | Meaning | Authority |
|---|---|---|---|
| `FOOT_UPPER_JOIN_EDGE` | x=0..63, y=0 | Upper TER-005 source edge; authored continuation from TER-003 face | Owner-approved source datum, 2026-11-23 |
| `FOOT_GROUND_JOIN_EDGE` | x=0..63, y=63 | Lower TER-005 source edge; authored transition into TER-002-v2 ground | Owner-approved source datum, 2026-11-23 |

Visual review found no unique internal semantic landmark or silhouette boundary consistently isolated across A–D. TER-005 contains no pixels from the shared VMA-GRASS-003 grass palette. Internal rock/strata texture differs by variant and does not support a shared point anchor.

The two source-edge approvals do **not** approve:
- renderer anchor, pivot, origin, or logical attachment point coordinates;
- source crop or destination rectangle;
- source-to-destination scale, offset, overhang, clipping, or overlap;
- collision, navigation, passability, or walkability.

## 4. Adjacency and calibration evidence

### 4.1 Upper join — TER-003 face to TER-005 foot

The calibration compares TER-003 row y=63 with TER-005 row y=0 at matching x=0..63 for all 4×4 variant combinations.

- Pairings measured: 16/16.
- VMA-SEAM-01: mean RGB delta ≤14.76 and exact alpha equality.
- Result: **16/16 PASS**.
- Mean RGB delta range: **5.9583–12.9740**.
- No A–D pairing is selected or required.

This is a source scanline compatibility gate, not proof of a renderer seam, overlap, or gap-free composed silhouette. It also does not create a second logical boundary owner: the face/foot join is derived from the same `CliffFeature` boundary.

### 4.2 Lower join — TER-005 foot to TER-002-v2 ground

The calibration compares each TER-005 row y=63 with TER-002-v2 row y=0 at matching x=0..63.

| TER-005 variant | Exact RGBA matches | Mean RGB delta | Alpha mismatches |
|---|---:|---:|---:|
| A | 64/64 | 0.0000 | 0/64 |
| B | 64/64 | 0.0000 | 0/64 |
| C | 64/64 | 0.0000 | 0/64 |
| D | 64/64 | 0.0000 | 0/64 |

Result: **4/4 variants exact**, with 64/64 pixels equal for each variant. TER-002-v2 is one ground asset, not an A–D family; this evidence creates no suffix pairing rule.

### 4.3 Evidence boundary

The two measured joins support the source-art relationship:

`TER-003 face bottom → TER-005 foot band → TER-002-v2 ground top`

They do not prove that three opaque 64×64 images can be drawn as full, un-clipped sprites in a renderer. Destination extents, overlap, occlusion, clipping, and draw order still require a renderer-specific contract and composed captures.

## 5. Logical ownership and topology contract

The owner-approved Model A decision (2026-11-23) is carried forward:

1. One `CliffFeature` owns the cliff geometry and its logical footprint/elevation.
2. TER-003 `CLIFF_FACE` and TER-005 `CLIFF_FOOT` are visual projections of that same feature; TER-005 does not create a second feature or footprint.
3. The upper source datum constrains the face-to-foot visual join derived from the same feature boundary.
4. The lower source datum constrains the foot-to-ground visual join against the upper edge of the TER-002 lower-ground region.
5. The two datums constrain opposite ends of one `CLIFF_FOOT` placement. They do not authorize two TER-005 placements or two independently owned seams.
6. Collision, navigation, passability, and walkability remain sourced from logical map/feature data, never from TER-005 pixels or variant choice.

The approved renderer-neutral design contract describes explicit `featureSegmentId` and `boundaryRole` metadata on canonical map-wide `boundarySegments`. The supported roles are `upper_attachment` and `lower_attachment`; each must resolve uniquely to a distinct canonical record owned by the referenced feature and segment. Ambiguous, missing, duplicated, malformed, or elevation-ineligible annotations fail closed.

That metadata remains a design contract only. The authoritative producer/enforcement point and any persisted sidecar/schema migration plan are unresolved. The staging resolver is not connected to persisted topology, the planner, editor, DTO producer, or renderer. No map schema or runtime behavior is approved by this profile.

## 6. Proposed visual placement record

Proposed semantic role: `cliff.foot`; semantic draw band: `CLIFF_FOOT`.

A future placement record must keep these concepts distinct:
- asset identity and exact source digest;
- source bounds/crop in source pixels;
- logical feature and segment references;
- upper/lower topology attachment references;
- source datum loci;
- destination bounds in the active document's logical coordinate system;
- named anchor, offset, overhang, clipping/occlusion policy;
- sampling policy and semantic render band.

| Placement field | Evidence / disposition |
|---|---|
| Asset / digest | Known per A–D; exact digest mandatory |
| Source file bounds | 64×64 known |
| Source crop | Unresolved; no crop approved |
| Source datums | Two horizontal loci approved; not point anchors |
| Logical owner | One `CliffFeature`; Model A approved |
| Topology attachment roles | Design contract approved; producer/persistence not implemented |
| Destination rectangle | Unresolved |
| Anchor / pivot | Unresolved |
| Scale / tile-size conversion | Unresolved |
| Offset / draw origin | Unresolved |
| Overhang / footprint | Unresolved; no independent foot footprint |
| Clipping / overlap / occlusion | Unresolved |
| Sampling | Nearest-neighbor remains a proposal pending renderer/owner ratification |
| Semantic band | `CLIFF_FOOT`; numeric z-index/order unresolved |

The Stage 7 32×32 logical-cell / 2× source-density convention is not an approved TER-005 destination transform. The active document's `tileSize` may vary; do not infer a 32×32 destination from the 64×64 source canvas or reuse TER-002's ground transform without separate evidence.

## 7. QA caveats and documentation reconciliation

1. The candidate visual QA report establishes dimensions, opacity, palette count, and visual constraints; it does not provide numeric edge measurements. Use the calibration report and staging edge evidence for the numeric results in this profile.
2. The candidate seam diagnostic describes intended top/bottom connections and preview tiling, but is not a renderer test.
3. The calibration report says a standalone datum approval record was not located. That sentence conflicts with the existing `TER-005-VISUAL-LANDMARK-NOMINATION.md`, its machine-readable owner decision, and `TER-005-NEXT-WORK-PACKET.md`, all of which record owner approval dated 2026-11-23. This is a documentation-reconciliation item; this profile follows the explicit nomination and owner decision. The source reports have not been rewritten.
4. Source calibration and passing contract tests do not imply asset owner approval for runtime use, license clearance, or renderer acceptance.
5. The 92 passing geometry-approval tests are contract/source-evidence assertions. They do not represent 92 renderer cases or composed-map visual passes.

## 8. Renderer acceptance gates

Before runtime placement:
1. Resolve and record candidate asset owner approval and license/provenance clearance.
2. Ratify the renderer coordinate baseline and active-document `tileSize` behavior.
3. Define a role-specific source-to-destination profile with explicit crop, bounds, anchor, offset, overhang, clipping, and occlusion behavior.
4. Prove how the upper and lower logical attachment references are produced and enforced; resolve persistence/versioning separately.
5. Capture TER-003→TER-005 and TER-005→TER-002 joins for all 16 upper combinations and all four lower variants in the actual renderer.
6. Test short/tall cliffs, straight and stepped runs, corners/junctions, multi-cell features, map edges, and adjacent features.
7. Verify one `CLIFF_FOOT` placement per logical feature segment and no duplicate boundary ownership.
8. Verify deterministic variant resolution across save/reload, undo/redo, and camera movement.
9. Prove that art cannot mutate footprint, collision, navigation, passability, or walkability.
10. Approve golden captures and pixel-diff tolerances.

## 9. Blocking decisions

- Runtime asset owner approval and license/provenance clearance.
- Reconciliation of the conflicting datum-approval sentence in the calibration report.
- Authoritative producer/enforcement point for explicit boundary-role annotations and any persistence/versioning design.
- Renderer framework and coordinate conversion.
- Destination bounds, anchor, scale, offset, crop, overhang, clipping, overlap, and numeric draw order.
- Deterministic A–D variant resolver policy.
- Renderer-backed composed visual QA and golden captures.

## 10. Final disposition

**TER-005 FOOT ROLE, MODEL A OWNERSHIP, SOURCE DATUMS, AND SOURCE ADJACENCY DOCUMENTED; RENDERER PLACEMENT BLOCKED.**

This is a documentation-only profile. It does not approve TER-005 for runtime use or integration. No source PNG, runtime asset, renderer, planner, MapDocument, map schema, database, staging file, or World-of-vendrith repository was changed. No commit, push, PR, merge, branch operation, or deployment was performed.
