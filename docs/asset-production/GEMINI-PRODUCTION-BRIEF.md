# Gemini Production Brief — Vendrith Terrain Assets

**Purpose:** controlled production of new or explicitly revised Vendrith terrain source art.  
**Reference inventory:** `ASSET-INVENTORY-TER-001-TER-007.md`  
**Status:** production guidance only; not an approval to regenerate, replace, or integrate any existing TER-001–TER-007 source.

## Non-negotiable source-art specification

- Canvas: exactly 64×64 pixels for each native tile.
- File: PNG, RGBA, 8-bit channels.
- Visual language: crisp HD top-down 2D RPG pixel art consistent with the existing Vendrith terrain family.
- Use deliberate pixel clusters and a controlled palette. No blur, anti-aliasing, gradients, interpolation, photographic texture, or soft brush rendering.
- No text, labels, borders, frames, watermarks, guides, checkerboards, or preview layout in the production tile.
- Preserve pixel edges. Do not resize a source tile to create a new deliverable.
- For previews only, use nearest-neighbor scaling; clearly separate preview files from native source files.
- Keep all source files, preview images, metadata, and QA reports as separate deliverables.

## Reference and governance rules

1. Treat the TER-001–TER-007 archive as read-only visual and technical reference.
2. Do not recreate an existing source tile, alter its pixels, re-encode it, or overwrite it.
3. Do not invent an owner approval, license, runtime binding, collision rule, or renderer anchor.
4. New variants require a concrete map/editor requirement and a unique versioned identity before production.
5. Do not infer cardinal directions from A/B/C/D unless the inventory explicitly assigns them. TER-007 is directional; TER-003/004/005/006 are not cardinally mapped.
6. Keep ground surfaces, cliff faces, ridge tops, cliff feet, snow grounds, and corner transitions visually and semantically distinct.
7. Produce no sprite sheet containing multiple tiles unless a sheet is explicitly requested. The canonical output for an individual tile is one 64×64 PNG.

## Asset-specific reference constraints

- **TER-001:** walkable grass base. Existing VMA-GRASS-003 is a separately registered source; do not regenerate it. Large uniform-area repetition is a known future variation consideration.
- **TER-002:** walkable dirt ground. Keep it distinct from the vertical cliff wall and cliff-foot transition.
- **TER-003:** vertical non-walkable cliff-face texture. A–D are texture variants, not compass directions. Existing source is opaque; do not assume it is a transparent overlay.
- **TER-004:** horizontal grass-over-cliff-top ridge segment. Preserve the upper grass / lower exposed-soil relationship. Avoid identical adjacent variants in long ridge arrangements.
- **TER-005:** cliff-foot transition band. A–D are non-directional visual variations. Its upper and lower source datums are fixed by the TER-005 work packet; do not move these boundaries casually.
- **TER-006:** snow ground. A/B are Normal; C/D are Compact. Maintain the separate texture-frequency groups and winter palette discipline.
- **TER-007:** cliff corners. A outer-left, B outer-right, C inner-left, D inner-right. Left/right variants are authored separately and are not horizontal mirror pairs.

## Required production handoff

For each newly authorized asset/version, return:

1. Native 64×64 RGBA PNG source.
2. Exact filename and unique asset ID/version.
3. Metadata: dimensions, color mode, alpha range, unique-color count, file size, palette description, and intended semantic role.
4. SHA-256 checksum computed from the delivered native PNG bytes.
5. A nearest-neighbor 3×3 preview and, where useful, a 5×5 composition preview, stored separately from the source.
6. A short production note describing intended adjacency, orientation (or explicitly “non-directional”), and known limitations.
7. No claim of QA PASS, owner approval, license clearance, or runtime readiness until those gates have actually been completed.

## Prompt template for a newly authorized tile

> Create one original Vendrith terrain tile as crisp HD top-down 2D RPG pixel art. The native deliverable must be exactly 64×64 pixels, PNG RGBA, with hard pixel edges and a controlled palette consistent with the specified asset role. The tile must communicate only this role: **[insert approved role]**. Required neighbor relationships and fixed edge datums: **[insert approved constraints]**. Directional meaning: **[insert explicit orientation or “non-directional”]**. Do not add text, labels, borders, UI, watermark, background canvas, blur, anti-aliasing, gradients, or photographic detail. Do not create a contact sheet. Preserve the exact 64×64 native resolution and provide the source image separately from any preview.

**Important:** replace bracketed fields only from an approved work packet. This generic prompt is not sufficient authority to invent a new asset or revise TER-001–TER-007.
