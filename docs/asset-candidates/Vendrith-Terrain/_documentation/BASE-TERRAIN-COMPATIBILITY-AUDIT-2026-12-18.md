# Base Terrain Cross-Asset Compatibility Audit

Date: 2026-12-18  
Repository: `rakarakaa775/Map-editor-vendrith`  
Scope: base terrain only; excludes cliff, edge, and transition assets.

## 1. Audited asset set

| Asset | Material identity | Binary SHA-256 | Dimensions / mode | Palette | Alpha |
|---|---|---|---|---:|---|
| TER-001 | Grass | `97682afaae999f282d06047b590d0725accb484c3c9735827a58291a8f573a32` | 64×64 RGBA | 8 | 255 |
| TER-002 | Dirt v2 | `c5ffea87b4dd5515801a49a2e6ee43c4bc5413e1acd952a13ad4499e43dddfc9` | 64×64 RGBA | 8 | 255 |
| TER-008 | Sand | `6780feaf34998acd5e039811955fe60cdfa380977f508c8ef4ad9190de44a9f3` | 64×64 RGBA | 8 | 255 |
| TER-012 | Stone rev4 | `d7a8a4787e667ebda51105d377dc683cd87e9ed1a5012ab66bf4d04849755b8a` | 64×64 RGBA | 7 | 255 |
| TER-014 | Gravel | `0d9b6a059c348f2fda9da419f548f3ced9594a20eb07d86b720ac6e2b951800d` | 64×64 RGBA | 8 | 255 |
| TER-015 | Mud | `bd3f44aa38a255f5c46dfce51ae34714eeafb109970a75b5b5db341007ef908e` | 64×64 RGBA | 8 | 255 |
| TER-016 | Forest Floor | `c6994db294fd928a84c01814d80875516b68bd36eb0b5707b18aae9d880dacfd` | 64×64 RGBA | 8 | 255 |
| TER-017 | Dry Grass rev6 | `c39552a3e64b54cbef512878545625ae88a1fbbd7ab1c098a31e4a477d621290` | 64×64 RGBA | 8 | 255 |

All eight inspected binaries are 64×64 PNG RGBA, fully opaque, and within the 8-color maximum. The set contains 7 or 8 colors per tile. No pair has exact RGB pixel overlap at matching coordinates. This establishes basic technical and palette separation, not artistic approval by itself.

## 2. Pairwise binary comparison

Mean absolute RGB difference (MAE) and RGB RMSE were computed pixel-by-pixel at matching coordinates for all 28 unique pairs. Lower MAE means closer average RGB values; it is not a perceptual metric and does not measure material identity or gameplay readability.

| Pair | RGB MAE | RGB RMSE | Assessment |
|---|---:|---:|---|
| TER-012 Stone ↔ TER-014 Gravel | 17.54 | 21.63 | **Highest similarity risk** — palette and cool-grey value range are close. Texture scale differs: larger angular stone facets vs smaller granular gravel. Keep under visual review. |
| TER-002 Dirt ↔ TER-015 Mud | 21.52 | 27.32 | **Moderate similarity risk** — related brown family; dirt is granular and irregular, mud has larger smooth raised/clay-like forms. Check at native map scale. |
| TER-002 Dirt ↔ TER-016 Forest Floor | 22.55 | 29.04 | Watch pair — similar dark-earth value range, but forest floor has leaf/litter-like high-frequency detail. |
| TER-001 Grass ↔ TER-016 Forest Floor | 31.10 | 41.23 | Low-to-moderate watch — green grass vs dark brown organic litter remains visually distinguishable in the contact sheet. |
| TER-015 Mud ↔ TER-016 Forest Floor | 29.35 | 38.62 | Low-to-moderate watch — brown palette overlap, different spatial structure and surface cues. |
| TER-012 Stone ↔ TER-017 Dry Grass | 34.44 | 40.66 | Low risk — cool grey vs muted ochre/olive. |
| TER-014 Gravel ↔ TER-017 Dry Grass | 34.39 | 40.75 | Low risk — cool grey granular mineral vs warm dry grass. |

All remaining pairwise MAE/RMSE values are available in the audit execution output; no additional pair was closer than the first three above. Pairwise exact-pixel overlap was 0.00% for all 28 pairs.

## 3. Visual material distinction

A common-scale 4×2 contact sheet was generated from the eight native 64×64 binaries using nearest-neighbor enlargement. Observations:

