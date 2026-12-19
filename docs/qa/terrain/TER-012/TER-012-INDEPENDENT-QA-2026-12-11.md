# TER-012 rev3 — Independent Technical QA

- **Review date:** 2026-12-11
- **Reviewer mode:** Independent tool-based binary/raster re-verification (separate from producer self-check)
- **Source:** `docs/asset-candidates/Vendrith-Terrain/TER-012/TER-012-stone-base.png`
- **Revision:** rev3
- **Disposition:** **TECHNICAL PASS WITH SEAM REVIEW NOTE — VISUAL SIGN-OFF OPEN**

## 1. Binary and format verification

| Check | Independent result | Status |
|---|---|---|
| PNG signature | `89504e470d0a1a0a` | PASS |
| PNG chunk CRC | IHDR, IDAT, IEND CRCs valid | PASS |
| Decode | IDAT inflate and RGBA scan completed | PASS |
| Dimensions | 64 × 64 (4,096 pixels) | PASS |
| Bit depth / color type | 8-bit RGBA, color type 6, non-interlaced | PASS |
| Alpha | min 255, max 255; all 4,096 pixels opaque | PASS |
| Unique RGBA colors | Exactly 7 | PASS |
| File size | 1,470 bytes | VERIFIED |
| SHA-256 | `7471a1a031db2c33840087a3b8e056befce825b577624ba312564614c0a7f226` | PASS — matches source record |

## 2. Palette verification

All 4,096 decoded pixels belong to the seven recorded colors. No foreign/interpolated colors were found.

| RGBA | Count |
|---|---:|
| `7A7E85FF` | 1,837 |
| `868B93FF` | 956 |
| `6E737BFF` | 907 |
| `636870FF` | 184 |
| `91969EFF` | 169 |
| `847F79FF` | 22 |
| `75706BFF` | 21 |

## 3. Edge-wrap measurement

The source was re-decoded and the first/last rows and columns were compared channel-by-channel.

| Boundary | Mean absolute RGB channel delta | Maximum channel delta | Exact channel match |
|---|---:|---:|---:|
| Left ↔ Right | 4.2604 | 16 | 64.06% |
| Top ↔ Bottom | 3.2031 | 14 | 73.44% |

The producer's recorded internal-neighbor means are 2.794 (horizontal) and 2.885 (vertical). Both tile boundaries are slightly higher than their corresponding internal means. The recorded maximum seam deltas remain below the recorded maximum internal delta of 26, but the averages do not establish mathematically exact pixel continuity. Retain **REVIEW** for seam appearance and do not describe the seam as pixel-identical.

## 4. Scope limits

- This report independently verifies binary, PNG structure, palette, alpha, and measured edge deltas.
- It does not claim independent visual sign-off for native, 3×3, or 5×5 repetition. No independently reviewed preview set is registered in the TER-012 package at this time.
- Renderer/editor behavior and adjacency against other terrain families are separate runtime QA gates.

## 5. Release disposition

TER-012 rev3 passes the measured binary/format/palette gates. Keep visual sign-off and seam appearance as open review items. Owner approval is recorded separately. Rights/provenance clearance remains open in `docs/licensing/asset-register/TER-012-TER-013-PROVENANCE-REVIEW-2026-12-11.md`.

**Final technical classification:** `TECHNICAL_PASS_WITH_SEAM_REVIEW — VISUAL_QA_OPEN — RELEASE_HOLD`
