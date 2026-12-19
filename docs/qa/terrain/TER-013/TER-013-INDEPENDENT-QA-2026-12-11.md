# TER-013 — Independent Technical QA

- **Review date:** 2026-12-11
- **Reviewer mode:** Independent tool-based PNG/raster and topology re-verification
- **Scope:** Eight 64×64 transition PNGs, source-palette membership, directional edges, reconstructed 5×5 ring composition
- **Disposition:** **TECHNICAL PASS WITH SOURCE-RIM QUALIFICATION — VISUAL SIGN-OFF OPEN**

## 1. Binary verification

All eight PNGs independently decoded. PNG signatures and CRCs for all present chunks (IHDR, IDAT, IEND) validated. Every tile is 64×64, 8-bit RGBA, non-interlaced, and fully opaque (alpha 255 across all 4,096 pixels).

| Variant | Bytes | SHA-256 |
|---|---:|---|
| north | 3,892 | `6ce364482d26a81ab44f040610991d19dcb3ca1b4ddd8a18f3717b7ba9c5b600` |
| east | 4,084 | `fd243900b318b799d7b2d9907e5cad7c5df6bf740f264ef9912839facee03adf` |
| south | 3,908 | `dffec113013c8543ebcf4aaca24d6a060d9745f9273911c2e2b62314e6da8063` |
| west | 4,201 | `4ad5fc75d91c58ca6b054110ba12e003891f0c3620e3771ff81769c496963080` |
| northeast | 4,774 | `bf40b1796edab31d88e9e09283aa6c0c4cf3a2c346dfd65d5f5976e80b4dc4d4` |
| southeast | 4,801 | `887f3f2b929ec3c76fa410eaeedb520c5370b302dd84d4f3d1d016ea8313aa77` |
| southwest | 4,934 | `a75ec689b295730795e729d26550c1b7dba49fcc7979d8062571f2e5ced7908d` |
| northwest | 4,920 | `b19f6ee8629634dc1fca8dd862b3a0c21caafc8ad79e2287f25471ca72c2f87f` |

## 2. Palette and source checks

- The eight tiles contain 14 or 15 unique colors each.
- Every decoded RGB value belongs to the union of the TER-001 grass palette and TER-012 rev3 stone palette: **0 foreign RGB pixels** across 32,768 pixels.
- All pixels are opaque.
- Recomputed source-coordinate comparison found **162 differing pixels**, all directly adjacent (4-neighbour) to a terrain-class boundary; **0** were away from the boundary. This is consistent with the documented 1 px contact rim. Do not claim strict source-coordinate identity at that rim.

## 3. Directional edge contract

The directional edge scan used the exact source palettes to classify edge pixels as Grass or Stone.

| Variant | Contract edge | Expected class | Measured |
|---|---|---|---:|
| north | y=0 | 100% Stone | 64/64 Stone |
| north | y=63 | 100% Grass | 64/64 Grass |
| south | y=0 | 100% Grass | 64/64 Grass |
| south | y=63 | 100% Stone | 64/64 Stone |
| east | x=0 | 100% Grass | 64/64 Grass |
| east | x=63 | 100% Stone | 64/64 Stone |
| west | x=0 | 100% Stone | 64/64 Stone |
| west | x=63 | 100% Grass | 64/64 Grass |

All eight PNGs have zero pixels outside the declared source palettes. Corner-variant adjacency is covered by the reconstructed ring test below.

## 4. Reconstructed 5×5 ring composition

The previously documented composition was independently reconstructed: grass perimeter, eight transition variants around one central stone tile, with each transition's stone side facing inward.

- Internal tile borders sampled: 40
- Pixel pairs sampled: 2,560
- Terrain-class mismatches: **0**
- Unknown/foreign-class pairs: **0**

This validates the documented ring arrangement. It does not establish that every arbitrary multi-stone neighborhood can be resolved by the eight available variants.

## 5. Archive and manifest checks

The original candidate delivery ZIP passed `unzip -t`; all members were readable and CRC-valid. The source ZIP remains preserved byte-for-byte. The package manifest path for the contact sheet is corrected to `previews/TER-013-preview-contact-sheet.png` in the canonical custody package.

## 6. Scope limits and disposition

- Independent binary, palette, directional-edge, and ring-topology checks pass.
- Independent visual sign-off across all intended map contexts remains open; the producer contact sheet is retained as supporting evidence, not substituted for a separate visual sign-off.
- Rights/provenance clearance remains open because TER-001 is still `UNKNOWN` and TER-012 clearance is incomplete.
- Runtime integration is development-only and held from release pending those gates.

**Final technical classification:** `TECHNICAL_PASS_WITH_SOURCE_RIM_QUALIFICATION — VISUAL_QA_OPEN — RELEASE_HOLD`
