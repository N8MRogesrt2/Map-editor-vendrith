# Stage 8A — TER-004 Ridge Placement Profile

Date: 2026-11-27  
Repository: `Map-editor-vendrith`  
Status: **EVIDENCE-BASED ROLE PROFILE — PROPOSAL ONLY — OWNER RATIFICATION PENDING — NOT IMPLEMENTED**  
Asset: `TER-004` — Grass Edge / Cliff Top Transition, variants A–D  
Scope: source-space semantics, adjacency constraints, and unresolved placement geometry.

## 1. Executive disposition

TER-004 is a **directional grass-to-cliff ridge transition strip**, not a generic ground tile and not a compass-direction corner. Its A–D images are horizontal texture/silhouette variants. It is intended to run horizontally along the upper edge of a cliff, with walkable grass above and TER-003 cliff-face art below.

The source evidence is strong enough to define semantic edge constraints and prohibit several incorrect placements. It is **not sufficient to approve a renderer destination rectangle, anchor, offset, crop, overhang, clipping rule, or draw order**.

| Item | Disposition |
|---|---|
| Asset identity | TER-004 A–D; exact source digest required |
| Native source | 64×64 PNG, RGBA 8-bit, fully opaque |
| Variant meaning | Horizontal texture/silhouette variation; not compass direction |
| Top source datum | Row y=0; row is pixel-identical to VMA-GRASS-003 row y=0 |
| Ridge silhouette | First-dirt row spans y=17..32 across variants |
| Overhang region | Approximate visual transition y=18..30; not a crop prescription |
| Bottom source datum | Row y=63; tested against TER-003 top row y=0 |
| Horizontal joins | All 16 A–D pairings tested; seam metric results documented |
| Runtime eligibility | Not approved; candidate archive remains not integrated |
| Placement transform | Blocked pending owner and renderer evidence |

## 2. Source identity and integrity evidence

The current TER-004 metadata identifies revision `qa-revision2`, with archive-integrity reconciliation complete and governance still `CANDIDATE — AWAITING OWNER REVIEW`. All four source PNGs are 64×64, 8-bit RGBA, fully opaque, with 16 unique colors.

| Variant | SHA-256 |
|---|---|
| A | `a6288244d0682263ff267b016b3dab691a36450074ba7d324e4673f542910436` |
| B | `7874f4a2583763410778740858d0d6d39082fd56a196c7dff2857df8b4896604` |
| C | `3f9e89c647955dd879afcd79fcba9b00f058d35b65920f2bb5621aa9982a0beb` |
| D | `d7aed42325edb34b5df0ae8bc3fd1b5a18e8c18cf3d198e8df9178473a80493d` |

These digests identify the reviewed candidate binaries; they do not grant runtime eligibility or license clearance. Preserve the originals byte-for-byte. Registry loading must not resize, re-encode, recolor, or mutate them.

## 3. Source-space semantic profile

Coordinate system: source origin top-left; +X right; +Y down; integer pixel indices. All ranges below are inclusive descriptions of observed source pixels, not renderer destination coordinates.

| Source region / datum | Evidence-backed interpretation | Permitted conclusion |
|---|---|---|
| Row y=0 | 64/64 RGBA pixels equal VMA-GRASS-003 row y=0 for all variants | Stable top-edge source correspondence |
| Rows y=1..4 | Mostly derived from grass reference; edge harmonization differs | Do not describe all upper rows as exact copies |
| Rows y=5..7 | Variant-specific grass tuft divergence | Preserve A–D texture identity |
| Approx. y=17..32 | First-dirt boundary range across A–D | Silhouette varies; no single fixed horizontal cut |
| Approx. y=18..30 | Grass lip / hanging roots / overhang transition | Visual inspection zone only |
| Approx. y=31..63 | Predominantly exposed vertical cliff soil | Not a collision or walkability mask |
| Row y=63 | Tested as lower source edge against TER-003 row y=0 | Lower visual adjacency datum |

Variant silhouette evidence:
- A: balanced central grass dip and lower-right diagonal soil fissure; first-dirt row range y=19..32; mean y=25.70.
- B: deep root overhangs and two vertical soil fissures; range y=17..30; mean y=25.75.
- C: higher eroded soil notch; range y=18..31; mean y=24.03.
- D: wind-swept grass fringe and lower-left shadow pocket; range y=22..32; mean y=25.95.

Do not infer a universal crop line from the average y=24 ridge height. The range and per-variant silhouette differences are intentional visual variation.

## 4. Adjacency contract

### 4.1 Intended semantic neighbors

The source-art composition is:

`VMA-GRASS-003` above → `TER-004` ridge → `TER-003` cliff face below.

TER-004 is a single directional transition row in the candidate source-art arrangements. It is not vertically self-tileable: raw y=63→y=0 self-stack deltas are 37.82–40.84 mean RGB. Do not stack TER-004 above another TER-004 as a vertical continuation.

### 4.2 Top join

All TER-004 variants have row y=0 exactly pixel-identical to VMA-GRASS-003 row y=0. The recorded vertical edge comparison of VMA-GRASS-003 y=63 → TER-004 y=0 is mean RGB 14.76, matching the grass tile's native vertical self-tiling contrast baseline. This is a source-edge compatibility result, not a world-space anchor or a proof of runtime alignment.

### 4.3 Horizontal ridge joins

The 4×4 directed adjacency matrix for left variant x=63 → right variant x=0 reports mean RGB deltas:
- self-pairs: 0.00;
- cross-pairs: 5.28–8.82.

