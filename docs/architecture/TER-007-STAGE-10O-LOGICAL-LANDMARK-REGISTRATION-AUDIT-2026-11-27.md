# TER-007 Stage 10O — Logical Landmark Registration Audit

**Date:** 2026-11-27  
**Repository:** `Map-editor-vendrith`  
**Status:** **STAGE 10N TRACES OWNER-APPROVED 4/4 — RASTER AXES AND R1 BINDING — SOURCE-EDGE ADJACENCY VERIFIED — V / R-IN / R-OUT REGISTRATION NOT DERIVABLE FROM CURRENT SOURCE EVIDENCE — EIGHT-TURN LOOKUP OPEN**

## 1. Objective and boundary

Stage 10O tests whether the now owner-approved Stage 10M/10N native-pixel traces, the previously approved raster-axis registration, and the package's authored adjacency evidence are sufficient to register the logical turn vertex `V` and its incident directed rays `R-in` and `R-out` for TER-007-A/B/C/D.

This is an evidence audit and registration constraint analysis only. It does not invent a vertex, equate a visible image edge with a topology ray, select a source for a directed turn, or authorize renderer placement.

## 2. Binding evidence carried forward

1. **Source orientation:** owner-approved raster +X = map East and raster +Y = map South; all four PNGs remain in fixed authored orientation. No rotation, reflection, mirroring, crop, or resampling is permitted as a mapping shortcut.
2. **Turn frame:** R1 is owner-approved; observer faces along the incoming directed segment toward the shared vertex. High-ground remains on the left of each canonical directed cliff boundary.
3. **Semantic roles:** A = outer-left/convex, B = outer-right/convex, C = inner-left/concave, D = inner-right/concave.
4. **Trace approval:** owner explicitly approved all four Stage 10M sparse centerline traces unchanged on 2026-11-27. This approves only the reconstructed visible feature polylines and their native pixel coordinates.
5. **Native source identity:** four fixed 64×64 RGBA PNGs with the Stage 10F/8D SHA-256 identities. Original source files remain unchanged.

## 3. Approved trace coordinates

Coordinate values below are integer pixel-center indices, top-left origin, x/y in 0..63, ordered north-to-south. They are sparse centerline anchors, not exhaustive contour pixels or logical topology rays.

| Source | Feature | Owner-approved trace |
|---|---|---|
| A | D4/D5 outer-left arris | `[(31,18),(28,22),(25,26),(22,30),(19,34),(16,38),(13,42),(11,43)]` |
| B | D4/D5 outer-right arris | `[(32,18),(35,22),(38,26),(41,30),(44,34),(47,38),(50,42),(52,43)]` |
| C | D0/D1 inner-left gully crease | `[(30,25),(33,29),(36,33),(39,37),(42,41),(45,45),(48,48),(50,49)]` |
| D | D0/D1 inner-right gully crease | `[(32,25),(29,29),(26,33),(23,37),(20,41),(17,45),(14,48),(12,49)]` |

The trace approval is now binding evidence for the visible arris/crease interpretation. It does not convert the trace into `V`, `R-in`, `R-out`, a source canvas edge datum, or a renderer anchor.

## 4. Authored adjacency constraints — what they prove

The Stage 8D profile and seam diagnostic establish these source-art edge relationships:

| Authored relationship | Source edge datum | Verified meaning |
|---|---|---|
| Outer headland | A right ↔ B left | Two different authored images have compatible horizontal adjacency |
| Inner alcove | C right ↔ D left | Two different authored images have compatible horizontal adjacency |
| Inner-left to outer-right | C bottom ↔ B top | Authored vertical adjacency in the documented pair construction |
| Inner-right to outer-left | D bottom ↔ A top | Authored vertical adjacency in the documented pair construction |

These are inter-image adjacency facts. They do not establish that either edge is one of the two incident rays of a single feature-owned turn. They also do not prove that a source canvas corner, the intersection of two canvas edges, or any endpoint of D4/D5 or D0/D1 is the logical vertex.

The horizontal/vertical pair graph cannot be promoted to a directed turn contract without a source-to-topology attachment statement. Edge compatibility measurements are not a substitute for that statement.

## 5. Registration test

