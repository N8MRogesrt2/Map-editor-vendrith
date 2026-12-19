# Seam Continuity Diagnostic Report v1.0 — Vendrith Map Asset Pack (`VMA-GRASS-003`)

- **Asset ID:** `VMA-GRASS-003`
- **Version:** `1.0`
- **Source File:** `grass_base.png`
- **Format:** `PNG` (`RGBA`, 8-bit per channel)
- **Native Resolution:** `64 × 64 px`
- **Logical Cell Size:** `32 × 32 px`
- **Current Approval Status:** `QA_PENDING`
- **Diagnostic Acceptance Result:** `CONDITIONAL PASS`

---

## 1. Source Files & Pre/Post-Check SHA-256 Integrity

All source binaries were inspected read-only without modification, re-encoding, or compression:

| File | Pixel Dimensions | Mode / Format | Size (Bytes) | SHA-256 (Before & After Diagnostic) |
| :--- | :--- | :--- | :--- | :--- |
| `grass_base.png` | `64 × 64 px` | `RGBA` / `PNG` | `5,048` | `97682afaae999f282d06047b590d0725accb484c3c9735827a58291a8f573a32` |
| `previews/preview_3x3_native_192x192.png` | `192 × 192 px` | `RGBA` / `PNG` | `15,684` | `de4ffd0cdb0e0de50d77fd681da791c336f2c4e798b327f4486262f52d09b2f0` |
| `previews/qa_preview_sheet_final.png` | `920 × 440 px` | `RGBA` / `PNG` | `46,015` | `3d0e81e4dfbabc0d8480dd13318e1f76823994dccece1b40adf2cb3a1b8e624d` |

---

## 2. Diagnostic Methodology

1. **Byte & Structure Verification:** Verified file sizes, PNG structure (`PIL.Image.verify()`), color mode (`RGBA`), unique color count (`8` colors), and SHA-256 digests before and after running diagnostic scripts.
2. **Horizontal & Vertical Seam Analysis:** Measured absolute per-channel RGB differences and perceptual luminance (`0.299R + 0.587G + 0.114B`) across the horizontal wrap boundary (`x = 63` right edge to `x = 0` left edge) and vertical wrap boundary (`y = 63` bottom edge to `y = 0` top edge), comparing them directly against all `63` interior column/row transitions (`x = 0..62` to `x = 1..63` and `y = 0..62` to `y = 1..63`).
3. **Corner Continuity Analysis:** Evaluated pixel and local `2 × 2` neighborhood differences across the four meeting quadrants `(TL=(63,63), TR=(0,63), BL=(63,0), BR=(0,0))` where four tiles meet in a `3 × 3` or `5 × 5` grid.
4. **Repetition Pattern Analysis:** Constructed `3 × 3` (`192 × 192 px`) and `5 × 5` (`320 × 320 px`) tiled grids using nearest-neighbor alignment, verified exact pixel equality against `previews/preview_3x3_native_192x192.png`, and computed 2D luminance autocorrelation across lags `4, 8, 12, 16, 24, 32, 48, 64` pixels.
5. **Visual Diagnostic Sheet:** Generated `grass_seam_diagnostic_v1.png` using nearest-neighbor scaling showing: (1) original `64 × 64` tile, (2) `3 × 3` repetition with explicit boundary lines, (3) `5 × 5` repetition, (4) zoomed horizontal seam, (5) zoomed vertical seam, and (6) zoomed 4-corner junction.

---

## 3. Quantitative & Visual Findings

### A. Horizontal Seam (`x = 63` → `x = 0`)
- **Across-Seam Mean RGB Delta:** `15.5729` (Max channel delta: `77.0`)
- **Across-Seam Mean Luminance Delta:** `19.8897` (Max luminance delta: `56.05`)
- **Interior Adjacent Column Baseline (63 steps):** Mean RGB delta `14.6415` (step std `1.9034`, P90 `16.7635`, max `17.8333`); mean luminance delta `18.7401`.
- **Outlier Rows (`> mean + 2 × std`):** `26 / 64` rows (`[5, 6, 7, 8, 11, 13, 14, 15, 16, 17, 20, 21, 22, 25, 28, 30, 35, 43, 44, 45, 46, 47, 51, 55, 61, 62]`).
- **Assessment:** Horizontal edge transition stays close to the interior baseline (`15.5729` vs `14.6415`) without a solid vertical seam line or abrupt tonal step.

