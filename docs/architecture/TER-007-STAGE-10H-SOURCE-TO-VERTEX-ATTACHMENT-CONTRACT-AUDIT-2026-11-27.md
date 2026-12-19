# TER-007 Stage 10H — Source-to-Vertex Attachment Contract Audit

Date: 2026-11-27  
Repository: `Map-editor-vendrith`  
Status: **AUTHORED EDGE-ADJACENCY EVIDENCE RECONCILED — SOURCE-TO-VERTEX ATTACHMENT NOT PROVEN — EIGHT-TURN LOOKUP REMAINS OPEN — NOT IMPLEMENTED**

## 1. Purpose and audit boundary

Stage 10H tests whether the approved TER-007 source evidence is sufficient to define a binding attachment contract between each fixed-orientation 64×64 source image and the logical 90-degree turn vertex owned by a cliff feature.

This audit uses the existing Stage 8D placement profile, TER-007 metadata, visual QA, seam diagnostic, Stage 10E evidence record, Stage 10F native-pixel inspection, and Stage 10G owner-approved raster/map axis registration.

This is a documentation-only evidence audit. It does not infer renderer geometry from visual appearance, alter source PNGs, or authorize runtime placement.

## 2. Binding inputs retained

The following are treated as established:

- A1: the cliff feature owns its turn-at-vertex.
- R1: the observer faces along the incoming segment toward the vertex; traveler-left = (dy, -dx), traveler-right = (-dy, dx).
- Directed cliff boundary keeps high-ground on its left.
- Grid x increases east and y increases south.
- Owner-approved source registration: raster +X = map East and raster +Y = map South.
- All four PNGs retain their authored orientation. No rotation, reflection, mirroring, crop, or resampling is authorized.
- A/B are outer/convex roles; C/D are inner/concave roles.
- All four sources are 64×64 RGBA and fully opaque.

The axis registration fixes directions only. It does not supply a source-canvas translation, logical vertex coordinate, attachment point, or renderer anchor.

## 3. Source evidence inventory

| Evidence | What it establishes | What it does not establish |
|---|---|---|
| TER-007 metadata | A/B outer-left/right; C/D inner-left/right; 64×64 source canvas; 32×32 logical-cell authoring convention | Vertex coordinate, boundary attachment, destination bounds |
| Visual QA | A/B projecting convex masses with D4/D5 arris; C/D recessed concave forms with D0/D1 gully crease | Native pixel endpoints of either diagonal; attachment point |
| Seam diagnostic | Four named image-edge joins and their measured edge compatibility | Grid turn lookup; which two image edges are the incident rays of one logical turn |
| Stage 10F | Native pixel turf-region bounds and stable bands | Logical footprint, vertex, crop, D4/D5 or D0/D1 exact polyline |
| Stage 10G | Raster compass axes registered to map compass axes | Canvas origin/translation or source-to-vertex attachment |
| Stage 8D profile | Full 64×64 canvas is the only evidenced source rectangle; anchor/crop/destination/footprint remain open | Any approved source-to-grid attachment contract |

## 4. Authored edge-adjacency graph — verified, not a turn contract

The seam diagnostic records these four source-edge relationships:

| Relationship | Exact source edges | Reported mean RGB delta | Interpretation |
|---|---|---:|---|
| Outer headland | A right ↔ B left | 2.43 | Horizontal source-art adjacency |
| Inner alcove | C right ↔ D left | 3.16 | Horizontal source-art adjacency |
| Inner-left to outer-right | C bottom ↔ B top | 10.90 | Vertical source-art adjacency |
| Inner-right to outer-left | D bottom ↔ A top | 12.02 | Vertical source-art adjacency |

The metadata/QA further describes the authored pair arrangements as C above B for the left-turn pairing and D above A for the right-turn pairing. This corroborates the vertical edge relationships above.

These are concrete constraints on how the authored images can meet one another in the documented mock compositions. They are not proof that (for example) the top edge is the incoming ray, the right edge is the outgoing ray, or that the intersection of two canvas edges is the logical turn vertex. A source-image adjacency between two different tiles must not be conflated with the two incident topology rays belonging to one feature-owned turn.

## 5. Native canvas and landmark facts

Stage 10F measured the following heuristic turf regions in top-left-origin pixel coordinates:

| Source | Turf bounds (inclusive) | Source-local structural cue |
|---|---|---|
| A | x=36..63, y=0..27 | Upper-right turf mass |
| B | x=0..27, y=0..27 | Upper-left turf mass |
| C | x=0..63, y=0..63 | Top turf band plus lower-left turf band |
| D | x=0..63, y=0..63 | Top turf band plus lower-right turf band |

The measured regions are color-classification results, not logical footprints or vertex markers. In particular, C and D have turf pixels across the full canvas bounding box because their turf frame occupies two sides; their bounding boxes cannot be used as attachment geometry.

The visual QA names the outer diagonal arris D4/D5 and the inner gully crease D0/D1. Neither the visual QA nor the inspected metadata nominates the native pixel coordinates of those lines' endpoints or a reproducible polyline. Stage 10F explicitly leaves these exact landmarks un-nominated.

No coordinate is assigned to the logical vertex in this audit. Choosing a canvas corner, center, turf transition, or diagonal midpoint would be an unsupported assumption.

