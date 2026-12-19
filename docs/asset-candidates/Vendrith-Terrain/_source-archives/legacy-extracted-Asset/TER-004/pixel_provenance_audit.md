# Pixel Provenance Audit Report — TER-004 Upper Grass Band (`y = 0..7`)

- **Asset ID:** `TER-004` — Grass Edge / Cliff Top Transition (`v1.0`, Documentation Revision `qa-revision1`)
- **Reference Asset:** `VMA-GRASS-003/grass_base.png` (`64 × 64 px`, `RGBA` 8-bit, `5,048` bytes, `SHA-256: 97682afaae999f282d06047b590d0725accb484c3c9735827a58291a8f573a32`)
- **Audit Scope:** Direct per-pixel `RGBA` comparison across top `8` rows (`y = 0..7`, `64` columns × `8` rows = `512` pixels per variant; `2,048` total pixels across `TER-004-A..D`)
- **Status:** `CANDIDATE — DOCUMENTATION REVISION COMPLETE — AWAITING OWNER REVIEW`

## 1. Executive Audit Finding
- **Audit Claim Tested:** Whether rows `y = 0..7` of `TER-004-A.png` through `TER-004-D.png` are pixel-identical ("inherited directly") to rows `y = 0..7` of `VMA-GRASS-003/grass_base.png`.
- **Empirical Verdict:** **NOT 100% PIXEL-IDENTICAL ACROSS `y = 0..7`.**
  - Row `y = 0` is **`100.00%` pixel-identical (`64/64` px)** across all four variants (`TER-004-A..D`).
  - Rows `y = 1..4` are **`96.88%–98.44%` pixel-identical**, differing almost exclusively at columns `x = 0` and `x = 63` to enforce `0.00` horizontal self-tiling delta.
  - Rows `y = 5..7` progressively diverge (`31.25%–87.50%` per row) as variant-specific grass-blade tuft variations are synthesized.
- **Root-Cause Classification:** **Intentional transition design paired with an overstated documentation phrase.** The pixel differences are functionally necessary for seamless horizontal variant mixing (`x = 63 == x = 0`) and anti-repetition across variants `A–D`. However, the v1.0 wording in `seam_diagnostic.md` (*"inherit directly from VMA-GRASS-003"*) overstated pixel-level identity and has been corrected to: **"visually derived from the grass reference palette and texture grammar."**

## 2. Quantitative Per-Variant Summary (`y = 0..7`, `512` Pixels per Variant)
| Variant | Identical Pixels | Different Pixels | Similarity (%) | Difference (%) | Mean RGB Delta (All 512 px) | Mean RGB Delta (Differing px) | Max Channel Delta | Alpha Differences |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `TER-004-A.png` | `475 / 512` | `37 / 512` | `92.77%` | `7.23%` | `1.20` | `16.55` | `61` | `0` |
| `TER-004-B.png` | `407 / 512` | `105 / 512` | `79.49%` | `20.51%` | `3.44` | `16.79` | `85` | `0` |
| `TER-004-C.png` | `420 / 512` | `92 / 512` | `82.03%` | `17.97%` | `3.11` | `17.29` | `67` | `0` |
| `TER-004-D.png` | `425 / 512` | `87 / 512` | `83.01%` | `16.99%` | `2.67` | `15.70` | `85` | `0` |
| **Combined (`A–D`)** | **`1727 / 2048`** | **`321 / 2048`** | **`84.33%`** | **`15.67%`** | — | — | **`85`** | **`0`** |

## 3. Row-by-Row Breakdown (`y = 0` to `y = 7`)
| Row (`y`) | `TER-004-A` Identical | `TER-004-B` Identical | `TER-004-C` Identical | `TER-004-D` Identical | Structural Design Role |
| :---: | :---: | :---: | :---: | :---: | :--- |
| `y = 0` | `64 / 64` (`100.00%`) | `64 / 64` (`100.00%`) | `64 / 64` (`100.00%`) | `64 / 64` (`100.00%`) | Exact top-edge anchor matching `VMA-GRASS-003/grass_base.png` (`y = 0`) |
| `y = 1` | `63 / 64` (`98.44%`) | `63 / 64` (`98.44%`) | `63 / 64` (`98.44%`) | `63 / 64` (`98.44%`) | Edge harmonization at `x = 63` (`x = 63` aligned to `x = 0`) |
| `y = 2` | `62 / 64` (`96.88%`) | `62 / 64` (`96.88%`) | `62 / 64` (`96.88%`) | `62 / 64` (`96.88%`) | Edge harmonization at `x = 0` and `x = 63` (`(18, 67, 23, 255)`) |
| `y = 3` | `63 / 64` (`98.44%`) | `63 / 64` (`98.44%`) | `63 / 64` (`98.44%`) | `63 / 64` (`98.44%`) | Edge harmonization at `x = 63` (`x = 63` aligned to `x = 0`) |
| `y = 4` | `62 / 64` (`96.88%`) | `63 / 64` (`98.44%`) | `63 / 64` (`98.44%`) | `62 / 64` (`96.88%`) | Edge harmonization at `x = 63` + onset of variant tuft micro-variation (`1 px` in `A`, `D`) |
| `y = 5` | `54 / 64` (`84.38%`) | `39 / 64` (`60.94%`) | `48 / 64` (`75.00%`) | `42 / 64` (`65.62%`) | Variant-specific grass-blade tuft re-synthesis begins (`10–25 px` divergent) |
| `y = 6` | `56 / 64` (`87.50%`) | `33 / 64` (`51.56%`) | `30 / 64` (`46.88%`) | `39 / 64` (`60.94%`) | Variant-specific grass-blade tuft divergence (`8–34 px` divergent) |
| `y = 7` | `51 / 64` (`79.69%`) | `20 / 64` (`31.25%`) | `27 / 64` (`42.19%`) | `30 / 64` (`46.88%`) | Full variant-distinct upper turf grammar (`13–44 px` divergent) |

