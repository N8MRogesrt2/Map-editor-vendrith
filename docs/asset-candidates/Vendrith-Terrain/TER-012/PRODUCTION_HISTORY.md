# PRODUCTION_HISTORY.md — TER-012

- **Asset ID:** `TER-012`
- **Asset Name:** Stone Base Terrain
- **Project:** Vendrith Terrain
- **Target File:** `TER-012-stone-base.png`
- **Current Revision:** `rev3`
- **Current Classification:** `CANDIDATE — OWNER APPROVED; INDEPENDENT QA AND RELEASE GATES OPEN`

---

## Chronological Revision Log

### 1. Initial Candidate Submission (`rev1`)
- **Date:** `2026-12-11`
- **Target File:** `TER-012-stone-base.png` (`rev1`)
- **Summary:** Initial 64×64 RGBA pixel-art stone ground-fill candidate generated using stamped pixel clusters over a uniform `#7A7E85` neutral grey base (`65.84%` uniform background coverage) with 7 discrete RGB colors (`2,073` bytes, `SHA-256: b60262a569c3335eeb66fd91b8941715108361fa66c894ab521338fff3413b7e`).

### 2. Initial Technical Verification (`rev1`)
- **Date:** `2026-12-11`
- **Result:** Initial automated technical checks passed: valid PNG format, exact `64 × 64` dimensions, `RGBA` color mode, fully opaque alpha channel (`alpha = 255` across all pixels), zero transparency, 7 discrete RGB colors, and valid temporary ZIP container integrity.

### 3. Initial Visual QA Findings (`rev1`)
- **Date:** `NOT RECORDED` *(reported in revision brief on `2026-12-11`)*
- **Result:** `NEEDS REVISION`
- **Identified Visual Issues:**
  1. Texture looked too finely speckled.
  2. Surface resembled fine gravel or granular material rather than natural solid stone ground.
  3. Texture clusters were too small and lacked deliberate visual grouping.
  4. Some areas appeared too repetitive.
  5. Repeated `3×3` and `5×5` previews revealed noticeable patterning and horizontal banding.
  6. Horizontal edge continuity needed improvement.
  7. Texture needed a stronger sense of natural stone structure without introducing height, perspective, or object-like features.

### 4. Revised Candidate Submission (`rev2`)
- **Date:** `2026-12-11`
- **Target File:** `TER-012-stone-base.png` (`rev2`)
- **File Metrics:** `1,458` bytes, `64 × 64` pixels, `RGBA`, `alpha = 255`, `7` discrete colors, `SHA-256: 2674975def6870fc7e2d789368444e9973c37edc32b9681769148775a712f99e`
- **Changes Made in `rev2`:**
  1. Replaced `rev1`'s `65.84%` flat `#7A7E85` background with continuous, interlocking multi-scale stone strata (`39.53%` neutral mid-grey `#7A7E85`, `23.44%` cool light-mid grey `#868B93`, `23.71%` cool mid-dark grey `#6E737B`, `6.27%` cool light mineral clusters `#91969E`, `6.03%` deep slate pockets `#636870`, and `1.02%` combined warm mineral-grey accents `#847F79` and `#75706B`).
  2. Expanded minimum 4-connected pixel-art cluster size to `2` pixels (median `10.0` pixels; `85` total connected regions) with zero `1×1` isolated noise pixels.
  3. Constructed the periodic spatial field from oblique torus harmonics (`period = 64` in both `X` and `Y`) to remove horizontal banding, and enforced tonal adjacency rules preventing relief/bevel artifacts.

### 5. Previous Revision Visual Audit Findings (`rev2`)
- **Date:** `2026-12-11` *(supplied in `rev3` production brief)*
- **Result:** `NEEDS REVISION` *(binary integrity verified; visual refinement required)*
- **Identified Visual Weaknesses in `rev2`:**
  1. Diagonal mineral structures were too recognizable.
  2. Some tonal formations appeared to follow repeated directional patterns.
  3. The tile risked looking like a repeating wallpaper when displayed in larger terrain grids.
  4. `3×3` and `5×5` repetition behavior needed improvement.
  5. Natural stone ground needed to feel irregular and cohesive without becoming gravel, cobblestone, or individual stone objects.

### 6. Revised Candidate Submission (`rev3`)
- **Date:** `2026-12-11`
- **Target File:** `TER-012-stone-base.png` (`rev3`)
- **File Metrics:** `1470` bytes, `64 × 64` pixels, `RGBA`, `alpha = 255`, `7` discrete colors, `SHA-256: 7471a1a031db2c33840087a3b8e056befce825b577624ba312564614c0a7f226`
- **Changes Made in `rev3`:**
  1. **Eliminated Dominant Diagonal Structures & Directional Bands:** Replaced `rev2`'s narrow set of directional diagonal harmonics with an isotropic, multi-octave periodic wave bank (`r ∈ [2.0, 13.5]`, `period = 64` in both `X` and `Y`, excluding pure axis-aligned `(kx, 0)` and `(0, ky)` waves) modulated by multi-scale periodic domain warping so mineral formations vary organically in orientation, size, and contour without diagonal stripes or parallel bands.
  2. **Reduced `3×3` and `5×5` Wallpaper Repetition:** Redistributed high-contrast light mineral highlights (`#91969E`, `4.13%`, `11` organic pockets) and deep slate pockets (`#636870`, `4.49%`, `10` organic pockets) evenly across all four `32×32` quadrants (`quadrant mean luminance span = 0.89` Rec.601 units; 2D FFT peak-to-mean spectral ratio `21.37`), avoiding single dominant macro-islands that create a periodic grid stamp at `3×3` and `5×5`.
  3. **Refined Warm Mineral Accent Integration:** Replaced `rev2`'s corner-tip triangular warm accents (which acted as visual tracking landmarks in tiled views) with irregularly spaced, luminance-matched organic mineral inclusions (`#847F79`, `0.54%`, `6` clusters inside `#7A7E85`; `#75706B`, `0.51%`, `6` clusters inside `#6E737B`).
  4. **Preserved Exact 7-Color Palette & Flat Top-Down Pixel-Art Rules:** Retained all 7 original RGB colors with zero off-palette or interpolated pixels, strict tonal adjacency stepping (no direct contact between `#91969E` and dark tones `#6E737B`/`#636870`), and zero isolated `1×1` pixels under periodic `64×64` wrap (`78` toroidal 4-connected components, minimum size `2` pixels).

### 7. Remaining Issues
- Independent technical QA verification of `rev3` has not yet been completed.
- Independent visual QA inspection of `rev3` (including `1×`, `3×3`, and `5×5` tile repetition checks by an independent reviewer) is still pending.
- Formal legal license text and provenance clearance for the `Vendrith World` license family remain pending.
- Owner approval was subsequently recorded in the 2026-12-11 owner addendum; the earlier pending-owner statement above is historical and superseded for the owner-decision dimension only.


## Owner approval status update — 2026-12-11

The owner approved TER-012 rev3 and designated it under Vendrith World in `docs/asset-production/TER-012-TER-013-OWNER-APPROVAL-ADDENDUM-2026-12-11.md`. This supersedes the historical pending-owner-approval statement above for the owner-decision dimension only. Independent technical/visual QA, rights/provenance clearance, canonical archival, and runtime/editor validation remain separate open gates.
