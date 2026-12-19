# Production Report — TER-016: Forest Floor Base Terrain

- **Asset ID:** `TER-016`
- **Asset Name:** Forest Floor Base Terrain
- **Target Repository:** `rakarakaa775/Map-editor-vendrith`
- **Production Date:** `2026-12-16`
- **Production Status:** `PRODUCTION CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL`

## Production Method & Tooling

- **Method:** AI-assisted deterministic procedural pixel-art synthesis executed via Python script (`source/generation_source_or_script.py`, RNG seed `202612167`).
- **Software & Libraries:** Python 3, NumPy (`numpy`), and Pillow (`PIL`).
- **AI Collaboration:** Gemini assisted with algorithmic design, palette engineering, iterative visual inspection, and documentation compilation.
- **Pipeline Architecture:**
  1. **Toroidal Humus Substrate:** Synthesized using multi-harmonic periodic trigonometric fields (`(4,2)`, `(5,3)`, `(7,3)`, `(9,5)`, `(11,4)`) quantized into Deep Humus Brown (`#2B1F16`), Dark Organic Brown (`#3E2D20`), Medium Decomposed-Leaf Brown (`#573E29`), and narrow Dark Contact-Shadow Brown (`#1B130E`) crevices. Low-frequency harmonics were intentionally excluded so no repeating dark hollows appear when tiled across `3 × 3` or `5 × 5` maps.
  2. **Stratified Overlapping Leaf-Litter Carpet:** Placed `231` small (`3–7` pixel), asymmetric, notched/curled leaf-fragment silhouettes across an `8 × 8` toroidal cell grid (`3–4` fragments per cell, randomized z-order, 4-way rotation, and horizontal reflection).
  3. **Upper-Left Directional Relief:** Applied crisp `1 px` lower-right contact shadows (`#1B130E` / `#2B1F16`) beneath overlapping leaf edges and subtle upper-left curled dry-leaf rim highlights (`#845A36` Muted Ochre and `#986D43` Light Dry-Leaf Brown).
  4. **Nearest-Neighbor Export & QA Rendering:** Exported raw `64 × 64` RGBA PNG (`optimize=False`) and generated `100%`, `200%`, `400%`, `3 × 3`, and `5 × 5` QA verification images strictly using nearest-neighbor resampling (`Image.Resampling.NEAREST`).

## Actual Palette Breakdown (`64 × 64` = `4,096` Pixels)

| Index | Color Role | HEX | RGBA | Pixel Count | Coverage |
| :---: | :--- | :--- | :--- | :---: | :---: |
| 0 | Dark contact-shadow brown | `#1B130E` | `(27, 19, 14, 255)` | 317 | 7.74% |
| 1 | Deep humus brown | `#2B1F16` | `(43, 31, 22, 255)` | 1,160 | 28.32% |
| 2 | Dark organic brown | `#3E2D20` | `(62, 45, 32, 255)` | 926 | 22.61% |
| 3 | Medium decomposed-leaf brown | `#573E29` | `(87, 62, 41, 255)` | 931 | 22.73% |
| 4 | Subdued olive-brown | `#5B5331` | `(91, 83, 49, 255)` | 115 | 2.81% |
| 5 | Warm reddish brown | `#6E442B` | `(110, 68, 43, 255)` | 313 | 7.64% |
| 6 | Muted ochre | `#845A36` | `(132, 90, 54, 255)` | 313 | 7.64% |
| 7 | Light dry-leaf brown | `#986D43` | `(152, 109, 67, 255)` | 21 | 0.51% |
