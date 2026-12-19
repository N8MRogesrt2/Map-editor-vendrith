# GEMINI PRODUCTION PROMPT — TER-012 STONE BASE rev4

**Project:** Vendrith Terrain  
**Asset ID:** TER-012  
**Target output:** `TER-012-stone-base-rev4.png`  
**Purpose:** Produce a new candidate revision that addresses the independently observed macro-repetition in rev3.  
**Important:** This is a new revision. Do not overwrite, patch, rename, or replace rev3.

## 1. Reference inputs to attach

Attach these exact inputs to the Gemini task:

1. The original repository file `docs/asset-candidates/Vendrith-Terrain/TER-012/TER-012-stone-base.png` (rev3) as a **palette, material, and semantic reference only**.
2. The independent review document `docs/qa/terrain/TER-012-TER-013-INDEPENDENT-VISUAL-QA-2026-12-11.md` or its TER-012 section as the defect description.
3. If available, the exact 3×3 and 5×5 nearest-neighbor review previews from the prior QA session. They are diagnostic references, not output canvases.

Do not use unrelated terrain images, external textures, photographs, or unlicensed image references.

## 2. Main production objective

Create a seamless, top-down, flat natural stone ground-fill texture for a 2D pixel-art game. It must retain the visual identity of TER-012 rev3—restrained neutral/cool grey stone with very subtle warm mineral accents—while removing the recognizable diagonal/rosette-like macro motif that becomes obvious when the 64×64 tile is repeated in 3×3 and 5×5 grids.

The primary defect to solve is **macro-repetition**, not a request to make the stone busier, noisier, brighter, or more detailed.

## 3. Required appearance

- Natural, continuous bedrock / stone ground plane viewed directly from above.
- Organic, irregular, interlocking mineral regions with varied shapes and scales.
- A balanced mixture of broad low-contrast regions and smaller mineral variations.
- No single recognizable central motif, diagonal flow, spiral, rosette, arrow, cross, ring, corner landmark, or repeated directional channel.
- No obvious center-versus-edge composition; no framed border.
- No regular grid, checkerboard, stripes, scanlines, or obvious repeated islands.
- Keep the visual frequency distribution calm and readable as a walkable base fill. It must not resemble gravel, cobblestone, pebbles, cracked earth, ore, or a pile of separate objects.
- Preserve clear pixel clusters and a coherent pixel-art language. Avoid random single-pixel noise.

## 4. Exact technical constraints

1. Canvas: exactly **64×64 pixels**.
2. File: PNG with true RGBA 8-bit channels.
3. Alpha: every pixel fully opaque (A=255).
4. Pixel-art raster: crisp hard pixel boundaries only.
5. No resizing, interpolation, anti-aliasing, blur, smoothing, gradients, sharpening, lossy conversion, or palette-index conversion.
6. No perspective, isometric view, bevel, height cue, cast shadow, cliff, wall, boulder, transition edge, text, watermark, or grid.
7. Tile must repeat in both X and Y directions with period 64. The left/right and top/bottom boundaries and all four tile-corner junctions must read as continuous stone when repeated.
8. Keep the established seven-color TER-012 rev3 palette if possible. Use only these exact opaque RGBA colors; do not invent intermediate shades:

| Role | RGBA | Hex |
|---|---|---|
| Main neutral mid-grey | (122,126,133,255) | #7A7E85 |
| Cool light-mid grey | (134,139,147,255) | #868B93 |
| Cool mid-dark grey | (110,115,123,255) | #6E737B |
| Deep slate pocket | (99,104,112,255) | #636870 |
| Light mineral grey | (145,150,158,255) | #91969E |
| Warm mineral accent | (132,127,121,255) | #847F79 |
| Warm mineral mid accent | (117,112,107,255) | #75706B |

The two warm accent colors should remain rare and subtle, not become tracking points or dominant features. Do not add colors to simulate smooth transitions.

## 5. Macro-repetition design requirements

This is the key revision criterion:

- Distribute mineral regions without a dominant diagonal or directional arrangement.
- Avoid arranging light and dark pockets into a recognizable repeated symbol or a small number of large landmarks.
- Avoid matching shapes at corresponding positions that create a visible 64-pixel rhythm.
- Avoid a large central formation that becomes a repeated rosette when tiled.
- Use irregular but coherent cluster boundaries; do not solve repetition by adding high-frequency noise.
- Check the tile in a **3×3 (192×192)** and **5×5 (320×320)** nearest-neighbor repeat. The eye should read a broad continuous stone field, not nine or twenty-five copies of one obvious motif.
- A repeated texture will always have a mathematical 64-pixel period. The goal is to make that period visually unobtrusive, not to claim that periodicity has been eliminated.

## 6. Output and evidence requested

Deliver:

1. `TER-012-stone-base-rev4.png` — the only proposed source raster.
2. `TER-012-rev4-preview-3x3.png` — exact nearest-neighbor 3×3 preview.
3. `TER-012-rev4-preview-5x5.png` — exact nearest-neighbor 5×5 preview.
4. `TER-012-rev4-palette-report.txt` — list of unique RGBA colors and pixel counts.
5. `TER-012-rev4-generation-notes.md` — tool/model used, exact prompt, date, operator, whether any reference images were uploaded, all transformations, and confirmation that no external texture/source was used.

Do not package the output into the canonical TER-012 ZIP. Do not modify the repository. Return the files as a separate candidate handoff for independent review.

## 7. Self-check before handoff

- Confirm dimensions are 64×64.
- Confirm PNG is RGBA, 8-bit per channel, alpha min=max=255.
- Confirm all pixels use only the seven listed RGBA values (or explicitly disclose any deviation; do not silently add shades).
- Confirm no blur, anti-aliasing, interpolation, or gradients.
- Inspect the native 1× tile.
- Inspect the 3×3 and 5×5 previews at nearest-neighbor scaling.
- Inspect all four edge joins and the four-tile corner junction.
- Compare against rev3: identify what changed and explain specifically how the diagonal/rosette-like repeated motif was removed.
- If the 3×3 or 5×5 preview still shows a recognizable macro motif, do not label the result final; revise again.

## 8. Naming and status

Use the filename `TER-012-stone-base-rev4.png`. Label the output:

**CANDIDATE — PENDING INDEPENDENT TECHNICAL QA, INDEPENDENT VISUAL QA, OWNER REVIEW, AND RIGHTS/PROVENANCE REVIEW.**

Owner approval of rev3 does not automatically approve rev4. No revision is release-cleared or commercially cleared by this prompt.

## 9. Strict preservation instruction

The existing rev3 source PNG, its SHA-256 identity, its canonical custody archive, its manifests, and its historical approval records are immutable. rev4 must be delivered as a separate file and evaluated independently. Do not replace rev3 in place.
