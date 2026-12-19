# Production Brief — TER-016: Forest Floor Base Terrain

- **Asset ID:** `TER-016`
- **Asset Name:** Forest Floor Base Terrain
- **Asset Pack:** Vendrith Map Asset Pack — Terrain Pack v1.1
- **Target Repository:** `rakarakaa775/Map-editor-vendrith`
- **Production Date:** `2026-12-16`
- **Scope:** Standalone base terrain tile only (no transitions, variants, or adjacent terrain IDs)

## Design & Technical Objectives

1. **Material Identity:** Represent an established forest floor composed of three integrated surface layers:
   - **Organic Leaf Litter (Primary):** Small overlapping decomposed woodland leaves and irregular notched leaf fragments in muted brown, warm reddish-brown, and muted ochre tones, avoiding oversized single-leaf landmarks.
   - **Decomposed Humus (Substrate):** Compact dark earthy brown and deep humus soil with fine organic particles and zero wet-mud relief.
   - **Organic Surface Variation:** Controlled clusters of subdued olive-brown decayed litter and subtle material transitions across the ground surface.
2. **Strict Technical Constraints:**
   - Exact `64 × 64` pixel native resolution (`32 × 32` logical runtime scale at 2:1 rendering).
   - `RGBA` PNG with `Alpha = 255` on every pixel.
   - Exactly `8` discrete RGBA colors with hard pixel edges (zero anti-aliasing, blur, gradients, or photographic noise).
   - Consistent upper-left directional lighting with subtle lower-right contact shadows under overlapping leaf fragments.
   - Seamless toroidal wrapping across horizontal edges, vertical edges, and all four corners without periodic landmarks on `3 × 3` and `5 × 5` grids.
3. **Exclusions:** No living grass tufts, flowers, mushrooms, twigs/branches, tree trunks, roots, stones, puddles, tracks, bones, props, borders, or watermarks.
