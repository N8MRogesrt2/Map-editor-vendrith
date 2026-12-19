# TER-012 — Stone Base Terrain Production Brief

- **Status:** PROPOSED BRIEF — SOURCE GENERATION NOT STARTED
- **Repository:** `Map-editor-vendrith`
- **Canonical asset root:** `docs/asset-candidates/Vendrith-Terrain/TER-012/`
- **Planned canonical archive:** `docs/asset-candidates/Vendrith-Terrain/_archives/TER-012.zip`
- **Roadmap stage:** Stage 2 — Stone Terrain Family
- **Source standard:** 64×64 PNG, RGBA, crisp top-down pixel art

## 1. Proposed semantic role

TER-012 is a generic, walkable Stone Base ground-fill tile. It represents a continuous natural stone surface suitable for ordinary map ground. It is not a cliff face, cliff top, wall, boulder prop, ore deposit, floor border, shoreline, or transition tile.

The tile must read as a flat ground surface from a strict top-down view. Do not introduce height cues, cast shadows, side faces, perspective, bevels, outlines, or isolated objects that would change its role.

## 2. Proposed visual direction

- Natural neutral stone palette: restrained mid-grey, cool grey, and a small number of slightly warmer mineral pixels.
- Pixel clusters should be deliberate and readable at native 64×64 resolution.
- Moderate, organic texture variation; avoid both noisy single-pixel static and large obvious repeated motifs.
- Keep contrast controlled so map objects and paths remain legible above it.
- Match the crispness and top-down pixel-art discipline of the existing Vendrith terrain family without copying or sampling their source pixels.
- No text, labels, grid, border, frame, watermark, lighting gradient, blur, anti-aliasing, or smooth shading.

## 3. Technical requirements

1. Exactly one native source tile: 64×64 pixels.
2. PNG with RGBA color type; alpha must be fully opaque (255) for every pixel.
3. Seamless repeat on all four edges in a 3×3 and 5×5 nearest-neighbor tiling preview.
4. No resampling, resizing, palette-index conversion, lossy compression, or post-generation smoothing.
5. Preserve the delivered source bytes as immutable once received. Any correction must be a new revision with its own checksum and QA record.
6. Do not create runtime copies or integrate into the editor as part of asset production.

## 4. Required delivery from Gemini

- `TER-012-stone-base.png` — the single native 64×64 RGBA source tile.
- Do not place ZIPs, previews, contact sheets, or documentation inside the source PNG directory.
- If Gemini cannot guarantee exact 64×64 output, deliver the closest original output separately and report the actual dimensions; do not silently resize it.

## 5. QA gates after delivery

- Verify file signature, dimensions, RGBA mode, alpha opacity, and exact SHA-256.
- Inspect native pixels for blur, anti-aliasing, gradients, isolated noise, and inconsistent cluster scale.
- Run horizontal, vertical, and corner-wrap seam diagnostics.
- Generate 3×3 and 5×5 nearest-neighbor previews from the immutable source.
- Review whether the texture reads as generic walkable stone ground and not as a cliff/prop/transition.
- Record technical QA and visual QA separately.
- Obtain the owner's explicit decision before marking TER-012 OWNER APPROVED.
- Create one canonical TER-012 ZIP only after source and evidence are accepted; validate ZIP CRC and manifest.

## 6. Explicit exclusions

TER-012 does not include gravel, cobblestone paths, cracked-earth variants, stone cliffs, wall edges, transitions to dirt/sand/grass, ore/mineral props, or multiple alternate variants. Those require separate briefs and asset IDs.

## 7. Owner decision required

This brief proposes the semantic role and visual direction above. Source generation must wait for the owner's approval of this brief. Approval of this brief will authorize production of the candidate source tile only; it will not authorize runtime integration or license clearance.
