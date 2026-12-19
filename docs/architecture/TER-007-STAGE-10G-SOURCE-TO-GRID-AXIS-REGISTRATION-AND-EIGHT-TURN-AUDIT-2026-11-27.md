# TER-007 Stage 10G — Source Raster to Map Axis Registration and Eight-Turn Consequence Audit

Date: 2026-11-27  
Repository: `Map-editor-vendrith`  
Status: **OWNER APPROVED AXIS REGISTRATION RECORDED — EIGHT-TURN CONSEQUENCES AUDITED — EXACT VARIANT LOOKUP STILL BLOCKED BY SOURCE-TO-VERTEX ANCHOR / ATTACHMENT — NOT IMPLEMENTED**

## 1. Owner decision recorded

The owner approved:
- source raster +X (right) = map East (+x);
- source raster +Y (down) = map South (+y);
- source raster −X (left) = map West (−x);
- source raster −Y (up) = map North (−y);
- all four source PNGs remain in their original authored orientation, with no transform.

This approval registers the source image axes to the map compass axes. It does not define the image origin relative to the logical turn vertex, the source canvas anchor, destination rectangle, or which source edge/landmark touches the incoming and outgoing topology edges.

## 2. Binding frames

### 2.1 Map and R1 frame

- Grid x increases east and y increases south.
- Directed boundary segments keep the high-ground footprint on their left.
- R1 observer faces from incoming segment toward the shared vertex.
- Traveler-left = (dy, -dx); traveler-right = (-dy, dx).

### 2.2 Source raster frame

- Pixel coordinate origin is top-left (0,0).
- Raster +X is east; raster +Y is south, by owner approval.
- No source rotation, reflection, mirroring, crop, or resampling is authorized by this axis decision.

### 2.3 Still-unregistered quantity

The source-to-map axis basis is now known, but the translation/anchor between the source canvas and the logical vertex is not. A vector basis does not define the canvas origin or its attachment to the vertex. The Stage 8D profile explicitly leaves source crop, destination, anchor, offset, and logical attachment unresolved.

## 3. Native source geometry facts

All source files are fixed 64×64 RGBA PNGs. Pixel-coordinate inspection established these turf regions using the documented green-pixel heuristic:

| Source | Turf pixel bounds (inclusive) | Structural description |
|---|---|---|
| A | x=36..63, y=0..27 | Outer/convex; turf mass at upper-right |
| B | x=0..27, y=0..27 | Outer/convex; turf mass at upper-left |
| C | x=0..63, y=0..63 | Inner/concave; turf band across top and lower turf band along left |
| D | x=0..63, y=0..63 | Inner/concave; turf band across top and lower turf band along right |

Stable turf bodies and transition fringe are recorded in Stage 10F. These are measured color regions, not approved logical footprints, crop bounds, or anchors.

The visual QA further describes A/B as projecting outer masses with D4/D5 arris and C/D as recessed inner corners with D0/D1 gully crease. Exact D4/D5 and D0/D1 polyline endpoints are not nominated in native pixel coordinates.

## 4. Eight-turn consequence audit

The geometric class and R1 handedness are already verified by Stage 9B. Under the newly approved raster-to-map axis registration, the following is now safe to state:

| # | Incoming | Outgoing | Class | R1 outgoing side | Eligible source family | Axis registration consequence | Exact source |
|---:|---|---|---|---|---|---|---|
| 1 | E | N | Convex | Traveler-left | A / B | Source compass basis is fixed; vertex-to-canvas attachment is not defined | OPEN |
| 2 | E | S | Concave | Traveler-right | C / D | Source compass basis is fixed; vertex-to-canvas attachment is not defined | OPEN |
| 3 | W | N | Concave | Traveler-right | C / D | Source compass basis is fixed; vertex-to-canvas attachment is not defined | OPEN |
| 4 | W | S | Convex | Traveler-left | A / B | Source compass basis is fixed; vertex-to-canvas attachment is not defined | OPEN |
| 5 | N | E | Concave | Traveler-right | C / D | Source compass basis is fixed; vertex-to-canvas attachment is not defined | OPEN |
| 6 | N | W | Convex | Traveler-left | A / B | Source compass basis is fixed; vertex-to-canvas attachment is not defined | OPEN |
| 7 | S | E | Convex | Traveler-left | A / B | Source compass basis is fixed; vertex-to-canvas attachment is not defined | OPEN |
| 8 | S | W | Concave | Traveler-right | C / D | Source compass basis is fixed; vertex-to-canvas attachment is not defined | OPEN |

