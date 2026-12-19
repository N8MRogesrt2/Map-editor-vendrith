# TER-001–TER-007 Visual Variant & Orientation Audit

**Audit date:** 2026-11-23  
**Scope:** Read-only visual inspection of native PNG variants, preview sheets, and bundled metadata/QA notes.  
**Status:** VISUAL ROLE MAPPING RECORDED — ENGINE ORIENTATION / RUNTIME BINDING NOT VERIFIED.  
**Source package:** `Vendrith-Terrain-TER-001-TER-007` staged candidate archive.

## 1. Evidence and method

Opened the native A–D PNGs for TER-003 through TER-007 and the bundled 3×3 / 5×5 previews where present. Compared visible silhouettes, grass/dirt placement, corner geometry, and the package's own metadata and QA reports. Variant letters are not treated as cardinal directions unless the source metadata explicitly defines them.

All native variants inspected in this pass are 64×64 PNG tiles. The previews are illustrative authored compositions, not proof of engine placement, collision, walkability, layer ordering, or runtime binding.

## 2. Variant role mapping

| Asset | Variant | Observed / documented role | Directional meaning | Mapping disposition |
|---|---|---|---|---|
| TER-003 | A | Dirt cliff-face texture variation | None established | Non-directional texture pool |
| TER-003 | B | Dirt cliff-face texture variation | None established | Non-directional texture pool |
| TER-003 | C | Dirt cliff-face texture variation | None established | Non-directional texture pool |
| TER-003 | D | Dirt cliff-face texture variation | None established | Non-directional texture pool |
| TER-004 | A | Balanced turf ridge overhang; central grass dip and lower-right soil fissure | Horizontal ridge segment; no cardinal direction assigned | Ridge variation; avoid A-A |
| TER-004 | B | Deep overhanging grass clumps; vertical soil fissures / pebbles | Horizontal ridge segment; no cardinal direction assigned | Ridge variation; avoid B-B |
| TER-004 | C | Eroded upper-soil notch / exposed ochre strata | Horizontal ridge segment; no cardinal direction assigned | Ridge variation; avoid C-C |
| TER-004 | D | Feathery grass fringe; pocketed erosion hollow | Horizontal ridge segment; no cardinal direction assigned | Ridge variation; avoid D-D |
| TER-005 | A | Natural compact dirt-foot transition | No left/right/up/down mapping established | Non-directional foot variation |
| TER-005 | B | Slightly irregular rocky dirt-foot transition | No left/right/up/down mapping established | Non-directional foot variation |
| TER-005 | C | Eroded dirt edge with subtle exposed stones | No left/right/up/down mapping established | Non-directional foot variation |
| TER-005 | D | Uneven natural dirt-foot silhouette | No left/right/up/down mapping established | Non-directional foot variation |
| TER-006 | A | Normal snow-ground, broad wind-sculpted drift | No cardinal direction; Normal group | Normal texture pool |
| TER-006 | B | Normal snow-ground, complementary open-field drift phase | No cardinal direction; Normal group | Normal texture pool |
| TER-006 | C | Compact snow-ground, denser small facets | No cardinal direction; Compact group | Compact texture pool |
| TER-006 | D | Compact snow-ground, complementary compact phase | No cardinal direction; Compact group | Compact texture pool |
| TER-007 | A | Outer corner — left; convex projecting earth mass | Left outer corner | Directional corner role |
| TER-007 | B | Outer corner — right; convex projecting earth mass | Right outer corner | Directional corner role |
| TER-007 | C | Inner corner — left; concave recessed cliff corner | Left inner corner | Directional corner role |
| TER-007 | D | Inner corner — right; concave recessed cliff corner | Right inner corner | Directional corner role |

## 3. Visual observations

### TER-003 — cliff-face texture

The four native tiles show related brown stratified cliff-face texture with distinct interior crack / shelf patterns. Their role is texture variation within a vertical cliff-face surface, not four compass directions. The package QA reports pairwise differences of approximately 57.2%–70.5% pixels and bounded edge deltas. The files are fully opaque; therefore they are not transparent overlays by themselves. Runtime draw origin, clipping, and overlap still need implementation design.

### TER-004 — grass edge / cliff top

