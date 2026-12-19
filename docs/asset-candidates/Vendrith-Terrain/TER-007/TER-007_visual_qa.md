# TER-007 Visual & Technical QA Report (v1.0)

- **Asset ID:** `TER-007` — Dirt Cliff Corner Transitions (`v1.0`)
- **Status:** `CANDIDATE — NOT INTEGRATED — AWAITING OWNER REVIEW`

## 1. Technical & Format Verification
| File | Dimensions | Mode | Unique Colors | Alpha Range | Byte Size | Status |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `TER-007-A.png` | `64×64` | `RGBA` | `15` (`<= 16`) | `255..255` | `3008` | `PASS` |
| `TER-007-B.png` | `64×64` | `RGBA` | `15` (`<= 16`) | `255..255` | `2800` | `PASS` |
| `TER-007-C.png` | `64×64` | `RGBA` | `14` (`<= 16`) | `255..255` | `4351` | `PASS` |
| `TER-007-D.png` | `64×64` | `RGBA` | `14` (`<= 16`) | `255..255` | `4584` | `PASS` |
| `previews/TER-007_preview_3x3.png` | `384×384` | `RGBA` | `16` | `255..255` | `21082` | `PASS (2x Nearest-Neighbor)` |
| `previews/TER-007_preview_5x5.png` | `640×640` | `RGBA` | `20` | `255..255` | `47640` | `PASS (2x Nearest-Neighbor Mock Map)` |

> *Note on `previews/TER-007_preview_5x5.png` color count (`20`):* Each individual `TER-007` tile uses strictly `14–15` colors from the 16-color Vendrith shared palette. The `5×5` mock map composites read-only reference tiles from `TER-005 V1.0`, which introduces `4` legacy soil shades from the `TER-005` archive.

## 2. Visual & Geometric QA Checklist
1. **ZIP CRC Integrity:** Verified via `zipfile.ZipFile.testzip()` (`None` — zero CRC errors across all 10 entries).
2. **PNG Dimensions & RGBA Mode:** Verified `64×64` PNG `RGBA` on all four production tiles.
3. **Unique Color Count:** `15`, `15`, `14`, and `14` unique colors respectively (strictly `<= 16` colors per tile; zero anti-aliasing, gradients, or interpolation).
4. **Alpha-Channel Behavior:** `255..255` (100% opaque across every pixel).
5. **SHA-256 Manifest:** Recorded in `SHA256SUMS.txt` for all 9 package files excluding `SHA256SUMS.txt` itself.
6. **Inner vs. Outer Corner Distinction:**
   - `TER-007-A` & `TER-007-B` (Outer corners) read as convex projecting earth masses with an outward diagonal corner arris (`D4/D5`), upper turf cap, and outward-curving cliff-foot apron.
   - `TER-007-C` & `TER-007-D` (Inner corners) read as concave recessed cliff corners framed on two sides by upper turf, converging into a shaded diagonal gully crease (`D0/D1`) and recessed lower dirt pocket.
7. **Left/Right Geometric Consistency & Non-Mirroring:**
   - `TER-007-A` vs. horizontally flipped `TER-007-B`: `63.17%` pixel difference (distinct directional lighting on west-facing vs. east-facing walls, distinct strata phase, and independent overhanging grass tufts).
   - `TER-007-C` vs. horizontally flipped `TER-007-D`: `75.20%` pixel difference (non-mirrored gully shading, wall lighting, and grass overhang patterns).
8. **Seam Compatibility (`TER-002`, `TER-003`, `TER-004`, `TER-005`):** Quantitatively verified in `TER-007_seam_diagnostic.md` and demonstrated visually in `previews/TER-007_preview_5x5.png`.
9. **Repetition Check in `3×3` & `5×5` Previews:**
   - `previews/TER-007_preview_3x3.png` pairs all four corner variants (`C`, `D`, `B`, `A`) around `TER-004-A` and `TER-002` with zero duplicate corner adjacency.
   - `previews/TER-007_preview_5x5.png` demonstrates a complete stepped cliff alcove and headland using `TER-007-A..D` connected to `TER-004-A..C`, `TER-003-B..D`, `TER-005-B..D`, `VMA-GRASS-003`, and `TER-002` without adjacent duplicate variants.
10. **Runtime Disclosure:** PixiJS runtime rendering, collision meshes, and map-editor tests were NOT executed.
