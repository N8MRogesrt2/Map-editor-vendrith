# TER-007 Seam & Compatibility Diagnostic Report (v1.0)

- **Asset ID:** `TER-007` — Dirt Cliff Corner Transitions (`v1.0`)
- **Status:** `CANDIDATE — NOT INTEGRATED — AWAITING OWNER REVIEW`
- **Reference Assets Inspected (Read-Only):**
  - `TER-002 V2` (`dirt_base_v2.png`)
  - `TER-003 V4` (`dirt_cliff_face_A_v4.png`..`D_v4.png`)
  - `TER-004 V1.0` (`TER-004-A.png`..`D.png`)
  - `TER-005 V1.0` (`TER-005-A.png`..`D.png`)
  - `VMA-GRASS-003 v1.0` (`grass_base.png`)

## 1. Source Boundary Measurements
- **`TER-004 V1.0` (`x = 0` and `x = 63`):** Turf occupies rows `y = 0..25` (`26 px`, ending at `G3 (18, 67, 23)`), and the vertical dirt cliff wall begins at `y = 26` (`D2 (84, 55, 34)`). Across interior columns (`x = 1..62`), overhanging grass blades dip to `y = 17..32` (`mean = 24.0–26.0 px`).
- **`TER-003 V4`:** Opposite edges (`x = 0` vs `x = 63` and `y = 0` vs `y = 63`) match with `0.00` RGB delta across all four variants.
- **`TER-005 V1.0`:** Bottom edge (`y = 63`) matches `TER-002 V2` top edge (`y = 0`) with `0.00` RGB delta.

## 2. Measured Boundary Seam Deltas (64-Pixel Edge Pairs)
| Boundary Junction | Mean RGB Delta | Max Channel Delta | Mean Luminance Delta | Assessment |
| :--- | :---: | :---: | :---: | :--- |
| `TER-007-A (x=0) <-> TER-002 (x=63)` | `3.47` | `28.0` | `3.71` | `PASS (Natural soil grain)` |
| `TER-007-A (y=63) <-> TER-002 (y=0)` | `6.70` | `46.0` | `7.16` | `PASS (Natural soil grain)` |
| `TER-007-A (x=63) <-> TER-004-A (x=0)` | `4.70` | `42.0` | `5.04` | `PASS (0.00 delta on y=0..25 turf)` |
| `TER-007-B (x=63) <-> TER-002 (x=0)` | `3.47` | `28.0` | `3.71` | `PASS (Natural soil grain)` |
| `TER-007-B (y=63) <-> TER-002 (y=0)` | `6.70` | `46.0` | `7.16` | `PASS (Natural soil grain)` |
| `TER-007-B (x=0) <-> TER-004-A (x=63)` | `4.21` | `32.0` | `4.51` | `PASS (0.00 delta on y=0..25 turf)` |
| `TER-007-C (y=0) <-> VMA-GRASS-003 (y=63)` | `14.76` | `101.0` | `19.01` | `PASS (Matches native grass vertical baseline)` |
| `TER-007-C (x=0) <-> VMA-GRASS-003 (x=63)` | `15.40` | `77.0` | `19.66` | `PASS (Matches native grass horizontal baseline)` |
| `TER-007-C (x=63) <-> TER-004-A (x=0)` | `4.06` | `32.0` | `4.35` | `PASS (0.00 delta on y=0..25 turf)` |
| `TER-007-C (y=63) <-> TER-007-B (y=0)` | `10.90` | `67.0` | `12.80` | `PASS (Continuous 26/26/6/6 band alignment)` |
| `TER-007-D (y=0) <-> VMA-GRASS-003 (y=63)` | `14.76` | `101.0` | `19.01` | `PASS (Matches native grass vertical baseline)` |
| `TER-007-D (x=63) <-> VMA-GRASS-003 (x=0)` | `15.57` | `77.0` | `19.89` | `PASS (Matches native grass horizontal baseline)` |
| `TER-007-D (x=0) <-> TER-004-A (x=63)` | `4.68` | `32.0` | `5.01` | `PASS (0.00 delta on y=0..25 turf)` |
| `TER-007-D (y=63) <-> TER-007-A (y=0)` | `12.02` | `77.0` | `14.13` | `PASS (Continuous 26/26/6/6 band alignment)` |
| `TER-007-A (x=63) <-> TER-007-B (x=0)` | `2.43` | `42.0` | `2.60` | `PASS (2-tile headland connection)` |
| `TER-007-C (x=63) <-> TER-007-D (x=0)` | `3.16` | `16.0` | `3.39` | `PASS (2-tile alcove connection)` |

## 3. Compatibility Limitations & Placement Notes
- `TER-007-A..D` represent single-tier 90-degree cliff turns (`26 px` upper turf, `26 px` vertical cliff wall, `6 px` cliff-foot transition, `6 px` lower dirt ground).
- When connecting horizontally to `TER-004` (`26 px` turf + `38 px` cliff wall), rows `y = 0..51` align cleanly across turf and vertical strata, while `y = 52..63` on `TER-007` tapers into the corner cliff-foot and lower dirt apron.
- Do not stack `TER-007` tiles vertically against themselves; pair `TER-007-C` above `TER-007-B` (left turn) and `TER-007-D` above `TER-007-A` (right turn), or connect horizontally into `TER-004` straight ridge segments.
