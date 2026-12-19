# Seam Diagnostic Report — TER-002 (`dirt_base_v2.png`)

- **Asset ID:** `TER-002` (Revision `v2`)
- **File:** `dirt_base_v2.png` (`64 × 64 px`, `PNG RGBA`, `2459` bytes)
- **SHA-256:** `c5ffea87b4dd5515801a49a2e6ee43c4bc5413e1acd952a13ad4499e43dddfc9`
- **Source Reference (`dirt_base.png` v1):** `d4feff014d5d3dea87bcb989e7adcf24f7e87e17aec6edde28dac2b415bb1ef5` (preserved untouched)

## 1. Horizontal Seam (`x = 63` → `x = 0`)
- **Mean RGB Delta:** `3.47` (Horizontal Interior Mean: `4.60`)
- **Max Single-Channel RGB Delta:** `28.0` (Horizontal Interior Max: `74.0`)
- **Diagnostic Result:** `PASS` — No vertical seam line or abrupt tonal step across `x = 63 | 0`.

## 2. Vertical Seam (`y = 63` → `y = 0`)
- **Mean RGB Delta:** `6.70` (Vertical Interior Mean: `4.92`)
- **Max Single-Channel RGB Delta:** `46.0` (Vertical Interior Max: `74.0`)
- **Diagnostic Result:** `PASS` — No horizontal seam band or edge discontinuity across `y = 63 | 0`.

## 3. Four-Corner Continuity (`3 × 3` & `5 × 5` Junctions)
- **Max Pairwise Corner RGB Delta (`(63,63)`, `(0,63)`, `(63,0)`, `(0,0)`):** `0.00`
- **Diagnostic Result:** `PASS` — Four-tile intersection blends continuously without corner artifacts.
