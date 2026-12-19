# World-of-vendrith ↔ Map Editor Cliff Feature Reconciliation

**Date:** 2026-11-23  
**Scope:** TER-003 / TER-004 / TER-005 / TER-007 cliff geometry architecture  
**Target repository:** `rakarakaa775/World-of-vendrith`  
**Inspected branch:** `feat/vendrith-ecc-v1`  
**Inspected tree:** `8380b90aa1c84b6e68b8f4d2f4f0868dface2e03`  
**Method:** GitHub read-only source inspection; no target repository writes  
**Disposition:** DESIGN BASELINE APPROVED — NO IMPLEMENTATION / NO INTEGRATION

## 1. Executive decision

The previously accepted `cliffFeatures` direction is compatible with World-of-vendrith only if it is treated as a separate, map-scoped, versioned feature sidecar. Do not add it directly to `MapDocument` v1, do not encode it as `terrainSemantics`, and do not model cliff geometry as ordinary decoration objects.

The target repository already uses strict versioned snapshot envelopes and independent sidecars. The next cliff-capable envelope must preserve all existing sidecars atomically. Snapshot v3 cannot simply gain a new field because the current parser has a strict allowed-key set. The next version number is intentionally not selected until the state and persistence adapters are reconciled.

## 2. Source evidence inspected

| Source | Verified contract | Consequence for cliff features |
|---|---|---|
| `apps/map-editor/editor/map-document.ts` | MapDocument v1; layers are ground / objects / collision; cells store `tileId` only | Keep v1 stable; no existing cliff collection |
| `apps/map-editor/editor/map-serialization.ts` | Strict v1 validation | Do not append unknown fields to v1 |
| `apps/map-editor/editor/map-snapshot-v2.ts` | v2 carries terrain semantics; v3 carries terrain semantics + hierarchy provenance; strict envelope parsing | New sidecar requires a new explicit envelope contract and full preservation |
| `apps/map-editor/editor/terrain-semantics.ts` | Sparse coordinate records for land/water gameplay semantics | Not suitable for feature geometry or boundary topology |
| `apps/map-editor/editor/hierarchy-provenance-sidecar.ts` | Independent versioned sidecar with identity, validation, duplicate and bounds checks | Useful pattern only; do not confuse geometry with provenance |
| `apps/map-editor/editor/map-editor-state-v2.ts` | Current adapter refuses v3 rather than discard hierarchy provenance | A cliff-aware adapter must explicitly preserve all sidecars |
| `apps/map-editor/editor/map-editor-state-history-v2.ts` | Immutable combined state history for document + terrain semantics | Cliff features must join the atomic state/history contract |
| `apps/map-editor/editor/game-save-state-v2.ts` and terrain v2 integration contracts | Opt-in adapters exist; active editor/save/recovery paths remain v1 | No persistence claim until every active call site is migrated and verified |
| `apps/map-editor/editor/terrain-engine.ts` | 17 terrain keys; no `snow` key | TER-006 remains outside this change and separately license-gated |
| `apps/map-editor/editor/terrain-junction.ts` / resolver | Classifies ground-cell neighborhoods | Cannot serve as cliff feature topology resolver |
| `apps/map-editor/editor/terrain-renderer.ts` | Produces ground-cell render plans only | Add a separate cliff overlay planner in a future implementation |

## 3. Reconciled target architecture

```text
Versioned Map Snapshot
├── MapDocument v1 (existing, unchanged)
├── terrainSemantics (existing sidecar where present)
├── hierarchyProvenance (existing sidecar where present)
└── cliffFeatures (proposed new, versioned sidecar)

Atomic Editor State / History
├── document
├── existing semantic + provenance sidecars
└── cliffFeatures

Derived Renderer Plans
├── existing ground TerrainRenderPlan
└── new CliffOverlayPlan (renderer-neutral)

Independent gameplay authority
└── collision / navigation (never inferred from overlay pixels)
```

The proposed sidecar should be map-scoped, strictly versioned, and validated against the owning map identity, dimensions, map type/capabilities, and feature topology. It should store logical/grid geometry only. Asset IDs, variants, source rectangles, pixel offsets, crop masks, and draw bands belong to a separately reviewed asset-placement/render contract, not the canonical cliff geometry record.

