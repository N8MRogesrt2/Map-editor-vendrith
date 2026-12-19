# Seam Diagnostic Report — TER-003 V4 Multi-Variant Set (A, B, C, D)

Measured pixel-level RGB and luminance (Rec. 601 `0.299R + 0.587G + 0.114B`) differences across self-tiling edges, corners, and all 16 mixed variant junctions.

## 1. Individual Variant Self-Tiling Diagnostics
### dirt_cliff_face_A_v4.png
- **SHA-256:** `fa0c6d81a2738edc174e7326b079ff2f1128a48a99015bc8089284d58d29eb53`
- **Horizontal Seam (`x = 63` → `x = 0`):** Mean RGB delta `0.00` (Max `0.0`); Mean Luminance delta `0.00` (Max `0.00`). Technical Result: `PASS`.
- **Vertical Seam (`y = 63` → `y = 0`):** Mean RGB delta `0.00` (Max `0.0`); Mean Luminance delta `0.00` (Max `0.00`). Technical Result: `PASS`.
- **Four-Corner Continuity (`(0,0)`, `(0,63)`, `(63,0)`, `(63,63)`):** Max pairwise corner RGB mean delta `0.00` (Max luminance delta `0.00`). Technical Result: `PASS`.

### dirt_cliff_face_B_v4.png
- **SHA-256:** `baa3ac5ab5ff474a6f3cb24b82aabf623069143962a7e1a346c2c1258709d238`
- **Horizontal Seam (`x = 63` → `x = 0`):** Mean RGB delta `0.00` (Max `0.0`); Mean Luminance delta `0.00` (Max `0.00`). Technical Result: `PASS`.
- **Vertical Seam (`y = 63` → `y = 0`):** Mean RGB delta `0.00` (Max `0.0`); Mean Luminance delta `0.00` (Max `0.00`). Technical Result: `PASS`.
- **Four-Corner Continuity (`(0,0)`, `(0,63)`, `(63,0)`, `(63,63)`):** Max pairwise corner RGB mean delta `0.00` (Max luminance delta `0.00`). Technical Result: `PASS`.

### dirt_cliff_face_C_v4.png
- **SHA-256:** `b48ce454545585bba191557ce475beef6d5ee041c893192125e648b47b655774`
- **Horizontal Seam (`x = 63` → `x = 0`):** Mean RGB delta `0.00` (Max `0.0`); Mean Luminance delta `0.00` (Max `0.00`). Technical Result: `PASS`.
- **Vertical Seam (`y = 63` → `y = 0`):** Mean RGB delta `0.00` (Max `0.0`); Mean Luminance delta `0.00` (Max `0.00`). Technical Result: `PASS`.
- **Four-Corner Continuity (`(0,0)`, `(0,63)`, `(63,0)`, `(63,63)`):** Max pairwise corner RGB mean delta `0.00` (Max luminance delta `0.00`). Technical Result: `PASS`.

### dirt_cliff_face_D_v4.png
- **SHA-256:** `aa91957329845e13a902b673857b994bee2b1ad816a05c6bc7a9a62b39e5e195`
- **Horizontal Seam (`x = 63` → `x = 0`):** Mean RGB delta `0.00` (Max `0.0`); Mean Luminance delta `0.00` (Max `0.00`). Technical Result: `PASS`.
- **Vertical Seam (`y = 63` → `y = 0`):** Mean RGB delta `0.00` (Max `0.0`); Mean Luminance delta `0.00` (Max `0.00`). Technical Result: `PASS`.
- **Four-Corner Continuity (`(0,0)`, `(0,63)`, `(63,0)`, `(63,63)`):** Max pairwise corner RGB mean delta `0.00` (Max luminance delta `0.00`). Technical Result: `PASS`.

## 2. All 16 Mixed-Variant Junction Measurements (A, B, C, D)
| Left/Top Tile | Right/Bottom Tile | Horizontal Mean RGB | Horizontal Mean Lum | Vertical Mean RGB | Vertical Mean Lum |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `A_v4` | `A_v4` | `0.00` | `0.00` | `0.00` | `0.00` |
| `A_v4` | `B_v4` | `4.64` | `4.98` | `4.47` | `4.80` |
| `A_v4` | `C_v4` | `9.34` | `10.03` | `5.94` | `6.37` |
| `A_v4` | `D_v4` | `6.34` | `6.81` | `11.79` | `12.66` |
| `B_v4` | `A_v4` | `4.64` | `4.98` | `4.47` | `4.80` |
| `B_v4` | `B_v4` | `0.00` | `0.00` | `0.00` | `0.00` |
| `B_v4` | `C_v4` | `9.40` | `10.09` | `3.74` | `4.01` |
| `B_v4` | `D_v4` | `6.12` | `6.57` | `10.45` | `11.21` |
| `C_v4` | `A_v4` | `9.34` | `10.03` | `5.94` | `6.37` |
| `C_v4` | `B_v4` | `9.40` | `10.09` | `3.74` | `4.01` |
| `C_v4` | `C_v4` | `0.00` | `0.00` | `0.00` | `0.00` |
| `C_v4` | `D_v4` | `6.54` | `7.02` | `13.56` | `14.56` |
| `D_v4` | `A_v4` | `6.34` | `6.81` | `11.79` | `12.66` |
| `D_v4` | `B_v4` | `6.12` | `6.57` | `10.45` | `11.21` |
| `D_v4` | `C_v4` | `6.54` | `7.02` | `13.56` | `14.56` |
| `D_v4` | `D_v4` | `0.00` | `0.00` | `0.00` | `0.00` |

## 3. Mixed Preview Boundary Summary
- **`previews/dirt_cliff_face_preview_3x3.png` (`192 × 192 px`):** Mixed boundary mean RGB delta `7.53` (lum `8.08`) horizontally and `8.30` (lum `8.91`) vertically.
- **`previews/dirt_cliff_face_preview_5x5.png` (`320 × 320 px`):** Mixed boundary mean RGB delta `7.16` (lum `7.69`) horizontally and `8.34` (lum `8.95`) vertically.
