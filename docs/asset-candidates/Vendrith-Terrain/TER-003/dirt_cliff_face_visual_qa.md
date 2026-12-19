# Independent Visual & Technical QA Report — TER-003 V4

- **Candidate Status:** Candidate Asset Set — pending project owner review; not integrated into `World-of-vendrith`.

## 1. Technical Verification (`TECHNICAL PASS`)
- **`dirt_cliff_face_A_v4.png`:** `TECHNICAL PASS` — `64 × 64 px`, `PNG`, `RGBA` 8-bit, alpha `255..255`, `8` unique colors, `1546` bytes, `SHA-256: fa0c6d81a2738edc174e7326b079ff2f1128a48a99015bc8089284d58d29eb53`.
- **`dirt_cliff_face_B_v4.png`:** `TECHNICAL PASS` — `64 × 64 px`, `PNG`, `RGBA` 8-bit, alpha `255..255`, `8` unique colors, `1701` bytes, `SHA-256: baa3ac5ab5ff474a6f3cb24b82aabf623069143962a7e1a346c2c1258709d238`.
- **`dirt_cliff_face_C_v4.png`:** `TECHNICAL PASS` — `64 × 64 px`, `PNG`, `RGBA` 8-bit, alpha `255..255`, `8` unique colors, `1871` bytes, `SHA-256: b48ce454545585bba191557ce475beef6d5ee041c893192125e648b47b655774`.
- **`dirt_cliff_face_D_v4.png`:** `TECHNICAL PASS` — `64 × 64 px`, `PNG`, `RGBA` 8-bit, alpha `255..255`, `8` unique colors, `1732` bytes, `SHA-256: aa91957329845e13a902b673857b994bee2b1ad816a05c6bc7a9a62b39e5e195`.
- **`previews/dirt_cliff_face_preview_3x3.png`:** `TECHNICAL PASS` — `192 × 192 px`, `PNG RGBA`, alpha `255..255`, `8` unique colors, `11522` bytes.
- **`previews/dirt_cliff_face_preview_5x5.png`:** `TECHNICAL PASS` — `320 × 320 px`, `PNG RGBA`, alpha `255..255`, `8` unique colors, `25284` bytes.

## 2. Visual & Repetition Evaluation (`VISUAL PASS`)
- **Strata Rhythm Refinement:** `VISUAL PASS` — Replaced V3's 64px-wide horizontal dashed strata lines with staggered, sloping 14–22px geological shelf segments so the `5×5` mixed preview no longer reads as continuous parallel horizontal stripes.
- **Variant Distinctness:** `VISUAL PASS` — Pairwise pixel differences across A/B/C/D range from A–B: 57.7% pixels (8.45 mean RGB), A–C: 70.5% pixels (10.80 mean RGB), A–D: 64.7% pixels (9.53 mean RGB), B–C: 63.1% pixels (9.17 mean RGB), B–D: 57.2% pixels (8.60 mean RGB), C–D: 66.3% pixels (9.79 mean RGB).
- **Cross-Variant Edge Continuity:** `VISUAL PASS` — Harmonized outer boundary band keeps all 16 pairwise transitions within mean RGB delta `0.00–6.05` horizontally and `0.00–5.98` vertically without sudden color jumps or grid seams.

## 3. Not Tested & Remaining Limitations (`NOT TESTED`)
- **Live Game Engine Render & Repository Integration:** `NOT TESTED` — In-engine rendering inside `World-of-vendrith` and repository-level integration were not executed in this sandbox.
- **Boundary Band Tonal Smoothing:** To prevent sudden color jumps across all 16 pairwise adjacencies of A/B/C/D, outer boundary pixels are constrained to mid-brown earth tones (indices 2–4), meaning deep cracks and bright stone highlights remain interior to each 64×64 tile rather than crossing tile seams.
