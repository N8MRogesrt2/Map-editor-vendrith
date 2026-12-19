# ASSET_METADATA.md — TER-012

- **Asset ID:** `TER-012`
- **Asset Name:** Stone Base Terrain
- **Project:** Vendrith Terrain
- **Repository:** `Map-editor-vendrith`
- **Canonical Candidate Directory:** `docs/asset-candidates/Vendrith-Terrain/TER-012/`
- **Planned Archive Location:** `docs/asset-candidates/Vendrith-Terrain/_archives/TER-012.zip` *(INTERNAL CUSTODY ARCHIVE CREATED — RELEASE HOLD)*
- **Category:** Terrain
- **Semantic Role:** Walkable natural stone ground-fill base tile (`Base Terrain / Ground Fill`)
- **Intended Usage:** Repeating top-down 2D terrain ground fill for natural stone surfaces in the Vendrith World terrain set; non-transition, non-structural base fill
- **Intended License Family:** `Vendrith World` *(owner-designated; operative terms and rights/provenance clearance remain pending)*
- **Current Classification:** `OWNER APPROVED — TECHNICAL PASS WITH SEAM REVIEW; VISUAL / RIGHTS RELEASE GATES OPEN`
- **Current Revision:** `rev3` (Visual Revision 3)
- **Source Filename:** `TER-012-stone-base.png`
- **Approval Status:** `OWNER APPROVED — 2026-12-11`

---

## Measured Technical Properties (`rev3`)

| Property | Measured Value | Verification Status |
| :--- | :--- | :--- |
| **Source Dimensions** | `64 × 64` pixels | Measured directly from `TER-012-stone-base.png` (`rev3`) |
| **Image Format** | `PNG` (valid 8-byte PNG signature `89 50 4E 47 0D 0A 1A 0A`) | Measured directly from `TER-012-stone-base.png` (`rev3`) |
| **Color Mode** | `RGBA` (8-bit per channel) | Measured directly from `TER-012-stone-base.png` (`rev3`) |
| **Alpha-Channel Status** | Fully opaque (`min = 255`, `max = 255`, `4,096 / 4,096` opaque pixels) | Measured directly from `TER-012-stone-base.png` (`rev3`) |
| **Discrete Color Count** | `7` discrete RGBA colors (`0` semi-transparent or interpolated edge pixels) | Measured directly from `TER-012-stone-base.png` (`rev3`) |
| **File Size** | `1470` bytes | Measured directly from `TER-012-stone-base.png` (`rev3`) |
| **SHA-256 Digest** | `7471a1a031db2c33840087a3b8e056befce825b577624ba312564614c0a7f226` | Calculated directly from `TER-012-stone-base.png` (`rev3`) |
| **Production Date (`rev1`)** | `2026-12-11` | Recorded in session production log |
| **Revision Date (`rev2`)** | `2026-12-11` | Recorded upon `rev2` source generation |
| **Revision Date (`rev3`)** | `2026-12-11` | Recorded upon `rev3` source generation |

---

## Information Awaiting Independent Verification

| Item | Status | Notes |
| :--- | :--- | :--- |
| **Independent Technical QA Sign-Off** | `PASS WITH SEAM REVIEW NOTE` | See `docs/qa/terrain/TER-012/TER-012-INDEPENDENT-QA-2026-12-11.md`. |
| **Independent Visual QA Sign-Off** | `OPEN` | Separate native / 3×3 / 5×5 visual sign-off remains required. |
| **Repository Integration State** | `DEVELOPMENT RUNTIME INTEGRATED — RELEASE HOLD` | Byte-identical runtime copy at `assets/terrain/stone/stone_base.png`; not commercially cleared. |
| **Source Provenance & Legal Clearance** | `PENDING LEGAL REVIEW` | Original procedural pixel-art generation with no sampled Vendrith pixels; the owner-designated `Vendrith World` terms remain a draft pending rights/provenance and legal review. |

---

## Known Limitations

1. **Pending Independent QA on `rev3`:** While `rev3` eliminates `rev2`'s dominant diagonal mineral structures and reduces macro-repetition across `3×3` and `5×5` grids while retaining the exact 7-color palette, `rev3` has not yet undergone independent technical or visual QA review.
2. **Boundary Crossing Density Note:** Under periodic `mod 64` wrap, the measured maximum single-channel RGB delta is `14.00` on the Top ↔ Bottom boundary and `16.00` on the Left ↔ Right boundary; the maximum among internal adjacent row/column pairs is `26.00`. The `x = 63 | x = 0` Left ↔ Right boundary crosses a higher proportion of region boundaries (`35.94%`, mean per-channel delta `4.260`) than the internal column average (`23.78%`, mean per-channel delta `2.794`). These are producer self-check measurements, not independent QA sign-off.
3. **Base Fill Scope Only:** `TER-012-stone-base.png` provides only the homogeneous base ground fill; directional transitions (e.g., stone-to-grass, stone-to-sand, stone-to-dirt) and cliff/wall elevation tiles are out of scope for `TER-012`.
4. **Canonical Custody Archive:** `docs/asset-candidates/Vendrith-Terrain/_archives/TER-012.zip` exists as an internal ZIP_STORED custody package. It is not a public-release archive; visual sign-off and rights/provenance gates remain open.
