# Stage 7 — Renderer Coordinate & Placement Decision Record

Date: 2026-11-27  
Repository: `Map-editor-vendrith`  
Status: **EVIDENCE-BASED DESIGN BASELINE — OWNER RATIFICATION PENDING — NOT IMPLEMENTED**  
Scope: logical map coordinates, pixel coordinate conventions, source density, and placement contract.

## 1. Decision summary

Stage 7 resolves the coordinate vocabulary and records a conservative source-density baseline. It does not claim a finished per-asset placement transform.

| Topic | Stage 7 disposition | Evidence / limitation |
|---|---|---|
| Map grid axes | Adopt existing geometry convention: +X east, +Y south | Owner-approved cliff geometry contract, 2026-11-23 |
| Geometry coordinates | Integer grid vertices and integer cell coordinates; no fractional/diagonal v1 cliff edges | Geometry contract and passing logical fixtures |
| Logical cell baseline | Propose 32×32 logical pixels per map cell | World Builder specification and TER-007 metadata; not renderer execution |
| Candidate source density | 64×64 source pixels = 2× density relative to 32×32 logical cell | TER-001 and TER-002/003/004/005/007 source dimensions; candidate specification |
| Sampling | Propose nearest-neighbor for pixel-art source sampling | World Builder spec and TER-007 metadata; not runtime capture |
| Source-image axes | Origin top-left; +X right; +Y down; integer pixel indices | Existing source-pixel calibration convention |
| World-to-screen camera | Separate transform from map-grid geometry | Architectural recommendation; renderer/framework absent |
| Overlay placement | Per-role source/destination rect, anchor, offset, crop, overhang and occlusion remain unresolved | Opaque 64×64 cliff assets cannot safely be stacked at one origin |
| Draw order | Not resolved here | Requires renderer-backed composed captures and owner decision |

This is a design baseline for review, not an implementation authorization or proof that the future editor currently renders at 32×32.

## 2. Evidence reconciliation

### 2.1 Existing evidence for 32×32 logical cells

The repository contains a World Builder cliff/snow test specification dated 2026-11-23 stating:
- 64×64 source artwork represents a 32×32 logical cell at 2× pixel density;
- nearest-neighbor sampling only;
- no fractional pixel positions;
- cliff placements still require explicit integer anchors, offsets, crop/occlusion and draw order.

TER-007 metadata independently states:
- native resolution 64×64;
- logical game cell 32×32;
- nearest-neighbor 2× previews.

The candidate source packages for TER-002, TER-003, TER-004, and TER-005 also declare 64×64 images. VMA-GRASS-003 is 64×64 RGBA.

### 2.2 Why this is not final renderer proof

The World Builder document is explicitly a specification-only contract targeting a separate repository snapshot; it says its tests were not implemented or executed. TER-007 metadata is candidate package metadata, not a renderer capture. The current Map Editor repository has no renderer, canvas, viewport, or golden image suite.

Therefore:
- 32×32 is the best-supported logical-cell baseline to ratify, not a measured current runtime value.
- 2× source density is a candidate asset convention, not permission to downscale every image blindly.
- nearest-neighbor is the proposed pixel-art sampling policy, not a tested renderer setting.
- the baseline does not determine how opaque cliff overlays are cropped, anchored, offset, layered, or allowed to overhang.

### 2.3 Stage 6 wording clarification

Stage 6 said not to assume 32×32. That remains correct as a warning against treating it as an already implemented runtime fact. Stage 7 adds the newly reconciled documentary evidence and elevates 32×32 / 2× / nearest-neighbor to a proposed baseline for owner ratification. No contradictory older statement is silently erased.

## 3. Coordinate system contract

### 3.1 Logical map space

Use integer logical map coordinates independent of screen pixels:
- cell coordinates identify map cells;
- grid vertices identify cell boundaries;
- +X points east/right;
- +Y points south/down;
- one cell spans one logical grid unit on each axis;
- cliff boundary segments remain directed, axis-aligned, one-cell edges between integer vertices;
- high-ground footprint remains on the directed edge's left side, following the approved geometry convention.

The logical cell size in the proposed pixel-space projection is 32×32 logical pixels. A cell at integer coordinate `(cx, cy)` has logical pixel bounds:
- left = `cx × 32`;
- top = `cy × 32`;
- right = `(cx + 1) × 32`;
- bottom = `(cy + 1) × 32`.

Use half-open rectangles `[left, right) × [top, bottom)` for pixel destination bounds to avoid double ownership of shared pixel edges. This rectangle convention is proposed and requires implementation tests.

### 3.2 Source-image space

For every source PNG:
- origin is top-left;
- +X points right;
- +Y points down;
- source pixel indices are integers;
- source rectangles use half-open bounds;
- no image is mirrored or rotated unless an individual asset contract explicitly allows it. TER-007 explicitly forbids synthetic flips/rotations.

Source-image coordinates and logical map coordinates are different types/spaces. Do not reuse a source datum such as `y=0` or `y=63` as a world anchor.

### 3.3 Viewport / screen space

The camera/viewport transform is downstream of logical map placement:
`screen = camera(logicalMapPixel)`

Camera pan, zoom, device-pixel ratio and viewport clipping must not change topology, variant selection, feature ownership, or persisted coordinates. The exact camera zoom policy, pixel snapping behavior and high-DPI backing-store strategy remain unresolved until a renderer framework is selected.

