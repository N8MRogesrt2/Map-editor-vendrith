# Seam & Compatibility Diagnostic Report — TER-004 (v1.0 — QA Revision 1)

- **Asset ID:** `TER-004` — Grass Edge / Cliff Top Transition (`v1.0`, Documentation Revision `qa-revision1`)
- **Top Reference:** `VMA-GRASS-003/grass_base.png` (`64 × 64 px`, `SHA-256: 97682afaae999f282d06047b590d0725accb484c3c9735827a58291a8f573a32`, archive `VMA-GRASS-003.zip` `SHA-256: 6926873d679d35e419cff8ce3bf2aaeac4aec350de82326479fdd0a3b18f8477`)
- **Bottom Reference:** `TER-003` v4 (`dirt_cliff_face_A_v4.png`..`D_v4.png`, payload-identical across `TER-003-dirt-cliff-face-v4.zip` `SHA-256: ced0ff731be8beab17cbfb30b3df9972159d65049f6032a1c135df02334ee290` and `TER-003-dirt-cliff-face-v4.zip.zip` `SHA-256: 0671e6a6208667506cb59390227114ac5c9f6a11c9695226f125048ffe6f0aeb`)
- **Status:** `CANDIDATE — DOCUMENTATION REVISION COMPLETE — AWAITING OWNER REVIEW`

## 1. Individual Variant Horizontal Self-Tiling (`x = 63` → `x = 0`) & Top Grass Junction (`VMA-GRASS-003 y = 63` → `TER-004 y = 0`)
| Variant | Horiz Self Mean RGB | Horiz Self Max Chan | Horiz Self Mean Lum | Top Grass Mean RGB | Top Grass Max Chan | Top Grass Mean Lum | Technical Result |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `TER-004-A` | `0.00` | `0.0` | `0.00` | `14.76` | `101.0` | `19.01` | `TECHNICAL PASS` |
| `TER-004-B` | `0.00` | `0.0` | `0.00` | `14.76` | `101.0` | `19.01` | `TECHNICAL PASS` |
| `TER-004-C` | `0.00` | `0.0` | `0.00` | `14.76` | `101.0` | `19.01` | `TECHNICAL PASS` |
| `TER-004-D` | `0.00` | `0.0` | `0.00` | `14.76` | `101.0` | `19.01` | `TECHNICAL PASS` |

> **Note on Top Grass Junction (`14.76` Mean RGB Delta) & Upper Turf Provenance:** In `VMA-GRASS-003`, `grass_base.png` tiling vertically against itself (`y = 63 → y = 0`) has a natural grass-blade contrast delta of `14.76` mean RGB (`101.0` max green-channel blade jump, matching interior baseline `14.15`). On `TER-004-A` through `TER-004-D`, row `y = 0` is `100.00%` pixel-identical (`64/64` px) to `VMA-GRASS-003/grass_base.png`, while rows `y = 1..7` are **visually derived from the grass reference palette and texture grammar** (`79.49%–92.77%` pixel similarity across `y = 0..7`, incorporating `x = 0 / x = 63` horizontal edge harmonization and progressive variant tuft diversification in `y = 5..7`; see `pixel_provenance_audit.md`). Placing `TER-004` beneath `VMA-GRASS-003` reproduces native turf continuity with zero tonal or frequency step.

## 2. All 16 Pairwise Horizontal Junctions Across TER-004 Variants (`Left x = 63` → `Right x = 0`)
| Left Variant | Right Variant | Mean RGB Delta | Max Channel Delta | Mean Luminance Delta | Assessment |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `TER-004-A` | `TER-004-A` | `0.00` | `0.0` | `0.00` | `TECHNICAL PASS` |
| `TER-004-A` | `TER-004-B` | `8.82` | `61.0` | `10.06` | `TECHNICAL PASS` |
| `TER-004-A` | `TER-004-C` | `5.28` | `43.0` | `6.13` | `TECHNICAL PASS` |
| `TER-004-A` | `TER-004-D` | `7.66` | `43.0` | `8.70` | `TECHNICAL PASS` |
| `TER-004-B` | `TER-004-A` | `8.82` | `61.0` | `10.06` | `TECHNICAL PASS` |
| `TER-004-B` | `TER-004-B` | `0.00` | `0.0` | `0.00` | `TECHNICAL PASS` |
| `TER-004-B` | `TER-004-C` | `7.65` | `61.0` | `8.91` | `TECHNICAL PASS` |
| `TER-004-B` | `TER-004-D` | `5.54` | `61.0` | `6.62` | `TECHNICAL PASS` |
| `TER-004-C` | `TER-004-A` | `5.28` | `43.0` | `6.13` | `TECHNICAL PASS` |
| `TER-004-C` | `TER-004-B` | `7.65` | `61.0` | `8.91` | `TECHNICAL PASS` |
| `TER-004-C` | `TER-004-C` | `0.00` | `0.0` | `0.00` | `TECHNICAL PASS` |
| `TER-004-C` | `TER-004-D` | `7.21` | `61.0` | `8.46` | `TECHNICAL PASS` |
| `TER-004-D` | `TER-004-A` | `7.66` | `43.0` | `8.70` | `TECHNICAL PASS` |
| `TER-004-D` | `TER-004-B` | `5.54` | `61.0` | `6.62` | `TECHNICAL PASS` |
| `TER-004-D` | `TER-004-C` | `7.21` | `61.0` | `8.46` | `TECHNICAL PASS` |
| `TER-004-D` | `TER-004-D` | `0.00` | `0.0` | `0.00` | `TECHNICAL PASS` |

