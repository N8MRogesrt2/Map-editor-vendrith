# TER-015 v3 — Seamless and Renderer QA

Date: 2026-12-18  
Approved source SHA-256: 80881df8ee403a28921c379038ca09181ec9c3919e17d51a4548bc11634ae2f3

## 1. Source integrity
- Source PNG: 64×64, RGBA, alpha 255, exactly 8 colors.
- SHA-256 rechecked against the owner-approved digest: PASS.
- 32×32 logical preview generated using nearest-neighbor resampling; palette remains 8 colors.
- Evidence: mud-base-v3-toroidal-3x3-native.png, mud-base-v3-runtime-32px-3x3.png, mud-base-v3-runtime-32px-3x3-400-percent.png.

## 2. Toroidal boundary diagnostics
Compared RGB absolute differences at opposite tile borders against ordinary adjacent internal pixel differences. Values are mean absolute RGB channel differences (0–255).

| Axis | Border mean | Internal mean | Border p95 | Internal p95 | Border samples above internal p95 |
|---|---:|---:|---:|---:|---:|
| Horizontal | 6.443 | 6.206 | 29.600 | 27.333 | 4 / 64 |
| Vertical | 6.214 | 6.029 | 27.333 | 27.000 | 5 / 64 |

Mean border discontinuity is modestly higher than internal adjacency (about 3.8% horizontal and 3.1% vertical). A small number of border samples exceed the internal 95th percentile. This is not evidence of a severe hard seam, but it is not exact edge-gradient continuity.

**Result: CONDITIONAL PASS.** The 3×3 toroidal preview does not reveal a strong straight grid seam at native or 32px logical scale, but boundary diagnostics justify retaining a caveat. Do not describe this as a mathematically seamless PASS.

## 3. Renderer inspection
Inspected app/src/MapCanvas.tsx and current assets/terrain contents.
- Renderer currently defines CanvasTile as grass | water | dirt | stone; mud is not supported.
- assetUrls loads grass, stone, and grass–stone transition PNGs only. No TER-015 file is present under assets/terrain.
- Drawing uses Canvas 2D drawImage with imageSmoothingEnabled = false, appropriate for nearest-neighbor pixel-art scaling. Source image is drawn into the computed cell rectangle.
- Canvas layout inserts a 1px gap between cells, so the current editor grid does not demonstrate continuous edge-to-edge terrain blending between adjacent cells. A dedicated terrain texture preview is required to assess that behavior.
- The standard describes 64×64 source tiles and a 32×32 logical tile scale; the renderer currently scales source images to the computed display cell size rather than enforcing a fixed 32px backing buffer.

**Renderer result: NOT SUPPORTED / NOT INTEGRATED for mud.** No application code or runtime asset was changed during this inspection.

## 4. Build and regression checks
- npm run build: PASS.
- npm run test:core: PASS, 103 tests, 0 failures.
These verify the existing editor build and core suite, not a mud renderer path.

## 5. Required next work before TER-015 runtime acceptance
1. Decide/approve adding mud to the editor terrain type and palette/state contracts.
2. Add the exact approved v3 PNG to the runtime asset registry under a stable terrain path, preserving the source hash.
3. Add a focused renderer test or visual harness proving mud image load, nearest-neighbor rendering, and 32×32 logical scaling.
4. Validate adjacent mud cells and mud-to-other-terrain boundaries; current MapCanvas has a 1px grid gap and no mud transition resolver.
5. Re-run build and all core tests after integration.

## Final disposition
The exact v3 source remains owner-approved. Seamless QA is CONDITIONAL PASS. Renderer QA for mud is NOT SUPPORTED / NOT INTEGRATED. No runtime integration, commit, push, or deployment was performed. License/provenance clearance remains separate and open.
