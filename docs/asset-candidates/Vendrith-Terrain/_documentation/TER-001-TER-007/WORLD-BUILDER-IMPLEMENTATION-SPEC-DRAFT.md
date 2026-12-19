# Vendrith TER-001–TER-007 — World Builder Implementation Specification

**Status:** DRAFT — NOT IMPLEMENTED — OWNER REVIEW REQUIRED  
**Reference:** `rakarakaa775/World-of-vendrith`, branch `feat/vendrith-ecc-v1`  
**Candidate package:** `Vendrith-Terrain-TER-001-TER-007`  
**Scope:** Technical specification only. No runtime, repository, database, or asset mutation is authorized by this document.

## 1. Non-negotiable implementation boundaries

1. Preserve logical ground terrain separately from non-walkable cliff art.
2. Do not map TER-003/004/005/007 to ordinary `dirt` terrain masks.
3. Do not treat an owner-approved candidate as license-cleared or runtime-approved.
4. Do not add TER bindings until exact source asset identity, checksum, license record, approval states, and tile region are verified.
5. Do not change Production or Non-Production Supabase data as part of implementation.
6. Preserve existing World Builder document compatibility. Any new layer kind or serialized field requires migration/normalization tests.
7. Keep TER-006 out of runtime until `snow` is deliberately supported across the complete terrain pipeline.

## 2. Existing source contracts used

The inspected World Builder source establishes:
- `MapLayerKind = 'ground' | 'objects' | 'collision'`.
- A map document stores semantic tile IDs in layer cells.
- Terrain keys and eight-neighbor masks are defined in `terrain-engine.ts`.
- Ground render plans are built only for visible `ground` layers.
- The ground resolver selects an asset from `terrain key + neighbor mask`.
- Junction resolution classifies edge / dual-corner / triple-corner / quad-corner but does not select overlay sprites or rotations.
- The binding loader has a narrower whitelist than the broader logical terrain vocabulary.
- The Non-Production runtime workbench query on 2026-11-23 returned zero rows for the queried workbench. No TER binding can currently be asserted from that lookup.

These facts are source-review findings, not proof of a deployed runtime build.

## 3. Candidate role contract

| Candidate | Semantic role | Walkable? | Proposed render channel |
|---|---|---:|---|
| TER-001 Grass Base | Grass ground | Yes | Existing ground terrain |
| TER-002 Dirt Base | Dirt ground | Yes | Existing ground terrain |
| TER-003 Dirt Cliff Face | Vertical cliff wall face | No | Terrain overlay |
| TER-004 Grass Cliff Top | Top cap / grass lip above cliff | No as a face; top surface role requires explicit gameplay decision | Terrain overlay |
| TER-005 Dirt Cliff Foot | Lower face/foot transition | No | Terrain overlay |
| TER-006 Snow | Snow ground family | Pending semantic + engine support | Ground terrain, only after full pipeline extension |
| TER-007 Dirt Cliff Corners | Corner transition overlays | No | Terrain overlay |

The walkability column describes the proposed asset role, not an implemented collision rule. The user/gameplay design must decide whether TER-004's top-facing surface is walkable and how that surface maps to collision/navigation.

## 4. Proposed terrain overlay architecture

### 4.1 Document model

Preferred first implementation: add an explicit `terrain-overlay` layer kind rather than overloading `objects` or `ground`.

Proposed type:
```ts
type MapLayerKind = 'ground' | 'terrain-overlay' | 'objects' | 'collision';

type TerrainOverlayRole =
  | 'cliff-face'
  | 'cliff-top'
  | 'cliff-foot'
  | 'cliff-inner-corner'
  | 'cliff-outer-corner';

type TerrainOverlayCell = {
  assetId: string;
  role: TerrainOverlayRole;
  anchorX: number;
  anchorY: number;
  orientation: 'north' | 'east' | 'south' | 'west';
  variant?: string;
};
```

This is a conceptual shape, not an approved final schema. Before implementation, determine whether overlay cells should be stored directly in `MapLayer.cells` or in a separate typed overlay collection. Do not store render-derived variants in semantic ground cells.

### 4.2 Renderer plan

Add a renderer-neutral overlay plan builder, separate from `buildTerrainRenderPlan()`, with output fields:
- stable source cell / anchor;
- overlay role;
- approved asset identity and exact tile region;
- orientation and optional flip/rotation transform;
- draw origin and pixel offset;
- z-order relative to ground, other overlays, and objects;
- clipping/overhang bounds;
- fallback/error state when no approved binding exists.

The renderer must not infer asset orientation from filenames. Orientation must come from a reviewed mapping table and deterministic neighborhood classifier.

### 4.3 Boundary and orientation resolver

Create a pure resolver that consumes the logical ground map and returns overlay placements. It must:
- inspect cardinal and diagonal neighbors;
- distinguish outer corner, inner corner, straight edge, end cap, and junction;
- define deterministic precedence when multiple patterns overlap;
- avoid duplicate placements;
- reject placements outside map bounds;
- produce the same plan for identical map documents;
- never mutate the source `MapDocument`.

Do not directly reuse the existing junction `directions` as a sprite rotation. Those directions identify neighboring foreign terrain, not a complete asset orientation contract.

### 4.4 TER mapping draft

