# TER-014 — Gravel Base Terrain Production Brief

- **Status:** DRAFT — OWNER REVIEW REQUIRED; SOURCE GENERATION NOT STARTED
- **Repository:** `Map-editor-vendrith`
- **Roadmap stage:** Stage 3 — Ground Terrain Expansion
- **Roadmap sequence:** Gravel Base is the first item in Stage 3.
- **Asset ID assignment:** TER-014, provisionally assigned as the next sequential TER after TER-013.
- **Canonical asset root:** `docs/asset-candidates/Vendrith-Terrain/TER-014/`
- **Planned canonical archive:** `docs/asset-candidates/Vendrith-Terrain/_archives/TER-014.zip`
- **Source standard:** 64×64 PNG, RGBA, opaque, crisp top-down pixel art.
- **License designation:** Vendrith World (designation only; rights/provenance review remains separate).

## 1. Roadmap basis and scope

The locked production roadmap dated 2026-12-11 places Gravel Base first in Stage 3 — Ground Terrain Expansion. Transition expansion, including Dirt ↔ Stone and Stone ↔ Gravel, is scheduled later in Stage 5. TER-014 is therefore scoped as Gravel Base, not a transition.

This is a new ground-fill asset. It must not replace, revise, or overwrite TER-001 through TER-013. TER-002 Dirt Base and TER-012 Stone Base are visual/semantic references only; do not sample, copy, recolor, or reuse their source pixels.

## 2. Semantic role

Create one generic, walkable Gravel Base ground-fill tile: a continuous natural ground surface composed of compact, small, visibly granular gravel.

The tile represents the ground plane itself, not individual loose-rock props. It must read as a flat, top-down surface suitable for broad map coverage.

### Required distinctions

- Distinguish the granular texture from TER-012 Stone Base, which represents a more continuous stone surface.
- Distinguish it from TER-002 Dirt Base, which represents soil rather than a bed of visible mineral granules.
- Keep gravel granules embedded in and visually integrated with the ground surface; do not make them appear as large scattered boulders or collectible objects.
- The asset is non-directional and has no implied slope, edge, height, or elevation.

## 3. Proposed visual direction — subject to owner approval

- Natural gravel appearance with compact, irregular, angular granule clusters.
- Use a restrained natural mineral palette. Candidate color families may include muted warm grey, neutral grey, subdued taupe, and limited darker mineral accents.
- Keep the palette controlled and discrete; record the exact palette from the delivered source during QA rather than inventing fixed RGB values in advance.
- Use deliberate pixel clusters and varied granule groupings. Avoid uniform dot noise, isolated single-pixel static, obvious repeated motifs, and large recognizable landmarks.
- Maintain moderate contrast so paths, objects, and map overlays remain legible.
- Match Vendrith's crisp HD top-down pixel-art discipline without copying or sampling any existing TER source pixels.

## 4. Technical requirements

1. Exactly one native source tile, 64×64 pixels.
2. PNG, 8-bit RGBA color type.
3. Fully opaque alpha: every pixel alpha = 255.
4. Exact seamless repeat on left/right and top/bottom boundaries, including all four corners; assess in native edge diagnostics and nearest-neighbor 3×3 and 5×5 compositions.
5. No resizing, resampling, anti-aliasing, blur, smooth gradients, interpolation, lossy compression, or post-generation smoothing.
6. No perspective, isometric projection, bevels, cast shadows, height cues, cliff faces, walls, ridges, paths, transition bands, props, boulders, ore, vegetation, footprints, text, grid, border, frame, or watermark.
7. Preserve the exact delivered source bytes. Any correction must be a separately named revision with its own checksum and QA record.
8. Do not create runtime copies, alter the editor, or integrate the asset during this production task.

## 5. Required source delivery

- One file: `TER-014-gravel-base.png`
- Native file must be supplied separately, not embedded in a sprite sheet or contact sheet.
- Do not put previews, ZIPs, metadata, or documentation inside the source PNG output.
- If the generation platform cannot deliver exactly 64×64, report the actual dimensions and provide the original output separately. Do not silently resize it.

## 6. QA gates after delivery

- Verify PNG signature, dimensions, bit depth, RGBA mode, alpha opacity, file size, unique-color count, palette, and SHA-256.
- Inspect for anti-aliasing, blur, gradients, interpolation, stray pixels, and inconsistent cluster scale.
- Run horizontal, vertical, and corner-wrap seam diagnostics.
- Generate separate nearest-neighbor 3×3 and 5×5 previews.
- Review semantic distinction from TER-002 Dirt Base and TER-012 Stone Base.
- Record technical QA and visual QA separately.
- Record source author/tool, generation date, exact prompt/session evidence, and reference-input provenance; mark missing evidence UNKNOWN or NOT PROVIDED.
- Obtain explicit owner approval for the delivered revision.
- Create one canonical TER-014 ZIP only after source and evidence are accepted; verify archive CRC and manifest.
- Keep provenance/license clearance, editor QA, runtime integration, and release status as separate gates.

## 7. Explicit exclusions

TER-014 is not:
- a Dirt ↔ Gravel or Stone ↔ Gravel transition;
- a Stone Base variation;
- a gravel path, road, border, or decal;
- a collection of loose rock props;
- a cliff, wall, ridge, slope, or elevation feature;
- a multi-tile atlas or directional variant set.

## 8. Owner decision

This document is a proposed production brief. **Owner approval is required before source generation.** Approval of the brief authorizes production of a candidate source tile only; it does not authorize runtime integration, Git operations, legal clearance, or commercial release.
