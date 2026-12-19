# TER-010 Geometry and Orientation Specification

- **Project:** Vendrith Map Editor
- **Asset Series:** `TER-010` — Sand <-> Shallow Water Transition
- **Immutable Sources:** `TER-008-sand-base.png` + `TER-009A-shallow-water.png`
- **Classification:** `CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL`

---

## 1. Raster Coordinate System & Cardinal Convention

- **Canvas Dimensions:** `64 x 64` pixels (`x in [0, 63]`, `y in [0, 63]`), `RGBA` 8-bit/channel, `100%` opaque (`Alpha = 255`).
- **East (`+X`):** Column index increases from West (`x = 0`) to East (`x = 63`).
- **South (`+Y`):** Row index increases from North (`y = 0`) to South (`y = 63`).
- **North (`-Y`):** Top edge (`y = 0`).
- **West (`-X`):** Left edge (`x = 0`).

---

## 2. Cardinal Directional Variant Matrix

The directional suffix (`north`, `east`, `south`, `west`) identifies the **cardinal edge occupied by Shallow Water (`TER-009A`)**. `TER-008` Sand occupies the opposite cardinal edge. Neither source texture is rotated, flipped, rescaled, or recolored, preserving world-aligned top-down lighting.

| Variant File | Shallow Water Edge (`100%` `TER-009A`) | Sand Edge (`100%` `TER-008`) | Lateral Coastal Continuity | North Neighbor `(gx, gy-1)` | East Neighbor `(gx+1, gy)` | South Neighbor `(gx, gy+1)` | West Neighbor `(gx-1, gy)` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `TER-010-north.png` | North (`y = 0`) | South (`y = 63`) | West <-> East (`x = 0..63`) | `TER-009A` | `TER-010-north` | `TER-008` | `TER-010-north` |
| `TER-010-east.png` | East (`x = 63`) | West (`x = 0`) | North <-> South (`y = 0..63`) | `TER-010-east` | `TER-009A` | `TER-010-east` | `TER-008` |
| `TER-010-south.png` | South (`y = 63`) | North (`y = 0`) | West <-> East (`x = 0..63`) | `TER-008` | `TER-010-south` | `TER-009A` | `TER-010-south` |
| `TER-010-west.png` | West (`x = 0`) | East (`x = 63`) | North <-> South (`y = 0..63`) | `TER-010-west` | `TER-008` | `TER-010-west` | `TER-009A` |

---

## 3. Shoreline Boundary Coordinate Mapping & Zone Rules

Let `u in [0, 63]` denote the lateral coordinate along the coast and `v_sand in [0, 63]` denote the inward coordinate directed from the Shallow Water edge (`v_sand = 0`) toward the Sand edge (`v_sand = 63`):

- `TER-010-north.png`: `u = x`, `v_sand = y`
- `TER-010-south.png`: `u = x`, `v_sand = 63 - y`
- `TER-010-east.png`: `u = y`, `v_sand = 63 - x`
- `TER-010-west.png`: `u = y`, `v_sand = x`

The shoreline contour `s(u)` is a periodic 3-harmonic curve (`period = 64` px) centered near `v_sand = 31.5`, quantized into `2x2` pixel-art clusters with `1x1` corner steps (`|s(u+1) - s(u)| <= 1` for all `u`, including periodic wrap `u = 63 -> 0`). Defining signed perpendicular distance `d(x, y) = v_sand - s(u)`:

| Signed Distance `d` | Transition Zone | Deterministic Pixel Synthesis Rule (Zero Foreign Colors) |
| :--- | :--- | :--- |
| `d >= +3` | **Dry Sand Interior** | Unmodified world-aligned `TER-008[y, x]` (`SND0`–`SND7`). Guarantees `18+` px pure Sand buffer at Sand border. |
| `d = +2` | **Outer Damp Sand Rim** | Shifts `TER-008[y, x]` down 1 tone (`max(1, tok - 1)`) within `TER-008` palette. |
| `d = +1` | **Mid Wet Sand Band** | Shifts `TER-008[y, x]` down 2 tones (`max(0, min(2, tok - 2))`) within `TER-008` palette. |
| `d = 0` | **Saturated Waterline Edge** | `1`-px mineral-saturated wet sand contact (`SND0` or `SND1`). |
| `d = -1` | **Shoreline Water Contact** | Sunlit shallow aqua contact (`SHW4`–`SHW5`). |
| `d = -2` | **Near-Shore Water Band** | `SHW3`–`SHW6` step derived from `TER-009A[y, x]`. |
| `d = -3` | **Outer Near-Shore Blend** | `max(2, tok)` derived from `TER-009A[y, x]`. |
| `d <= -4` | **Shallow Water Interior** | Unmodified world-aligned `TER-009A[y, x]` (`SHW0`–`SHW7`). Guarantees `18+` px pure Shallow Water buffer at Water border. |