All four tiles share the same functional orientation: grass occupies the upper portion and exposed dirt cliff material continues below. The authored comparison and arrangement audit support horizontal ridge sequencing, not cardinal rotation. The revision-1 arrangement audit labels the arrangement assessment “VISUAL ARRANGEMENT APPROVED WITH CAVEATS” and recommends avoiding identical adjacent variants (X-X). For long ridges, use a balanced non-repeating selector; do not interpret A/B/C/D as left/right/top/bottom.

The bundled preview shows a continuous grass-over-cliff-top strip. The 3×3 preview alone is not an exhaustive proof of every multi-tile edge combination.

### TER-005 — dirt cliff foot

The four variants differ in compactness, rock detail, erosion, and lower silhouette. The 3×3 and 5×5 previews show a horizontal transition band between upper dirt/cliff material and lower dirt ground. The metadata does not define cardinal variants. Treat A–D as non-directional variation until a separate edge-orientation contract proves otherwise.

### TER-006 — snow

Metadata explicitly separates A/B as Normal and C/D as Compact. All four native tiles are opaque. A/C share corner palette value S4 and B/D share S5; the metadata records a small cross-group corner delta. This is a texture-family distinction, not a directional mapping. Do not mix Normal and Compact indiscriminately in narrow paths; keep the intended density group consistent within a local region unless the map design intentionally changes scale/density.

### TER-007 — cliff corners

The package metadata explicitly assigns A/B to left/right outer corners and C/D to left/right inner corners. The preview sheets demonstrate these roles in an authored alcove/headland composition. QA reports the left/right variants are not simple horizontal mirrors, so runtime must bind the actual intended source PNG rather than assume it can flip one side to synthesize the other.

The visible composition places grass on the upper surface and uses the corner tiles to connect the exposed cliff mass around a 90-degree change. This is a geometric placement role; it cannot be resolved safely by merely selecting a terrain neighbor mask without additional orientation and draw-placement data.

## 4. Recommended candidate-role mapping for implementation planning

- TER-001: walkable grass base (existing candidate semantic role).
- TER-002: walkable dirt base (existing candidate semantic role).
- TER-003: non-ground cliff-face visual role; use as a vertical wall face, not a walkable ground fill.
- TER-004: cliff-top / grass-overhang ridge role; horizontal ridge segment.
- TER-005: cliff-foot transition role; lower boundary / foot visual.
- TER-006: snow ground family; Normal A/B and Compact C/D subgroups. Runtime support remains a separate end-to-end requirement.
- TER-007: cliff-corner geometry roles: outer-left A, outer-right B, inner-left C, inner-right D.

This is a candidate semantic mapping for architecture and review, not an approved runtime asset-binding table.

## 5. Implementation implications / blockers

1. The current World Builder map layer contract contains `ground`, `objects`, and `collision`; it does not currently define a dedicated terrain-overlay layer.
2. The current renderer resolves ground-cell terrain variants and optional bindings; it does not infer cliff-face overhang placement, cliff-foot draw origin, corner orientation, sprite flipping, or overlay z-order from the neighbor mask alone.
3. TER-003/004/005/007 therefore require a documented overlay placement model (anchor cell, role, orientation, asset region, draw offset/origin, z-order, clipping/overhang, and fallback) before integration.
4. TER-006 requires the full snow semantic key to be supported by engine, resolver, loader, validator, rules, transition registry, palette, serialization/import/export, and renderer. A base-only mask-255 binding would be the safe initial scope after approval; do not imply snow transitions are already supported.
5. No asset IDs, license registry IDs, tile regions, or runtime workbench bindings are assigned by this visual audit.
6. No engine tests, live renderer tests, collision/walkability tests, Supabase writes, repository integration, commit, push, or deployment were performed.

## 6. Final disposition

**VISUAL ROLE MAPPING:** COMPLETE FOR CANDIDATE PLANNING.  
**DIRECTIONAL MAPPING:** EXPLICIT ONLY FOR TER-007 A–D.  
**TER-003/004/005/006 CARDINAL ORIENTATION:** NOT ESTABLISHED / NOT REQUIRED BY CURRENT VISUAL ROLE.  
**RUNTIME / ENGINE QA:** NOT TESTED.  
**LICENSE STATUS:** UNKNOWN.  
**REPOSITORY INTEGRATION:** NOT INTEGRATED.  
**OWNER APPROVAL:** TER-006 AND TER-007 OWNER-APPROVED; this does not confer license clearance or runtime approval. Other package approvals remain governed by their own records.
