# Production Brief — TER-017: Dry Grass Base Terrain

- **Asset ID:** `TER-017`
- **Asset Name:** Dry Grass Base Terrain
- **Semantic Key:** `terrain.base.dry_grass`
- **Pack:** Vendrith Map Asset Pack — Terrain Pack v1.1
- **Target Repository:** `rakarakaa775/Map-editor-vendrith`
- **Continuation Of:** `TER-015` (Mud Base), `TER-016` (Forest Floor)
- **Production Date (UTC):** `2026-12-18`

## Scope

- Produce **only** the standalone `TER-017` seamless base terrain tile (`TER-017-dry-grass.png`).
- **Out of Scope:** Transition tiles, biome decorations, cliffs, and renderer modifications.

## Visual & Material Targets

- **Material feel:** Dry, weathered grass over compact, slightly weathered soil.
- **Features:** Sparse short straw-like grass fragments, subtle exposed dry soil pockets between grass patches, irregular yellow-brown and muted olive distribution.
- **Palette direction:** Muted ochre, dry straw yellow, desaturated golden brown, muted olive, dark earthy brown, and restrained warm sun-bleached highlights.
- **Exclusions:** No bright saturated yellow, no lush green grass, no forest leaf litter, no muddy/wet specular surfaces, no sand dune ripples, no large isolated props, no obvious repeating patterns, no strong gradients or artificial lighting.

## Mandatory Technical Constraints

- `64 × 64` native PNG, `RGBA` (`Alpha = 255` throughout), maximum `8` discrete colors.
- Orthographic top-down HD pixel art, seamless toroidal tiling.
- No anti-aliasing, blur, or gradients; nearest-neighbor resampling only.
- Intended for `32 × 32` logical runtime footprint under `2:1` renderer scaling (master asset remains `64 × 64`).
- Release classification: `PRODUCTION CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL`.
