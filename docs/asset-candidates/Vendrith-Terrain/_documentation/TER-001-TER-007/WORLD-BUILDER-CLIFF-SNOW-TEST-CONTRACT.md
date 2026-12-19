# World Builder Test Contract — Cliff Overlays & Snow Terrain

Date: 2026-11-23
Target repository: \`rakarakaa775/World-of-vendrith\`
Reference source snapshot inspected: \`ffb9d5b987c16264b33e45a1b36d8239604b4300\`
Contract location: \`Map-editor-vendrith/docs/asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/WORLD-BUILDER-CLIFF-SNOW-TEST-CONTRACT.md\`

**Status: SPECIFICATION ONLY — NOT IMPLEMENTED — NOT EXECUTED — NOT INTEGRATED**

This document defines acceptance criteria for a future World Builder implementation. It does not authorize copying assets into runtime directories, changing Supabase, or changing the World-of-vendrith repository.

## 1. Evidence-based current engine boundary

The inspected World Builder source snapshot establishes:

1. \`terrain-engine.ts\` defines 17 semantic terrain keys. \`snow\` is not among them.
2. \`terrain-asset-binding-loader.ts\` currently accepts only six keys: \`grass\`, \`sand\`, \`dirt\`, \`pavement\`, \`water\`, and \`deepwater\`.
3. \`terrain-renderer.ts\` creates a render plan only for visible \`ground\` layers. Its cells contain a terrain variant, blend descriptors, and a junction descriptor; it does not emit cliff-overlay placements.
4. \`terrain-junction-resolver.ts\` classifies edge/corner topology but does not select TER-003/004/005/007 artwork, anchor positions, clipping, or draw order.
5. \`TerrainAssetBinding\` currently models terrain key, neighbor mask, asset ID, source rule key, and atlas region. It has no overlay role, orientation, style group, pixel offset, clip region, or z-order contract.
6. \`terrain-transition-registry.ts\` currently records only the verified semantic pairs grass→water and grass→dirt. Cliff features and snow transitions are not registered there.

Therefore a cliff cannot be implemented safely by adding its PNGs to the existing ground binding table. Snow cannot be activated by changing the loader allow-list alone.

## 2. Shared invariants

- \`MapDocument\` remains the authoritative semantic map. Render variants, overlay placement, clipping, and sprite selection are derived render data unless a deliberate, versioned authoring schema is approved.
- Artwork never defines walkability or collision by its opaque pixel bounds.
- A missing or unapproved binding must use the existing safe fallback or an explicit diagnostic; it must never silently load a candidate asset.
- Every runtime binding must satisfy the existing approval boundary: approved candidate, approved asset, registered license reference, valid source path, and valid region/mask.
- 64×64 source art represents a 32×32 logical cell at 2× pixel scale. Use nearest-neighbor sampling only. No bilinear/bicubic filtering, anti-aliasing, or fractional pixel positions.
- Variant choice must be deterministic for the same map state, seed, and coordinates. Repaint, save/load, undo/redo, and renderer rebuild must not reshuffle a stable map.
- Render output must not mutate terrain semantic keys, collision data, or serialized map data.
- Frozen water/ice remains distinct from ordinary snow ground. Do not map TER-006 to water, deepwater, or ice.

## 3. Cliff overlay contract — TER-003 / TER-004 / TER-005 / TER-007

### 3.1 Required architecture

Introduce a renderer-neutral cliff overlay plan separate from the ground terrain render plan. The plan must be generated from an authoritative cliff-boundary/feature representation, not guessed from the PNG, a terrain name, or a junction classification alone.

Each emitted placement must carry enough information for deterministic rendering:

- stable feature/placement ID;
- source asset ID and variant;
- logical anchor cell and facing/orientation;
- pixel draw offset (integer coordinates);
- source crop/clip rectangle where required;
- explicit draw-order band relative to ground, cliff face, foot, objects, and effects;
- logical footprint and visual overhang footprint;
- collision/passability reference that is separate from the sprite;
- deterministic variant seed or stable selection key.

The plan must be serializable only if the chosen design intentionally makes cliff features user-authored map data. Purely derived visual placements must not be serialized as extra terrain cells.

### 3.2 Asset role and variant rules

| Asset | Contract role | Variant semantics | Prohibited assumption |
|---|---|---|---|
| TER-003 A–D | Vertical dirt cliff-face artwork | Texture variation pool | A/B/C/D are not compass directions |
| TER-004 A–D | Horizontal grass-to-cliff top/ridge transition | Ridge texture variation pool | Do not stack multiple TER-004 rows or treat letters as directions |
| TER-005 A–D | Cliff-foot transition into lower dirt ground | Foot texture variation pool | A/B/C/D are not compass directions |
| TER-007 A | Outer-left corner | Fixed authored orientation | Do not flip to create another orientation |
| TER-007 B | Outer-right corner | Fixed authored orientation | Do not flip to create another orientation |
| TER-007 C | Inner-left corner | Fixed authored orientation | Do not flip to create another orientation |
| TER-007 D | Inner-right corner | Fixed authored orientation | Do not flip to create another orientation |

### 3.3 Required composition

The reference source-art arrangement is a five-band visual stack:

1. TER-001 grass plateau above the ridge;
2. one horizontal TER-004 ridge row;
3. TER-003 vertical cliff-face row below the ridge;
4. TER-005 foot row below the face;
5. TER-002 lower dirt ground.

This stack is an art-direction reference, not proof that the five full, opaque 64×64 tiles can simply be drawn on top of each other at one cell origin. The renderer must establish the correct 2× logical footprint, integer anchor, offsets, crop/occlusion rules, and draw order. The final result must not double-draw opaque areas or hide the grass plateau.

TER-004 arrangement audit supports the directional composition \`VMA-GRASS-003 above → TER-004 middle → TER-003 V4 below\`. The audit also warns against adjacent identical TER-004 variants because they produce visible 64-pixel stamp repetition. Use deterministic non-adjacent variant selection for long straight ridges.

TER-003 variants are texture choices. Where the same-column TER-004/TER-003 pairing is used, test the documented matching-variant pair first; cross-variant joins must be visually inspected rather than assumed to have exact pixel continuity.

TER-005 is designed to continue the lower cliff strata and meet TER-002 at its bottom edge. Its letters are not direction identifiers.

### 3.4 TER-007 orientation and connection rules

Use the package's authored orientation mapping:

- A = outer-left;
- B = outer-right;
- C = inner-left;
- D = inner-right.

The documented connections to verify are:

- A right edge → B left edge (two-tile headland connection);
- C right edge → D left edge (two-tile alcove connection);
- C bottom → B top (left-turn connection);
- D bottom → A top (right-turn connection).

Do not mirror A/B or C/D. Do not vertically stack a TER-007 tile against itself. Do not require every full edge to have zero RGB delta: the seam diagnostic describes band alignment and natural texture compatibility, not universal edge identity.

### 3.5 Cliff collision and traversal contract

- The cliff boundary, not the sprite rectangle, is the authoritative movement barrier.
- A unit may move along a walkable plateau without being blocked by the decorative TER-004/TER-003/TER-005 artwork.
- A unit may move on the lower TER-002 dirt surface if its ground/collision rules allow it.
- Crossing the cliff boundary must be blocked unless a separately authored ramp, stair, bridge, or traversal link exists.
- The visible cliff face and foot do not create extra walkable ground cells.
- Selection, painting, erasing, collision visualization, and pathfinding must agree on the same boundary.
- Hiding visual overlays must not remove collision; hiding collision debug must not change visual rendering.

## 4. Cliff overlay acceptance tests

All tests below are required before runtime integration. Unit tests should exercise pure resolvers/plans; renderer tests should compare deterministic golden captures; editor tests should cover user interaction and persistence.

| ID | Test | Acceptance criteria |
|---|---|---|
| CLF-001 | Ground/overlay separation | Ground render plan remains ground-only; cliff plan is a separate typed output. No cliff asset enters the ordinary dirt/grass ground binding map. |
| CLF-002 | Feature source | Every overlay placement traces to an explicit cliff feature/boundary. No placement is inferred from opaque artwork or a generic mixed-terrain junction alone. |
| CLF-003 | Ridge composition | TER-004 forms one horizontal ridge row between upper grass and the cliff face. No duplicate vertical stacking. |
| CLF-004 | Face texture pool | TER-003 A–D are selectable as texture variants; variant letters never become cardinal orientation. |
| CLF-005 | Foot composition | TER-005 joins the lower cliff face to TER-002. Verify the lower edge and avoid a one-cell gap or double opaque band. |
| CLF-006 | No adjacent ridge duplicates | Deterministic TER-004 selection has no adjacent identical variant on a ridge of at least 8 tiles; all four variants are eligible where the run is long enough. |
| CLF-007 | Stable variation | Same seed/map/coordinates yield identical choices after rerender, reload, undo/redo, and app restart. |
| CLF-008 | Outer-left corner | TER-007-A appears only for the outer-left topology and preserves its original orientation. |
| CLF-009 | Outer-right corner | TER-007-B appears only for the outer-right topology and preserves its original orientation. |
| CLF-010 | Inner-left corner | TER-007-C appears only for the inner-left topology and preserves its original orientation. |
| CLF-011 | Inner-right corner | TER-007-D appears only for the inner-right topology and preserves its original orientation. |
| CLF-012 | Corner connectivity | All four documented TER-007 connection pairs meet their band/geometry requirements without mirroring or vertical self-stacking. |
| CLF-013 | Overhang and z-order | No holes, opaque double-draw seams, grass-cap loss, foot clipping, or object occlusion regression at 1×, 2×, and 4× nearest-neighbor inspection. |
| CLF-014 | Collision independence | Sprite visibility/selection does not change collision; cliff crossing is blocked while movement along valid upper/lower surfaces remains possible. |
| CLF-015 | Collision boundary edit | Adding, moving, or deleting a cliff feature updates its boundary atomically and undo/redo restores the prior state. |
| CLF-016 | Save/load | Save/load preserves the authored cliff feature/boundary (if persisted) and reconstructs identical overlay placements. Derived overlays are not duplicated in serialized ground cells. |
| CLF-017 | Scale/filter | Source 64×64 art maps to the 32×32 logical grid with nearest-neighbor only; all sprite origins remain integer-aligned. |
| CLF-018 | Missing/unapproved source | Missing, unapproved, or license-unregistered binding produces safe fallback/diagnostic and never renders the candidate asset. |

### 4.1 Required cliff golden fixtures

- Straight ridge of 8 tiles with all TER-004 variants represented and no adjacent duplicates.
- Mixed TER-003 face run beneath the ridge.
- TER-005 foot run joining a lower TER-002 dirt region.
- Outer headland using A→B.
- Inner alcove using C→D.
- Both vertical corner connections C→B and D→A.
- T-junction/cross-junction and map-edge termination.
- Upper/lower walkability debug captures.
- 1×, 2×, and 4× nearest-neighbor captures.

A fixture passes only when image output, overlay plan, and collision/pathfinding assertions all agree.

## 5. Snow terrain contract — TER-006

### 5.1 Semantic and binding model

- Add \`snow\` as a distinct semantic terrain key only through an end-to-end schema/runtime change.
- Keep \`ice\`/frozen water and water-depth bands separate. TER-006 is ordinary snow ground, not frozen water.
- Update every relevant contract surface together: terrain key type/allow-list, tile-ID mapping, fallback, terrain validation, rule/transition catalog, asset binding loader, palette/brush UI, map serialization/versioning, render plan, and tests.
- Start with an approved base binding at neighbor mask 255. Add transition masks only after their exact source assets, provenance, license, approval, and seam behavior are verified.
- A partial or missing binding must use the safe canonical fallback and report diagnostics; never invent a mask binding.
- Do not alter the water-depth gradient or map snow to a water terrain to reuse existing water rendering.

### 5.2 TER-006 variant groups

| Variant | Family | Intended use |
|---|---|---|
| A | Normal | Broad wind-sculpted snowfield |
| B | Normal | Complementary broad snowfield drift phase |
| C | Compact | Dense 2–4 px facets for narrow paths/compact zones |
| D | Compact | Complementary compact snowpack phase |

Normal/Compact is a style family within the \`snow\` semantic, not a different walkability class or a new terrain semantic. If a map needs to preserve the selected family, persist an explicit, versioned style attribute or region/brush setting; do not encode it by changing the semantic terrain key.

Variant choice must be deterministic. Avoid adjacent identical variants within a family on long runs. Do not silently interleave Normal and Compact families across one continuous region: their seam diagnostics show a visible texture-frequency shift. Until dedicated transition artwork is approved, either keep style regions homogeneous or show an explicit editor warning at a family boundary.

### 5.3 Snow source constraints

- Native tile: 64×64 RGBA, logical cell 32×32, nearest-neighbor only.
- Winter palette: exactly eight source colors S0–S7 per production tile.
- Alpha: fully opaque.
- Each tile self-wraps exactly on all four edges.
- A/C corners use S4 (#D8E4F0); B/D corners use S5 (#E7F0F8). Do not claim all four variants share one universal corner color.
- Cross-variant joins are compatible with caveats, not exact pixel continuity. Normal↔Compact joins have a noticeable texture-frequency change; no dedicated transition tiles are included.
- License status is UNKNOWN. Owner approval is recorded separately in the staging addendum, but that does not satisfy license registration or runtime binding requirements.

### 5.4 Snow movement and collision contract

Snow is a ground semantic. Rendering TER-006 must not silently change collision, movement cost, friction, speed, or environmental effects. Those are separate gameplay rules and must be specified/tested independently. The first rendering milestone should preserve the existing ground collision behavior for the corresponding cell unless a separately approved gameplay specification changes it.

## 6. Snow acceptance tests

| ID | Test | Acceptance criteria |
|---|---|---|
| SNW-001 | Semantic key | \`snow\` is accepted by the terrain engine and validation; ice/frozen water remains a separate semantic. |
| SNW-002 | Fallback | Missing snow binding renders the documented safe fallback and never crashes the editor. |
| SNW-003 | Approved base binding | Mask-255 binding is accepted only when candidate, asset, and license requirements all pass. |
| SNW-004 | Reject incomplete approval | Pending candidate, unapproved asset, missing license registry ID, invalid path, or invalid mask is rejected with diagnostics. |
| SNW-005 | Normal family | A/B resolve only as Normal snow variants and produce deterministic non-repeating long runs. |
| SNW-006 | Compact family | C/D resolve only as Compact snow variants and produce deterministic non-repeating long runs. |
| SNW-007 | Style persistence | Explicit Normal/Compact style survives save/load, undo/redo, and renderer rebuild if style is user-authored. |
| SNW-008 | No silent family mixing | A Normal↔Compact boundary is either explicitly authored with an approved transition or surfaced as a validation warning. |
| SNW-009 | Self-wrap | Each of A/B/C/D preserves its documented exact horizontal and vertical self-wrap. |
| SNW-010 | Cross-variant caveat | Cross-variant seams are evaluated against source diagnostics; non-identical A/B/C/D edges are not falsely marked exact. |
| SNW-011 | Palette integrity | Production source tiles retain exactly eight winter palette colors and opaque alpha; renderer introduces no new colors via filtering. |
| SNW-012 | Logical scale | 64×64 source art renders at 2× pixel density for a 32×32 logical cell, nearest-neighbor only. |
| SNW-013 | Collision independence | Snow rendering does not change movement/collision unless a separate gameplay rule explicitly requires it. |
| SNW-014 | Water/ice separation | Snow does not enter water depth bands, water-neighbor masks, or frozen-water rules. |
| SNW-015 | Map-edge and mixed-terrain validation | Snow at map boundaries and beside grass/dirt/water follows only registered transition rules; otherwise safe fallback/diagnostic is used. |
| SNW-016 | Serialization compatibility | Old maps without snow remain loadable; new maps with snow preserve semantic key/style and use a versioned migration if needed. |
| SNW-017 | Determinism | Same seed, cell, and style produce the same variant after reload and rerender. |
| SNW-018 | License gate | Runtime binding remains disabled until the exact source provenance and license are verified and registered. |

### 6.1 Required snow golden fixtures

- 8×8 Normal-only field with A/B variation.
- 8×8 Compact-only field with C/D variation.
- Single-tile and 2×2 self-wrap tests for A, B, C, and D.
- Explicit Normal↔Compact boundary warning case.
- Snow adjacent to grass, dirt, and water with no unregistered transition.
- Map-edge snow region.
- Save/load + undo/redo replay.
- 1×, 2×, and 4× nearest-neighbor captures.

## 7. Test execution and release gates

### Gate A — Contract review
- Test cases and map-data ownership reviewed.
- Overlay source/feature representation agreed.
- Snow style persistence decision agreed.
- No asset integration yet.

### Gate B — Pure unit tests
- Deterministic overlay resolver.
- TER-007 orientation/connectivity resolver.
- Snow semantic validation and style resolver.
- Binding approval/rejection.
- Save migration and deterministic replay.

### Gate C — Renderer tests
- Golden image captures at 1×/2×/4×.
- Pixel-level checks for crop, z-order, offsets, seams, and nearest-neighbor.
- No changes to MapDocument semantics from render-only operations.

### Gate D — Editor and gameplay tests
- Brush/place/select/delete interactions.
- Collision and pathfinding boundary checks.
- Undo/redo and save/load.
- No regression in existing grass/dirt/water behavior.

### Gate E — Owner review and integration authorization
- Exact source hashes and license/attribution evidence verified.
- All applicable asset governance statuses approved.
- Required tests pass in the intended World Builder branch.
- Owner explicitly authorizes integration.

## 8. Current execution status

| Area | Status |
|---|---|
| Offline source PNG manifest verification | PASS (37 manifest-listed PNGs) |
| Offline reference fixtures | PASS (6 PNGs decoded and dimension-checked) |
| Representative overlay source alpha scan | PASS (13 tiles; all fully opaque; no alpha cutouts) |
| Cliff overlay crop/anchor/z-order renderer test | BLOCKED — renderer/placement contract not implemented |
| Cliff overlay plan in engine | NOT IMPLEMENTED |
| Cliff overlay renderer | NOT IMPLEMENTED |
| TER-007 orientation resolver | NOT IMPLEMENTED |
| Snow semantic key end-to-end | NOT IMPLEMENTED |
| Snow runtime binding | BLOCKED — license UNKNOWN; not integrated |
| Pixi/browser runtime tests | NOT RUN |
| Collision/pathfinding tests | NOT RUN |
| Save/load and undo/redo tests | NOT RUN |
| World-of-vendrith modifications | NONE |
| Supabase modifications | NONE |
| Commit/push/PR/merge/deployment | NONE |

**Acceptance decision:** This contract is ready for technical review as a test specification. Source-art opacity inspection confirms that the representative cliff tiles cannot be composited by relying on alpha cutouts; crop/occlusion and placement must be explicit and renderer-tested. The renderer test remains blocked until its feature/anchor/crop/draw-order contract is agreed. This is not an implementation approval and not permission to integrate candidate assets.



## 8. Approved cliff geometry model — pure contract tests

These tests validate the approved logical model only. They do not imply that the runtime feature sidecar, editor UI, renderer, or persistence migration exists.

| ID | Scenario | Required result |
|---|---|---|
| CGM-001 | Valid 1×1 and multi-cell footprint | Accept integer, in-bounds cells with unique ownership |
| CGM-002 | Overlapping feature footprints | Reject overlap; do not choose an implicit winner |
| CGM-003 | Directed top edge | Accept east→west edge when the footprint is south/high side |
| CGM-004 | Directed right edge | Accept south→north edge only when the footprint is west/high side |
| CGM-005 | Directed bottom edge | Accept west→east edge when the footprint is north/high side |
| CGM-006 | Directed left edge | Accept north→south edge when the footprint is east/high side |
| CGM-007 | Reversed segment | Reject when the footprint is on the right side of the directed edge |
| CGM-008 | Segment length and orientation | Reject zero-length, diagonal, or longer-than-one-cell edges |
| CGM-009 | Interior segment | Reject a segment that does not lie on the footprint perimeter |
| CGM-010 | Boundary coverage | Reject missing, duplicate, or multiply-owned footprint perimeter edges |
| CGM-011 | Elevation drop | Accept only when feature elevation is strictly greater than low-side elevation |
| CGM-012 | Equal elevation | Keep the perimeter segment but classify it as non-cliff adjacency; emit no cliff placement |
| CGM-013 | Higher/lower adjacent features | Map-wide boundary graph records the shared edge once; higher feature is sole owner |
| CGM-014 | Invalid IDs | Reject duplicate or empty feature/segment IDs |
| CGM-015 | Out-of-bounds geometry | Reject cells and vertices outside map bounds |
| CGM-016 | Disconnected/open topology | Reject open or ambiguous chains; allow only explicitly valid closed loops in phase 1 |
| CGM-017 | Stable identity after movement | Preserve persisted feature/segment IDs when an edit moves surviving geometry |
| CGM-018 | Deterministic derived placements | Same feature IDs, segment IDs, geometry, and role produce the same derived placement IDs |
| CGM-019 | Map capability | Accept Region/Playable only; reject World Map cliff authoring in phase 1 |
| CGM-020 | Ground/collision separation | Geometry validation does not mutate ground cells or create collision |
| CGM-021 | TER-007 topology mapping | Select A/B/C/D from outer/inner left/right topology; never mirror/rotate to synthesize a role |
| CGM-022 | Round-trip contract | Serialize/parse preserves directed endpoints, IDs, footprint membership, and elevation relationships |

### 8.1 Required pure fixtures

- Single-cell footprint with all four directed perimeter edges and explicit lower-side elevation.
- 3×2 rectangular footprint with a continuous closed boundary loop.
- L-shaped footprint exercising inner and outer turns.
- Two adjacent unequal-height features, verifying higher-feature ownership.
- Two adjacent equal-height regions, verifying no cliff boundary.
- Deliberately reversed edge, missing edge, duplicate edge, interior edge, diagonal edge, and out-of-bounds edge rejection cases.
- Map-edge footprint and resize/crop boundary cases.
- Stable-ID edit fixture where a surviving segment changes coordinates without losing its persisted identity.

**Execution status:** NOT RUN — these are acceptance contracts for a future pure validator. No implementation was added by this documentation update.


### 8.2 Technical fixture execution — 2026-11-23

A standalone logical-geometry harness was added and executed: `fixtures/verify-cliff-geometry-contract.mjs`. Five valid fixtures (single cell, 3×2 rectangle, L-shape, equal elevation, and map-edge footprint), four directed-orientation probes, and two negative probes passed. Machine-readable results are in `fixtures/cliff-geometry-contract-verification.json`; inputs are in `fixtures/cliff-geometry-contract-fixtures.json`.

**Important scope distinction:** this does not mark CGM-001 through CGM-022 as fully executed against production code. The harness is an isolated test aid only. Map-wide shared-boundary ownership is now owner-approved and exercised by the additional cases below. Runtime, renderer, persistence, and MapDocument v1 migration remain NOT RUN.


### 8.3 Map-wide shared-boundary ownership — owner-approved and executed

Map-wide boundary ownership is the approved rule. The sidecar owns one global boundary-segment collection; each geometric edge is recorded exactly once. Unequal-height shared edges belong only to the higher feature. Equal-height shared edges have one deterministic lexical owner and emit no cliff art.

Executed cases in `fixtures/verify-cliff-geometry-contract.mjs`:
- High west / low east: one shared edge, one cliff edge owned by high-west.
- Low west / high east: one shared edge, one cliff edge owned by high-east.
- Equal-height pair: one shared edge, zero cliff edges.
- Three-feature junction: one high center plus three lower neighbors; three shared edges, all owned by the high center, no duplicates.

All four cases PASS. These are isolated logical-contract tests, not editor/runtime tests.


| ID | Scenario | Required result |
|---|---|---|
| CGM-023 | High feature west of low feature | One shared map edge; high-west is sole owner; one cliff emission |
| CGM-024 | High feature east of low feature | One shared map edge; high-east is sole owner; one cliff emission |
| CGM-025 | Equal-height adjacent features | One shared map edge with deterministic lexical owner; no cliff emission |
| CGM-026 | Three-feature junction | Three shared edges; each owned once by the high center; no duplicate cliff edge |


| ID | Scenario | Required result |
|---|---|---|
| CGM-027 | Four-way junction with four distinct features | Four unique shared side edges; each unequal-height edge owned once by its higher feature; no diagonal/vertex edge duplication |
| CGM-028 | Two high features touch at one corner only | Zero shared boundary edges; vertex-only contact is not edge adjacency |
| CGM-029 | Convex outer and concave inner perimeter turns | Topology fixture retains the expected 4 convex turns and 1 concave turn for the L-shaped footprint |
| CGM-030 | TER-007 role lookup and source integrity | Outer-left=A, outer-right=B, inner-left=C, inner-right=D; all four exact source PNG hashes match the package manifest; no mirror/rotation fallback |

### 8.4 Complex junction and TER-007 contract execution — 2026-11-23

The isolated harness now also executes a four-feature four-way junction (four shared edges, four cliff edges), diagonal-only high-feature corner contact (zero shared edges), and convex/concave turn fixture (4 convex, 1 concave turn). TER-007 role lookup is checked against the fixed mapping A/B/C/D and the four native source PNG SHA-256 values are verified against `TER-007/SHA256SUMS.txt`. All added checks PASS.

**Scope:** this does not test a runtime topology-to-sprite resolver, pixel-level joins, crop/anchor/overhang, or rendering. The four-way junction checks geometric side adjacency and ownership only.


| ID | Scenario | Required result |
|---|---|---|
| CGM-031 | TER-007 outer headland join | A-right connects to B-left; use exact authored A/B; package seam report mean RGB delta 2.43 |
| CGM-032 | TER-007 inner alcove join | C-right connects to D-left; exact authored C/D; reported mean RGB delta 3.16 |
| CGM-033 | TER-007 inner-to-outer vertical joins | C-bottom connects to B-top (10.90); D-bottom connects to A-top (12.02); no vertical self-stacking |
| CGM-034 | TER-007 corners to TER-004 ridge | Four documented corner/ridge side joins use the expected left/right edges; reported mean RGB deltas 4.06–4.70 |
| CGM-035 | TER-004 ridge to TER-003 face | Validate complete 4×4 variant-pair evidence matrix; reported mean RGB deltas 0.00–13.56 |
| CGM-036 | Full grass/ridge/face/foot/dirt stack | Preserve order VMA-GRASS-003 → TER-004 → TER-003 → TER-005 → TER-002; all 16 face-to-foot pairs pass VMA-SEAM-01 numeric gates; composed-map visual QA remains required |
| CGM-037 | TER-004 vertical self-stack negative | Reject direct TER-004-on-TER-004 vertical stacking; source diagnostic reports 37.82–40.84 mean RGB boundary step |
| CGM-038 | Overlay source integrity | TER-003/004/005/007 PNG files match their respective SHA-256 manifests |
| CGM-039 | TER-003 face to TER-005 foot edge measurement | Decode native 64×64 RGBA tiles; compare face bottom row to foot top row for all 16 A–D pairs; record metrics and enforce VMA-SEAM-01 (mean RGB ≤14.76, alpha delta = 0) for all 16 A–D pairings |

### 8.5 Corner-to-ridge and cliff-stack contract execution — 2026-11-23

The fixture harness checks the four TER-007 authored corner joins and four TER-007-to-TER-004 ridge joins against the package's existing seam-diagnostic records. It also checks the full 4×4 TER-004-to-TER-003 face matrix, stack order, the known-invalid vertical TER-004 self-stack, and PNG manifest hashes for TER-003/004/005/007. These checks pass as a source-document/contract reconciliation.

**Important evidence boundary (updated):** TER-003-to-TER-005 edge pixels are now independently decoded and measured by `fixtures/verify-ter003-ter005-edge.py`; all 16 A–D pairs have numeric RGB/luminance/alpha metrics in `fixtures/ter003-ter005-edge-verification.json`. Mean RGB delta range is 5.9583–12.9740. The owner has now set VMA-SEAM-01: mean RGB delta ≤14.76 (anchored to the VMA-GRASS-003 native vertical self-tiling baseline) and alpha delta = 0. All 16 A–D combinations are allowed and pass these numeric gates. Composed-map visual QA remains required.


### 8.6 Direct face-to-foot pixel measurement — 2026-11-23

CGM-039 was executed against the native TER-003 and TER-005 PNGs. The verifier compares TER-003 bottom scanline `y=63` to TER-005 top scanline `y=0` for matching x positions, using a standard-library PNG decoder. All 16 combinations (A–D × A–D) were measured. Mean RGB delta spans 5.9583–12.9740; maximum channel delta is 72; alpha delta is zero for all pairs.

Result after owner policy: `PASS_ALL_16_NUMERIC_EDGE_GATES` under VMA-SEAM-01. This is a numeric pixel-edge pass only; visual review of the assembled cliff composition remains a separate required gate.


### 8.7 Owner-set seam policy VMA-SEAM-01

- Mean RGB delta: **≤14.76**. Basis: VMA-GRASS-003 native vertical self-tiling baseline.
- Alpha delta: **exactly 0**.
- Allowed pairs: all 16 combinations TER-003 A–D × TER-005 A–D. A–D denote texture variants, not directions.
- Maximum individual channel delta: diagnostic only; local natural texture variation is not an independent hard failure.
- Numeric pass does not replace visual inspection of the composed cliff stack or renderer QA.
