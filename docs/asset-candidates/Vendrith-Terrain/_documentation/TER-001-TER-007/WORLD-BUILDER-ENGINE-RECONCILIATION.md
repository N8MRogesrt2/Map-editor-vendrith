# TER-001–TER-007 ↔ Vendrith World Builder Engine Reconciliation

**Date:** 2026-11-23  
**Target working tree:** `Map-editor-vendrith`, branch `main`  
**Reference:** `World-of-vendrith`, branch `feat/vendrith-ecc-v1`  
**Method:** GitHub source inspection; local candidate archive inspection; no writes to reference repository  
**Status:** STATIC CONTRACT RECONCILIATION COMPLETE — ENGINE EXECUTION NOT PERFORMED

## 1. Executive decision

The reference repository contains an implemented terrain engine, validation, asset-binding loader, renderer planning, autotile logic, and tests. The earlier archive audit statement that the repository had no map schema/terrain engine is true only of the separate `Map-editor-vendrith` working repository, not of the authoritative `World-of-vendrith` reference. This report supersedes that overly broad wording.

The candidate archive can be reconciled to the engine at the semantic level for the two ground families already represented by the engine: grass and dirt. The engine does not currently expose cliff-face, cliff-top, cliff-foot, corner-transition, or snow as supported terrain keys in its runtime binding loader. Those packages must remain visual candidates until a deliberate layer/semantic mapping and approved bindings exist.

**No TER asset was copied into runtime and no source-repository change was made.**

## 2. Authoritative engine contracts inspected

Reference branch: `feat/vendrith-ecc-v1`.

Implementation files:
- `apps/map-editor/editor/map-document.ts`
- `apps/map-editor/editor/grid.ts`
- `apps/map-editor/editor/terrain-engine.ts`
- `apps/map-editor/editor/terrain-validation.ts`
- `apps/map-editor/editor/terrain-resolver.ts`
- `apps/map-editor/editor/terrain-asset-binding.ts`
- `apps/map-editor/editor/terrain-asset-binding-loader.ts`
- `apps/map-editor/editor/terrain-autotile-apply.ts`
- `apps/map-editor/editor/terrain-renderer.ts`
- `apps/map-editor/editor/terrain-transition-registry.ts`
- `apps/map-editor/editor/terrain-junction.ts`
- `apps/map-editor/editor/terrain-junction-resolver.ts`

Existing tests inspected:
- `apps/map-editor/editor/terrain-engine.test.ts`
- `apps/map-editor/editor/terrain-validation.test.ts`
- `apps/map-editor/editor/terrain-transition-registry.test.ts`
- `apps/map-editor/editor/terrain-asset-region.test.ts`
- `apps/map-editor/tests/terrain-asset-binding.test.ts`
- `apps/map-editor/tests/map-document-grid.test.ts`

### 2.1 Grid and document
- Default World: 128 × 128 cells; default tile size: 32 × 32 px.
- Supported square sizes in the document factory: 32, 64, 128.
- Cell index: `y * width + x`.
- Roles: `world`, `region`, `playable`; playable spaces distinguish exterior/interior.
- Hierarchy contract: World → Region → Playable Exterior → Playable Interior.

### 2.2 Semantic terrain and masks
- Engine semantic vocabulary is broader than the runtime binding whitelist.
- Eight-neighbor mask bits: N=1, E=2, S=4, W=8, NE=16, SE=32, SW=64, NW=128.
- Paint updates the edited cell and in-bounds 8-neighbor perimeter.
- Render variants are derived from logical map data; they are not semantic cell IDs.

