# TER-007 Stage 10F — Native Pixel Landmark Inspection and Orientation Evidence

Date: 2026-11-27  
Repository: `Map-editor-vendrith`  
Status: **FOUR SOURCE IMAGES PIXEL-INSPECTED — TURF LANDMARKS LOCATED — GRID AXIS CORRESPONDENCE NOT YET OWNER-APPROVED — EIGHT-ROW MAPPING NOT CLOSED — NOT IMPLEMENTED**

## 1. Purpose

Stage 10F performs a reproducible native-pixel inspection of TER-007-A/B/C/D to locate the visible turf-cap landmarks and their relationship to the 64×64 source canvas. The purpose is to improve the Stage 10E landmark method with measured source coordinates while preserving R1 and fixed source orientation.

This is source-art inspection, not renderer placement or a runtime test.

## 2. Inputs and integrity

Inspected source files in the existing candidate staging directory:

- `TER-007-A.png`
- `TER-007-B.png`
- `TER-007-C.png`
- `TER-007-D.png`

All four are 64×64 RGBA, opaque, and match the SHA-256 values recorded in the candidate metadata and Stage 8D profile:

| Source | SHA-256 |
|---|---|
| A | `c5dc70f2b052622bfd5d932bf0bcc124603176f1d261e2891f8637aa563a8c7c` |
| B | `8c6f9f897b18a099957173ea36b8ec9e106e928d37903cbcaf9feac4cf57080c` |
| C | `317058624f7eac6bd47e21f2312a38b5d0fa2d944202de5519b7911e48e9ad48` |
| D | `93ddcd9187b95a4115ad5d73fddeb95dec09613a9e20a76ea27a8546e627cf54` |

No source file was edited, transformed, resampled, or replaced.

## 3. Pixel inspection method

A read-only PNG decoder using Python standard-library `struct` and `zlib` decoded the native RGBA scanlines, including PNG row filters. It inspected all 4,096 pixels in each source image.

For the turf-region coordinate summary, a pixel was classified as grass when:
- green channel > red channel × 1.20; and
- green channel > blue channel × 1.05.

This is an explicit measurement heuristic for locating the green turf mass, not an approved semantic mask, collision mask, renderer crop, or logical footprint. Small isolated grass-colored overhang pixels at the boundary are included.

Coordinate origin is the top-left pixel (0,0); x increases rightward and y increases downward within the PNG. These are source-image coordinates only. Their correspondence to map east/south is not assumed by this report.

## 4. Measured turf landmark regions

| Source | Turf pixel bounding box (inclusive) | Stable turf body | Lower overhang fringe | Shape observation |
|---|---|---|---|---|
| A | x=36..63, y=0..27 | top-right: x≈37..63, y=0..24 | y=25..27 | Turf mass occupies upper-right corner of source canvas |
| B | x=0..27, y=0..27 | top-left: x≈0..26, y=0..24 | y=25..27 | Turf mass occupies upper-left corner of source canvas |
| C | x=0..63, y=0..63 | full top band y=0..24; left lower band x≈0..26, y=28..63 | y=25..27 near transition | Turf frame occupies top and left sides; dirt/cliff region opens toward lower-right |
| D | x=0..63, y=0..63 | full top band y=0..24; right lower band x≈37..63, y=28..63 | y=25..27 near transition | Turf frame occupies top and right sides; dirt/cliff region opens toward lower-left |

### 4.1 Stable edge samples

- A: top rows carry the grass band on the right; left and bottom canvas edges contain no turf-classified pixels.
- B: top rows carry the grass band on the left; right and bottom canvas edges contain no turf-classified pixels.
- C: top edge and left edge are turf-dominant; right edge transitions to the cliff/dirt face below the upper band.
- D: top edge and right edge are turf-dominant; left edge transitions to the cliff/dirt face below the upper band.

The measured stable regions establish a clear distinction between A and B and between C and D without mirroring either image.

## 5. Native source landmarks and limitations

The visual QA calls the outer diagonal arris D4/D5 and the inner recessed gully crease D0/D1. Those labels are present in the QA report, but the candidate package does not define a D0–D5 pixel coordinate system or provide native pixel coordinates for the endpoints of those diagonals.

Accordingly, this inspection can reliably locate the turf mass and the broad turf-to-cliff transition bands, but it cannot honestly claim that the exact D4/D5 arris or D0/D1 gully-crease endpoints have been pixel-nominated. No endpoint coordinates are invented in this record.