- **TER-001 vs TER-016:** strong color and content distinction; grass reads as dense green vegetation, forest floor as dark organic litter.
- **TER-002 vs TER-015:** both are brown earth materials, but dirt reads as granular soil while mud reads as broad, smooth, raised/clayey forms. This pair needs a native-size map-context check before final material acceptance.
- **TER-012 vs TER-014:** both are cool grey mineral surfaces and the closest pair numerically. Stone reads as larger angular fractured faces; gravel as dense small pebble/grit clusters. Their current distinction is acceptable for candidate status but is the primary pair to revisit if players confuse them at 32×32 logical display scale.
- **TER-008 Sand:** pale warm beige, strongly separated from the other assets.
- **TER-017 Dry Grass:** muted ochre/olive straw surface, visually distinct from green grass, brown dirt/mud, dark forest litter, and grey stone/gravel.

## 4. Compatibility conclusions

| Check | Result |
|---|---|
| Shared technical format / resolution | PASS |
| Opaque alpha and palette limit | PASS |
| Duplicate binary / exact aligned pixel reuse | PASS — none detected |
| Broad visual material distinction | PASS WITH WATCH ITEMS |
| Stone vs gravel separation | WATCH — closest pair; retain distinct texture scale and value structure |
| Dirt vs mud separation | WATCH — related brown palette; validate at native map scale |
| Engine/runtime integration compatibility | NOT TESTED |
| Cross-terrain transition compatibility | OUT OF SCOPE — transition assets audited separately |

## 5. Governance and limitations

This is a cross-asset visual/binary compatibility screen, not a replacement for each asset's individual approval, provenance, licensing, seam, or runtime QA. Several earlier base assets still carry candidate or pending-QA status in their own records. TER-017 rev6 owner approval is recorded separately against its exact SHA-256. License clearance remains unresolved where each asset's record says unknown or pending.

No asset binary was modified during this audit. No runtime files, code, commits, pushes, deployments, merges, or branch operations were performed.

## 6. Recommendation

Keep the current eight base terrain candidates together as a coherent provisional material set. Do not revise TER-012/014 or TER-002/015 solely from numeric similarity; first compare them in the actual map editor at 32×32 logical display size and in representative terrain clusters. If either pair becomes hard to distinguish in context, revise only the less mature candidate and preserve prior hashes.

## Appendix A — Complete pairwise RGB metrics

The complete 28-pair matrix is reproduced here for traceability. Values are mean absolute RGB difference (MAE) and root mean square RGB difference (RMSE), calculated from aligned native 64×64 pixel coordinates.

| Pair | MAE | RMSE |
|---|---:|---:|
| TER-001 ↔ TER-002 | 37.10 | 47.67 |
| TER-001 ↔ TER-008 | 137.49 | 143.35 |
| TER-001 ↔ TER-012 | 90.15 | 95.04 |
| TER-001 ↔ TER-014 | 86.93 | 92.30 |
| TER-001 ↔ TER-015 | 42.66 | 55.09 |
| TER-001 ↔ TER-016 | 31.10 | 41.23 |
| TER-001 ↔ TER-017 | 89.33 | 97.71 |
| TER-002 ↔ TER-008 | 109.59 | 111.25 |
| TER-002 ↔ TER-012 | 62.27 | 69.62 |
| TER-002 ↔ TER-014 | 59.22 | 66.78 |
| TER-002 ↔ TER-015 | 21.52 | 27.32 |
| TER-002 ↔ TER-016 | 22.55 | 29.04 |
| TER-002 ↔ TER-017 | 61.46 | 65.38 |
| TER-008 ↔ TER-012 | 51.51 | 60.84 |
| TER-008 ↔ TER-014 | 54.36 | 63.46 |
| TER-008 ↔ TER-015 | 104.80 | 109.19 |
| TER-008 ↔ TER-016 | 124.11 | 127.67 |
| TER-008 ↔ TER-017 | 49.09 | 53.89 |
| TER-012 ↔ TER-014 | 17.54 | 21.63 |
| TER-012 ↔ TER-015 | 61.29 | 69.29 |
| TER-012 ↔ TER-016 | 77.17 | 82.82 |
| TER-012 ↔ TER-017 | 34.44 | 40.66 |
| TER-014 ↔ TER-015 | 58.60 | 66.63 |
| TER-014 ↔ TER-016 | 74.12 | 80.18 |
| TER-014 ↔ TER-017 | 34.39 | 40.75 |
| TER-015 ↔ TER-016 | 29.35 | 38.62 |
| TER-015 ↔ TER-017 | 57.35 | 65.07 |
| TER-016 ↔ TER-017 | 75.95 | 82.52 |
