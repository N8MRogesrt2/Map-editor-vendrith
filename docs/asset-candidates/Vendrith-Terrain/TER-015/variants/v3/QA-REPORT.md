# TER-015 v3 — Mud Base Owner-Approved Candidate

- Status: OWNER-APPROVED CANDIDATE — EXACT PNG HASH
- Created: 2026-12-18
- Source: TER-015-mud-base-v3.png
- SHA-256: 80881df8ee403a28921c379038ca09181ec9c3919e17d51a4548bc11634ae2f3
- Dimensions: 64 × 64, RGBA, alpha 255, 8 colors.
- Generator: source/generate_ter015_mud_base_v3.py
- Environment: Python 3.14.2, NumPy 2.5.5, Pillow 13.0.0.

## Purpose
Owner-selected v3 variant. The prior v2 source and experimental v4 variant remain preserved separately.

## Changes from v2
1. Reduced broad low-frequency field contribution and increased medium-scale clod contribution.
2. Reduced directional diagonal relief weighting to weaken the repeated diagonal ridge rhythm.
3. Raised clay-pocket and bright-highlight thresholds to reduce recurring high-contrast landmarks.

## Evidence
- qa-evidence/mud-base-v3-300-percent.png
- qa-evidence/mud-base-v3-3x3.png
- qa-evidence/v2-vs-v3-3x3-comparison.png

## Preliminary QA
- PNG decode, dimensions, RGBA mode, full opacity and 8-color palette: PASS.
- 3×3 preview: no obvious grid seam; boundary diagnostics are documented in qa-evidence/SEAMLESS-AND-RENDERER-QA-2026-12-18.md; result CONDITIONAL PASS.
- Repetition: CONDITIONAL. The v3 preview weakens the strong diagonal cadence and bright landmark concentration seen in v2, but repeated macro clod silhouettes remain perceptible.
- Visual comparison with TER-002/012/014: completed and recorded in ../qa-evidence/VARIANT-SELECTION-REVIEW-2026-12-18.md.
- Renderer inspection: mud is NOT SUPPORTED / NOT INTEGRATED; see qa-evidence/SEAMLESS-AND-RENDERER-QA-2026-12-18.md.
- License: UNKNOWN.

## Decision
The exact v3 PNG is owner-approved, as recorded in OWNER-APPROVAL-ADDENDUM-2026-12-18.md. It is the selected TER-015 candidate, but it is not runtime-integrated or release-cleared. Seamless QA remains CONDITIONAL PASS; renderer support for mud is NOT IMPLEMENTED; license/provenance remains UNKNOWN.

## Owner approval

Owner approval recorded 2026-12-18 for the exact PNG SHA-256 listed above. See OWNER-APPROVAL-ADDENDUM-2026-12-18.md. This does not close license, full seamless QA, or runtime integration gates.
