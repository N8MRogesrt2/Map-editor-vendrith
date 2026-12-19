# TER-008 Sand Base Terrain — Independent QA & Candidate Record

- **Project:** Vendrith Map Editor
- **Asset ID:** TER-008
- **Asset role:** Sand base ground surface only
- **Source:** `TER-008-sand-base.png` (64 × 64, RGBA, 8-bit/channel)
- **Source SHA-256:** `6780feaf34998acd5e039811955fe60cdfa380977f508c8ef4ad9190de44a9f3`
- **Classification:** **CANDIDATE — PENDING OWNER APPROVAL**
- **Repository disposition:** Candidate archive only; not runtime-integrated.

## 1. Scope

This is a homogeneous base-surface tile. It contains no shoreline, grass/dirt transition, cliff, elevation edge, rocks, shells, footprints, plants, or decorative props. No movement, collision, or other gameplay properties are defined here.

## 2. Independent source checks

| Check | Result |
|---|---|
| Native dimensions and mode | 64 × 64, RGBA, 8-bit/channel |
| Alpha | 4,096/4,096 pixels fully opaque |
| Palette | 8 distinct RGB colors |
| Source SHA-256 | Matches supplied package: `6780feaf…e44a9f3` |
| 3×3 preview | 192 × 192 nearest-neighbor repeat generated from source |
| 5×5 preview | 320 × 320 nearest-neighbor repeat generated from source |

The original source PNG was copied without modification. Repository preview PNGs were regenerated from that source by exact nearest-neighbor pixel repetition; their binary checksums therefore differ from the previews in Gemini's ZIP even though the repeated pixel content is generated from the same source tile.

## 3. Boundary measurements

Measurements are absolute RGB-channel differences over 64 edge pixel pairs × 3 channels (192 scalar samples per seam), alpha excluded.

```text
Mean RGB delta = sum(abs(A[i,c] - B[i,c])) / (64 * 3)
Maximum channel delta = max(abs(A[i,c] - B[i,c]))
```

| Boundary | Mean RGB delta | Maximum absolute channel delta | Interior mean baseline |
|---|---:|---:|---:|
| Horizontal (x=63 ↔ x=0) | 5.25 | 29 | 8.82474 |
| Vertical (y=63 ↔ y=0) | 8.28125 | 42 | 8.80126 |
| Interior adjacent columns | 8.82474 | 87 | — |
| Interior adjacent rows | 8.80126 | 87 | — |

Reported maximum locations:
- Horizontal: rows y=17 and y=56, Blue channel, SND5 (224,202,162) vs SND3 (201,174,133), difference 29.
- Vertical: columns x=46 and x=47, Blue channel, SND4 (214,189,147) vs SND7 (241,224,189), difference 42.

Corner comparison values reported by the production QA: TL↔BR 9.50; TR↔BL 7.08.

## 4. Color distribution

| Token | Hex | Pixel count | Coverage |
|---|---|---:|---:|
| SND0 | #9C7F5B | 36 | 0.88% |
| SND1 | #AC8F69 | 140 | 3.42% |
| SND2 | #BB9F77 | 638 | 15.58% |
| SND3 | #C9AE85 | 1,198 | 29.25% |
| SND4 | #D6BD93 | 1,544 | 37.70% |
| SND5 | #E0CAA2 | 417 | 10.18% |
| SND6 | #E9D6B0 | 105 | 2.56% |
| SND7 | #F1E0BD | 18 | 0.44% |
| **Total** | — | **4,096** | **100.00%** |

## 5. QA disposition

- Source binary integrity: **PASS**.
- Dimensions, RGBA mode, opacity, and palette count: **PASS**.
- Mean and maximum seam figures: independently reproduced in the prior review and corrected in the supplied QA report.
- Repeated previews: regenerated from the unchanged source tile.
- Visual review: candidate-level review only; large-area repetition caveat remains.
- Owner approval: **PENDING**.
- License/provenance clearance: **NOT ESTABLISHED**.
- Runtime resolver/renderer test: **NOT PERFORMED**.

## 6. Remaining work

1. Review the final artwork and explicitly approve or request revisions.
2. Resolve source provenance/license evidence before shipping.
3. Only after separate authorization, define the asset-backed terrain resolver and renderer binding.
4. Do not expose TER-008 as a production palette option or register it as runtime-ready until those gates are satisfied.