### B. Vertical Seam (`y = 63` → `y = 0`)
- **Across-Seam Mean RGB Delta:** `14.7552` (Max channel delta: `101.0`)
- **Across-Seam Mean Luminance Delta:** `19.0065` (Max luminance delta: `75.17`)
- **Interior Adjacent Row Baseline (63 steps):** Mean RGB delta `14.1499` (step std `1.4653`, P90 `15.9042`, max `17.7604`); mean luminance delta `18.0998`.
- **Outlier Columns (`> mean + 2 × std`):** `25 / 64` columns (`[2, 6, 7, 8, 9, 10, 14, 18, 24, 25, 29, 30, 37, 38, 39, 41, 43, 46, 47, 49, 50, 54, 56, 60, 62]`).
- **Assessment:** Vertical edge transition (`14.7552`) closely matches interior row-to-row contrast (`14.1499`), avoiding a horizontal band across tile rows.

### C. Four-Corner Continuity (`TL=(63,63)`, `TR=(0,63)`, `BL=(63,0)`, `BR=(0,0)`)
- **Pairwise Corner Pixel RGB Deltas:**
  - - `TL(63,63) vs TR(0,63) [Horiz upper]`: `11.3333`
- `BL(63,0) vs BR(0,0) [Horiz lower]`: `0.0000`
- `TL(63,63) vs BL(63,0) [Vert left]`: `0.0000`
- `TR(0,63) vs BR(0,0) [Vert right]`: `11.3333`
- `TL(63,63) vs BR(0,0) [Diagonal A]`: `0.0000`
- `TR(0,63) vs BL(63,0) [Diagonal B]`: `11.3333`
- **Mean Corner Pixel Delta:** `5.6667` | **Max Corner Pixel Delta:** `11.3333`
- **Local `2 × 2` Quadrant Neighborhood Max Delta:** `12.2500`
- **Assessment:** No isolated bright/dark corner pin-point or discordant corner patch appears at the four-tile intersection.

### D. Repetition Pattern (`3 × 3` and `5 × 5` Grids)
- **3×3 Reference Alignment:** Exact pixel-for-pixel match between `np.tile(grass_base, (3, 3))` and `previews/preview_3x3_native_192x192.png` (`True`).
- **Luminance Autocorrelation Across Lags:**
  - Lag `4 px`: X `+0.0327`, Y `+0.0065`
  - Lag `8 px`: X `+0.0256`, Y `+0.0226`
  - Lag `16 px`: X `+0.0092`, Y `+0.0024`
  - Lag `32 px`: X `-0.0171`, Y `-0.0237`
  - Lag `64 px` (exact tile repeat): X `+0.6667`, Y `+0.6667`
- **Distinction Between Seam vs. Repetition:** Seam continuity is solid, whereas on large uniform expanses (`3 × 3` and especially `5 × 5`) the `64 × 64` period and small blade tuft clusters remain recognizable as a repeating turf pattern—expected for a single base tile without multi-tile variation or engine-level sprite/flip variation.

---

## 4. Limitations & Acceptance Decision

- **Limitations:** Quantitative edge metrics measure adjacent-pixel RGB/luminance differences rather than human perceptual salience across full `128 × 128` PixiJS world maps or `32 × 32` downsampled runtime rendering. No repository files, manifests, or engine code were touched.
- **Acceptance Result:** **`CONDITIONAL PASS`** — seams and corners show no obvious breaks relative to interior pixel variation, while tile-period repetition on `3 × 3` / `5 × 5` expanses should be kept in mind during visual review and future terrain variation stages.
- **Approval Status:** Remains **`QA_PENDING`** pending owner decision.
