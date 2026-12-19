# TER-015 v4 — Mud Base Alternate Candidate

- Status: **ALTERNATE PRODUCTION CANDIDATE — PENDING OWNER REVIEW**
- Source: `TER-015-mud-base-v4.png`
- SHA-256: `641113d531085130157659ab6dc9cae40002ecde07c0425259f6e38960214833`
- Dimensions: `64 × 64`, RGBA, fully opaque, 8 colors.
- Generator: `source/generate_ter015_mud_base_v4.py`
- Environment: Python 3.14.2, NumPy 2.5.5, Pillow 13.0.0.

## Changes from v3
1. Reduced broad low-frequency contribution.
2. Expanded mid-frequency clod harmonics to diversify large silhouettes.
3. Added fold harmonics and clay variation frequencies to break the recurring diagonal rhythm.

## QA
- PNG decode, dimensions, RGBA, alpha 255, and exactly 8 colors: **PASS**.
- 3×3 visual inspection: **CONDITIONAL**. Compared with v2/v3, v4 has more fragmented organic forms and weaker diagonal cadence; recurring motifs remain visible because the source is still a periodic 64×64 tile.
- Mean RGB difference across opposite tile borders: horizontal `6.510`, vertical `5.432`. Mean internal neighbor difference: horizontal `8.018`, vertical `7.892`. These are diagnostics, not a complete perceptual seam test.
- Reference comparison against TER-002/014/012: not repeated for v4.
- Runtime integration: **NOT TESTED**.
- License: **UNKNOWN**.

## Decision
Keep TER-015 v2 as the canonical candidate. Retain v3 and v4 as separate alternatives. v4 is not owner-approved and must not be integrated or released without further review.

## Evidence
- `qa-evidence/mud-base-v4-300-percent.png`
- `qa-evidence/mud-base-v4-3x3.png`
- `qa-evidence/v2-v3-v4-comparison.png`