## 4. Required invariants

1. Legacy MapDocument v1 snapshots remain byte/behavior compatible and acquire no inferred cliff features.
2. A cliff-aware snapshot parser either accepts the complete document + all supported sidecars or rejects the snapshot atomically.
3. Unknown sidecar versions, duplicate feature IDs, invalid geometry, out-of-bounds references, and invalid topology fail closed.
4. Cliff feature edits, resize/crop, undo/redo, save/load, recovery, and conflict resolution operate on one atomic state revision.
5. Feature identity remains stable across deterministic rebuilds and ordinary non-geometry edits.
6. Adjacent features have deterministic boundary ownership; no duplicate overlay segment is emitted.
7. Ground material, terrain gameplay semantics, collision, and cliff visuals remain independent sources of authority.
8. The renderer derives an overlay plan from validated feature data; render output is disposable and rebuildable.
9. Map type and capability rules must be explicit; do not assume world, region, and playable maps all expose collision editing.
10. TER-006 snow is not activated by this architecture reconciliation. Its license status remains an independent gate.

## 5. Implementation gates — not authorized by this audit

- **Gate A — Model contract verification:** exercise the approved footprint + directed-boundary + elevation contract against pure fixtures; confirm resize behavior, map-boundary coverage, and deterministic ownership. Do not reopen the approved geometry primitive without new evidence and owner review.
- **Gate B — Snapshot contract:** define a new explicit envelope version that preserves terrain semantics and hierarchy provenance; implement strict parser/serializer tests and legacy compatibility.
- **Gate C — Atomic editor state:** extend editor state/history/gesture coalescing to include cliff features; test toolbar and keyboard undo/redo parity.
- **Gate D — Persistence:** trace and migrate Save Slot, autosave, load-latest, crash recovery, conflict-save, and any authoritative RPC boundary; no v1 consumer may receive a new envelope.
- **Gate E — Geometry/render plan:** define topology-to-TER role mapping, placement calibration, clipping, stable variant selection, and renderer golden tests.
- **Gate F — Collision/navigation:** define explicit logical collision behavior separately from sprite placement and test it independently.

Each gate requires actual repository-local tests/typecheck/build evidence before it is marked passed. Repository source inspection alone does not establish runtime behavior or passing tests.

## 6. Scope and safety record

- World-of-vendrith was inspected read-only through GitHub source access.
- No World-of-vendrith files, branches, commits, pull requests, deployments, Supabase schemas, RPCs, or data were modified.
- Only the Map-editor-vendrith local documentation was updated with this reconciliation.
- No implementation, runtime binding, TER asset integration, or production persistence change was performed.

## 7. Final status

**RECONCILIATION:** COMPLETE — DESIGN LEVEL.  
**RECOMMENDED MODEL:** VERSIONED `cliffFeatures` SIDECAR.  
**MAPDOCUMENT V1:** UNCHANGED.  
**NEW SNAPSHOT VERSION:** REQUIRED IN PRINCIPLE; VERSION / SCHEMA NOT YET APPROVED.  
**IMPLEMENTATION:** NOT STARTED.  
**WORLD-OF-VENDRITH INTEGRATION:** NOT AUTHORIZED / NOT PERFORMED.


## 8. Approved cliff feature data model — grid footprint + directed boundary graph

**Owner-approved baseline (2026-11-23):** represent each authored cliff feature as a logical set of footprint cells plus an explicit, directed boundary-segment graph and elevation relationship. Do not start with arbitrary free-form polygons for the first grid-based authoring increment.

### Why this fits the inspected editor

- `MapDocument` is a fixed logical grid (`width`, `height`, `tileSize`) with cell-indexed terrain layers. Current map sizes are 32, 64, and 128.
- Existing terrain paint and junction logic operate on grid cells and their neighborhoods; there is no existing arbitrary polygon authoring or geometry-editing subsystem in the inspected World Builder path.
- TER-007 A/B/C/D has explicit outer/inner corner topology and must not be mirrored. Directed boundary edges preserve this topology without deriving it from texture pixels.
- TER-003 / TER-004 / TER-005 are visual roles attached to cliff boundaries, not independent walkable ground cells.
- A directed graph can represent disconnected cliff runs and connected turns while allowing future explicit support for branches, holes, and multiple boundary loops if those are actually needed.