## 6. Attachment-contract fields — disposition

| Required contract field | Audit result | Reason |
|---|---|---|
| Source identity and digest | ESTABLISHED | Exact A–D files and SHA-256 are recorded in Stage 8D / metadata |
| Source canvas bounds | ESTABLISHED | Full native canvas [0,64) × [0,64) |
| Raster-to-map axis basis | OWNER APPROVED | +X east, +Y south; no transforms |
| Logical vertex pixel coordinate | OPEN | No source document nominates it |
| D4/D5 outer arris polyline | OPEN | Label exists; native pixel points do not |
| D0/D1 inner gully polyline | OPEN | Label exists; native pixel points do not |
| Incoming-ray source edge/landmark | OPEN | Edge adjacency does not identify topology incidence |
| Outgoing-ray source edge/landmark | OPEN | Edge adjacency does not identify topology incidence |
| High-ground-left attachment landmark | PARTIALLY CONSTRAINED | Top/side turf regions are measurable, but their exact relation to the logical vertex and incident rays is not specified |
| Source-to-vertex translation/anchor | OPEN | Not implied by axis basis |
| Per-turn A/B/C/D selection | OPEN | No complete directed-turn-to-art landmark rule |
| Crop/destination/scale/offset/overhang | OPEN | Renderer placement gate remains separate |

## 7. Eight-turn consequence

The geometric classes and eligible families remain:

| Incoming | Outgoing | Class | R1 outgoing side | Eligible family | Exact source | Attachment status |
|---|---|---|---|---|---|---|
| E | N | Convex | Traveler-left | A / B | OPEN | Cannot prove source-edge incidence |
| E | S | Concave | Traveler-right | C / D | OPEN | Cannot prove source-edge incidence |
| W | N | Concave | Traveler-right | C / D | OPEN | Cannot prove source-edge incidence |
| W | S | Convex | Traveler-left | A / B | OPEN | Cannot prove source-edge incidence |
| N | E | Concave | Traveler-right | C / D | OPEN | Cannot prove source-edge incidence |
| N | W | Convex | Traveler-left | A / B | OPEN | Cannot prove source-edge incidence |
| S | E | Convex | Traveler-left | A / B | OPEN | Cannot prove source-edge incidence |
| S | W | Concave | Traveler-right | C / D | OPEN | Cannot prove source-edge incidence |

The approved axis basis lets future evidence use map compass directions directly in source pixel coordinates. It does not determine which source variant is correct. None of the eight rows is declared unsupported: the current evidence is insufficient to prove support or assign a unique source.

## 8. Minimum evidence required to close attachment

The next source-art evidence artifact must be a native-resolution annotation/coordinate specification for each semantic family (outer and inner), with the following items:

1. A clearly marked logical turn vertex in the original 64×64 pixel coordinate frame.
2. The two incident boundary rays, explicitly labeled incoming and outgoing under R1.
3. The D4/D5 arris polyline for the outer family and D0/D1 gully-crease polyline for the inner family, as ordered native pixel points or another reproducible geometric representation.
4. The high-ground side and its corresponding turf-cap/side-turf boundary.
5. An explicit statement of which annotated source landmark/edge is incident to each ray for each left/right authored role.
6. A check against all eight directed turns, retaining the approved raster +X/east and +Y/south basis and using no image transform.

If the original asset authoring source or layered artwork exists, it is preferable to an inferred annotation over the flattened PNG. If only the flattened PNGs exist, the annotation must be reviewed and explicitly approved as a new source-art interpretation; it must not be presented as historical source metadata.

This evidence closes only the source-to-vertex interpretation. It does not approve logical footprint, straight-placement suppression, renderer destination geometry, clipping, overlap, or runtime integration.

## 9. Fail-closed decision

Stage 10H cannot honestly publish a complete source-to-vertex attachment contract from the available artifacts. The seam joins describe tile-to-tile adjacency; the turf measurements describe color regions; the axis decision describes orientation. None supplies the missing vertex-to-canvas attachment or exact D4/D5 and D0/D1 polylines.

Therefore:
- preserve the four fixed source files and all authored edge-join facts;
- preserve the approved axis basis and R1;
- do not select A/B/C/D for any of the eight rows yet;
- do not invent vertex coordinates, crop bounds, anchors, or offsets;
- keep the renderer and integration gates closed.

**Stage 10H disposition: SOURCE-EDGE ADJACENCY RECONCILED; SOURCE-TO-VERTEX ATTACHMENT NOT PROVEN; EXACT DIAGONAL LANDMARK COORDINATES NOT NOMINATED; EIGHT-TURN SOURCE LOOKUP REMAINS OPEN; IMPLEMENTATION NOT AUTHORIZED.**

## 10. Change boundary and verification

- Created this Stage 10H documentation record only.
- Read the existing Stage 8D profile, Stage 10E/10F/10G records, TER-007 metadata, visual QA, and seam diagnostic.
- No source PNG, archive, staging asset, preview, editor/runtime code, topology producer, schema, database, or World-of-vendrith repository was modified.
- No tests are claimed as passing.
- No commit, push, PR, merge, branch operation, deployment, or integration was performed.
- Pre-existing modified and untracked worktree content was preserved.