## 3. All 16 Bottom Cliff Junctions (`TER-004 y = 63` → `TER-003 V4 y = 0`)
| Top (`TER-004`) | Bottom (`TER-003 V4`) | Mean RGB Delta | Max Channel Delta | Mean Luminance Delta | Assessment |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `TER-004-A` | `dirt_cliff_face_A_v4` | `0.00` | `0.0` | `0.00` | `TECHNICAL PASS` |
| `TER-004-A` | `dirt_cliff_face_B_v4` | `4.47` | `28.0` | `4.80` | `TECHNICAL PASS` |
| `TER-004-A` | `dirt_cliff_face_C_v4` | `5.94` | `28.0` | `6.37` | `TECHNICAL PASS` |
| `TER-004-A` | `dirt_cliff_face_D_v4` | `11.79` | `28.0` | `12.66` | `TECHNICAL PASS` |
| `TER-004-B` | `dirt_cliff_face_A_v4` | `4.47` | `28.0` | `4.80` | `TECHNICAL PASS` |
| `TER-004-B` | `dirt_cliff_face_B_v4` | `0.00` | `0.0` | `0.00` | `TECHNICAL PASS` |
| `TER-004-B` | `dirt_cliff_face_C_v4` | `3.74` | `28.0` | `4.01` | `TECHNICAL PASS` |
| `TER-004-B` | `dirt_cliff_face_D_v4` | `10.45` | `28.0` | `11.21` | `TECHNICAL PASS` |
| `TER-004-C` | `dirt_cliff_face_A_v4` | `5.94` | `28.0` | `6.37` | `TECHNICAL PASS` |
| `TER-004-C` | `dirt_cliff_face_B_v4` | `3.74` | `28.0` | `4.01` | `TECHNICAL PASS` |
| `TER-004-C` | `dirt_cliff_face_C_v4` | `0.00` | `0.0` | `0.00` | `TECHNICAL PASS` |
| `TER-004-C` | `dirt_cliff_face_D_v4` | `13.56` | `28.0` | `14.56` | `TECHNICAL PASS` |
| `TER-004-D` | `dirt_cliff_face_A_v4` | `11.79` | `28.0` | `12.66` | `TECHNICAL PASS` |
| `TER-004-D` | `dirt_cliff_face_B_v4` | `10.45` | `28.0` | `11.21` | `TECHNICAL PASS` |
| `TER-004-D` | `dirt_cliff_face_C_v4` | `13.56` | `28.0` | `14.56` | `TECHNICAL PASS` |
| `TER-004-D` | `dirt_cliff_face_D_v4` | `0.00` | `0.0` | `0.00` | `TECHNICAL PASS` |

## 4. Raw Vertical Self-Stacking Diagnostic (`TER-004 y = 63` → `TER-004 y = 0`)
| Variant | Raw Vertical Mean RGB | Raw Vertical Max Chan | Raw Vertical Mean Lum | Classification |
| :--- | :---: | :---: | :---: | :---: |
| `TER-004-A` | `39.96` | `104.0` | `29.63` | `EXPECTED DIRECTIONAL BOUNDARY (NOT VERTICALLY SELF-TILEABLE)` |
| `TER-004-B` | `39.76` | `104.0` | `29.89` | `EXPECTED DIRECTIONAL BOUNDARY (NOT VERTICALLY SELF-TILEABLE)` |
| `TER-004-C` | `40.84` | `104.0` | `31.57` | `EXPECTED DIRECTIONAL BOUNDARY (NOT VERTICALLY SELF-TILEABLE)` |
| `TER-004-D` | `37.82` | `104.0` | `26.27` | `EXPECTED DIRECTIONAL BOUNDARY (NOT VERTICALLY SELF-TILEABLE)` |

- **Why Raw Vertical Self-Tiling is Non-Seamless by Design:** `TER-004` is a directional cliff-top transition tile whose top edge (`y = 0`) is green walkable turf (`VMA-GRASS-003`) and whose bottom edge (`y = 63`) is brown vertical cliff soil (`TER-003 V4`). Stacking `TER-004` directly above another `TER-004` (shown in the bottom-middle panel of `previews/variant_comparison.png`) places brown soil (`y = 63`) against green grass (`y = 0`), producing an expected `37.82–40.84` mean RGB step. In actual map construction (`previews/preview_3x3.png` and `previews/preview_5x5.png`), `TER-004` connects horizontally along the ridge and vertically between `VMA-GRASS-003` (above) and `TER-003 V4` (below).