## 4. Source density baseline

Proposed base relationship for standard 64×64 terrain sources:

`64 source pixels ÷ 32 logical pixels = 2 source pixels per logical pixel`

The baseline implies a nominal 0.5 source-to-logical scale for a full-cell source image. It does **not** imply that every cliff sprite's destination rectangle is exactly 32×32 or that every source image is drawn in full.

Requirements:
- retain original PNG binaries and hashes;
- never resize or re-encode source assets as part of registry loading;
- apply sampling at renderer time;
- nearest-neighbor is the proposed sampling mode for pixel-art assets;
- all logical placement coordinates and offsets must be integer-valued;
- any source-to-destination scale other than the proposed 2× density requires explicit per-role evidence and approval;
- fractional camera zoom and final screen pixel alignment remain separate viewport decisions.

## 5. Placement record — proposed typed contract

A future placement should carry distinct, explicit fields rather than one ambiguous x/y pair:

| Field | Meaning | Stage 7 status |
|---|---|---|
| `placementId` | Stable derived identity from feature/segment + role | Proposed |
| `assetId` / `sourceDigest` | Exact registry asset and verified binary | Required |
| `sourceRect` | Half-open integer rectangle in source pixels | Required; values per role unresolved |
| `destinationRect` | Half-open rectangle in logical map pixels | Required; values per role unresolved |
| `anchor` | Named logical point used to align placement | Required; per-role value unresolved |
| `offset` | Integer logical-pixel displacement from anchor | Required; per-role value unresolved |
| `clipRect` | Explicit clipping region, if any | Unresolved |
| `overhangFootprint` | Visual extent beyond owning logical cell/edge | Unresolved |
| `sampling` | Nearest-neighbor or explicitly approved alternative | Nearest-neighbor proposed |
| `semanticBand` | Semantic render grouping, not numeric z-index | Required; order unresolved |

Do not collapse source rectangle, destination rectangle, anchor, offset and clipping into a single scale/position property.

## 6. Role-specific placement disposition

| Role | Source evidence | Proposed baseline | Still unresolved |
|---|---|---|---|
| VMA-GRASS-003 | 64×64 source; only runtime terrain source found; owner approval conditional | 2× density / 32 logical-cell convention for review | Actual renderer destination, asset usage conditions, camera and sampling verification |
| TER-002 | 64×64 candidate walkable dirt ground | Same candidate 2× convention | Runtime eligibility, exact destination and walkability authority |
| TER-003 | 64×64 opaque face variants A–D | 2× density candidate | Face crop, anchor, vertical span, offset, overlap and draw band |
| TER-004 | 64×64 opaque ridge variants A–D | 2× density candidate | Ridge source crop, top/grass join placement, overhang, clipping and draw band |
| TER-005 | 64×64 opaque foot variants A–D; approved source datums y=0 and y=63 | 2× density candidate | Foot destination span, anchor, offset, crop and draw band |
| TER-007 | 64×64 opaque authored directional corners A–D | 2× density candidate; no flip/rotation | Per-corner source/destination rectangles, anchor, offset, overhang and junction occlusion |

TER-003/004/005/007 cannot be approved for simple full-image same-origin stacking. Their opaque source pixels require a role-specific composition contract. Source edge datums only constrain visual source joins; they are not renderer anchors.

## 7. Decisions explicitly not made

This record does not approve:
1. renderer framework, canvas API or backing-store dimensions;
2. final 32×32 runtime cell size (awaiting owner ratification and renderer capture);
3. per-role source rectangles or destination rectangles;
4. any specific anchor/pivot, draw origin or offset;
5. clipping, crop, alpha-mask or occlusion strategy;
6. visual overhang limits;
7. numeric z-index or back-to-front draw order;
8. camera zoom, fractional zoom and device-pixel-ratio policy;
9. TER-007 complex-junction resolution;
10. collision, navigation, passability or walkability;
11. runtime eligibility or license clearance of TER-001–TER-007 candidate packages.

## 8. Required validation before implementation

1. Owner ratifies or rejects the 32×32 logical-cell / 2× source-density baseline.
2. Select renderer framework and define logical-to-screen transform.
3. Build a coordinate diagnostic grid with labeled integer cells/vertices and screen-space rulers.
4. Produce role-specific placement diagrams for grass, ridge, face, foot, lower ground and all four TER-007 corners.
5. Verify 1× logical output and 2× source sampling with nearest-neighbor, then inspect at 1×/2×/4× capture scales.
6. Record source/destination rectangles, anchors, offsets, clipping, overhang and semantic bands for each approved role.
7. Capture straight cliff, outer headland, inner alcove, multi-row face and four-way junction.
8. Assert no fractional placement, no accidental source mutation, no double-owned edge, no unapproved candidate draw, and no editor-state mutation.
9. Keep collision/navigation tests independent of artwork.

## 9. Current disposition

**COORDINATE VOCABULARY RESOLVED; 32×32 / 2× / NEAREST-NEIGHBOR PROPOSED; OWNER RATIFICATION AND PER-ROLE PLACEMENT STILL REQUIRED.**

This is a documentation-only decision record. No source code, PNG, runtime asset, map schema, database, or World-of-vendrith repository was changed. No commit, push, PR, merge, branch operation, or deployment was performed.
