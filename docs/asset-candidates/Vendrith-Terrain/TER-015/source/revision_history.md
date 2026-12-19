# Revision History — TER-015: Mud Base Terrain

- **Asset ID:** `TER-015`
- **Asset Name:** `Mud Base Terrain`
- **Initial Production Date (UTC):** 2026-12-14T17:54:22Z
- **Audit Revision Date (UTC):** 2026-12-14T18:02:57Z
- **Status:** PRODUCTION CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL

---

## Revision 1 — Initial Toroidal Contour Quantization (`v1`, Rejected)
- **Method:** Multi-frequency periodic harmonics (`RNG_SEED = 20260415`) quantized directly via 8 quantile thresholds with 2-pass 4-connected orphan pixel cleanup.
- **Inspection Findings:**
  - Technical metrics passed (`64 × 64` RGBA, `alpha = 255`, 8 unique colors, mathematically seamless boundaries).
  - Visual inspection revealed overly broad low-frequency wave dominance (`(1, 0)` and `(0, 1)` harmonics) with sequential contour quantization (`0 → 1 → 2 → 3 → 4 → 5 → 6 → 7`), creating concentric contour-band rings that read too close to smooth shaded ramps rather than tactile pixel-art mud clods.
- **Decision:** Rejected prior to packaging; redesigned elevation composition and shading quantization in Revision 2.

## Revision 2 — Viscous Mud Clods, Directional Pixel Relief & Ordered 2×2 Dithering (`v2`, Canonical PNG Candidate)
- **Method:**
  - Rebalanced harmonic spectrum (`RNG_SEED = 202604152`) toward medium-scale organic viscous mud lobes (`6–14 px` scale) and fine compact mud folds, reducing dominant single-blob macro waves.
  - Replaced sequential concentric band quantization with base-midtone layering (`#61422C` Core Mud Brown base), directional top-left pixel-art relief (`slope_tl`), localized warm yellowish-brown clay-mud pockets (`#855E3E`), tight dark mud fold creases (`#2E1E14` / `#3E291B`), and period-2 ordered Bayer dithering (`2 × 2`, divisor of `64`) for crisp pixel-art cluster transitions.
  - Applied toroidal 4-connected isolated-pixel cleanup (`2 passes`, preserving intentional 1px damp glints adjacent to `#976E49` and deep creases adjacent to `#3E291B`).
- **Output Artifact:** `TER-015-mud-base.png` (`64 × 64` RGBA, `2,426` bytes, `SHA-256: bd3f44aa38a255f5c46dfce51ae34714eeafb109970a75b5b5db341007ef908e`).

## Revision 2.1 — Documentation Revision & Reproducibility Audit (`v2.1`, Current Package)
- **Trigger:** Independent QA & reproducibility audit on `TER-015-Mud-Base-Production-Candidate.zip`.
- **Binary Preservation Guarantee:** `TER-015-mud-base.png` (`v2`) was **not modified**; its SHA-256 remains `bd3f44aa38a255f5c46dfce51ae34714eeafb109970a75b5b5db341007ef908e`.
- **Changes Applied:**
  1. **Runtime Scale Specification Corrected (`docs/standards/terrain-asset-standard.md`):** Removed erroneous references claiming `1` source tile (`64 × 64`) maps to a `2 × 2` block of `32 × 32` logical tiles. Updated `README.md`, `production_report.md`, `technical_qa_report.md`, `visual_qa_report.md`, `asset_metadata.json`, and `PROVENANCE.md` to state the exact standard: **one `64 × 64` source tile renders onto one `32 × 32` logical cell at `2:1` scale using `nearest-neighbor` sampling (`bilinear` and `bicubic` filtering prohibited)**, with runtime integration explicitly marked `NOT TESTED`.
  2. **Generator Source & Reproducibility Completed:** Recovered the exact `v2` inline synthesis script (`RNG_SEED = 202604152`) into `source/generate_ter015_mud_base.py`, corrected runtime environment record (`Python 3.10.16` + `NumPy 1.26.3` + `Pillow 10.2.0`), verified byte-for-byte reproduction of `bd3f44aa38a255f5c46dfce51ae34714eeafb109970a75b5b5db341007ef908e`, and documented cross-environment PNG encoding caveats.
  3. **Visual Repetition Re-Evaluated (`qa-evidence/mud-base-3x3-test.png`):** Conducted structured 5-point visual repetition review and updated verdict from `PASS` to **`B. CONDITIONAL PASS — seamless tetapi repetisi cukup terlihat`** due to diagonal ridge alignment (`↗`) and recognizable dark crescent (`#2E1E14`) + bright `#A87E55` highlight landmarks across the `3 × 3` grid.