The arrangement audit reports zero grass-lip height jump at the horizontal seam and identifies a mild lower-soil tonal step on some mixed pairs at high zoom. It also documents visible macro-landmark repetition when identical variants are adjacent. Avoiding adjacent duplicates is a **candidate resolver rule**, not an implemented or owner-approved runtime policy.

### 4.4 Bottom join

All 16 TER-004 bottom-edge → TER-003 top-edge combinations were measured. Mean RGB deltas range 0.00–13.56; same-letter pairings score 0.00, but all cross-variant combinations were classified as technically passing in the source audit. Therefore:
- preserve all 16 tested combinations as valid source-art evidence;
- do not impose fixed A↔A, B↔B, C↔C, D↔D pairing as a hard resolver rule;
- do not treat the numeric seam metric as proof of renderer placement or full composed visual quality.

## 5. Proposed role and placement record

Proposed semantic role: `cliff.ridge`.

A future resolved placement must carry distinct fields:
- `assetId` and exact `sourceDigest`;
- `sourceRect` in integer source pixels;
- `destinationRect` in integer logical map pixels;
- named `anchor`;
- integer logical-pixel `offset`;
- optional explicit `clipRect`;
- explicit `overhangFootprint`;
- sampling policy;
- semantic render band.

Current evidence permits only the following source identity statement: each selected variant is a full 64×64 source image. The natural full-image source bounds are [0,64)×[0,64), but this is a source-file bound, **not an approved crop or renderer sourceRect**. A future renderer may use a crop only after a role-specific visual contract and captures justify it.

| Placement field | TER-004 disposition |
|---|---|
| Asset / digest | Required; use exact selected A–D digest |
| Source bounds | Native image bounds known; renderer crop unresolved |
| Destination rectangle | Unresolved |
| Anchor / pivot | Unresolved; source y=0 is not automatically an anchor |
| Offset / origin | Unresolved |
| Clipping / occlusion | Unresolved |
| Overhang footprint | Visible overhang exists; logical footprint extent unresolved |
| Sampling | Nearest-neighbor proposed by Stage 7; owner ratification and renderer test pending |
| Semantic band | `cliff.ridge`; numeric z-index and ordering unresolved |

The Stage 7 32×32 logical-cell / 2× source-density convention remains a proposal only. Do not silently convert 64×64 source bounds into an approved 32×32 destination rectangle.

## 6. Gameplay and topology boundaries

- TER-004 is visual art, not an independent logical footprint or cliff boundary owner.
- It is projected from the same `CliffFeature` topology as TER-003 face art.
- Its opaque pixels do not define collision, navigation, passability, or walkability.
- Whether the top surface is walkable must be decided by gameplay/map semantics, independently of the visual asset.
- The visual stack order is not a numeric renderer z-index contract.
- A ridge variant selector must be deterministic for a given input state; randomness must not cause save/reload visual drift.

## 7. Known QA caveats and provenance limits

1. Candidate visual QA reports `VISUAL PASS` for source-art previews and multi-row arrangements, but explicitly says in-engine runtime rendering was not tested.
2. The separate arrangement audit reports `VISUAL ARRANGEMENT APPROVED WITH CAVEATS`, while governance remains `CANDIDATE — AWAITING OWNER REVIEW`.
3. Its own source binary verification is marked `NOT_INDEPENDENTLY_VERIFIED` because the source archive is not bundled in that audit package. Use the reconciled TER-004 metadata and source digests for current source identity; do not overstate the arrangement package's independent verification.
4. Upper grass rows y=0..7 are not all inherited pixel-for-pixel. Only y=0 is 100% identical; y=1..7 include edge harmonization and variant tuft changes. Correct provenance wording is “visually derived from the grass reference palette and texture grammar.”
5. License/provenance clearance remains a separate gate; technical source provenance is not a license grant.

## 8. Required renderer acceptance tests

Before any runtime placement is accepted:
1. Render a coordinate grid with source and destination rulers.
2. Test TER-004 A–D as one horizontal ridge row beneath VMA-GRASS-003 and above TER-003.
3. Test all 16 TER-004→TER-003 bottom variant pairings in the actual renderer.
4. Test all 16 horizontal TER-004 left/right pairings at native logical output and 2×/4× nearest-neighbor inspection.
5. Include long ridges with no adjacent duplicates, adjacent duplicates, and deterministic save/reload.
6. Inspect the top join, variable lip silhouette, lower soil boundary, clipping, overhang, and junction overlap.
7. Verify camera pan/zoom does not alter topology or variant selection.
8. Verify no fractional logical placement and no source binary mutation.
9. Verify TER-004 visual output cannot alter collision/navigation/walkability state.
10. Capture golden images and pixel-diff thresholds approved by the owner.

## 9. Blocking decisions

- Owner ratification of Stage 7 logical cell / 2× / nearest-neighbor baseline.
- Owner review and approval of TER-004 as an asset; current package is still candidate.
- License/provenance clearance.
- Renderer framework and coordinate projection.
- Per-role destination rectangle, anchor, offset, crop, clipping, overhang and draw band.
- Deterministic variant selection and repetition policy.
- Separate walkability/gameplay authority.
- Renderer-backed golden captures and QA.

## 10. Final disposition

**TER-004 SOURCE-ROLE AND ADJACENCY PROFILE DOCUMENTED; PLACEMENT TRANSFORM BLOCKED.**

This profile narrows what the future renderer must preserve but does not authorize drawing TER-004 in the editor. It is documentation-only. No PNG, runtime asset, renderer, map schema, database, or World-of-vendrith repository was changed. No commit, push, PR, merge, branch operation, or deployment was performed.
