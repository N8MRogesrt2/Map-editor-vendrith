# Variant Repetition & Ridge Diversity Analysis — TER-004 (`v1.0` / `qa-revision2`) — Documentation Revision 1

- **Asset ID:** `TER-004` — Grass Edge / Cliff Top Transition (`v1.0`)
- **Reference Source Archive Name:** `TER-004-grass-edge-cliff-top-v1-qa-revision2.zip`
- **Source Binary Verification Status:** `NOT_INDEPENDENTLY_VERIFIED` (the original source archive is not bundled inside the visual arrangement audit package, so byte-for-byte identity cannot be independently reproduced from this package alone; the audit author reported no modifications to the source archive or source PNG files)
- **Governance Status:** `CANDIDATE — AWAITING OWNER REVIEW`
- **Repository Status:** `NOT_INTEGRATED`

---

## 1. Per-Variant Silhouette & Landmark Signature (`A`, `B`, `C`, `D`)
Each `64 × 64 px` tile exhibits distinct structural features that govern visual repetition across multi-tile ridges:

| Variant | Grass Coverage | First-Dirt Row Range (`y_lip`) | Mean `y_lip` | Dominant Visual Landmark | Repetition Risk if Placed Adjacently (`X-X`) |
| :--- | :---: | :---: | :---: | :--- | :---: |
| **`TER-004-A`** | `40.16%` | `y = 19..32` | `25.70` | Balanced central grass dip (`y = 31`) + diagonal lower-right soil fissure (`x = 42..58, y = 44..56`) | **High** — Central dip + diagonal fissure creates an unmistakable 64-px beat in `A-A-A-A` (`T1_AAAA`) and `A-A` (`T5_AACD`, `T6_RAND8`). |
| **`TER-004-B`** | `40.23%` | `y = 17..30` | `25.75` | Deep overhanging root clumps (`y = 29`) + two prominent vertical dark soil fissures (`x ≈ 24` and `x ≈ 49`) | **High** — Twin vertical fissures repeat rhythmically if `B-B` is placed side-by-side. |
| **`TER-004-C`** | `37.55%` | `y = 18..31` | `24.03` | High eroded upper soil notch (`x = 20..44, y = 18..21`) exposing bright ochre soil strata | **High** — High concave grass notch stands out immediately when duplicated (`C-C` in `T6_RAND8`). |
| **`TER-004-D`** | `40.55%` | `y = 22..32` | `25.95` | Wind-swept feathery grass fringe + large dark ambient-occlusion hollow at lower-left (`x = 8..22, y = 42..52`) | **Moderate-High** — Lower-left dark pocket becomes a recognizable periodic anchor if `D-D` occurs. |

---

## 2. Pairwise Pixel Distinctness Matrix (`64 × 64 = 4,096` Pixels per Tile)
Even though all four variants share identical boundary transition heights at `x = 0` and `x = 63`, their interior compositions diverge by **`62.7%–67.6%`** of total pixels:

| Variant Pair | Differing Pixels (`out of 4,096`) | Pixel Difference (%) | Mean Interior RGB Delta | Visual Separation Assessment |
| :--- | :---: | :---: | :---: | :--- |
| `A ↔ B` | `2,736` | `66.80%` | `12.29` | Strong silhouette & fissure contrast |
| `A ↔ C` | `2,617` | `63.89%` | `11.77` | Strong notch-vs-overhang contrast |
| `A ↔ D` | `2,769` | `67.60%` | `11.86` | Highest pixel divergence across set |
| `B ↔ C` | `2,658` | `64.89%` | `11.70` | Strong vertical-fissure vs eroded-notch contrast |
| `B ↔ D` | `2,576` | `62.89%` | `11.37` | Distinct root-clump vs feathery-fringe texture |
| `C ↔ D` | `2,568` | `62.70%` | `11.26` | Distinct notch vs pocketed-hollow structure |

---

## 3. Sequence Repetition Comparison Across All 8 Audited Arrangements

| Test ID | Sequence | Length | Adjacent Duplicates (`X-X`) | Variant Balance (`A:B:C:D`) | Perceived Pattern Periodicity | Verdict |
| :--- | :--- | :---: | :---: | :---: | :--- | :---: |
| `T1_AAAA` | `A-A-A-A` | `4` | `3` (`A-A` ×3) | `4:0:0:0` | Strict `64 px` period — mechanical stamp look | `PASS WITH VISUAL CAVEATS` |
| `T2_ABCD` | `A-B-C-D` | `4` | `0` | `1:1:1:1` | `256 px` composite cycle — natural over short spans | `PASS` |
| `T3_ACBD` | `A-C-B-D` | `4` | `0` | `1:1:1:1` | `256 px` composite cycle — lowest seam delta (`6.16` RGB) | `PASS` |
| `T4_DBAC` | `D-B-A-C` | `4` | `0` | `1:1:1:1` | `256 px` composite cycle — organic crest flow | `PASS` |
| `T5_AACD` | `A-A-C-D` | `4` | `1` (`A-A` at `0–1`) | `2:0:1:1` | Twin `A` landmark visible on left half | `PASS WITH VISUAL CAVEATS` |
| `T6_RAND8` | `B-C-C-A-C-A-A-B` | `8` | `2` (`C-C` at `1–2`, `A-A` at `5–6`) | `3:2:3:0` | Unconstrained RNG clusters `C` and `A` and omits `D` | `PASS WITH VISUAL CAVEATS` |
| `T7_RAND10` | `D-B-A-B-D-C-B-C-D-A` | `10` | `0` | `2:3:2:3` | Aperiodic across `640 px` — zero obvious stamp repeat | `PASS` |
| `T8_RAND12` | `B-C-A-B-A-C-D-A-C-D-B-D` | `12` | `0` | `3:3:3:3` | Aperiodic across `768 px` — balanced distribution | `PASS` |

---

## 4. Recommended Placement Algorithm for Long Cliff Ridges (`World-of-vendrith` Integration Reference)
When the project owner approves `TER-004` for map integration, long horizontal cliff-top edges (`≥ 4` tiles) should select variants using a **first-order non-repeating balanced selector**:
1. Never select `variant[i] == variant[i - 1]` (eliminates all `X-X` twin landmarks).
2. Optionally avoid `variant[i] == variant[i - 2]` on ridges `≥ 8` tiles (`A-B-A` short oscillation) by sampling from the least-recently-used 2 variants, which guarantees uniform `25%` usage of `A`, `B`, `C`, and `D` and eliminates periodic silhouette clustering over arbitrary map widths.
