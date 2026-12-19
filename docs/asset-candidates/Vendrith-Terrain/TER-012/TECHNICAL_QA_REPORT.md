# TECHNICAL_QA_REPORT.md — TER-012

- **Asset ID:** `TER-012`
- **Asset Name:** Stone Base Terrain
- **Project:** Vendrith Terrain
- **Target File:** `TER-012-stone-base.png`
- **Current Revision:** `rev3`
- **Technical QA Status:** `PRELIMINARY PRODUCER SELF-CHECK ONLY — PENDING INDEPENDENT TECHNICAL QA`
- **Classification:** `CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL`

---

## Producer Technical Verification Results (`rev3`)

*Note: All checks below were executed directly against the final `TER-012/TER-012-stone-base.png` (`rev3`) binary file by the asset producer. Independent third-party technical QA remains pending.*

| # | Check | Method | Actual Measured Result (`rev3`) | Self-Check Status |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **PNG signature validation** | Inspect first 8 bytes of `TER-012-stone-base.png` | `89 50 4E 47 0D 0A 1A 0A` (valid PNG signature; `IHDR`: `64×64`, `bit_depth=8`, `color_type=6`, `interlace=0`) | `PASS` |
| 2 | **File decode and corruption check** | `PIL.Image.verify()` followed by full raster decode (`im.load()`) | Clean decode with `0` chunk/CRC errors | `PASS` |
| 3 | **Exact dimension validation** | Inspect `PIL.Image.size` and NumPy array shape | Exactly `64 × 64` pixels (`4,096` total pixels) | `PASS` |
| 4 | **RGBA mode validation** | Inspect `PIL.Image.mode` and channel count | `RGBA` (8-bit per channel, 4 channels) | `PASS` |
| 5 | **Alpha-channel scan** | Scan channel index `3` across all `4,096` pixels | `min = 255`, `max = 255`, `4,096 / 4,096` fully opaque pixels (`0` transparent/semi-transparent pixels) | `PASS` |
| 6 | **Unique-color count** | `np.unique` over reshaped `(4096, 4)` RGBA array | Exactly `7` unique RGBA colors | `PASS` |
| 7 | **Pixel histogram** | Exact count and percentage per unique RGBA value | `#7A7E85`: `1,837` (`44.85%`); `#868B93`: `956` (`23.34%`); `#6E737B`: `907` (`22.14%`); `#636870`: `184` (`4.49%`); `#91969E`: `169` (`4.13%`); `#847F79`: `22` (`0.54%`); `#75706B`: `21` (`0.51%`) | `PASS` |
| 8 | **SHA-256 calculation** | `hashlib.sha256` on raw file bytes (`1470` bytes) | `7471a1a031db2c33840087a3b8e056befce825b577624ba312564614c0a7f226` | `PASS` |
| 9 | **Connected-component analysis (4-connectivity)** | 4-connected flood fill under both periodic (`mod 64`) wrap and non-wrapped planar bounds | Periodic wrap: `78` components (`min = 2` px, `max = 1,799` px); Planar `64×64`: `96` components (`min = 1` px, `max = 1,314` px) | `PASS` |
| 10 | **Isolated pixel detection** | Count 4-connected components of size `1` pixel | Periodic wrap: `0` isolated `1×1` pixels; Planar `64×64`: `2` edge-split `1×1` boundary fragments that wrap across tile borders into `3–4` px components | `PASS` |
| 11 | **Horizontal and vertical edge continuity** | Compare per-channel RGB absolute delta across `row 0 ↔ row 63` (horizontal seam) and `col 0 ↔ col 63` (vertical seam) against all internal adjacent row/column pairs (`63×64` pairs each) | **Horizontal seam (`row 0 ↔ 63`, Top ↔ Bottom):** `73.44%` exact match (internal `75.25%`), mean channel delta `3.203` (internal `2.885`), max channel delta `14.00` (internal maximum `26.00`). **Vertical seam (`col 0 ↔ 63`, Left ↔ Right):** `64.06%` exact match (internal `76.22%`), mean channel delta `4.260` (internal `2.794`), max channel delta `16.00` (internal maximum `26.00`). | `REVIEW` *(see note below)* |
| 12 | **Corner continuity** | Inspect 4-corner wrap neighborhood `(0,0)`, `(63,0)`, `(0,63)`, `(63,63)` | `(0,0)=#868B93`, `(63,0)=#7A7E85`, `(0,63)=#868B93`, `(63,63)=#7A7E85`; corner Rec.601 luma span `12.81` (single adjacent palette step) | `PASS` |
| 13 | **Row and column luminance distribution** | Compute Rec.601 luminance (`0.299R + 0.587G + 0.114B`) across all `64` rows and `64` columns | Overall mean `126.05` (`std = 10.59`, range `103.42..149.42`); Row means `121.36..129.14` (`span = 7.78`, `std = 1.69`); Col means `122.15..130.41` (`span = 8.26`, `std = 1.66`) | `PASS` |
| 14 | **Unexpected color interpolation detection** | Verify every pixel `(R,G,B,A)` against exact 7-color target lookup table | `0 / 4,096` off-palette pixels (`100.00%` exact palette match; zero anti-aliasing, blur, or gradient blending) | `PASS` |
| 15 | **Canonical archive integrity (`TER-012.zip`)** | Deferred until QA completion and owner approval | No canonical archive created (`docs/asset-candidates/Vendrith-Terrain/_archives/TER-012.zip` deferred) | `NOT TESTED` |
| 16 | **Independent third-party technical QA** | Independent reviewer verification of `rev3` | Not yet executed by independent reviewer | `NOT TESTED` |

