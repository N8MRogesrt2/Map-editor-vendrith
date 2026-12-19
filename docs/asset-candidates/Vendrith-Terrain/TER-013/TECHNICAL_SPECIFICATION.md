# TECHNICAL_SPECIFICATION.md — TER-013

- **Asset Series ID:** `TER-013` — Grass ↔ Stone Transition
- **Canvas Resolution:** `64 × 64` pixels (`x ∈ [0, 63]`, `y ∈ [0, 63]`), logical game cell `32 × 32` pixels (`2×` pixel-art supersampling)
- **Format & Alpha:** `PNG`, `RGBA` 8-bit/channel, `100%` opaque (`Alpha = 255` on all `4,096` pixels per tile)
- **Coordinate System:** Top-down orthographic (`North = -Y` / `y = 0`, `South = +Y` / `y = 63`, `West = -X` / `x = 0`, `East = +X` / `x = 63`)

---

## 1. World-Aligned Source Sampling & Palette Specification

- **Non-Destructive World Alignment:** Neither `TER-001` (`grass_base.png`) nor `TER-012` (`TER-012-stone-base.png`, `rev3`) is rotated, flipped, rescaled, or blurred. Every pixel `(x, y)` is sampled at its exact world-space coordinate `(x, y)` from the corresponding immutable source tile.
- **Exact 15-Color Indexed Palette (`8` Grass + `7` Stone):**
  - **`TER-001` Grass Palette (`8` colors):** `#08210B`, `#0C3111`, `#124317`, `#162A13`, `#19571E`, `#1D4E19`, `#226E26`, `#2F8630`.
  - **`TER-012` Stone Palette (`7` colors):** `#636870`, `#6E737B`, `#75706B`, `#7A7E85`, `#847F79`, `#868B93`, `#91969E`.
  - **Turf Contact Rim:** A `1 px` organic turf contact shadow using existing `TER-001` dark greens (`#08210B` / `#0C3111`) and `TER-012` slate shadow (`#636870`) grounds the grass edge onto the stone surface without introducing any intermediate blended RGB values.

---

## 2. Directional Edge & Corner Connectivity Matrix

| Variant File | Stone-Occupied Region (`TER-012`) | Grass-Occupied Region (`TER-001`) | Edge Connectivity Contract |
| :--- | :--- | :--- | :--- |
| `TER-013-north.png` | North edge (`y = 0`, `100%` Stone) | South edge (`y = 63`, `100%` Grass) | West (`x = 0`) & East (`x = 63`) wrap seamlessly with `TER-013-north`, `TER-013-northeast`, and `TER-013-northwest`. |
| `TER-013-east.png` | East edge (`x = 63`, `100%` Stone) | West edge (`x = 0`, `100%` Grass) | North (`y = 0`) & South (`y = 63`) wrap seamlessly with `TER-013-east`, `TER-013-northeast`, and `TER-013-southeast`. |
| `TER-013-south.png` | South edge (`y = 63`, `100%` Stone) | North edge (`y = 0`, `100%` Grass) | West (`x = 0`) & East (`x = 63`) wrap seamlessly with `TER-013-south`, `TER-013-southeast`, and `TER-013-southwest`. |
| `TER-013-west.png` | West edge (`x = 0`, `100%` Stone) | East edge (`x = 63`, `100%` Grass) | North (`y = 0`) & South (`y = 63`) wrap seamlessly with `TER-013-west`, `TER-013-northwest`, and `TER-013-southwest`. |
| `TER-013-northeast.png` | Northeast corner (`x = 63, y = 0`) | South (`y = 63`) & West (`x = 0`) `100%` Grass | North connects to `TER-013-east` South; East connects to `TER-013-north` West; South & West connect to `TER-001`. |
| `TER-013-southeast.png` | Southeast corner (`x = 63, y = 63`) | North (`y = 0`) & West (`x = 0`) `100%` Grass | South connects to `TER-013-east` North; East connects to `TER-013-south` West; North & West connect to `TER-001`. |
| `TER-013-southwest.png` | Southwest corner (`x = 0, y = 63`) | North (`y = 0`) & East (`x = 63`) `100%` Grass | South connects to `TER-013-west` North; West connects to `TER-013-south` East; North & East connect to `TER-001`. |
| `TER-013-northwest.png` | Northwest corner (`x = 0, y = 0`) | South (`y = 63`) & East (`x = 63`) `100%` Grass | North connects to `TER-013-west` South; West connects to `TER-013-north` East; South & East connect to `TER-001`. |
