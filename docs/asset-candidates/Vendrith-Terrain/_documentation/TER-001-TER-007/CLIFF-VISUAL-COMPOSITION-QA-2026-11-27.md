# Stage 4 — Cliff Visual Composition QA (Source-Art Preview)

Date: 2026-11-27  
Scope: Offline inspection of existing source-art contact sheets and 3x3/5x5 previews for TER-002, TER-003, TER-004, TER-005, and TER-007.  
Disposition: **SOURCE-PREVIEW REVIEW COMPLETE — RENDERER COMPOSITION QA BLOCKED**  
Runtime / integration: **NOT TESTED — NOT ACCEPTED**

## 1. Purpose and evidence boundary

This stage checks whether the authored art roles can be read together in the available preview artifacts and records visual risks for the next renderer-backed QA stage. It does not create a new renderer, infer transforms from artwork, or approve runtime placement.

Inspected existing images:
- `fixtures/cliff-stack-source-art-fixture.png` (512×360): five-band source-art stack/contact sheet.
- `fixtures/cliff-overlay-role-reference.png` (1160×790): role board for TER-001/004/003/005/002.
- `fixtures/ter007-corner-topology-reference.png`: A/B outer and C/D inner role reference.
- `TER-003/dirt_cliff_face_preview_5x5.png` (320×320).
- `TER-004/preview_5x5.png` (320×320).
- `TER-005/TER-005_preview_5x5.png` (320×320).
- `TER-007/TER-007_preview_5x5.png` (640×640).

All inspected images are pre-existing archive artifacts. No PNG was edited, re-encoded, resized, or overwritten in this stage.

## 2. Observations

### 2.1 Straight cliff / vertical stack

The source-art stack and role board communicate the intended top-to-bottom visual strata:
`VMA-GRASS-003 → TER-004 ridge → TER-003 face → TER-005 foot → TER-002 lower dirt`.

The ridge is visually distinguishable from the vertical face; the foot band is distinguishable from the lower dirt ground. The role board also labels TER-001 and TER-002 as walkable ground roles and TER-003/004/005 as cliff-related visual roles.

**Result: PASS — role readability in source-art preview only.**  
This is not evidence that five opaque 64×64 tiles are correctly cropped, layered, or composited by the editor. The stack image is a source-art presentation/contact sheet, not a runtime capture.

### 2.2 Outer headland

The TER-007 preview/reference makes the A (outer-left) and B (outer-right) corner roles visually identifiable. The existing 5×5 mock map shows both corner forms adjoining straight cliff sections.

A/B remain authored directional forms. No mirroring or rotation was applied or authorized. The visible diagonal-hatched region inside the corner art is part of the displayed source pixels; it must not be interpreted as alpha transparency or a renderer crop instruction.

**Result: PARTIAL — source-role readability present; integrated corner-to-face/ridge/foot composition not accepted.**  
The mock map does not document destination rectangles, offsets, overlap, clipping, or renderer draw order.

### 2.3 Inner alcove

The C (inner-left) and D (inner-right) roles are identifiable in the corner topology reference and existing 5×5 mock map. The authored join evidence records C-right ↔ D-left and the other directional corner joins.

**Result: PARTIAL — source-role readability present; full composed alcove remains unverified.**  
The numeric seam checks do not prove the rendered concave junction has no gap, overlap, or texture discontinuity.

### 2.4 Junction

The geometry contract harness passes the four-way topology fixture and the one-high/three-low junction fixture. However, the inspected image set does not contain a renderer-backed four-way junction capture demonstrating the exact TER-007 selection and surrounding TER-003/004/005/002 placement.

**Result: BLOCKED — logical topology is tested; visual junction composition is not evidenced.**

## 3. Cross-asset visual risk

The TER-007 5×5 preview shows corner surfaces with a conspicuous diagonal-hatched treatment, while the TER-003 5×5 face preview shows natural horizontal strata. The available preview does not establish whether that difference is intentional corner material treatment, a separate face plane, or an artifact of the mock arrangement.

Record this as **VIS-RISK-01 — corner-to-face material continuity review required**. Do not automatically recolor, mirror, crop, or replace TER-007. The next visual review should compare the exact boundary pixels and the full intended corner silhouette in a renderer capture.

The TER-004 and TER-005 5×5 previews are texture-repeat previews, not complete cliff assemblies. They cannot independently prove that ridge, face, foot, and lower-ground layers align in a map.

## 4. Evidence checks

- Source PNG SHA-256 values for TER-002, TER-003 A–D, TER-004 A–D, TER-005 A–D, and TER-007 A–D were re-read and match the values recorded in their existing metadata / prior audit evidence.
- Source tile metadata identifies these assets as 64×64 RGBA. Existing 5×5 preview dimensions are consistent with their documented native/magnified presentation formats.
- The standalone logical geometry harness was re-run on 2026-11-27 and returned top-level `PASS`.
- Harness coverage includes five elementary footprints, four orientation probes, two negative probes, four shared-boundary cases, three complex topology cases, TER-007 role mapping, and existing numeric edge-gate evidence.
- The geometry harness is not a pixel renderer and does not validate the images seen in the editor.

## 5. Explicitly untested / blocked

1. Renderer source/destination scale and the proposed 64×64 source to 32×32 logical cell mapping.
2. Anchor/pivot, origin, destination rectangle, draw offset, and per-role crop.
3. Pixel clipping, overhang, alpha compositing, and overlap/gap behavior.
4. Actual draw order / z-order.
5. Deterministic TER-007 resolver output for outer, inner, and multi-edge junctions.
6. 1×/2×/4× nearest-neighbor runtime golden captures.
7. Collision geometry, navigation, passability, and walkability.
8. Persistence, reload, undo/redo, and editor integration.
9. License/provenance clearance and runtime acceptance.

## 6. Disposition

**Stage 4 source-preview inspection is complete, but full Visual Composition QA is BLOCKED.** Straight-stack role readability is supported by the existing source-art contact sheet. Outer/inner corner roles are identifiable in the TER-007 references and mock preview. A visual four-way junction capture is absent, and VIS-RISK-01 needs explicit review.

Do not mark the cliff asset family renderer-ready or integrate it based on this stage. The next required evidence is an authorized renderer-backed test fixture with explicit topology input, sprite resolver output, crop/anchor/offset rules, and golden captures at 1×/2×/4×. That fixture must preserve the geometry contract and must not silently invent walkability or collision from opaque artwork.

No runtime source, asset source PNG, editor implementation, staging file, map schema, database, World-of-vendrith repository, commit, push, PR, merge, or deployment was changed.
