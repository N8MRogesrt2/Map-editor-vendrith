# Cliff Composition Geometry — Measurement & Calibration Report

**Date:** 2026-11-23  
**Status:** SOURCE GEOMETRY MEASURED — SCALE HYPOTHESIS IDENTIFIED — PIXEL PLACEMENT NOT APPROVED  
**Scope:** TER-003 / TER-004 / TER-005 / TER-007 source-art composition only.  
**Location:** staging QA; no runtime or repository integration.

## 1. Evidence inspected

- Reused the extracted archive at `.terrain-transfer-staging/extracted/Asset/`; original ZIP and extracted source files were left unchanged.
- Reconciled the 16 primary PNG measurements and SHA-256 hashes in `source-art-measurements/TER-SOURCE-ART-GEOMETRY-REPORT.md`.
- Inspected the cliff-stack source-art fixture and TER-007 corner-topology reference. These are source composition/reference fixtures, not Map Editor runtime renders.
- Reconciled `CLIFF-GEOMETRY-TECHNICAL-VERIFICATION.md`, `CLIFF-OVERLAY-GEOMETRY-SPEC-DRAFT.md`, and the per-role seam diagnostics.
- No application source, asset source, map schema, asset binding, or renderer file was edited.

## 2. Hard measurements

| Role | Source variants | Source canvas | Alpha | Measured interpretation |
|---|---|---:|---:|---|
| TER-003 face | A–D | 64×64 | fully opaque | Complete face tile; no alpha crop |
| TER-004 ridge/top | A–D | 64×64 | fully opaque | Composite grass lip + cliff body; grass mask reaches y=29–31 |
| TER-005 foot | A–D | 64×64 | fully opaque | Complete opaque foot transition |
| TER-007 corners | A–D | 64×64 | fully opaque | Complete opaque corner composites; not transparent decals |

**Only source rectangle directly evidenced for all 16 files:** full canvas `(x=0, y=0, width=64, height=64)`.

This is a statement about source file dimensions, not an approved renderer crop. The TER-004 grass-palette mask and TER-007 grass masks are descriptive pixel classifications, not crop rectangles. Because all images are opaque, alpha does not identify a transparent margin, silhouette mask, or clipping boundary.

## 3. Scale calibration — candidate only

The geometry draft records a 32×32 logical map tile and proposes 64×64 source art at 0.5 destination-pixel/source-pixel scale (nearest-neighbor). This is a plausible 2:1 source-to-logical calibration, but it is **not yet approved as a universal destination size** for these overlays.

| Parameter | Evidence / candidate | Disposition |
|---|---|---|
| Source canvas | 64×64 px | VERIFIED |
| Logical map tile baseline | 32×32 logical px in geometry draft | DOCUMENTED; must be rechecked against active document/runtime configuration |
| Source-to-logical scale | 0.5× | CANDIDATE ONLY |
| Destination size | 32×32 logical px if 0.5× is adopted | NOT APPROVED |
| Sampling | nearest-neighbor | PIXEL-ART REQUIREMENT IN DRAFT; renderer not exercised |
| Anchor point per role | no source evidence determines it | UNRESOLVED |
| Draw offset / overhang | no calibrated renderer output | UNRESOLVED |
| Clip policy / clip bounds | opaque art requires explicit policy | UNRESOLVED |
| Atlas crop | full source canvas is measured; atlas packing is separate | UNRESOLVED |

A 64×64 source tile must not be assumed to occupy exactly one logical cell merely because 32×32 is the current documented map-tile baseline. It may require multi-cell overhang or role-specific destination bounds.

## 4. Verified edge composition relations

These are source-edge measurements / documented candidate relationships. They do not establish sprite anchors, destination offsets, clipping, or runtime placement.

### Vertical stack

`VMA-GRASS-003 → TER-004 → TER-003 → TER-005 → TER-002`

- Grass to TER-004: documented mean RGB baseline 14.76.
- TER-004 bottom to TER-003 top: documented 4×4 variant matrix, mean RGB 0.00–13.56.
- TER-003 bottom to TER-005 top: independently decoded all 16 A–D pairings; mean RGB 5.9583–12.9740, alpha delta 0 for every pair. All pass owner-set VMA-SEAM-01 numeric gate (mean RGB ≤14.76; alpha delta 0).
- TER-005 bottom to TER-002 top: documented exact edge match (mean RGB 0).
- Direct vertical TER-004-on-TER-004 stacking is rejected by the source diagnostic (mean RGB step 37.82–40.84).

