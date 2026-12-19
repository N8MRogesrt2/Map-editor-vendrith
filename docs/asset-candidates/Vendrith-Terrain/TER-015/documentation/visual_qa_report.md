# Visual QA Report — TER-015: Mud Base Terrain

- **Asset ID:** `TER-015`
- **Asset Name:** `Mud Base Terrain`
- **Governing Standard:** `docs/standards/terrain-asset-standard.md` (`64 × 64` source tile → `1` logical cell `32 × 32` px at `2:1` scale, `nearest-neighbor`)
- **Scale Inspections Performed:** `100%` (`64 × 64`), `200%` (`128 × 128`), `400%` (`256 × 256`), and `3 × 3` Repeated Tile (`192 × 192` source / `96 × 96` logical screen pixels at `2:1`)
- **Evidence Files:**
  - `qa-evidence/mud-base-preview.png` (`100%`)
  - `qa-evidence/mud-base-200-percent.png` (`200%`)
  - `qa-evidence/mud-base-400-percent.png` (`400%`)
  - `qa-evidence/mud-base-3x3-test.png` (`3 × 3` grid)
- **Visual Repetition Evaluation Verdict:** **`B. CONDITIONAL PASS — seamless tetapi repetisi cukup terlihat.`**
- **Overall Asset Status:** **PRODUCTION CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL**

---

## 1. Visual Identity of Mud Base Terrain
- **Material Readability:** The tile reads clearly as dense, moist, viscous earthy mud with rounded `6–14 px` organic mud mounds and compact fold creases.
- **Differentiation from Other Base Terrains:**
  - **Vs. Dirt Base:** Avoids dry, dusty, high-frequency granular soil speckles in favor of cohesive, damp, viscous mud folds.
  - **Vs. Gravel Base:** Contains zero isolated pebble shapes or hard-edged stone fragments.
  - **Vs. Stone Base:** Uses soft organic curved mud folds rather than angular rock slabs or brittle fracture lines.
  - **Vs. Swamp / Shallow Water:** Conveys surface dampness through controlled `2–4 px` warm ochre-clay highlights (`#976E49` / `#A87E55`) along upper-left mound ridges without standing water pools, blue/green murky tones, or mirror-like water glare.

## 2. Pixel Art Quality & Palette Distribution
- **Crisp Pixel Edges:** At `200%` and `400%` nearest-neighbor magnification, every cluster boundary is razor-sharp with zero anti-aliasing or blur.
- **Controlled Dithering:** Uses subtle `2 × 2` checkerboard pixel-art transitions between midtone browns (`#4F3523`, `#61422C`, `#735035`) to preserve tactile pixel-art texture without looking noisy.
- **Color Distribution (`4,096` pixels total):**
  - `#2E1E14` (Deep Mud Crevice): `219 px` (`5.35%`)
  - `#3E291B` (Dark Wet Mud): `718 px` (`17.53%`)
  - `#4F3523` (Rich Mud Shadow): `935 px` (`22.83%`)
  - `#61422C` (Core Mud Brown): `738 px` (`18.02%`)
  - `#735035` (Packed Moist Mud): `341 px` (`8.33%`)
  - `#855E3E` (Yellowish Clay Mud): `755 px` (`18.43%`)
  - `#976E49` (Ochre Mud Ridge): `278 px` (`6.79%`)
  - `#A87E55` (Moist Sheen Accent): `112 px` (`2.73%`)
- **Negative Rules Check:** Confirmed zero grass, plants, stones, gravel, puddles, footprints, bones, mushrooms, tree roots, perspective shadows, or tile borders.

## 3. Detailed Visual Repetition Evaluation (`qa-evidence/mud-base-3x3-test.png`)

Seamless edge continuity alone does not guarantee low visual repetition. Re-inspection of `qa-evidence/mud-base-3x3-test.png` (`3 × 3` grid) across five visual repetition criteria yields the following findings:

