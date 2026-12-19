# TER-005 Seam Ownership Audit

**Status:** OWNER APPROVED — MODEL A DERIVED TRANSITION (2026-11-23)  
**Date:** 2026-11-23  
**Scope:** TER-005 A–D logical ownership of the face/foot and foot/ground joins.  
**Authority boundary:** TER-003 Model A remains approved and closed. This audit does not approve source coordinates, anchors, crop, scale, offsets, destination bounds, clipping, overlap, collision, walkability, renderer behavior, or asset integration.

## 1. Decision question

Choose how the two logical joins around the `CLIFF_FOOT` visual band are owned:

- **Model A — derived transition:** both joins are consequences of the authoritative lower boundary of the same `CliffFeature` and the upper boundary of the lower-ground region. TER-005 is the visual transition between those boundaries and owns no independent logical geometry.
- **Model B — two independent constraints:** the face/foot join and foot/ground join are separately owned boundary constraints, introducing a distinct logical seam at each side of TER-005.

## 2. Evidence verified

### Upper join: TER-003 → TER-005

- TER-003 A–D remain one `CLIFF_FACE` segment derived from one `CliffFeature` (approved Model A).
- All 16 TER-003 bottom-row × TER-005 top-row combinations are measured.
- Mean RGB delta range: **5.9583–12.9740**; alpha delta is **0** for all pairs.
- All 16 combinations satisfy the owner-set VMA-SEAM-01 numeric gate (mean RGB ≤ 14.76; alpha delta = 0).
- No pairing is selected. A–D are texture variants, not directional variants.
- The upper join is therefore a valid visual adjacency, but its sampled source row does not create a separate logical owner or pixel anchor.

### Lower join: TER-005 → TER-002-v2

The verifier was rerun against the native source PNGs. Every TER-005 bottom row (`y=63`) is exactly equal to the TER-002-v2 top row (`y=0`) at all 64 RGBA pixels:

| Variant | Exact RGBA pixels | Mean RGB delta | Alpha mismatches |
|---|---:|---:|---:|
| TER-005-A → TER-002-v2 | 64/64 | 0 | 0/64 |
| TER-005-B → TER-002-v2 | 64/64 | 0 | 0/64 |
| TER-005-C → TER-002-v2 | 64/64 | 0 | 0/64 |
| TER-005-D → TER-002-v2 | 64/64 | 0 | 0/64 |

This is exact source-row equality, not proof of renderer placement or semantic ownership. TER-002-v2 is one ground asset; this does not create a TER-005-to-ground variant pairing rule.

### Source construction

- TER-005 A–D are complete 64×64 RGBA images, fully opaque.
- No transparent margin or alpha-derived silhouette/crop exists.
- The source diagnostics define TER-005 as the lower transition between face and lower ground.
- No sprite pixels establish collision or walkability.

## 3. Model comparison

| Criterion | Model A — derived transition | Model B — two independent constraints |
|---|---|---|
| Consistency with TER-003 Model A | Strong: face/foot join is derived from the same `CliffFeature` lower boundary | Risks creating a second independently owned seam beside the already approved feature-derived face boundary |
| Consistency with TER-002 exact lower edge | Lower limit is the lower-ground upper boundary; TER-005 visually bridges to it | Also accommodates the exact edge, but adds a separately owned foot/ground seam without evidence that TER-005 needs logical ownership |
| A–D variant behavior | One shared ownership rule; all four visual variants remain interchangeable as variants | Requires separate logical seam ownership even though all four lower edges are identical |
| Evidence needed for coordinates | Still requires separate source-landmark nomination | Also still requires source-landmark nomination; does not resolve coordinates |
| Collision / walkability | Remains independent of artwork | Must also remain independent; no benefit from adding a sprite-owned seam |
| Logical complexity | One cliff feature plus the lower-ground boundary; TER-005 is a visual transition | Two explicit seams around TER-005, increasing the number of independently authored logical constraints |

## 4. Owner-approved decision

**APPROVED — Model A, derived transition**, shared across TER-005 A–D, with no variant exception. The owner explicitly approved this model on 2026-11-23.

Ownership interpretation:

1. The **upper face/foot join** is derived from the lower boundary of the same `CliffFeature` that owns TER-003 Model A. TER-005 does not create a second cliff feature or independent face anchor.
2. The **lower foot/ground join** is constrained by the upper boundary of the lower-ground region represented visually by TER-002. The exact source-row equality confirms the authored texture transition, not a renderer coordinate.
3. TER-005 remains one `CLIFF_FOOT` visual band between those two logical boundaries. It does not own a new logical boundary, collision profile, walkability rule, or independent footprint by virtue of its pixels.
4. The rule applies uniformly to TER-005-A/B/C/D. Variant selection remains a visual-art decision under the existing deterministic variant policy; no A–D pairing is introduced.

This recommendation best preserves the already approved single-`CliffFeature` ownership model and avoids promoting the opaque transition sprite into a separate source of logical geometry. It is a logical ownership recommendation only.

## 5. Explicitly blocked

Even if the owner approves Model A, the following remain separate gates:

- source pixel landmark nomination for each TER-005 variant;
- logical boundary representation details and persisted schema;
- source crop, anchor, scale, destination bounds, offsets, overhang, clipping, and overlap;
- renderer golden renders and composed-map visual acceptance;
- collision/passability rules and whether the cliff feature blocks traversal;
- TER-007 vertex/footprint ownership.

No numeric coordinate is inferred from `y=0`, `y=63`, image center, or the exact-match row.

## 6. Reproducibility and governance

- Re-ran `verify-ter005-ter002-edge.py`: 4/4 variants exact, 64/64 pixels each.
- Re-ran the focused source-landmark compatibility and contract tests: **24/24 passed**.
- The verifier rewrote only its existing staging JSON report.
- No source PNG, runtime file, planner, MapDocument, production asset, or World-of-vendrith repository was changed.
- No commit, push, PR, merge, branch switch, deployment, or hosted database operation was performed.

**Current disposition:** `OWNER_APPROVED_MODEL_A / SOURCE_COORDINATES_BLOCKED / RENDERER_GEOMETRY_BLOCKED / GAMEPLAY_SEMANTICS_SEPARATE / INTEGRATION_NOT_AUTHORIZED`.

**Owner decision:** Model A is now the official TER-005 A–D logical ownership rule. This approval does not authorize source-coordinate nomination, renderer implementation, runtime/planner changes, asset integration, or repository operations.