The order above is a visual edge-continuity relation, not permission to stack all four full opaque 64×64 images in the renderer without clipping/occlusion rules.

### TER-007 authored joins

| Join | Source edge relation | Mean RGB delta | Result |
|---|---|---:|---|
| Outer headland | A right → B left | 2.43 | Numeric source join documented |
| Inner alcove | C right → D left | 3.16 | Numeric source join documented |
| Inner-left / outer-right | C bottom → B top | 10.90 | Numeric source join documented |
| Inner-right / outer-left | D bottom → A top | 12.02 | Numeric source join documented |

Corner-to-ridge joins against TER-004-A are also documented: A-right→ridge-left 4.70; B-left→ridge-right 4.21; C-right→ridge-left 4.06; D-left→ridge-right 4.68.

These edge deltas support authored adjacency only. They are not proof of seamless final map composition, and do not authorize rotation, mirroring, cropping, or pixel placement.

## 5. Geometry decisions that can now be made safely

1. Preserve the full 64×64 source canvas as the source-art integrity rectangle for every measured primary tile.
2. Preserve the approved semantic roles and TER-007 authored orientations; do not reinterpret A–D variants as cardinal directions.
3. Keep TER-007 as an opaque composite corner role; do not automatically decompose it into TER-003/004/005 layers.
4. Keep all 16 TER-003 × TER-005 face/foot variant combinations in the numeric-compatible set under VMA-SEAM-01; composed visual QA remains required.
5. Reject vertical TER-004-on-TER-004 as a source-edge adjacency.
6. Keep logical collision/walkability independent of all source art and visual geometry.

## 6. Still unresolved — do not encode as planner defaults

- Per-role logical anchor names and coordinates.
- Whether the 0.5× scale / 32×32 destination hypothesis applies to each role.
- Any source sub-rectangle crop (none is evidenced by alpha).
- Destination overhang, multi-cell bounds, and offsets.
- Feature-mask, rectangular, or map-edge clipping policy and exact bounds.
- Occlusion behavior where opaque TER-007 composites meet ridge/face/foot layers.
- Whether TER-004 ridge cells are walkable; this remains a logical feature/collision decision.
- Variant-neighborhood selection and adjacent-repeat policy.
- Golden-render pixel tolerances and final composed-map visual acceptance.

## 7. Next gate

The source geometry measurement phase is complete. Before extending the planner with numeric placement values, the owner must review a calibrated composition using a known logical tile-size baseline and explicit role anchors. That calibration must be tested in a renderer harness with the actual renderer coordinate conversion; source-edge scans alone cannot supply those values.

**Current disposition:** `SOURCE_MEASUREMENTS_COMPLETE / SCALE_HYPOTHESIS_ONLY / PIXEL_PLACEMENT_UNRESOLVED`.

**Governance:** no runtime change; no MapDocument v1 or MapLayerKind change; no asset binding/integration; no commit, push, PR, merge, branch switch, or deployment.

## 8. Read-only runtime coordinate reconciliation

Read-only GitHub source snapshot: `rakarakaa775/World-of-vendrith` at `ffb9d5b987c16264b33e45a1b36d8239604b4300`.

- `map-document.ts` defines `WORLD_DEFAULT_TILE_SIZE = 32` and `MapDocument.tileSize`; a newly created map receives 32, but the renderer uses each document's `tileSize` value rather than hard-coding 32 everywhere.
- `pixi-map-canvas.tsx` places current ground-bound sprites at `x * document.tileSize`, `y * document.tileSize` and sets their display width/height to `document.tileSize`. This confirms the existing ground-tile rendering convention only.
- The crop helper creates an atlas-region texture from a supplied rectangle; it does not establish overlay anchor, overhang, or clipping semantics.
- No cliff overlay placement/render path exists in the inspected `terrain-renderer.ts` / Pixi canvas path. No renderer-specific cliff golden test was found in the prior audit.

**Updated calibration conclusion:** 32 is confirmed as the default logical map tile size, but individual documents can carry another `tileSize`. A 64→32 (0.5×) one-cell mapping is therefore a testable calibration candidate, not an approved overlay destination rule. The existing ground sprite sizing cannot be copied as an overlay rule without a dedicated role/overhang contract.