---

## Seam Continuity Measurement Methodology & Honest Assessment

- **Methodology:** For horizontal seam continuity (`Top ↔ Bottom`), pixel-by-pixel per-channel absolute RGB differences `|I[0, x, c] - I[63, x, c]|` across all `64` columns (`c ∈ {0,1,2}`) were compared against the baseline distribution of all `63 × 64 = 4,032` internal vertical neighbor pairs `|I[y+1, x, c] - I[y, x, c]|`. The same method was applied to the vertical seam (`Left ↔ Right`, `col 0 ↔ col 63`) against all `64 × 63 = 4,032` internal horizontal neighbor pairs.
- **Comparison Result:** The measured maximum single-channel differences are `14.00` on the Top ↔ Bottom seam and `16.00` on the Left ↔ Right seam; the maximum among internal adjacent row/column pairs is `26.00`. These measurements replace the earlier incorrect maxima (`13.00` seam and `24.00` internal) in the producer self-check report. On the horizontal seam, mean channel delta (`3.203`) closely tracks the internal average (`2.885`). On the vertical seam (`col 0 ↔ col 63`), mean channel delta (`4.260`) is higher than the internal horizontal average (`2.794`) because `35.94%` of pixels along `x = 63 | x = 0` cross a region boundary compared to `23.78%` on average internally. Visual inspection of the `3×3` and `5×5` nearest-neighbor previews confirms no visible vertical seam line, though this item is flagged `REVIEW` for independent visual confirmation rather than automatically marked `PASS`.

---

## Known Technical Limitations

1. **Producer-Only Execution:** All self-check results above were recorded by the asset producer upon generating `rev3`; independent technical QA verification is still required before owner approval.
2. **Archive Deferred:** Because independent QA and owner approval are incomplete, no canonical archive (`TER-012.zip`) has been generated or tested.
3. **No Runtime Verification:** The asset has not been tested inside the `Map-editor-vendrith` repository or Pixi tile renderer.


## Independent QA status update — 2026-12-11

The producer self-check status above is historical. A separate tool-based independent technical re-verification is now recorded at `docs/qa/terrain/TER-012/TER-012-INDEPENDENT-QA-2026-12-11.md`. Current independent technical disposition: **PASS WITH SEAM REVIEW NOTE**. Independent visual sign-off and rights/provenance release gates remain open.