## 4. Exact Coordinates of Differing Pixels per Variant (`(x, y)` in `y = 0..7`)
### TER-004-A.png (`37` differing pixels out of `512`)
- **Coordinates `(x, y)`:** `(63,1), (0,2), (63,2), (63,3), (5,4), (63,4), (1,5), (5,5), (23,5), (27,5), (42,5), (44,5), (51,5), (53,5), (58,5), (63,5), (6,6), (17,6), (24,6), (40,6), (41,6), (48,6), (53,6), (63,6), (6,7), (8,7), (9,7), (17,7), (20,7), (22,7), (24,7), (25,7), (32,7), (41,7), (53,7), (58,7), (63,7)`

### TER-004-B.png (`105` differing pixels out of `512`)
- **Coordinates `(x, y)`:** `(63,1), (0,2), (63,2), (63,3), (63,4), (0,5), (7,5), (8,5), (10,5), (11,5), (13,5), (16,5), (18,5), (19,5), (20,5), (22,5), (23,5), (29,5), (31,5), (35,5), (36,5), (40,5), (43,5), (44,5), (47,5), (49,5), (51,5), (60,5), (61,5), (63,5), (1,6), (6,6), (7,6), (8,6), (10,6), (11,6), (15,6), (16,6), (17,6), (19,6), (20,6), (22,6), (24,6), (28,6), (31,6), (32,6), (33,6), (35,6), (36,6), (37,6), (38,6), (42,6), (48,6), (49,6), (51,6), (52,6), (56,6), (58,6), (60,6), (62,6), (63,6), (0,7), (1,7), (2,7), (4,7), (5,7), (8,7), (9,7), (10,7), (11,7), (13,7), (14,7), (15,7), (17,7), (19,7), (20,7), (21,7), (24,7), (25,7), (26,7), (28,7), (29,7), (30,7), (32,7), (34,7), (35,7), (38,7), (42,7), (43,7), (44,7), (45,7), (46,7), (48,7), (49,7), (50,7), (51,7), (52,7), (54,7), (56,7), (57,7), (58,7), (59,7), (60,7), (62,7), (63,7)`

### TER-004-C.png (`92` differing pixels out of `512`)
- **Coordinates `(x, y)`:** `(63,1), (0,2), (63,2), (63,3), (63,4), (4,5), (11,5), (14,5), (16,5), (29,5), (30,5), (34,5), (40,5), (42,5), (46,5), (50,5), (52,5), (57,5), (60,5), (61,5), (63,5), (0,6), (2,6), (5,6), (8,6), (9,6), (10,6), (11,6), (12,6), (14,6), (15,6), (17,6), (18,6), (19,6), (20,6), (25,6), (28,6), (29,6), (30,6), (31,6), (32,6), (34,6), (37,6), (38,6), (40,6), (44,6), (50,6), (51,6), (52,6), (53,6), (54,6), (59,6), (60,6), (62,6), (63,6), (0,7), (1,7), (2,7), (5,7), (11,7), (12,7), (16,7), (17,7), (18,7), (19,7), (22,7), (24,7), (25,7), (27,7), (28,7), (29,7), (30,7), (32,7), (34,7), (35,7), (36,7), (37,7), (40,7), (42,7), (43,7), (46,7), (48,7), (49,7), (50,7), (51,7), (54,7), (57,7), (59,7), (60,7), (61,7), (62,7), (63,7)`

### TER-004-D.png (`87` differing pixels out of `512`)
- **Coordinates `(x, y)`:** `(63,1), (0,2), (63,2), (63,3), (34,4), (63,4), (2,5), (4,5), (7,5), (13,5), (19,5), (20,5), (21,5), (22,5), (24,5), (26,5), (28,5), (29,5), (30,5), (34,5), (35,5), (37,5), (38,5), (43,5), (44,5), (55,5), (61,5), (63,5), (2,6), (7,6), (8,6), (9,6), (10,6), (11,6), (12,6), (22,6), (25,6), (29,6), (30,6), (31,6), (35,6), (38,6), (40,6), (42,6), (46,6), (49,6), (50,6), (51,6), (53,6), (54,6), (56,6), (59,6), (63,6), (1,7), (3,7), (4,7), (5,7), (8,7), (9,7), (14,7), (16,7), (19,7), (20,7), (26,7), (27,7), (28,7), (29,7), (30,7), (34,7), (36,7), (37,7), (38,7), (40,7), (41,7), (42,7), (44,7), (46,7), (49,7), (50,7), (52,7), (53,7), (54,7), (56,7), (58,7), (61,7), (62,7), (63,7)`

## 5. Design vs. Documentation Conclusion
1. **No Image Defect:** Every differing pixel in `y = 0..7` uses strictly the 8 native `VMA-GRASS-003` RGB palette colors (`0` out-of-palette pixels, `0` alpha deviations). The differences serve two deliberate engineering goals: (a) guaranteeing `0.00` horizontal self-tiling delta (`x = 63 == x = 0`) across `y = 0..7`, and (b) introducing variant-specific grass-blade tuft diversity across `TER-004-A..D` starting at `y = 4..5` so adjacent tiles along a cliff ridge do not exhibit visible stamp repetition.
2. **Documentation Corrected:** All occurrences of direct-inheritance claims for `y = 0..7` have been replaced with accurate provenance terminology (*"visually derived from the grass reference palette and texture grammar"*) while preserving all seven PNG deliverables byte-for-byte.