| Required semantic field | Available evidence | Stage 10O result |
|---|---|---|
| `V` logical turn vertex | Approved diagonal traces; source dimensions; generic crosshair guide; no authoring anchor | **OPEN** — no evidence links a specific pixel to the topology vertex |
| `R-in` | R1 defines world-space travel direction; no source edge or polyline is bound to the incoming ray | **OPEN** |
| `R-out` | R1 defines world-space outgoing direction; no source edge or polyline is bound to the outgoing ray | **OPEN** |
| `H` high-ground side | Directed boundary high-ground-left rule; broad turf regions support semantic role | **Partially constrained** — world side known, exact source-pixel attachment not established |
| `T-cap` / `T-side` | Stage 10F heuristic turf regions and visible turf framing | **Supporting visual evidence only** — not a logical boundary or anchor |
| D4/D5 / D0/D1 | Four owner-approved sparse visual traces | **APPROVED visible-feature annotations** — not topology rays |
| Exact A/B/C/D for eight directed turns | Turn classes, R1, axes, semantic roles, visual traces | **OPEN** — no unique proof maps each row to left/right authored file |

## 6. Why V and the rays cannot be inferred safely

- The generic `(32,32)` crosshair on the cross-asset review board is a measurement guide, not an authored anchor.
- The source package documents a 32×32 logical-cell authoring convention, but does not specify which source pixel or pixel boundary is the logical vertex.
- The approved arris/crease traces describe visible diagonal features. Their endpoints are not documented as the intersection of incoming and outgoing topology rays.
- The four seam joins connect edges of different source images in authored compositions. They do not identify the two topology rays of one turn.
- The +X/east and +Y/south approval fixes the direction basis, not the translation from source canvas to map vertex.
- The R1 observer frame fixes how world-space left/right is measured, not how the authored source suffix `left` or `right` is assigned to that frame.

Any coordinate for V or any mapping of a canvas edge to R-in/R-out would therefore add a new assumption not contained in the approved evidence. Stage 10O rejects that inference.

## 7. Eight-turn impact

The geometry classes and eligible families remain:

| Incoming | Outgoing | Class | Eligible family | Exact source |
|---|---|---|---|---|
| E | N | Convex | A/B | OPEN |
| E | S | Concave | C/D | OPEN |
| W | N | Concave | C/D | OPEN |
| W | S | Convex | A/B | OPEN |
| N | E | Concave | C/D | OPEN |
| N | W | Convex | A/B | OPEN |
| S | E | Convex | A/B | OPEN |
| S | W | Concave | C/D | OPEN |

No row is declared unsupported: the current evidence proves neither universal support nor lack of support. No fallback is selected.

## 8. Required evidence to close the registration gap

The next owner decision must supply or approve a source-art attachment convention that explicitly states, for each relevant source role:

1. Whether `V` is represented in the flattened PNG at all. If yes, provide its pixel-center or pixel-boundary coordinate and the visible/source construction evidence. If not, explicitly define `V` as topology-only and specify the separate transform/attachment datum required later.
2. Which named source-image edge or ordered polyline corresponds to `R-in` and which corresponds to `R-out`, or explicitly state that the PNG does not encode these rays.
3. How the high-ground-left side is registered to the source turf-cap/side-turf regions without treating heuristic color bounds as the logical footprint.
4. How the source role's authored `left/right` label is interpreted relative to the approved R1 frame.
5. Whether the four edge-adjacency relationships are merely preview composition joins or are normative parts of a paired corner construction; if paired, whether the pair represents one topology turn or two separate visual placements.

If the owner cannot establish these facts from the flattened art, the safe result is to keep `V` topology-only and the image-edge attachment unresolved until a separate renderer-neutral placement contract supplies an explicit transform. Do not force a pixel coordinate into the artwork merely to complete the lookup.

## 9. Change boundary and verification

- Added this documentation-only Stage 10O audit.
- Read-only inspected existing Stage 8D, Stage 10F–10N records, source PNG identity evidence, and authored adjacency records.
- Did not modify original PNGs, package archive, staging payload, existing Stage 10M coordinates, Stage 10N owner approvals, renderer/editor code, tests, map schema, database, or `World-of-vendrith`.
- No commit, push, PR, merge, branch operation, deployment, hosted database operation, or integration was performed.
- Existing modified and untracked worktree content was preserved.

## 10. Stage 10O disposition

**FOUR VISUAL TRACES OWNER-APPROVED; RASTER AXES AND R1 RETAINED; FOUR AUTHORED EDGE-ADJACENCY CONSTRAINTS RECONCILED; NO DEFENSIBLE SOURCE-PIXEL V OR R-IN/R-OUT REGISTRATION FOUND. V / R-IN / R-OUT / SOURCE-EDGE-TO-TURN ATTACHMENT / EXACT EIGHT-TURN A/B/C/D LOOKUP REMAIN OPEN. RENDERER PLACEMENT AND IMPLEMENTATION NOT AUTHORIZED.**
