# Revision History — TER-016 Forest Floor Base Terrain

- **Asset ID:** TER-016
- **Asset Name:** Forest Floor Base Terrain
- **Target Repository:** `rakarakaa775/Map-editor-vendrith`
- **Package Version:** Terrain Pack v1.1 — Production Candidate v1.0
- **Date:** 2026-12-16

---

## Iteration Log

### Iteration 1 — Initial Toroidal Leaf-Litter Prototype (Discarded)
- **Seed:** `202612161`
- **Method:** Deterministic Python procedural pixel-art synthesis (`numpy` + `Pillow`), combining low-frequency toroidal humus harmonics `(1,2)`, `(2,1)`, `(3,1)` with an `8 × 8` stratified grid of 8 leaf-fragment shapes.
- **Visual & Tiling Inspection Findings:**
  - Seamless edge wrapping succeeded, but low-frequency humus harmonics created two large dark humus hollows (`#1B130E` / `#2B1F16`) and one prominent olive-brown patch (`#5B5331`) that formed a faint diagonal repeating rhythm when tiled on `3 × 3` and `5 × 5` grids.
  - One 5-pixel leaf silhouette (`+` cross shape) appeared overly geometric at `200%` and `400%` magnification.
  - `Light Dry-Leaf Brown (#986D43)` accounted for only `17 px (0.42%)`, leaving dry-leaf edge highlights slightly under-represented.
- **Action Taken:** Discarded prototype; removed low-frequency humus harmonics, replaced the symmetric `+` cross template with asymmetric notched/curled leaf silhouettes, and increased stratified leaf-fragment density.

### Iteration 2 — High-Frequency Humus & Asymmetric Leaf Silhouette Refinement (Discarded)
- **Seed:** `202612169`
- **Method:** Upgraded underlying humus substrate to medium-to-fine isotropic toroidal harmonics `(4,2)`, `(5,3)`, `(7,3)`, `(9,5)`, `(11,4)` and increased stratified leaf placement to 3–4 irregular asymmetric leaf fragments per `8 × 8` cell (`9` distinct silhouettes with 4-way rotation and horizontal mirroring).
- **Visual & Tiling Inspection Findings:**
  - Macro dark craters and `3 × 3` / `5 × 5` diagonal repetition artifacts were eliminated.
  - Leaf silhouettes read clearly as overlapping decomposed woodland leaf litter with upper-left dry-leaf highlights and lower-right contact shadows.
  - Minor adjustment needed to balance `Light Dry-Leaf Brown (#986D43)` (`31 px`) and `Subdued Olive-Brown (#5B5331)` (`98 px`) while breaking up a small `6 × 6` mid-brown cluster near the right-center.
- **Action Taken:** Discarded intermediate prototype; tuned leaf-fragment tone thresholds and seed (`202612167`) for balanced 8-color distribution across the `64 × 64` torus.

### Production Candidate v1.0 — Final Delivered Tile (`TER-016-forest-floor.png`)
- **Seed:** `202612167`
- **File:** `TER-016-Forest-Floor/TER-016-forest-floor.png`
- **SHA-256:** `c6994db294fd928a84c01814d80875516b68bd36eb0b5707b18aae9d880dacfd`
- **Resolution & Mode:** `64 × 64` pixels, `RGBA`, `Alpha = 255` across all `4,096` pixels, `8` discrete colors.
- **Verification Summary:** Passed horizontal edge continuity, vertical edge continuity, four-corner wrap continuity, `3 × 3` and `5 × 5` tiled grid inspections, `100%` / `200%` / `400%` nearest-neighbor pixel inspections, direct pixel differentiation against `TER-015-mud-base.png`, and full ZIP/SHA-256/PNG/JSON validation.
- **Current Classification:** `PRODUCTION CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL`