### 2.3 Current transition and binding contract
- Verified transition registry explicitly lists grass → water and grass → dirt.
- Validation treats the water-depth family specially; this does not authorize arbitrary mixed land transitions.
- Runtime binding loader whitelist: `grass`, `sand`, `dirt`, `pavement`, `water`, `deepwater`.
- A row must have an allowed terrain key, integer mask 0–255, non-empty asset ID, `candidate_status=approved`, `asset_status=approved`, a license registry ID, and a valid concrete `tile_region`.
- Base mask 255 is accepted as a base tile; other masks require `autotile_capable=true`.
- `VERIFIED_TERRAIN_ASSET_BINDINGS` is intentionally empty in source; verified bindings load from Supabase at runtime. Do not invent asset IDs or infer a runtime binding from a local PNG.
- Resolver uses exact mask first, then mask 255 as a safe visual fallback. Fallback is not proof of a transition-specific art binding.

## 3. Candidate-by-candidate reconciliation

| TER | Asset role | Engine mapping | Finding | Gate |
|---|---|---|---|---|
| TER-001 | Walkable grass base | Semantic `grass`, base mask 255 | Compatible with supported key. Local audit confirms existing runtime grass PNG is byte-identical to staged TER-001 grass base. That does not prove current Supabase binding metadata. | **Semantic fit: YES. Binding: UNVERIFIED.** |
| TER-002 | Walkable dirt base V2 | Semantic `dirt`, base mask 255; grass↔dirt pair is registered | Compatible with supported key and registered semantic pair. Candidate owner approval and license status remain separate gates. | **Semantic fit: YES. Binding: UNVERIFIED.** |
| TER-003 | Dirt cliff face A–D | No dedicated cliff-face terrain key in binding whitelist | Must not be registered as `dirt` ground: that would conflate vertical cliff face with walkable dirt ground. Possible future visual/overlay layer mapping needs a separate contract. | **Visual-only candidate; runtime semantic mapping BLOCKED.** |
| TER-004 | Grass edge / cliff-top transition A–D | No dedicated cliff-top key or orientation mapping | Not equivalent to a grass base tile. Existing pixel match at the top row is only image evidence. Must define how the edge is rendered (transition mask vs overlay/layer) and map A–D to directions. | **Visual-only candidate; binding BLOCKED.** |
| TER-005 | Dirt cliff-foot transition A–D | No dedicated cliff-foot key or transition definition | Package connects conceptually to TER-002 ground and TER-003 face, but the engine registry has no cliff-foot semantic pair. Do not encode as generic grass↔dirt transition. | **Visual-only candidate; semantic rule BLOCKED.** |
| TER-006 | Snow terrain Normal A/B, Compact C/D | `snow` is absent from runtime binding whitelist | Owner-approved, but cannot load as a runtime terrain key under current loader. Requires product decision, semantic-key addition, validation/renderer behavior, binding governance and license evidence. Keep Normal and Compact groups distinct. | **Owner-approved candidate; runtime unsupported.** |
| TER-007 | Dirt cliff corner transitions A–D | Renderer has generic junction planning, but no TER-007 binding/orientation map | Generic junction metadata does not identify these art variants or authorize corner rotation/reflection. Need a mapping contract and approved per-mask binding rows. | **Visual-only candidate; binding BLOCKED.** |

## 4. What is testable under current engine contracts

These behaviors are directly represented by source and have corresponding test files:
1. World grid dimensions and layer cell-count invariants (128×128 default; 32/64/128 factory sizes).
2. Eight-way neighbor masks and corner masks.
3. Grass↔dirt registered transition compatibility.
4. Grass↔water transition compatibility and water-family validation.
5. Unregistered non-water land transitions are reported as `unregistered-transition`.
6. Asset-binding loader accepts only fully approved, licensed, region-bounded rows for whitelisted terrain keys.
7. Exact-mask binding precedes base-mask-255 fallback.
8. Water-depth gradient behavior and deterministic terrain variation.

The corresponding source test files were inspected, but were **not executed** in this session. GitHub source-file access is read-only and does not execute Vitest. No workflow was dispatched and no CI status is claimed.

## 5. Candidate-specific test plan

