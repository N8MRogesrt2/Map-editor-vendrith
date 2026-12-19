# TER Source-Art Scale / Anchor / Overhang Sweep

**Status:** STAGING EXPERIMENT ONLY — NOT A RENDERER GOLDEN — NO PLANNER VALUES APPROVED

## Scope

This fixture measures geometric consequences of candidate scales and anchor positions using the extracted TER source PNGs. It does not emulate PixiJS or claim runtime placement validation. The 32×32 logical cell is the documented default baseline; per-document tileSize may differ.

## Source integrity

| Role | Variants | Source dimensions | Alpha |
|---|---:|---:|---|
| RIDGE_TOP | 4 | 64×64 | fully opaque (4/4) |
| CLIFF_FACE | 4 | 64×64 | fully opaque (4/4) |
| CLIFF_FOOT | 4 | 64×64 | fully opaque (4/4) |
| CLIFF_CORNER | 4 | 64×64 | fully opaque (4/4) |

## Candidate scale consequences

| Scale | Destination size | Fit against 32×32 cell | Geometric implication |
|---:|---:|---|---|
| 0.50× | 32×32 | exact one-cell rectangle | no overhang when aligned to cell bounds; this does not identify the semantic anchor |
| 0.75× | 48×48 | 16 px larger per axis | overhang is unavoidable for a single-cell destination rectangle |
| 1.00× | 64×64 | 32 px larger per axis | overhang is unavoidable for a single-cell destination rectangle |

The scale sweep is nearest-neighbor and integer-sized for these 64 px source images. It is a geometry comparison, not a recommendation.

## Anchor sweep

Nine candidate anchor points were tested: top/center/bottom × left/center/right. For each asset, scale, and anchor, the JSON records logical destination bounds, overhang on each side, and the fraction of opaque destination area that would remain visible if clipped to one 32×32 logical cell. The anchor candidates are deliberately not assigned to semantic roles.

Because the source tiles are fully opaque and share the same dimensions, the overhang distribution depends on anchor location, while the one-cell clipping-loss ratio depends only on scale in this test. It does not depend on role or variant pixel colors. The metrics cover all 16 assets; the visual board shows variant A per role at all three scales.

## Visual fixture

- `SCALE-ANCHOR-COMPARISON-BOARD.png` — 4 rows (RIDGE_TOP, CLIFF_FACE, CLIFF_FOOT, CLIFF_CORNER) × 3 columns (0.50×, 0.75×, 1.00×). Each panel places variant A at a hypothetical bottom-center anchor; the gold outline is the 32×32 logical cell window, enlarged 2×.
- `SCALE-ANCHOR-SWEEP-METRICS.json` — full source metadata and per-asset × scale × anchor geometric metrics.

## Role-by-role disposition

| Role | Source bound | Anchor | Offset | Clip policy |
|---|---|---|---|---|
| RIDGE_TOP | full 64×64 source canvas | UNRESOLVED | UNRESOLVED | UNRESOLVED |
| CLIFF_FACE | full 64×64 source canvas | UNRESOLVED | UNRESOLVED | UNRESOLVED |
| CLIFF_FOOT | full 64×64 source canvas | UNRESOLVED | UNRESOLVED | UNRESOLVED |
| CLIFF_CORNER | full 64×64 source canvas | UNRESOLVED | UNRESOLVED | UNRESOLVED |

## Bottom-center anchor example (illustrative only)

| Scale | Destination bounds (logical px) | Overhang L/T/R/B | One-cell visible | One-cell loss |
|---:|---|---|---:|---:|
| 0.50× | 0,0 → 32,32 | 0 / 0 / 0 / 0 | 100% | 0% |
| 0.75× | -8,-16 → 40,32 | 8 / 16 / 8 / 0 | 44.44% | 55.56% |
| 1.00× | -16,-32 → 48,32 | 16 / 32 / 16 / 0 | 25% | 75% |

These values are identical across the four semantic roles and all variants because each source image has the same 64×64 fully opaque rectangle. They describe a one-cell clip thought experiment only; no clipping behavior is approved.

## Findings and limits

1. The 0.50× candidate maps the full 64×64 source rectangle to 32×32. It is the only tested scale that fits exactly within one default logical cell without overhang when the destination rectangle is cell-aligned. This does **not** prove it is visually correct for any role.
2. The 0.75× and 1.00× candidates necessarily overhang a single 32×32 cell. The distribution of overhang varies with anchor candidate. In this sweep, the one-cell visible/loss ratio is scale-dependent and is the same across all nine anchor candidates: 100%/0% at 0.50×, 44.44%/55.56% at 0.75×, and 25%/75% at 1.00×. Clipping opaque source pixels would remove artwork.
3. Source alpha provides no crop boundary: all 16 files are fully opaque. No source crop other than the full 64×64 canvas is evidenced.
4. No per-role anchor or offset can be selected from these measurements alone. Role-specific visual semantics, intended overlaps, feature extents, and a real renderer path are still required.
5. TER-007 remains an opaque composite role; this sweep does not split or layer its artwork.

## Gate result

**PASS:** fixture generation, source dimensions/opacity verification, nearest-neighbor scale sweep, anchor sweep, and deterministic metric export.

**NOT APPROVED / NOT TESTED:** renderer coordinates, per-role anchors, offsets, clipping policy, crop rectangles, draw bands, runtime visual output, or golden-image acceptance.

**Governance:** staging only. No runtime files, asset bindings, MapDocument schema, production repository, branches, commits, pushes, PRs, merges, or deployments changed.