### Approved conceptual logical model (not yet a persisted schema)

```ts
type GridVertex = { x: number; y: number }; // integer grid-corner coordinates

type CliffBoundarySegment = {
  id: string;                 // stable within the feature
  from: GridVertex;
  to: GridVertex;             // adjacent grid vertex; axis-aligned for v1
  lowSideElevation: number;    // lower-side elevation; high side is derived from direction
};

type CliffFeature = {
  id: string;                 // stable map-scoped identity
  geometryVersion: 1;
  footprintCells: Array<{ x: number; y: number }>;
  elevation: number;
  boundarySegments: CliffBoundarySegment[];
};
```

This remains a design sketch, not a TypeScript implementation or approved persisted payload. The high-side convention is now frozen: every directed edge is oriented with the high-ground footprint on its left in the x-east/y-south grid coordinate system. Each segment also records the lower-side elevation; equal elevation means no cliff art. `footprintCells` identify the high-ground side of the authored feature; they do not automatically alter the `ground` layer or collision. Every perimeter edge must be represented exactly once; each segment must be in bounds, axis-aligned, exactly one logical cell-edge long, and consistent with footprint membership.

### Derived topology and TER roles

1. Validate segment continuity and endpoint degree; do not silently repair gaps or overlaps.
2. Derive straight runs and turn vertices from the directed graph.
3. Classify turns as outer or inner from the high-side / boundary winding relationship; select TER-007 A/B/C/D from the audited orientation table. Never synthesize a missing variant by mirroring or rotating art.
4. Resolve TER-004 ridge placement along approved top-edge runs, TER-003 face placement on the cliff-facing boundary, and TER-005 foot placement as a separate derived edge/transition role.
5. Treat asset placement (source crop, destination offset, scale, clip, draw band, variant seed) as a separate renderer binding layer. None of those pixel values belong in the canonical feature geometry.
6. Collision/navigation remains separately authored and referenced only by stable logical IDs if/when a collision-feature model is approved.

### Known limitations / future extension

- The initial grid-edge model does not yet represent diagonal or curved cliff boundaries, ramps, stairs, variable-height multi-level cliffs, or non-grid terrain meshes.
- Holes and nested boundaries can be represented as additional directed loops, but loop orientation and ownership rules need explicit tests before allowing them.
- `footprintCells` and directed edges must be mutually consistent. A polygon/ring model is outside the approved first increment and may only be reconsidered through a separately justified architecture revision and owner review.
- Phase-one cliff authoring is approved for Region and Playable maps only. World Map remains excluded pending a separate decision. Existing `MAP_CAPABILITIES` still requires explicit capability validation; collision is false for world/region in the inspected source.

### Snapshot and state migration recommendation

- Preserve `MapDocument v1` exactly.
- A new snapshot envelope after v3 is required in principle to add the new sidecar, but do not select or implement its version until the current v3 state-adoption gap is addressed.
- The inspected `adoptMapSnapshotV2` / `parseMapEditorState` adapters reject v3 rather than discard hierarchy provenance. First define a single version-aware editor-state union that preserves all sidecars; then add the cliff sidecar as another member of the same immutable state/history entry.
- Migrate all active entry points together: editor load/adoption, history/gesture coalescing, resize, Save Slot, normal save, autosave, crash recovery, conflict merge, and server persistence validation. Existing v1-only save controllers and merge functions must not receive a v4 envelope as though it were a `MapDocument`.
- Legacy v1 snapshots should receive an explicit empty cliff sidecar only in the new in-memory state adapter; no geometry is inferred or written back unless the owner deliberately saves in the new format.

### Decision status

