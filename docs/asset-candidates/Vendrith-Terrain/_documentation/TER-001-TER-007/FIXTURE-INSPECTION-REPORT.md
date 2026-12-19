# Fixture & Source PNG Verification

- Date: 2026-11-23
- Mode: Offline source-asset verification; no World Builder runtime execution.
- Source: .terrain-transfer-staging/extracted/Asset/
- Packages: TER-001 through TER-007

## Result

- Manifest-listed PNGs checked: 37
- Generated fixtures checked: 6
- SHA-256 / dimension / decode errors: 0
- Overall result: PASS — all listed source PNG hashes match their package manifests and all fixtures decode at expected dimensions.

## Source image inventory

| Package | PNG | Dimensions | Channels | Opaque | Unique RGB colors (64×64 only) | Manifest SHA-256 |
|---|---|---:|---:|---:|---:|---|
| TER-001 | grass_base.png | 64×64 | 4 | yes | 8 | MATCH |
| TER-001 | qa_preview_sheet_final.png | 920×440 | 4 | yes | — | MATCH |
| TER-001 | preview_3x3_native_192x192.png | 192×192 | 4 | yes | — | MATCH |
| TER-002 | dirt_base_v2.png | 64×64 | 4 | yes | 8 | MATCH |
| TER-002 | preview_3x3_dirt_base_v2.png | 192×192 | 4 | yes | — | MATCH |
| TER-002 | preview_5x5_dirt_base_v2.png | 320×320 | 4 | yes | — | MATCH |
| TER-003 | dirt_cliff_face_A_v4.png | 64×64 | 4 | yes | 8 | MATCH |
| TER-003 | dirt_cliff_face_B_v4.png | 64×64 | 4 | yes | 8 | MATCH |
| TER-003 | dirt_cliff_face_C_v4.png | 64×64 | 4 | yes | 8 | MATCH |
| TER-003 | dirt_cliff_face_D_v4.png | 64×64 | 4 | yes | 8 | MATCH |
| TER-003 | dirt_cliff_face_preview_3x3.png | 192×192 | 4 | yes | — | MATCH |
| TER-003 | dirt_cliff_face_preview_5x5.png | 320×320 | 4 | yes | — | MATCH |
| TER-004 | TER-004-A.png | 64×64 | 4 | yes | 16 | MATCH |
| TER-004 | TER-004-B.png | 64×64 | 4 | yes | 16 | MATCH |
| TER-004 | TER-004-C.png | 64×64 | 4 | yes | 16 | MATCH |
| TER-004 | TER-004-D.png | 64×64 | 4 | yes | 16 | MATCH |
| TER-004 | preview_3x3.png | 192×192 | 4 | yes | — | MATCH |
| TER-004 | preview_5x5.png | 320×320 | 4 | yes | — | MATCH |
| TER-004 | variant_comparison.png | 512×320 | 4 | yes | — | MATCH |
| TER-005 | TER-005-A.png | 64×64 | 4 | yes | 8 | MATCH |
| TER-005 | TER-005-B.png | 64×64 | 4 | yes | 12 | MATCH |
| TER-005 | TER-005-C.png | 64×64 | 4 | yes | 10 | MATCH |
| TER-005 | TER-005-D.png | 64×64 | 4 | yes | 8 | MATCH |
| TER-005 | TER-005_preview_3x3.png | 192×192 | 4 | yes | — | MATCH |
| TER-005 | TER-005_preview_5x5.png | 320×320 | 4 | yes | — | MATCH |
| TER-006 | TER-006-A.png | 64×64 | 4 | yes | 8 | MATCH |
| TER-006 | TER-006-B.png | 64×64 | 4 | yes | 8 | MATCH |
| TER-006 | TER-006-C.png | 64×64 | 4 | yes | 8 | MATCH |
| TER-006 | TER-006-D.png | 64×64 | 4 | yes | 8 | MATCH |
| TER-006 | TER-006_preview_3x3.png | 384×384 | 4 | yes | — | MATCH |
| TER-006 | TER-006_preview_5x5.png | 640×640 | 4 | yes | — | MATCH |
| TER-007 | TER-007-A.png | 64×64 | 4 | yes | 15 | MATCH |
| TER-007 | TER-007-B.png | 64×64 | 4 | yes | 15 | MATCH |
| TER-007 | TER-007-C.png | 64×64 | 4 | yes | 14 | MATCH |
| TER-007 | TER-007-D.png | 64×64 | 4 | yes | 14 | MATCH |
| TER-007 | TER-007_preview_3x3.png | 384×384 | 4 | yes | — | MATCH |
| TER-007 | TER-007_preview_5x5.png | 640×640 | 4 | yes | — | MATCH |

## Fixture image inventory

| Fixture | Dimensions | SHA-256 |
|---|---:|---|
| cliff-stack-source-art-fixture.png | 512×360 | cd43ac2e1c5b57fd7021830224b75a218f9e074f1e577ded5c3bf4d354526122 |
| snow-normal-compact-fixture.png | 528×176 | 28a61451ebc610a186b24970074287b0de51839b6272a055c2835119947324ce |
| ter007-corner-reference-1x.png | 320×320 | dc86404f291a7ad2220b10f8547760308e344298fcf582b0d67938da90ec26fe |
| cliff-overlay-role-reference.png | 1160×790 | 66d54728fa4f3ef6981a018aaad506bc9ea17145c32288573d18fe49d4ad6385 |
| ter007-corner-topology-reference.png | 1100×680 | c44be71d3dead2080155a9db54e65d47f2d1a9f5084cce1c91c274ce5b398774 |
| snow-style-family-reference.png | 1120×520 | 1bc4a3b7881fedc79337381aae778ca33719d37155ad10fb6177a96d9bc27a8b |

## Interpretation

- A manifest match establishes byte identity against the staged package manifest; it does not establish source licensing or runtime suitability.
- The cliff stack is a vertical contact sheet of complete opaque tiles, not a layered composite. It does not test alpha compositing, clipping, draw offsets, z-order, collision, or gameplay traversal.
- The snow fixture intentionally separates Normal (A/B) from Compact (C/D); it does not certify a mixed-family boundary.
- The TER-007 fixture is a nearest-neighbor display-size copy of the package 5×5 mock-map preview; it is not a production tile or engine screenshot.
- The three *reference* fixtures preserve source tile pixels and add labels/topology notes. They are source-role review aids, not renderer golden outputs, and do not establish cropping, alpha, orientation transforms, z-order, collision, or runtime behavior.
- `build-reference-fixtures.mjs` regenerates the three reference boards from the staged TER source PNGs without modifying those sources.
- No source PNG, source archive, runtime asset directory, Supabase project, or World-of-vendrith checkout was modified.

## Runtime boundary

All Pixi rendering, editor placement, collision, walkability, save/load, undo/redo, and browser interaction tests remain NOT RUN.