| Evaluation Criterion | Audit Finding on `mud-base-3x3-test.png` | Impact |
| :--- | :--- | :--- |
| **1. Repetisi Diagonal** | Directional top-left relief (`slope_tl`) aligns elongated mud ridges (`#976E49`) and shadow creases (`#2E1E14` / `#3E291B`) predominantly along a bottom-left to top-right (`↗`) diagonal axis, creating a repeating diagonal rhythm every `64 px` (`1` logical cell). | Moderate–High |
| **2. Pengulangan Bentuk Gumpalan** | Each `64 × 64` period contains a distinctive triangular/teardrop yellowish-clay mud lobe (`#855E3E`) flanked by a curved dark furrow (`#2E1E14`), which repeats identically across all 9 cells in the `3 × 3` matrix. | Moderate |
| **3. Pola Terlalu Mudah Dikenali** | Two high-contrast focal landmarks—(a) the dark curved crescent crease (`#2E1E14`) near upper-center and (b) the small bright `#A87E55` damp highlight spot—act as visual anchors that the eye immediately tracks on a `3 × 3` grid. | Moderate–High |
| **4. Kesan Tiled pada Jarak Pandang Normal** | Because `1` source tile (`64 × 64` px) maps to `1` logical cell (`32 × 32` px at `2:1` scale), a `3 × 3` logical patch spans `96 × 96` screen pixels. While tile seams are completely invisible, the repeating lattice of dark crescent creases and bright highlight dots produces a noticeable tiled cadence at normal viewing distance. | Moderate |
| **5. Distribusi Tekstur pada Grid `3 × 3`** | Midtone browns (`#4F3523`, `#61422C`, `#855E3E`) are well-balanced overall, but localized high-contrast pockets (`#2E1E14` at `5.35%` and `#A87E55` at `2.73%`) concentrate in specific sub-regions rather than diffusing evenly across the tile period. | Moderate |

### Visual Repetition Decision
- **Decision:** **`B. CONDITIONAL PASS — seamless tetapi repetisi cukup terlihat.`**
- **Rationale:**
  - Does **not** qualify for `A. PASS` because diagonal ridge alignment and the recurring dark crescent + `#A87E55` highlight landmarks are clearly recognizable across a `3 × 3` grid (`1` logical cell per `64 × 64` source tile).
  - Does **not** fail (`C. FAIL`) because all four boundaries and corners are 100% seamless, color values are harmonious earthy mud tones, and the tile remains functional as a base terrain layer—especially when broken up by terrain transitions, props, or optional future variant tiles (`TER-015-B` / `TER-015-C`).
- **Actionable Recommendation (No Unauthorized Binary Modification Performed):**
  - Per audit rules, `TER-015-mud-base.png` (`v2`, SHA-256 `bd3f44aa38a255f5c46dfce51ae34714eeafb109970a75b5b5db341007ef908e`) has **not** been modified.
  - If the project owner desires lower repetition on wide open mud expanses, commission either: (1) a separate `v3` candidate that reduces peak contrast on `#2E1E14` / `#A87E55` and breaks up the diagonal ridge continuity, or (2) 2–3 randomized alternate base variants (`TER-015-B`, `TER-015-C`) for runtime tile variation.

## 4. Independent Reference Comparison — 2026-12-18

**Inspection method:** Opened and visually inspected the canonical source PNGs directly from the active `Map-editor-vendrith` workspace at their native `64 × 64` resolution. Compared `TER-015-mud-base.png` side by side with `TER-002/dirt_base_v2.png`, `TER-014/TER-014-gravel-base.png`, and `TER-012/TER-012-stone-base.png`.

| Reference | Observed visual identity | TER-015 differentiation result |
| :--- | :--- | :--- |
| `TER-002` — Dirt Base | Dry soil with fine, granular and irregular earth speckling. | **PASS** — TER-015 instead uses cohesive, rounded mud lobes and connected wet folds; it does not read as the same dry dirt material. |
| `TER-014` — Gravel Base | Clearly separated pebble/stone fragments with a coarse rocky surface. | **PASS** — TER-015 has no isolated pebble silhouettes; its surface remains continuous and soft-organic. |
| `TER-012` — Stone Base | Cool grey, angular rock masses and fractured slab-like clusters. | **PASS** — TER-015's warm brown palette and curved, viscous folds are materially distinct from stone. |

**Reference differentiation verdict: PASS.** No material-identity collision was observed in the direct source-image comparison.

### Combined Visual QA Verdict
- **Material identity and differentiation:** **PASS**.
- **Pixel-art edge quality and palette discipline:** **PASS**, based on the recorded native-scale and magnification checks; independent re-execution of those numerical checks was not part of this comparison.
- **Seam continuity:** **PASS**, based on the existing 3×3 evidence and technical report; not independently regenerated in this review.
- **Large-area repetition:** **CONDITIONAL PASS — repetition remains clearly recognizable** in the existing 3×3 evidence, especially the recurring diagonal ridge rhythm and high-contrast crescent/highlight landmarks.
- **Overall visual QA:** **CONDITIONAL PASS**. TER-015 is visually differentiated from the three base-terrain references, but the visible 3×3 repetition remains an unresolved quality caveat. This does not constitute owner approval or release clearance.