**GEOMETRY PRIMITIVE:** APPROVED 2026-11-23 — GRID FOOTPRINT + DIRECTED BOUNDARY SEGMENTS + ELEVATION RULES.  
**OWNER APPROVAL:** APPROVED — DESIGN BASELINE ONLY.  
**MAP TYPE SCOPE:** REGION + PLAYABLE FOR PHASE 1; WORLD MAP EXCLUDED PENDING SEPARATE DECISION.  
**SNAPSHOT VERSION:** NOT SELECTED.  
**PERSISTENCE / STATE MIGRATION:** NOT IMPLEMENTED.  
**RENDER / COLLISION IMPLEMENTATION:** NOT STARTED.


## 9. Owner decision recorded — geometry baseline approved

**Decision date:** 2026-11-23  
**Decision:** APPROVED — `footprintCells` + directed `boundarySegments` + explicit `elevationRules`.  
**Scope:** Region and Playable maps for the first increment. World Map remains excluded pending a separate capability/product decision.  
**Implementation authority:** NOT GRANTED.

This decision supersedes the `OWNER APPROVAL: PENDING` statement in section 8. It approves the logical geometry primitive and its elevation relationship, not a persisted schema implementation or a new snapshot envelope.

### 9.1 Frozen geometry semantics

- `footprintCells` is the set of high-ground grid cells owned by one cliff feature.
- `boundarySegments` are directed, axis-aligned, one-cell grid edges between integer grid vertices.
- Grid coordinates use `x` east and `y` south. Each segment is directed so its high-ground footprint is on its left; the high side is derived from direction and footprint membership.
- Each segment carries the lower-side elevation. A cliff is valid only when the feature's high-side elevation is strictly greater than that lower-side elevation.
- Equal-height adjacency does not create a cliff. Map-wide boundary ownership is the approved rule: every shared geometric edge is recorded once with one `ownerFeatureId`; for unequal heights the higher feature is sole owner and the lower feature emits no opposing duplicate. For equal heights, the lexicographically smaller stable feature ID is the deterministic owner and no cliff art is emitted.
- Feature and segment IDs are persisted identities, not coordinate-derived IDs. Derived render-placement IDs may be deterministic from those identities and a visual role.
- The first contract rejects diagonal/curved edges, fractional coordinates/elevations, overlapping footprints, duplicate edges, invalid perimeter edges, open/ambiguous topology, and out-of-bounds geometry.

### 9.2 Normative conceptual payload for schema/test design

```ts
 type CliffFeature = {
   id: string;
   geometryVersion: 1;
   footprintCells: Array<{ x: number; y: number }>;
   elevation: number;
   boundarySegments: Array<{
     id: string;
     from: { x: number; y: number };
     to: { x: number; y: number };
     lowSideElevation: number;
   }>;
 };
```

This is a design contract, not an implementation-ready persisted type. The enclosing sidecar must be map-scoped and versioned, and the future snapshot must preserve terrain semantics and hierarchy provenance atomically. `MapDocument v1` remains unchanged.

### 9.3 Remaining gates

1. Define a version-aware editor-state union that preserves v3 hierarchy provenance before introducing any cliff-aware envelope.
2. Trace and plan migration of active editor adoption, history, resize, Save Slot, autosave, recovery, conflict resolution, and server persistence.
3. Specify map-boundary coverage, feature deletion/resize semantics, and deterministic ownership for all adjacency cases in fixtures.
4. Define Region/Playable capability enforcement and keep World Map excluded.
5. Add pure topology/elevation validator contracts before renderer implementation.
6. Keep asset placement calibration, TER licensing, collision behavior, and runtime binding as separate approvals.

**Final design status:** GEOMETRY PRIMITIVE APPROVED; TECHNICAL SCHEMA / STATE MIGRATION / IMPLEMENTATION / INTEGRATION NOT STARTED.


## Owner decision update — map-wide boundary ownership (2026-11-23)

The owner approved map-wide shared-boundary ownership. The normative sidecar contract places `boundarySegments` at the map level, not inside individual features. Each shared geometric edge is represented once, with `ownerFeatureId` and optional `adjacentFeatureId`. Unequal-height edges belong to the higher feature; equal-height edges use the lexicographically smaller stable feature ID as deterministic owner and emit no cliff art. Pair and three-feature junction fixtures pass in the standalone geometry harness. This is a logical contract decision only, not runtime implementation or repository integration approval.
