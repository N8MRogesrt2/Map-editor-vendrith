# Provenance Record — TER-015: Mud Base Terrain

- **Asset ID:** `TER-015`
- **Asset Name:** `Mud Base Terrain`
- **Pack:** Vendrith Map Asset Pack — Terrain Pack v1.1
- **Target Repository:** `rakarakaa775/Map-editor-vendrith`
- **Governing Standard:** `docs/standards/terrain-asset-standard.md`
- **Initial Creation Timestamp (UTC):** 2026-12-14T17:54:22Z
- **Documentation & Reproducibility Audit Timestamp (UTC):** 2026-12-14T18:02:57Z
- **Status:** `PRODUCTION CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL`

---

## 1. Origin & Production Method
- `TER-015-mud-base.png` (`2,426` bytes, SHA-256 `bd3f44aa38a255f5c46dfce51ae34714eeafb109970a75b5b5db341007ef908e`) was newly synthesized from scratch for this production candidate package using deterministic periodic pixel-art synthesis (`RNG_SEED = 202604152`).
- **AI Image Generation Usage:** **None.** No external generative AI image model (diffusion, GAN, or third-party image API) was used. Every pixel was deterministically computed via periodic trigonometric harmonics, periodic domain warping, directional top-left relief shading, period-2 Bayer dithering, and toroidal isolated-pixel cluster filtering.

## 2. Tools & Exact Runtime Environment Used
- **Language Runtime:** `Python 3.10.16` *(Correction: initial draft provenance listed `Python 3.11` from the target spec; actual sandbox execution used `Python 3.10.16`.)*
- **Numerical & Image Libraries:** `NumPy 1.26.3`, `Pillow 10.2.0`
- **Validation & Packaging:** Python standard library (`hashlib`, `json`, `zipfile`)

## 3. Generator Source & Reproducibility Audit
- **Initial Package (`v2`) Finding:** In `TER-015-Mud-Base-Production-Candidate.zip`, the Python synthesis script had been executed inline in the sandbox and was omitted as a standalone `.py` file inside the archive.
- **Recovery & Verification (`v2.1`):**
  - The exact inline synthesis script executed during the `v2` production turn (`RNG_SEED = 202604152`) was recovered from the session record and saved in this package as **`source/generate_ter015_mud_base.py`**.
  - **Byte-for-Byte Checksum Verification:** Executing `python source/generate_ter015_mud_base.py` in the reference environment (`Python 3.10.16`, `NumPy 1.26.3`, `Pillow 10.2.0`) generates a `64 × 64` RGBA PNG (`2,426` bytes) whose SHA-256 digest is **`bd3f44aa38a255f5c46dfce51ae34714eeafb109970a75b5b5db341007ef908e`**, matching `TER-015-mud-base.png` **100% byte-for-byte**.
- **Reproducibility Scope & Limitations:**
  - **Within Reference Environment (`Python 3.10.16` + `NumPy 1.26.3` + `Pillow 10.2.0`):** Full binary (`SHA-256`) reproducibility is verified and guaranteed.
  - **Across Different Library/OS Builds:** While NumPy's `PCG64` generator sequence for `RNG_SEED = 202604152` is deterministic across platforms, minor platform-level differences in `libm` `sin`/`cos` floating-point rounding or different `libpng`/`zlib` compression implementations in other Pillow/Python versions (e.g., Python 3.11+ or newer Pillow releases) could alter compressed PNG chunk bytes (`SHA-256`) even when pixel values match.

## 4. Prompt & Revision Lineage
- **Source Prompt:** Stored verbatim in `source/original_prompt.txt`.
- **Revision 1 (`v1`):** Initial periodic contour quantization (`RNG_SEED = 20260415`); discarded due to overly concentric contour bands.
- **Revision 2 (`v2`):** Refined viscous mud clod harmonics (`RNG_SEED = 202604152`), base-midtone layering, directional relief, yellowish-brown clay-mud pockets, and `2 × 2` Bayer dithering; exported as `TER-015-mud-base.png` (`SHA-256: bd3f44aa38a255f5c46dfce51ae34714eeafb109970a75b5b5db341007ef908e`).
- **Revision 2.1 (`v2.1` — Audit Revision):** Corrected runtime cell mapping documentation (`1 source tile [64×64] → 1 logical cell [32×32]` at `2:1` scale, `nearest-neighbor`), bundled `source/generate_ter015_mud_base.py` with verified byte-for-byte SHA-256 reproduction, and recorded honest `3 × 3` visual repetition verdict (`B. CONDITIONAL PASS`). Binary `TER-015-mud-base.png` remained completely untouched.

## 5. Available vs. Unavailable Evidence
- **Available in Package:**
  - Canonical `64 × 64` RGBA PNG (`TER-015-mud-base.png`, unchanged `v2`)
  - Recovered deterministic generator script (`source/generate_ter015_mud_base.py`)
  - 100%, 200%, 400%, and 3 × 3 nearest-neighbor QA evidence PNGs (`qa-evidence/`)
  - Complete technical, visual, metadata, palette, and provenance documentation (`documentation/`)
  - Original prompt and revision history (`source/`)
  - Cryptographic SHA-256 manifest (`SHA256SUMS.txt`)
- **Unavailable / Not Tested:**
  - Original reference files `TER-002`, `TER-014`, and `TER-012` were not present in the session workspace or Google Drive, so direct pixel comparison against those files was not performed (`NOT TESTED`).
  - Runtime renderer integration in `rakarakaa775/Map-editor-vendrith` has not been executed (`NOT TESTED`).
  - License terms for `rakarakaa775/Map-editor-vendrith` were not verified in this session (`license_status: "UNKNOWN"`).