### Supported now (semantic contract)
- **F-GRASS-BASE:** one grass cell with a valid base binding row; test loader acceptance only when real approved metadata is supplied.
- **F-DIRT-BASE:** one dirt cell with a valid base binding row; test grass↔dirt validation in both directions.
- **F-GRASS-DIRT-BOUNDARY:** 3×3 or 5×5 map with grass/dirt neighbors; verify transition validation and recomputation perimeter. The art binding must be verified separately.

### Blocked pending explicit mapping
- **F-CLIFF-FACE:** TER-003 must be modeled as a vertical visual layer/overlay or a newly approved semantic role; never alias to walkable dirt.
- **F-GRASS-CLIFF-TOP:** TER-004 requires orientation/direction contract, layer semantics, and mask/variant mapping.
- **F-DIRT-CLIFF-FOOT:** TER-005 requires explicit relation to TER-002 ground and TER-003 face.
- **F-SNOW:** TER-006 requires an approved `snow` semantic key and updates to validation, renderer, loader, and binding governance.
- **F-CORNER-JUNCTION:** TER-007 requires exact corner orientation/rotation/reflection and mapping to junction types/masks.

## 6. Required metadata before any candidate can become a runtime binding

For each production tile or sprite region, provide:
- canonical asset ID and immutable source path;
- candidate status and asset status both explicitly approved;
- license registry ID backed by provenance evidence;
- source image dimensions and exact `tile_region` crop;
- supported semantic terrain key;
- neighbor mask (0–255) and `autotile_capable` declaration where applicable;
- direction/orientation convention for transition and corner assets;
- explicit distinction between base tile, transition tile, cliff face, overlay, and corner junction.

The archive's owner approval for TER-006 and TER-007 does not substitute for these fields. All seven license statuses remain UNKNOWN in the current audit.

## 7. Test execution and status

| Check | Evidence available | Session result |
|---|---|---|
| Archive hashes and package custody | Previous local audit, 9 manifests / 135 entries | PASS (previously verified) |
| Offline PNG directional edge comparisons | FINAL-ARCHIVE-AUDIT.md §7 | PARTIAL PASS (previously measured) |
| World Builder source contract review | Reference branch implementation and tests listed above | PASS (static inspection) |
| World Builder Vitest execution | Requires executing repository CI/workspace | NOT RUN |
| Runtime Supabase binding lookup | Requires authorized runtime data access | NOT RUN |
| Actual renderer visual composition | Requires running World Builder environment | NOT RUN |
| Collision/walkability/layer behavior for cliff assets | No candidate mapping contract yet | BLOCKED |

## 8. Corrected audit note

The prior `FINAL-ARCHIVE-AUDIT.md` statement “The repository has no map schema, tile placement rules engine, renderer...” describes the standalone `Map-editor-vendrith` repository only. It must not be read as describing `World-of-vendrith`. The authoritative reference branch contains the terrain engine and tests identified in Section 2. This reconciliation report is the source of truth for the cross-repository comparison.

## 9. Safety and change boundary

- Read-only inspection of `World-of-vendrith`; no source file or branch changed.
- No Supabase read/write or runtime binding lookup performed.
- No production/runtime asset changed.
- Candidate archive preserved.
- No commit, push, PR, merge, branch switch, or deployment.


## 9. Existing World Builder binding baseline — repository evidence

A second source review was completed against branch `feat/vendrith-ecc-v1`, including:
- `assets/_documentation/LPC_TERRAIN_RUNTIME_MAPPING_AUDIT_2026-09-26.md`
- `assets/_documentation/ASSET_LIBRARY_REGISTRY.md`
- `apps/map-editor/editor/supabase-terrain-asset-loader.ts`
- `apps/map-editor/editor/terrain-asset-binding-loader.ts`

### 9.1 What the existing baseline actually proves

The documented live workbench is `public.vandrith_asset_binding_workbench`. The loader reads:
`terrain_key, neighbor_mask, asset_id, candidate_status, asset_status, autotile_capable, license_registry_id, tile_region, tileset_id`.

