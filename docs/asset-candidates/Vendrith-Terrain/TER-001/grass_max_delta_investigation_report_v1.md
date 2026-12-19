# Maximum Seam Delta Investigation Report v1.0 — Vendrith Map Asset Pack (`VMA-GRASS-003`)

- **Asset ID:** `VMA-GRASS-003`
- **Version:** `1.0`
- **Source Asset:** `grass_base.png` (`64 × 64 px`, `PNG RGBA`, `5048` bytes)
- **Verified SHA-256:** `97682afaae999f282d06047b590d0725accb484c3c9735827a58291a8f573a32`
- **Current Asset Status:** `QA_PENDING`
- **Final Investigation Decision:** `CONDITIONAL PASS`

---

## 1. Exact Pixel Coordinates & RGB Values at Maximum Seam Deltas

### A. Horizontal Seam Maximum Delta (`77` on Green Channel)
- **Boundary Transition:** Right edge column `x = 63` to left edge column `x = 0` at row **`y = 25`**.
- **Pixel A — Right Edge (`x = 63, y = 25`):** `RGB(8, 33, 11)`
- **Pixel B — Left Edge (`x = 0, y = 25`):** `RGB(34, 110, 38)`
- **Signed Delta (`Pixel B - Pixel A`):** `ΔR = +26`, `ΔG = +77`, `ΔB = +27`
- **Absolute Delta Per Channel (`|Pixel B - Pixel A|`):** `|ΔR| = 26`, `|ΔG| = 77`, `|ΔB| = 27` (Mean across RGB: `43.33`)

### B. Vertical Seam Maximum Delta (`101` on Green Channel)
- **Boundary Transition:** Bottom edge row `y = 63` to top edge row `y = 0` at column **`x = 47`**.
- **Pixel A — Bottom Edge (`x = 47, y = 63`):** `RGB(47, 134, 48)`
- **Pixel B — Top Edge (`x = 47, y = 0`):** `RGB(8, 33, 11)`
- **Signed Delta (`Pixel B - Pixel A`):** `ΔR = -39`, `ΔG = -101`, `ΔB = -37`
- **Absolute Delta Per Channel (`|Pixel B - Pixel A|`):** `|ΔR| = 39`, `|ΔG| = 101`, `|ΔB| = 37` (Mean across RGB: `59.00`)

---

## 2. Comparison Against Interior RGB Delta Distribution

Because `grass_base.png` uses a discrete **8-color pixel-art turf palette** (dark shadow greens vs. bright leaf highlight greens), single-pixel transitions between dark and bright blades naturally produce large single-channel jumps (`ΔG` dominates because green carries the highest intensity in the palette):

| Metric / Distribution | Horizontal Interior (`4,032` steps) | Vertical Interior (`4,032` steps) | Combined Interior (`8,064` steps) |
| :--- | :--- | :--- | :--- |
| **Max-Channel Delta Mean** | `25.52` | `24.66` | `25.09` |
| **Max-Channel Delta Std Dev** | `20.65` | `20.46` | `20.56` |
| **Median (`P50`) / `P90` / `P99`** | `20.0` / `54.0` / `85.0` | `20.0` / `54.0` / `85.0` | `20.0` / `54.0` / `85.0` |
| **Interior Maximum (`Max`)** | `101` | `101` | `101` |
| **Percentile Rank of H Max (`77`)** | `97.74%` | — | `97.89%` |
| **Percentile Rank of V Max (`101`)** | — | `100.00%` | `100.00%` |

- Both `77` (horizontal) and `101` (vertical) occur at the upper tail of the single-channel delta distribution because `grass_base.png` has high-contrast dark-to-bright pixel-art blade clusters throughout its interior (where single-channel jumps reach up to `101`).

---

## 3. Root Cause & Visual Evaluation on `3 × 3` and `5 × 5` Grids

- **Cause:** Local pixel-art blade/tuft contrast between adjacent dark-green and bright-green palette entries along the wrap boundary—not a corrupted seam strip, alpha artifact, or unaligned color shift.
- **Visual Impact in `3 × 3` and `5 × 5` Repetition:** In the zoomed patches (`grass_max_delta_investigation_v1.png`), individual bright/dark pixel pairs are visible under `20×` nearest-neighbor magnification, as they are everywhere in the `12 × 12` interior patch. At full `3 × 3` (`192 × 192 px`) and `5 × 5` (`320 × 320 px`) tiling scales, neither point forms a noticeable break, line, or hotspot; any visual repetition on `5 × 5` comes from the `64 × 64` tile period as a whole rather than these two specific pixels.

---

## 4. Final Decision (`CONDITIONAL PASS`)

- **Decision:** **`CONDITIONAL PASS`** — Neither maximum-delta pixel represents a seam anomaly or visual defect; both reflect natural 8-color pixel-art blade contrast consistent with interior texture variation. The "conditional" qualifier reflects general tile-period repetition across large uniform `5 × 5` expanses rather than seam breakage.
- **Status:** Remains **`QA_PENDING`** awaiting owner approval; no source files or repository state were altered.
