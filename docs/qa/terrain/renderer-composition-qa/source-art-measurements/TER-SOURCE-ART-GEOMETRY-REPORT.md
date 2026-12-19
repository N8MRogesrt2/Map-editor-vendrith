# TER Source-Art Geometry Measurements

Status: SOURCE PIXEL MEASUREMENTS COMPLETE — SEMANTIC GEOMETRY MAPPING STILL REQUIRES OWNER REVIEW

Scope: primary PNG variants TER-003 A–D, TER-004 A–D, TER-005 A–D, and TER-007 A–D from the existing extracted staging archive. No source asset was edited. No runtime, asset binding, map schema, or repository integration was changed.

## Measurement method

- Read PNG IHDR and decoded PNG scanlines using Python standard-library PNG/zlib handling; no image resampling or asset modification.
- Recorded source canvas, color count, alpha range, SHA-256, and exact grass-palette pixel bounds where the shared grass palette could be identified.
- Visual inspection was performed on all 16 primary PNG variants at native source size.
- Coordinates below are zero-based inclusive source-image pixel bounds (left, top, right, bottom).
- The grass palette used for pixel classification is the eight exact RGB colors listed in TER-004 metadata. A grass-pixel mask is descriptive only; it is not a proposed crop mask.

## Per-file measurements

| Asset | File | Canvas / mode | Colors | Alpha | Grass-mask bbox | SHA-256 |
|---|---|---:|---:|---:|---|---|
| TER-003 | dirt_cliff_face_A_v4.png | 64×64 RGBA | 8 | 255–255 | none | fa0c6d81a2738edc174e7326b079ff2f1128a48a99015bc8089284d58d29eb53 |
| TER-003 | dirt_cliff_face_B_v4.png | 64×64 RGBA | 8 | 255–255 | none | baa3ac5ab5ff474a6f3cb24b82aabf623069143962a7e1a346c2c1258709d238 |
| TER-003 | dirt_cliff_face_C_v4.png | 64×64 RGBA | 8 | 255–255 | none | b48ce454545585bba191557ce475beef6d5ee041c893192125e648b47b655774 |
| TER-003 | dirt_cliff_face_D_v4.png | 64×64 RGBA | 8 | 255–255 | none | aa91957329845e13a902b673857b994bee2b1ad816a05c6bc7a9a62b39e5e195 |
| TER-004 | TER-004-A.png | 64×64 RGBA | 16 | 255–255 | [0, 0, 63, 31] | a6288244d0682263ff267b016b3dab691a36450074ba7d324e4673f542910436 |
| TER-004 | TER-004-B.png | 64×64 RGBA | 16 | 255–255 | [0, 0, 63, 29] | 7874f4a2583763410778740858d0d6d39082fd56a196c7dff2857df8b4896604 |
| TER-004 | TER-004-C.png | 64×64 RGBA | 16 | 255–255 | [0, 0, 63, 30] | 3f9e89c647955dd879afcd79fcba9b00f058d35b65920f2bb5621aa9982a0beb |
| TER-004 | TER-004-D.png | 64×64 RGBA | 16 | 255–255 | [0, 0, 63, 31] | d7aed42325edb34b5df0ae8bc3fd1b5a18e8c18cf3d198e8df9178473a80493d |
| TER-005 | TER-005-A.png | 64×64 RGBA | 8 | 255–255 | none | 9f511bc375027cf6ed1b84e2ac4a2adc2bb2114b52272fa028b2502a1c856a50 |
| TER-005 | TER-005-B.png | 64×64 RGBA | 12 | 255–255 | none | 21bc169b89a3de39db8b17ca74519c6f01e32c34478c5cc5f3df63f7f008efa3 |
| TER-005 | TER-005-C.png | 64×64 RGBA | 10 | 255–255 | none | fb9bac3c40c56d332524d751b626d3edc297a239d95e143e4c1b99f262e30da3 |
| TER-005 | TER-005-D.png | 64×64 RGBA | 8 | 255–255 | none | d2942161db58e2a0be8d04c3e757460c69f6719c9fc2eecd509c3359de3870c9 |
| TER-007 | TER-007-A.png | 64×64 RGBA | 15 | 255–255 | [36, 0, 63, 27] | c5dc70f2b052622bfd5d932bf0bcc124603176f1d261e2891f8637aa563a8c7c |
| TER-007 | TER-007-B.png | 64×64 RGBA | 15 | 255–255 | [0, 0, 27, 27] | 8c6f9f897b18a099957173ea36b8ec9e106e928d37903cbcaf9feac4cf57080c |
| TER-007 | TER-007-C.png | 64×64 RGBA | 14 | 255–255 | [0, 0, 63, 63] | 317058624f7eac6bd47e21f2312a38b5d0fa2d944202de5519b7911e48e9ad48 |
| TER-007 | TER-007-D.png | 64×64 RGBA | 14 | 255–255 | [0, 0, 63, 63] | 93ddcd9187b95a4115ad5d73fddeb95dec09613a9e20a76ea27a8546e627cf54 |

