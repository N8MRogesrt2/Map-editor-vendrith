# Gemini Production Prompt — TER-014 Gravel Base

Create ONE original terrain ground-fill tile for Vendrith World.

## Asset identity
- Asset ID: TER-014
- Asset name: Gravel Base Terrain
- Exact output filename: TER-014-gravel-base.png
- Semantic role: generic, walkable, non-directional gravel ground fill.
- This is the first item in Stage 3 — Ground Terrain Expansion of the locked Vendrith Terrain roadmap.

## Native output requirements
- Exactly 64×64 pixels.
- PNG, 8-bit RGBA.
- Fully opaque: alpha = 255 for every pixel.
- Crisp HD top-down 2D RPG pixel art.
- One tile only. Do not create a sprite sheet, atlas, contact sheet, or multi-image layout.
- Preserve native pixel resolution. Do not resize, resample, blur, sharpen, anti-alias, interpolate, or apply smooth gradients.

## Visual target
Depict a continuous natural gravel ground surface made from compact, small, irregular angular mineral granules. The granules should be visually integrated into the ground plane, with controlled variation in size, grouping, and tone. The result must read as a coherent tile of gravel terrain at native resolution, not as loose boulders or scattered collectible objects.

Use a restrained natural mineral palette. Muted warm grey, neutral grey, subdued taupe, and limited darker mineral accents are acceptable color directions. Keep colors discrete and controlled. Do not invent bright saturated colors or high-contrast decorative flecks.

## Distinction from existing Vendrith terrain
- TER-002 is Dirt Base: soil. Do not reproduce a soil-dominant surface.
- TER-012 is Stone Base: a more continuous stone surface. TER-014 must read distinctly as compact granular gravel.
- Existing TER source pixels are references for general pixel-art discipline only. Do NOT sample, copy, trace, recolor, remix, or reuse pixels from TER-001 through TER-013.
- Do not turn this into a Stone ↔ Gravel transition. That is a separate later roadmap item.

## Seamless tiling contract
The tile must repeat seamlessly:
- left edge to right edge;
- top edge to bottom edge;
- all four corners together.

Design the texture as a periodic ground surface. Do not place a distinctive large pebble, cluster, crack, or landmark at an edge unless its continuation is pixel-consistent on the opposite edge. Avoid visible horizontal or vertical bands and avoid a recognizable 64×64 repeated motif.

## Strict exclusions
No perspective, isometric projection, height cues, bevels, cast shadows, cliffs, walls, ridges, slopes, paths, roads, borders, transition bands, water, vegetation, footprints, ore, boulders, large isolated rocks, props, text, labels, grid lines, frames, borders, watermark, lighting gradient, blur, anti-aliasing, or photographic texture.

## Delivery
Return only the native 64×64 PNG as the primary source file, named exactly TER-014-gravel-base.png. State the actual dimensions, color mode, alpha behavior, and any limitations. Do not claim that the tile has passed independent QA or has owner approval. Do not silently resize an output that misses the required dimensions; report the actual output dimensions instead.

This prompt authorizes only a production candidate after the owner approves the TER-014 brief. It does not authorize runtime integration or release.