The class-to-family constraints are valid. A/B are not eligible for concave rows; C/D are not eligible for convex rows.

No exact A/B or C/D member is selected by this table. Selecting a member requires knowing which source-image edge and landmark are incident to the logical vertex and which side of the attached feature is high-ground. That is not defined by axis registration alone.

## 5. What the approved axis basis does and does not prove

### Proves

1. Source pixel directions can be described in map compass directions without an unknown rotational/reflection transform.
2. The measured A upper-right turf region and B upper-left turf region retain those compass orientations.
3. The C top-plus-left turf framing and D top-plus-right turf framing retain those compass orientations.
4. Any future mapping must use those exact native orientations.

### Does not prove

1. Which source canvas point is the logical vertex.
2. Whether the vertex coincides with a canvas corner, edge point, center, or another source landmark.
3. Which source edge represents the incoming boundary and which represents the outgoing boundary.
4. Whether the high-ground footprint is registered to the upper turf cap, the side turf band, or a different boundary landmark for each source role.
5. Exact D4/D5 arris or D0/D1 gully crease endpoint coordinates.
6. Whether every one of the eight turns is representable by the four fixed-orientation sources.
7. Any renderer destination rectangle, crop, anchor, offset, overlap, or straight-segment suppression.

## 6. Fail-closed conclusion for the eight rows

The axis registration is accepted as a binding orientation convention, but it is not a complete eight-turn lookup. The four source images are non-mirror-equivalent, and their source canvas attachment is still open. Therefore, the audit must not assign A/B/C/D by visual intuition or by assuming the vertex is at a convenient canvas corner.

All eight rows remain semantically classifiable but directionally unassigned. This is not a claim that all eight are unsupported; it is a claim that support cannot yet be proven from the approved inputs.

## 7. Exact next evidence gate — Stage 10H

Stage 10H must establish a source-to-vertex attachment contract before selecting variants:

1. Identify the logical vertex/attachment point in native 64×64 source coordinates for each role family, with source evidence.
2. Nominate D4/D5 and D0/D1 landmark polylines or point sets in native pixel coordinates.
3. Identify the source edges that correspond to the two incident cliff-boundary rays at the turn.
4. Relate the high-ground-left cell to the actual turf-cap/side-turf region.
5. Test all eight incoming/outgoing combinations against those registered landmarks without transforming the source PNGs.
6. Mark a row supported with exactly one source, or unsupported with an explicit separately approved fallback.

This is a visual/topological attachment decision, not renderer placement approval. It must not invent a destination rectangle or collision footprint.

## 8. Decision ledger

| Decision / gate | Status |
|---|---|
| A1 feature-owned turn-at-vertex | APPROVED |
| R1 incoming-edge observer frame | APPROVED |
| Landmark-based source selection method | APPROVED BY OWNER |
| Raster +X = East | APPROVED BY OWNER, 2026-11-27 |
| Raster +Y = South | APPROVED BY OWNER, 2026-11-27 |
| No transforms on source PNGs | BINDING |
| A/B outer / convex and C/D inner / concave | VERIFIED |
| Eight geometric turn classes | VERIFIED |
| Exact eight-row A/B/C/D mapping | OPEN |
| Source-to-vertex attachment / anchor | OPEN |
| D4/D5 and D0/D1 exact native coordinates | OPEN |
| Unsupported-row fallback | OPEN |
| Composite footprint / straight suppression | OPEN |
| Renderer QA / implementation / integration | NOT AUTHORIZED |

## 9. Change boundary and verification

Documentation only. The owner decision and this Stage 10G consequence audit are recorded in this file. Source PNGs were not modified. No runtime/editor code, topology producer, schema, database, preview image, staging asset, or World-of-vendrith repository was changed. No runtime tests are claimed. No commit, push, PR, merge, branch operation, deployment, or integration was performed. Existing dirty and untracked worktree content is preserved.

**Disposition: SOURCE RASTER AXIS REGISTRATION APPROVED AND RECORDED; EIGHT TURN CLASSES RETAINED; EXACT SOURCE VARIANT LOOKUP REMAINS OPEN UNTIL SOURCE-TO-VERTEX ATTACHMENT AND PIXEL LANDMARKS ARE DEFINED; IMPLEMENTATION NOT AUTHORIZED.**