| TER | Proposed use | Mapping still required |
|---|---|---|
| TER-003 | Straight vertical face segment | Confirm tile variant(s), anchor, vertical stacking, exposed-edge direction |
| TER-004 | Upper lip / top edge cap | Confirm A/B/C/D meanings and whether each represents a direction or a distinct shape |
| TER-005 | Lower foot transition | Confirm alignment to TER-003, overlap, and valid termination |
| TER-007 | Inner/outer corner pieces | Confirm A/B/C/D meanings; rotation/reflection matrix; valid combinations with TER-003/004/005 |

No A/B/C/D direction assignment is made in this draft because filenames and offline pixel comparisons do not prove their orientation.

## 5. Snow terrain support — TER-006

### 5.1 Current gap

The current engine's logical terrain vocabulary, fallback map, binding loader whitelist, validation, terrain rule catalog, transition registry, and tests must all be checked and updated consistently. Merely adding `snow` to a type union or inserting a database row would be incomplete.

### 5.2 Required code touchpoints

Implementation review must cover at least:
- `terrain-engine.ts`: add `snow` to `TERRAIN_KEYS`; ensure `terrainFromTileId()` recognizes it; define whether snow is a standalone family or has variants.
- `terrain-resolver.ts`: add a canonical snow fallback tile identifier; preserve exact-binding then safe-base-fallback behavior.
- `terrain-asset-binding.ts` and `terrain-asset-binding-loader.ts`: allow `snow` only after governance and schema support are confirmed; retain mask, status, license, and tile-region validation.
- `terrain-validation.ts`: validate unsupported snow transitions and missing bindings explicitly.
- `terrain-rule-catalog.ts` and `terrain-transition-registry.ts`: define supported snow adjacency and transition rules. Do not assume snow↔grass, snow↔dirt, or snow↔water transitions are supported until designed.
- Renderer and palette/tooling: expose snow only when the map editor can author, preview, save, reload, and render it consistently.
- Serialization and import/export: round-trip snow tile IDs without coercing them to unknown or fallback values.

### 5.3 Snow transition policy

Initial safe release should support only the snow base tile (mask 255) if the approved source provides a valid base tile. Transition masks should remain unavailable until each required neighbor pattern has approved artwork and explicit rules. Do not use a base tile as if it were a seamless transition.

### 5.4 Required snow tests

- `snow` is accepted by the semantic parser and round-trips through document serialization.
- A snow base binding is accepted only with both approval states, license registry ID, valid asset ID, mask 255, and a valid tile region.
- Non-base snow masks are rejected unless explicitly marked autotile-capable and backed by an approved exact binding.
- Unsupported snow transitions produce a validation diagnostic.
- Missing snow binding uses a documented safe fallback and never crashes rendering.
- Existing grass, dirt, water, and deepwater behavior remains unchanged.
- Editor palette, paint, undo/redo, save/reload, and renderer behavior are covered by integration tests.

## 6. Overlay acceptance tests

Before any TER overlay is promoted:
1. Unit-test every supported orientation and corner shape.
2. Test map edges and corners; no out-of-bounds reads or placements.
3. Test duplicate prevention and deterministic placement ordering.
4. Test overlay visibility, opacity, locking, layer ordering, and serialization.
5. Test ground painting adjacent to overlays and ensure stale overlays are recomputed or invalidated.
6. Test that cliff faces do not become walkable merely because they are drawn.
7. Test collision/navigation separately from visual rendering.
8. Render golden fixtures for every approved A/B/C/D orientation and representative multi-cell cliffs.
9. Confirm 32 px map tile behavior and scaling at supported map sizes.
10. Test that missing/unapproved bindings render a safe placeholder/fallback, never an unapproved source asset.

## 7. Proposed implementation sequence

| Step | Work | Exit condition |
|---|---|---|
| 0 | Confirm asset identity, dimensions, A/B/C/D visual meaning, license provenance | Candidate mapping sheet and provenance complete |
| 1 | Approve overlay document model and layer behavior | Schema and migration/compatibility tests approved |
| 2 | Implement pure overlay boundary/orientation resolver | Unit tests pass for all approved patterns |
| 3 | Implement overlay render-plan and renderer integration | Golden visual fixtures pass |
| 4 | Add TER-003/004/005/007 bindings in a separately governed overlay registry | Binding validation passes; no ground-key aliasing |
| 5 | Implement snow semantic support end-to-end | Snow unit, editor, serialization, validation, and render tests pass |
| 6 | Perform QA in isolated development/test environment | All gates pass; owner explicitly approves integration |

## 8. Explicitly out of scope

- No changes to `World-of-vendrith` source code.
- No schema migrations or writes to Supabase.
- No binding inserts, candidate approvals, license approvals, or asset promotions.
- No changes to `assets/terrain` runtime files in the staging repository.
- No commit, push, pull request, merge, deploy, or branch switch.
- No claim of runtime QA completion.

## 9. Current blockers

1. Non-Production workbench returned zero rows for `grass` and `dirt` on 2026-11-23.
2. All seven candidate license statuses remain UNKNOWN.
3. TER-003/004/005/007 orientation and tile-region mapping is not yet authoritatively documented.
4. Current World Builder source has no dedicated terrain-overlay layer kind or overlay sprite render-plan path.
5. TER-006 snow is not in the current binding loader whitelist and has no approved transition policy.
6. World Builder Vitest and renderer integration tests have not been executed in this task.

**Disposition:** This specification is a technical proposal for review. It is not implementation approval, asset approval, license clearance, or runtime integration authorization.