The exact diagonal arris/crease should be nominated separately with a reproducible polyline or point set in native pixel coordinates, reviewed against the original PNG at nearest-neighbor scale.

## 6. Orientation implications — evidence, not a final mapping

The native pixels prove these source-local structural distinctions:

- A and B are outer/convex sources with turf mass in opposite upper corners of their source canvases.
- C and D are inner/concave sources with turf framing the upper band and opposite lower side regions.
- These differences are visible in the original fixed-orientation files and agree with their approved semantic labels.
- The source-edge compatibility records remain A-right ↔ B-left, C-right ↔ D-left, C-bottom ↔ B-top, and D-bottom ↔ A-top.

However, the pixel scan alone does not prove that source +x/+y must be interpreted as map east/south for the topology resolver. The map uses x-east/y-south and the images use ordinary raster x-right/y-down, but the project has not yet supplied a normative art-to-grid axis registration tying the two coordinate frames together. R1 defines the observer's travel frame; it does not by itself define source-image registration.

This missing registration matters: a valid source-local landmark can be measured precisely while still being assigned to the wrong directed grid turn if the raster-to-map basis is assumed rather than approved.

## 7. Eight-turn disposition

| Incoming | Outgoing | Class | R1 outgoing side | Candidate family | Exact source | Status |
|---|---|---|---|---|---|---|
| E | N | Convex | Traveler-left | A / B | OPEN | Source-to-grid basis not approved |
| E | S | Concave | Traveler-right | C / D | OPEN | Source-to-grid basis not approved |
| W | N | Concave | Traveler-right | C / D | OPEN | Source-to-grid basis not approved |
| W | S | Convex | Traveler-left | A / B | OPEN | Source-to-grid basis not approved |
| N | E | Concave | Traveler-right | C / D | OPEN | Source-to-grid basis not approved |
| N | W | Convex | Traveler-left | A / B | OPEN | Source-to-grid basis not approved |
| S | E | Convex | Traveler-left | A / B | OPEN | Source-to-grid basis not approved |
| S | W | Concave | Traveler-right | C / D | OPEN | Source-to-grid basis not approved |

No unsupported-row fallback is selected. No row is assigned by assuming the PNG's raster axes are identical to map axes.

## 8. Exact next decision required

To close the directional mapping, the owner must approve a source-image registration rule:

1. Does source raster +x (right) correspond to map east (+x)?
2. Does source raster +y (down) correspond to map south (+y)?
3. Is each TER-007 PNG drawn in that common map basis without rotation or reflection?
4. Are the measured turf regions the authoritative high-ground-side landmarks for selecting the source role, or must the arris/crease centerline be used instead?
5. If the common basis is approved, are any of the eight directed turns unsupported by the four authored fixed-orientation sources, and what explicit fallback is approved for those rows?

The answers must be documented before filling the eight-row A/B/C/D table. Approval of source-axis registration does not authorize rotation, mirroring, crop, placement, or renderer integration.

## 9. Separate gates remain closed

This report does not approve:
- the exact D4/D5 or D0/D1 polyline endpoints;
- a source crop, destination rectangle, anchor, scale, offset, overhang, clipping, or overlap;
- logical corner footprint or suppression of TER-004/003/005 placements;
- pair cardinality or junction behavior;
- renderer QA or golden images;
- license/provenance clearance;
- runtime implementation or repository integration.

## 10. Change boundary and verification

- Created this documentation-only pixel-inspection record.
- Source PNGs were read-only and their hashes were checked against the existing metadata/profile.
- No source asset, archive, staging file, preview, renderer, topology producer, schema, database, or World-of-vendrith repository was modified.
- No tests were added or claimed as passing.
- No commit, push, PR, merge, branch operation, deployment, or integration was performed.
- Pre-existing dirty/untracked repository work was preserved.

**Disposition: NATIVE TURF LANDMARK REGIONS MEASURED FOR A–D; EXACT ARRIS/GULLY ENDPOINTS NOT YET NOMINATED; SOURCE RASTER-TO-MAP AXIS REGISTRATION STILL REQUIRES OWNER APPROVAL; ALL EIGHT TURN ASSIGNMENTS REMAIN OPEN; IMPLEMENTATION NOT AUTHORIZED.**