## Findings by asset role

### TER-003 — dirt cliff face
- All four variants are full-canvas 64×64 RGBA, 8-color dirt artwork, alpha 255 throughout; no pixels use the shared grass palette.
- No transparent margin or alpha-derived crop boundary exists. The visual artwork occupies the opaque canvas.
- The variants have distinct pixel distributions and edge profiles; they are not interchangeable rotations established by metadata. Preserve authored A/B/C/D identity.
- Measurement does not establish a smaller source crop, sprite anchor, or destination offset.

### TER-004 — grass edge / cliff top
- All four variants are full-canvas 64×64 RGBA, 16 colors, alpha 255 throughout.
- The shared grass-palette mask spans x=0..63 and reaches y=29..31 depending on variant. The grass-to-dirt contour is irregular, not a clean horizontal rectangle.
- The visual asset contains both the grass top edge and cliff/dirt body. Cropping to the grass-only bounding box would discard part of the cliff transition; treating the entire tile as a thin top strip is not supported.
- Source canvas 64×64 is measured; renderer crop, anchor, and overhang remain unapproved.

### TER-005 — dirt cliff foot transition
- All four variants are full-canvas 64×64 RGBA, alpha 255 throughout, with 8–12 colors depending on variant.
- No shared grass-palette pixels were detected. These are opaque dirt-only foot-transition images, not transparent overlays.
- The foot detail is visibly integrated into each complete 64×64 image. A crop boundary or clipping mask cannot be inferred from alpha.
- Preserve authored A/B/C/D variants; do not infer their orientation mapping from filename order alone.

### TER-007 — dirt cliff corner transitions
- All four variants are full-canvas 64×64 RGBA, alpha 255 throughout; A/B have 15 colors and C/D have 14 colors.
- A/B show the outer-corner forms; C/D show the inner-corner forms, consistent with the package metadata. Their grass/dirt composition occupies different regions and is not represented by a transparent corner cutout.
- Exact grass-palette pixel masks: A [36,0,63,27]; B [0,0,27,27]; C [0,0,63,63]; D [0,0,63,63]. For C/D, the bbox covers the canvas because grass appears in the upper/side region; this is not a usable rectangular crop.
- The source images are opaque composites. Renderer placement must use an explicit feature/topology plan and approved clipping/occlusion rules, not alpha transparency.

## Geometry conclusions

1. Verified source rectangle for each primary PNG: the file canvas is exactly 64×64 pixels. This is the only crop rectangle currently evidenced for all 16 files.
2. Alpha bounds: all 16 images have alpha min=max=255. There is no transparent padding and no alpha-derived visible-content rectangle.
3. No numeric anchor/offset approved: image content bounds and palette masks do not identify logical cell anchors, boundary anchors, or destination offsets.
4. No clipping policy derived: opaque TER-004/005/007 images can cover neighboring ground/object pixels if drawn as naïve full-tile overlays. Clipping must be specified and validated with actual composition renders.
5. No snow-cliff geometry: TER-006 remains out of this cliff overlay geometry scope.
6. No runtime integration: these measurements are staging evidence only. The current Map Editor runtime still lacks the approved cliff-overlay placement/render path.

## Next gate

The source-art measurement task is complete. Before assigning role-specific crop/anchor/offset/clipping values, the owner must approve a visual-to-logical mapping using the measured native images and the already-approved logical feature/draw-band contract. Then a renderer-neutral geometry table can be added to the staging planner and used to define golden-render assertions. Do not change Pixi runtime or integrate assets as part of this step.

## Reproducibility

The table above includes per-file SHA-256 hashes. Source files were read-only during measurement. The original archive and extracted asset folders were preserved.
