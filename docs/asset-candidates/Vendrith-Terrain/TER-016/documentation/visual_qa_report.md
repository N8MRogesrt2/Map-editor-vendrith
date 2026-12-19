# Visual QA Report — TER-016: Forest Floor Base Terrain

- **Asset ID:** `TER-016`
- **Asset Name:** Forest Floor Base Terrain
- **Inspection Date:** `2026-12-16`
- **QA Evidence Inspected:**
  - `qa-evidence/forest-floor-preview.png` (`64 × 64`, 100%)
  - `qa-evidence/forest-floor-200-percent.png` (`128 × 128`, 200%)
  - `qa-evidence/forest-floor-400-percent.png` (`256 × 256`, 400%)
  - `qa-evidence/forest-floor-3x3-test.png` (`192 × 192`, 3 × 3 grid)
  - `qa-evidence/forest-floor-5x5-test.png` (`320 × 320`, 5 × 5 grid)

## Visual Assessment

1. **Three-Layer Forest Floor Readability:**
   - **Leaf Litter:** Crisp, overlapping `3–7` pixel irregular leaf fragments in medium decomposed-leaf brown (`#573E29`), warm reddish brown (`#6E442B`), and muted ochre (`#845A36`) form the primary visual surface without any oversized individual leaves dominating the tile.
   - **Decomposed Humus:** Deep humus brown (`#2B1F16`) and dark organic brown (`#3E2D20`) provide a grounded, matte forest-soil substrate between leaf clusters.
   - **Organic Variation:** Controlled clusters of subdued olive-brown (`#5B5331`, `2.81%`) and upper-left dry-leaf highlights (`#986D43`, `0.51%`) add natural woodland decay variation without bright green grass or wet specular glare.
2. **Material Differentiation:**
   - Clearly distinct from wet Mud (`TER-015`), granular Dirt (`TER-002`), Sand (`TER-008`), Stone (`TER-012`), Gravel (`TER-014`), and living Grass (`TER-001`).
3. **Prohibited Elements Check:**
   - Verified absence of living grass tufts, flowers, mushrooms, twigs/branches, tree trunks, roots, large stones, puddles, tracks, bones, props, borders, or watermarks.
4. **Known Limitations:**
   - Reference source files for `TER-001`, `TER-002`, `TER-008`, `TER-012`, and `TER-014` were not present in the local production workspace and could not be visually juxtaposed side-by-side in this session (`NOT TESTED`).
   - At `32 × 32` runtime logical scale (`2:1` downscale), `Light Dry-Leaf Brown (#986D43)` (`21 px`, `0.51%`) acts strictly as subtle 1-pixel dry-leaf rim accents rather than broad bright patches.