The runtime accepts only `grass`, `sand`, `dirt`, `pavement`, `water`, and `deepwater`. Each accepted row requires both approval statuses, a license registry ID, a valid mask, and a concrete non-empty tile region. Mask 255 is accepted as a base tile; other masks require `autotile_capable=true`.

The September 26 LPC runtime audit reports five approved base bindings (grass, sand, dirt, pavement, water), zero approved transition bindings, zero LPC rows in `asset_binding_candidates`, and zero LPC rows in the runtime workbench at that audit point. It explicitly says the runtime still uses the five starter assets, not the 59 LPC terrain binaries.

The Asset Library Registry identifies the existing approved starter base assets:
- `tile_grass.png`, registry ID `5786048f-8815-4b7e-8c11-9b0e1e973b1c`, CC0 1.0 Universal.
- `tile_dirt.png`, registry ID `2bbe2076-fea6-4124-a679-7e6114de191c`, CC0 1.0 Universal.

These are not the same source files as the new Vendrith TER-001 and TER-002 candidate PNGs. Therefore the existing approved `grass`/`dirt` rows do **not** establish approval or runtime binding for TER-001/TER-002. The semantic keys are compatible; the candidate identities and approval chain remain separate.

### 9.2 Corrected binding disposition for this TER package

| Candidate | Logical key / role | Existing engine support | Binding disposition |
|---|---|---|---|
| TER-001 Grass Base | `grass`, base mask 255 | Key supported | No TER-specific approved binding evidence; do not reuse starter asset ID |
| TER-002 Dirt Base | `dirt`, base mask 255 | Key supported; grass↔dirt transition family exists | No TER-specific approved binding evidence; do not reuse starter asset ID |
| TER-003 Dirt Cliff Face | Non-walkable face / overlay | No dedicated semantic key | Needs an explicit renderer layer/role contract; never alias to walkable `dirt` |
| TER-004 Grass Cliff Top / Edge | Cliff-top overlay or transition | No dedicated semantic key or orientation binding | Needs explicit mask-vs-overlay decision and A/B/C/D orientation convention |
| TER-005 Dirt Cliff Foot | Cliff-foot overlay / transition | No dedicated semantic key | Needs explicit relationship to TER-002 ground and TER-003 face |
| TER-006 Snow | `snow` semantic family | Not in current loader whitelist | Requires a deliberate engine/schema/validator/loader change before binding |
| TER-007 Dirt Cliff Corners | Junction/corner overlays | Generic junction resolution exists | Needs explicit corner orientation/rotation mapping; no package-specific binding proven |

### 9.3 What remains unverified

This was a repository-document/source review, not a live Supabase query. The earlier audit is a dated snapshot and must not be represented as the current live database state. The exact Non-Production project identifier was not available in the connected context, so no database was queried. No production or hosted database was touched.

Before any TER-specific binding is proposed as approved, the live Non-Production workbench must be read and reconciled against exact TER asset identities, source checksums, license registry records, tile regions, and both approval statuses. The two existing starter asset IDs above must not be substituted for TER package IDs.

### 9.4 Next implementation boundary

No binding rows, IDs, license records, tile regions, or orientation values are fabricated in this report. The safe next engineering artifact is a proposed, non-runtime mapping specification for the overlay assets (TER-003/004/005/007), explicitly marked draft until the World Builder renderer's layer contract and visual composition tests confirm it. TER-006 remains an engine capability request, not a binding candidate.


## 10. Overlay and corner renderer feasibility review

The renderer source was inspected directly:
- `terrain-renderer.ts`
- `terrain-junction.ts`
- `terrain-junction-resolver.ts`
- `terrain-resolver.ts`
- `terrain-engine.ts`

### 10.1 Confirmed current renderer behavior

- `buildTerrainRenderPlan()` only builds a plan for a visible layer whose kind is `ground`.
- Each ground cell resolves one logical terrain variant, an optional approved terrain asset binding, blend metadata, and optional junction metadata.
- `resolveTerrainJunction()` classifies local neighbor composition as edge / dual-corner / triple-corner / quad-corner and returns directions plus terrain priorities.
- The junction resolver does not select a sprite, asset ID, tile region, rotation, or overlay layer.
- The terrain asset resolver resolves only `terrain key + neighbor mask -> approved asset binding`.
- The engine's `terrainCornerMask` is a separate four-corner continuity mask; it is not an asset-orientation registry.

