# TER-007 Stage 10J — Native Pixel Annotation Board
**Date:** 2026-11-27  
**Status:** Inspection worksheet created; source landmarks remain unannotated and unresolved.

## Purpose
Provide a consistent, read-only coordinate aid for inspecting TER-007-A/B/C/D at native 64×64 source resolution. The companion HTML file displays each original image enlarged with an 8-pixel coordinate grid and a blank landmark-capture table.

## Source and transform constraints
- Sources: `.terrain-transfer-staging/extracted/Asset/TER-007/TER-007-{A,B,C,D}.png`.
- Each source remains 64×64 RGBA.
- No rotation, mirroring, flipping, cropping, resampling, or pixel modification is performed.
- Raster origin is top-left; raster +X = East and +Y = South, as owner-approved.
- The grid is a visual aid at 8-pixel intervals. It is not a geometry, anchor, crop, or renderer contract.

## Worksheet contents
The HTML board contains four independent panels:
- A — Outer-left / convex candidate.
- B — Outer-right / convex candidate.
- C — Inner-left / concave candidate.
- D — Inner-right / concave candidate.

Each panel references its original PNG and overlays coordinate lines at 0, 8, 16, …, 64. The board does not draw candidate landmarks, vertex markers, polylines, or attachment arrows.

## Required annotation record
For each source, capture:
1. Vertex (V=(x,y)), with a statement whether coordinates refer to pixel centers or pixel boundaries.
2. Incoming ray (R_{in}) and outgoing ray (R_{out}), each as ordered native coordinates or a precise directional definition.
3. High-ground boundary cue (H), where identifiable.
4. Ordered native-pixel polyline for outer diagonal arris D4/D5, if present.
5. Ordered native-pixel polyline for inner recessed crease D0/D1, if present.
6. Which source edge is attached to the incoming and outgoing topology rays.
7. Anchor/translation, recorded independently of the image's visual center.
8. Evidence method, reviewer, and confidence/uncertainty.

## Current disposition
All exact landmark coordinates, edge-to-ray attachment, anchor/translation, and exact source selection for the eight turn classes remain **OPEN**. The source adjacency pairs and heuristic turf bounds recorded in Stages 10F–10H do not establish these values.

## Acceptance and fail-closed rules
- Do not derive (V) from the turf bounding box.
- Do not assume symmetry or infer A/B or C/D interchangeability.
- Do not use the grid overlay as a substitute for native-pixel inspection.
- Keep ambiguous endpoints OPEN and record the reason.
- Do not change source PNGs or implement renderer placement from this worksheet.
- Stage 10J completion means the annotation aid is available; it does **not** mean landmark annotation or eight-turn mapping is approved.

## Deliverables
- `docs/architecture/TER-007-STAGE-10J-NATIVE-PIXEL-ANNOTATION-BOARD-2026-11-27.html`
- `docs/architecture/TER-007-STAGE-10J-NATIVE-PIXEL-ANNOTATION-BOARD-2026-11-27.md`
