# TER-011 Geometry and Orientation Specification

- **Project:** Vendrith Map Editor
- **Asset Series:** `TER-011` — Shallow Water <-> Deep Water Transition
- **Immutable Sources:** `TER-009A-shallow-water.png` + `TER-009B-deep-water.png`
- **Classification:** `CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL`

---

## 1. Raster Coordinate System & Cardinal Convention

- **Dimensions & Format:** `64 x 64` pixels (`x in [0, 63]`, `y in [0, 63]`), `RGBA` 8-bit/channel, `100%` opaque (`Alpha = 255`).
- **East (`+X`):** Column index increases from West (`x = 0`) to East (`x = 63`).
- **South (`+Y`):** Row index increases from North (`y = 0`) to South (`y = 63`).
- **Cardinal Suffix Rule:** Identifies the edge occupied by **Deep Water (`TER-009B`)**; the opposite cardinal edge is occupied by **Shallow Water (`TER-009A`)**.

| Variant Asset | Deep Water Edge (`TER-009B`) | Shallow Water Edge (`TER-009A`) | Continuous Lateral Repetition Axis |
| :--- | :--- | :--- | :--- |
| `TER-011-north.png` | North (`y = 0`) | South (`y = 63`) | Horizontal (`x = 0..63`, West <-> East) |
| `TER-011-east.png` | East (`x = 63`) | West (`x = 0`) | Vertical (`y = 0..63`, North <-> South) |
| `TER-011-south.png` | South (`y = 63`) | North (`y = 0`) | Horizontal (`x = 0..63`, West <-> East) |
| `TER-011-west.png` | West (`x = 0`) | East (`x = 63`) | Vertical (`y = 0..63`, North <-> South) |

---

## 2. World-Aligned Depth Transition Design

- **No Rotation, Flip, or Rescaling:** Both `TER-009A` and `TER-009B` are sampled at their exact native world-aligned `(y, x)` coordinates so top-down water lighting remains consistent across all four variants.
- **Periodic Depth Contour `s(u)`:** Along lateral axis `u in [0, 63]`, a 3-harmonic periodic function (`period = 64` px) quantized on `2x2` pixel-art blocks with step limit `|s[(u+1)%64] - s[u]| <= 1` produces a natural undulating depth boundary without straight dividing lines, blur, anti-aliasing, foam, sand, or props.
- **Zone Profile (`d = v_deep - s(u)`):**
  - `d <= -4` or `v_deep <= 14`: Deep Water (`TER-009B` base tokens `DW0`–`DW7`).
  - `-4 < d <= -2`: Deep-to-mid depth slope (`DW0`–`DW7` stepped toward lighter deep-blue mid-shelf).
  - `-2 < d < 0`: Upper deep-shelf rim (`DW4`–`DW7`).
  - `0 <= d < 2`: Lower shallow-shelf contact (`SW0`–`SW3`).
  - `2 <= d < 4`: Mid-to-outer shallow slope (`SW0`–`SW7`).
  - `d >= 4` or `v_deep >= 49`: Shallow Water (`TER-009A` base tokens `SW0`–`SW7`).