### 10.2 Engineering consequence for TER-003/004/005/007

The current renderer does not yet provide a verified overlay-sprite rendering path. Therefore it would be incorrect to declare these TER assets integrated merely by assigning them a terrain key or by reusing the ground binding table.

A proper follow-up implementation would need an explicit render-plan extension for non-ground terrain overlays, with at least:
1. a declared overlay role (face, top edge, foot, inner corner, outer corner);
2. an explicit owner/anchor cell and layer ordering rule;
3. a deterministic orientation selector driven by the documented neighborhood pattern;
4. a concrete sprite region and source asset identity;
5. clipping/overhang rules and a defined draw origin;
6. visual fixtures covering every supported orientation and corner combination.

This is a proposed requirement list, not an existing engine contract.

### 10.3 Candidate-to-renderer draft mapping (not approved)

| TER | Candidate visual role | Proposed renderer treatment | Missing decision / evidence |
|---|---|---|---|
| TER-003 | Dirt cliff face | Non-ground vertical face overlay attached to a grass/dirt boundary | Anchor cell, layer order, face height, draw origin, collision semantics |
| TER-004 | Grass cliff top / edge | Boundary cap/edge overlay above the cliff face | Whether A-D are cardinal edges or shape variants; orientation convention; overhang |
| TER-005 | Dirt cliff foot | Lower boundary overlay paired with TER-003 | Pairing rules, vertical alignment, overlap and z-order |
| TER-007 | Dirt cliff corner transitions | Corner overlay selected from junction shape + orientation | A-D mapping to inner/outer and rotation/reflection rules |

No rotation/reflection is inferred from filenames or visual labels alone. Existing offline pixel edge measurements remain supporting image evidence only; they do not establish renderer placement or orientation.

### 10.4 Runtime acceptance gate

Do not add these assets to the current `vandrith_asset_binding_workbench` as ordinary `dirt` ground masks. First implement and test the overlay render-plan contract, then add a separately reviewed binding model for overlay roles. Keep walkable ground semantics separate from vertical cliff faces and decorative transition overlays.


## 11. Live Non-Production binding lookup — 2026-11-23

A read-only query was completed against the explicitly named Supabase project **Vendrith Non-Production E2E** (project ref `npvlokuszipgwrdipeoi`, status `ACTIVE_HEALTHY`). No Production project was queried.

Queries:
- Select the runtime workbench columns for `terrain_key IN ('grass','dirt')`.
- Group all workbench rows by `terrain_key`, `candidate_status`, and `asset_status`.

Both queries returned **zero rows**. Therefore:
- Current Non-Production `public.vandrith_asset_binding_workbench` contains no visible rows for TER-001/TER-002 semantic keys.
- No TER-specific `asset_id`, approval statuses, license registry ID, tile region, or tileset ID can be confirmed from the current Non-Production workbench.
- The dated September 26 repository audit's five starter base bindings must not be assumed to exist in this current Non-Production environment.
- TER-001 and TER-002 remain semantically compatible with `grass` and `dirt`, respectively, but are **not runtime-bound** in the queried environment.

This was a read-only lookup only. No migration, insert, update, approval, asset promotion, storage operation, or runtime change was performed.


## 12. Follow-up implementation specification

A separate technical proposal has been created:
`WORLD-BUILDER-IMPLEMENTATION-SPEC-DRAFT.md`

It defines the proposed non-ground overlay architecture for TER-003/004/005/007, the end-to-end snow support touchpoints and test gates for TER-006, the candidate role table, implementation sequence, and explicit blockers. It remains DRAFT and is not an implementation authorization. No World Builder source code or Supabase data was changed.
