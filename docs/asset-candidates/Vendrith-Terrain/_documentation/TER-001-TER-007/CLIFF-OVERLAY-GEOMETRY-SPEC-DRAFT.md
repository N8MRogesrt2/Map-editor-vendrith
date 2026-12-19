# Cliff Overlay Geometry Specification — Draft

**Scope:** TER-003 / TER-004 / TER-005 / TER-007 in Map Editor World Builder  
**Status:** DESIGN BASELINE APPROVED — GRID FOOTPRINT + DIRECTED BOUNDARY SEGMENTS + ELEVATION RULES; IMPLEMENTATION NOT AUTHORIZED  
**Evidence basis:** source-art visual-role audit, 64×64 source-tile alpha scan, existing World Builder implementation reconciliation  
**Runtime status:** NOT IMPLEMENTED — NOT TESTED  
**Integration status:** NOT INTEGRATED

## 1. Purpose and non-goals

Define the geometry contract needed to render cliff art as visual overlays without corrupting logical ground cells, collision, or map serialization. This document deliberately does not invent crop rectangles, pixel offsets, anchor coordinates, or numeric z-index values. Those values remain unresolved until the asset composition and renderer coordinate system are verified against source previews and a renderer harness.

This draft does not authorize runtime bindings, asset publication, commits, pushes, deployment, or integration into World-of-vendrith.

## 2. Confirmed source-art facts

- The representative source tiles inspected are 64×64 RGBA and fully opaque: no transparent or partial-alpha pixels were found in the 13-tile scan.
- TER-003 A–D are cliff-face texture variants, not compass directions.
- TER-004 A–D are horizontal grass-over-cliff ridge variants, not compass directions. Avoid identical adjacent variants on long straight ridges.
- TER-005 A–D are cliff-foot texture/silhouette variants, not compass directions.
- TER-007 A/B are outer-left / outer-right; C/D are inner-left / inner-right. The variants are not safe to synthesize by mirroring.
- Existing map tile size is 32×32 logical pixels. Source art is 64×64; the expected display scale is therefore 2 source pixels per logical pixel, using nearest-neighbor sampling unless the renderer contract explicitly differs.

Opaque pixels mean alpha cannot cut away unwanted regions. A renderer must use explicit source crop, destination clip, occlusion masks, or a purpose-authored cutout asset. Which method is selected is still open.

## 3. Coordinate and scale contract

Use integer logical map coordinates `(cellX, cellY)` and integer source-pixel / destination-pixel rectangles. Do not accumulate fractional offsets across cells.

- Logical cell: 32×32 display pixels.
- Candidate source tile: 64×64 source pixels.
- Default scale hypothesis: 0.5 destination pixels per source pixel (2× source pixels map to 1 logical pixel).
- Sampling: nearest-neighbor; smoothing/interpolation is prohibited for pixel-art assets unless explicitly approved.
- Any placement must be deterministic at supported zoom levels and device pixel ratios.
- World-to-screen camera transforms are downstream of the logical placement plan; they must not change the logical anchor or asset selection.

The 2:1 source-to-logical scale is a candidate mapping derived from dimensions, not proof that every asset should occupy exactly one logical cell. Multi-cell overhang and footprint must be specified per overlay role after visual calibration.

## 4. Proposed overlay placement record

The overlay planner should produce renderer-neutral records. Suggested draft shape:

```ts
 type CliffOverlayPlacement = {
   id: string;                 // deterministic from feature + role + segment
   featureId: string;          // authoritative cliff feature / boundary ID
   role: 'ridge' | 'face' | 'foot' | 'outer-corner' | 'inner-corner';
   assetId: string;            // canonical approved asset ID; never filename inference
   variantId: string;          // exact authored variant, e.g. TER-007-A
   anchorCell: { x: number; y: number };
   anchorPoint: 'TBD';          // named anchor convention, not a guessed pixel
   orientation: 'north' | 'east' | 'south' | 'west' | 'fixed';
   sourceRect: { x: number; y: number; width: number; height: number };
   destinationOffsetPx: { x: number; y: number };
   destinationSizePx: { width: number; height: number };
   clip: 'none' | 'feature-mask' | 'explicit-rect';
   drawBand: 'ground-underlay' | 'cliff-foot' | 'cliff-face' | 'cliff-ridge' | 'objects';
   logicalFootprint: Array<{ x: number; y: number }>;
   collisionFeatureId?: string;
 };
```

This is a discussion schema, not an approved persisted `MapDocument` type. `sourceRect`, offsets, destination size, clip choice, and anchor convention must be populated only from an approved placement table. The planner must not derive them from filenames or alpha bounds.

## 4.1 Accepted geometry-model decision — separate logical cliff features

**Owner direction accepted for this draft:** cliff geometry is represented as an explicit, authoritative logical feature collection (proposed name: `cliffFeatures`) in the map document. It is not inferred from ground-cell labels, sprite pixels, alpha bounds, or TER filenames. This decision establishes the data-model direction only; it does not approve implementation or finalize the serialized schema.

Proposed conceptual responsibilities:

- `ground` remains the authoritative walkable-surface/material grid (for example, TER-001 grass and TER-002 dirt).
- `cliffFeatures` records the logical cliff geometry and stable feature identity independently of ground cells.
- `collision` / navigation remains independently authoritative. A cliff feature may reference a collision feature, but sprite bounds never generate collision implicitly.
- The overlay planner derives TER-003 / TER-004 / TER-005 / TER-007 placements from the explicit cliff feature and its topology, then emits renderer-neutral placement records.
- The renderer consumes the placement plan; it does not mutate the map document or guess geometry from image content.

Proposed conceptual record (illustrative, not an approved TypeScript or persistence contract):

```ts
 type CliffFeature = {
   id: string;                         // stable ID persisted with the map
   geometryVersion: 1;
   footprintCells: Array<{ x: number; y: number }>;
   boundary: Array<{
     from: { x: number; y: number };
     to: { x: number; y: number };
     role: 'top' | 'side' | 'bottom' | 'corner';
   }>;
   faceDepthCells: number;             // logical depth; exact art mapping remains TBD
   collisionFeatureId?: string;        // reference only; no implicit collision creation
 };
```

Constraints for the eventual schema:

1. Feature IDs remain stable across edits, save/load, undo/redo, and deterministic rebuilds.
2. Geometry is grid/logical-coordinate data, not pixel coordinates. Pixel anchors, source rectangles, and render offsets belong to the approved asset-placement table / render plan.
3. Boundary topology must explicitly distinguish outer and inner corners so TER-007 A/B/C/D can be selected without mirroring.
4. Overlapping or adjacent cliff features require deterministic ownership rules; a boundary segment must not be emitted twice.
5. Editing a cliff feature must not rewrite ground material or collision unless a separate, explicit operation requests that change.
6. The persisted document needs schema-versioning and migration behavior before implementation.

**Not decided yet:** whether `footprintCells` plus boundary edges is sufficient, whether a polygon/ring representation is preferable, how height is authored, and how ramps/stairs connect cliff levels. These require reconciliation with the existing map document/editor model before any runtime schema is adopted.

## 4.2 World-of-vendrith architecture reconciliation — read-only source audit

Repository inspected: `rakarakaa775/World-of-vendrith`, branch `feat/vendrith-ecc-v1`, tree `8380b90aa1c84b6e68b8f4d2f4f0868dface2e03`. This was a GitHub read-only inspection; no World-of-vendrith file was changed.

### Verified compatibility facts

- `apps/map-editor/editor/map-document.ts` defines `MapDocument` v1 with `MapLayerKind = 'ground' | 'objects' | 'collision'`; `TileCell` contains only `tileId`. The map document does not currently define a cliff-feature collection or a dedicated terrain-overlay layer.
- `apps/map-editor/editor/map-serialization.ts` strictly validates the v1 document and its layer kinds. Do not add `cliffFeatures` directly to this v1 object or change its meaning in place.
- `apps/map-editor/editor/map-snapshot-v2.ts` has versioned snapshot envelopes: v2 carries `terrainSemantics`; v3 carries both `terrainSemantics` and the independent `hierarchyProvenance` sidecar. The parser rejects unsupported/unknown envelope fields and prevents provenance from being silently lost through a v2 parser.
- `apps/map-editor/editor/terrain-semantics.ts` is a sparse, coordinate-keyed semantic section for per-cell surface / water gameplay data. It is not a suitable container for cliff feature geometry, which is feature/boundary topology rather than a per-cell water/land semantic record.
- `apps/map-editor/editor/hierarchy-provenance-sidecar.ts` demonstrates a separately versioned sidecar pattern, including map identity, strict validation, sparse records, stable unit identity, and rejection of duplicates/out-of-bounds references. It is a useful architectural precedent, but cliff geometry must not be misrepresented as hierarchy ownership/provenance.
- `apps/map-editor/editor/map-editor-state-v2.ts` explicitly refuses to adopt snapshot v3 because its current state adapter would discard hierarchy provenance. Any future cliff-feature snapshot version must preserve all existing sidecars atomically rather than passing through this adapter unchanged.
- `apps/map-editor/editor/map-editor-state-history-v2.ts` stores the document and terrain semantics as one immutable history entry. A cliff-feature sidecar must join the same atomic editor-state/history boundary; an out-of-band mutable collection would risk undo/redo divergence.
- `apps/map-editor/editor/game-save-state-v2.ts` is an opt-in adapter. The active editor/save-slot/recovery paths remain v1 according to `docs/map-editor/MAP_EDITOR_TERRAIN_V2_EDITOR_STATE_INTEGRATION_CONTRACT.md` and `MAP_EDITOR_TERRAIN_V2_ACTIVE_EDITOR_AUDIT.md`. Do not assume a new snapshot format will persist until every active save/load/recovery/conflict path is traced and migrated.
- `apps/map-editor/editor/terrain-engine.ts` defines 17 current terrain keys and no `snow` key. Its neighborhood masks are derived from ground `tileId` values.
- `apps/map-editor/editor/terrain-junction.ts` and `terrain-junction-resolver.ts` classify local terrain composition only; they do not select cliff assets, model cliff height, or resolve TER-007 feature topology.
- `apps/map-editor/editor/terrain-renderer.ts` builds `TerrainRenderPlan` from visible `ground` layers and emits per-cell variants/blends/junctions. It has no cliff overlay placement stage.
- `MapDocument` creates a collision layer for playable maps but not for world maps; `MAP_CAPABILITIES` also differs by map type. Cliff visual geometry therefore cannot assume a collision layer exists on every map type.

### Reconciled design direction

1. Keep `MapDocument` v1 and its `TileCell` / layer contracts unchanged for legacy compatibility.
2. Model cliff geometry as a distinct, map-scoped, versioned feature sidecar (proposed domain name `cliffFeatures`), not as `terrainSemantics` records and not as ordinary `MapObject` decorations.
3. A future snapshot envelope version must explicitly carry and validate the cliff-feature sidecar alongside every existing sidecar it supports. The exact next version number and adapter design are not approved here; snapshot v3 cannot be silently extended because its parser has a strict allowed-key set.
4. The editor's authoritative state, history, undo/redo, resize, save/load, recovery, and conflict resolution must carry the document and cliff features atomically. Existing v1 documents load with an explicit empty/uninitialized cliff-feature state; no cliff geometry may be inferred from ground art or tile IDs.
5. Build a dedicated renderer-neutral cliff overlay plan from validated cliff features. Keep the existing ground `TerrainRenderPlan` focused on ground cells; do not overload `terrain-junction` with cliff geometry.
6. Keep collision/navigation separate. A feature may reference an independently authored collision feature or logical boundary, but sprite pixels, ridge positions, and opaque tile bounds must not create collision automatically.
7. Map-type capabilities and bounds must be checked by the feature validator. World/region/playable maps cannot be assumed to share the same collision or editing capabilities.
8. Do not activate TER-006 snow through this work. The inspected terrain engine does not define `snow`, and TER-006 still has an independent license-clearance gate.

### Explicitly unresolved before implementation

- Geometry primitive is now owner-approved: grid footprint + directed boundary segments + elevation rules. Remaining work is contract verification and migration design, not choosing between grid edges and free-form polygons.
- Whether cliff features are authored only in playable maps or also in region/world maps; current capability policy must be reconciled first.
- Snapshot envelope version and preservation strategy for v3 hierarchy provenance plus the new cliff-feature sidecar.
- Pair-level editor-state/history API and the active v1 Save Slot, autosave, recovery, and conflict-save migration plan.
- Feature editing UX, deterministic IDs, adjacent-feature ownership, map resize/crop semantics, and collision references.
- Renderer calibration: anchors, source crop/clip, pixel offsets, multi-cell footprint, and draw ordering remain unapproved.

### Audit disposition

**ARCHITECTURE FIT:** separate versioned sidecar is the compatible direction.  
**MAPDOCUMENT V1 CHANGE:** NOT APPROVED / NOT REQUIRED.  
**SNAPSHOT V4 OR OTHER NEW ENVELOPE:** DESIGN REQUIRED; VERSION NOT SELECTED.  
**EDITOR / HISTORY / PERSISTENCE INTEGRATION:** NOT IMPLEMENTED.  
**WORLD-OF-VENDRITH CHANGES:** NONE — READ ONLY.

## 4.3 Approved logical geometry primitive — grid footprint + directed boundary segments

The owner approved a grid-aligned `footprintCells` collection plus explicit directed boundary segments whose endpoints are integer grid vertices, with an explicit elevation relationship. This approves the logical geometry primitive only, not a persisted runtime schema. It fits the current tile-grid editor and TER-007's non-mirrorable corner topology better than arbitrary free-form polygons for the first increment. The high-side convention, segment ownership, loop rules, and phase-one map scope are frozen in section 12 and covered by pure contract fixtures. See `WORLD-OF-VENDRITH-CLIFF-FEATURE-RECONCILIATION.md`, sections 8–9.

The feature geometry remains separate from ground cells, terrain semantics, collision, and renderer pixel placement. `MapDocument v1` remains unchanged. Do not choose a new snapshot version or implement a new envelope until the existing v3 provenance-aware state-adoption gap and active persistence call sites are addressed.

## 5. Layer and draw-order rules

Preferred architecture: a dedicated visual `terrain-overlay` render plan, separate from semantic `ground` cells and `collision` data. Do not encode cliff face art as walkable dirt or use opaque overlay pixels to determine walkability.

Provisional draw-band ordering from back to front:

1. lower ground underlay (e.g. TER-002)
2. cliff foot (TER-005)
3. cliff face (TER-003)
4. cliff ridge / grass overhang (TER-004)
5. ordinary objects according to the existing object depth policy

This is a semantic ordering proposal, not a numeric z-index prescription. The renderer must define tie-breaking within each band using stable feature ID, segment index, and role precedence. If existing object depth sorting requires interleaving, document and test that policy before implementation.

## 6. Role-specific placement requirements

### 6.1 TER-004 — ridge

- Horizontal ridge segment; do not rotate A–D to represent cardinal directions.
- Anchor to the authoritative top boundary of the cliff feature, not merely to a grass cell's sprite origin.
- Keep one continuous ridge row for a straight edge unless the approved art layout demonstrates a different tiling rule.
- Variant selector must be deterministic and avoid identical adjacent variants where alternatives exist.
- Ridge overhang must visually cover the top edge of the face; exact overlap and crop remain TBD.

### 6.2 TER-003 — face

- Vertical wall-face visual below the ridge; A–D are texture variations.
- Segment placement must be derived from cliff feature height and boundary, not from ground terrain key aliasing.
- Face segments must join without gaps or unintended repeated seams in the intended authored composition.
- Exact vertical anchor, segment overlap, and source crop remain TBD.

### 6.3 TER-005 — foot

- Lower transition band between cliff face and lower ground.
- A–D are non-directional variants; do not map them to compass directions.
- Must align to the bottom edge of the face and the upper boundary of lower ground.
- Exact overlap, termination behavior, and crop remain TBD.

### 6.4 TER-007 — corners

- A = outer-left; B = outer-right; C = inner-left; D = inner-right.
- Use the exact authored PNG for each role. Do not mirror or rotate to synthesize another role.
- Preserve validated topology connections: A-right ↔ B-left; C-right ↔ D-left; C-bottom ↔ B-top; D-bottom ↔ A-top.
- Corner placements must be resolved from explicit cliff-feature topology, not a generic terrain neighbor mask alone.
- Exact anchor, overlap with ridge/face/foot, and clip remain TBD.

## 7. Clipping and occlusion policy

Because representative source tiles are fully opaque, transparent-alpha compositing is not available as an implicit cutout mechanism.

Before runtime implementation, choose and document one of:

- **Explicit source crop:** draw only a reviewed source rectangle. Appropriate only if the crop preserves the authored pixel composition.
- **Destination clip / feature mask:** draw the opaque source through a logical feature mask. Mask coordinate space and edge rules must be deterministic.
- **Authored cutout variant:** create a separately governed asset with transparent pixels and provenance/license metadata; do not alter the original candidate archive.

A renderer must never silently crop by guessing “top half”, “bottom half”, or a fixed 32-pixel region. Clipping must be tested at corners, map edges, and adjacent feature junctions to detect seams and overdraw.

## 8. Collision and navigation separation

- Overlay sprites never create or remove walkability by their pixel bounds.
- Ground and collision layers remain authoritative.
- Cliff boundary crossing is blocked unless an explicit ramp, stair, bridge, or traversal link exists in gameplay data.
- A visible ridge cell is not automatically walkable; a cliff-face sprite is not automatically a collision wall without the corresponding logical feature/collision rule.
- Editing, undo/redo, save/load, and serialization must preserve visual feature data and collision independently.

## 9. Required renderer golden-test matrix

| Test ID | Scenario | Acceptance condition |
|---|---|---|
| GEO-001 | 1-cell straight ridge | Stable anchor and no unexpected ground-cell mutation |
| GEO-002 | 3-cell and 5-cell ridge | Continuous ridge; no gaps; deterministic variant sequence |
| GEO-003 | Face height 1 / 2 / 4 segments | No gaps, stretching, or accidental tile-scale drift |
| GEO-004 | Face + ridge + foot stack | Correct semantic draw-band order; no opaque tile hides required neighboring role |
| GEO-005 | Outer-left and outer-right | TER-007 A/B used exactly; no synthetic mirror |
| GEO-006 | Inner-left and inner-right | TER-007 C/D used exactly; no synthetic mirror |
| GEO-007 | All four documented TER-007 joins | Pixel-continuous joins in approved topology compositions |
| GEO-008 | Two adjacent cliff features | No duplicate overlay placements or ambiguous ownership |
| GEO-009 | Map boundary and corner | No out-of-bounds source/destination sampling or clipped feature loss |
| GEO-010 | Zoom and device pixel ratio | Nearest-neighbor pixels remain crisp and placement stable |
| GEO-011 | Collision overlay toggle | Visual changes do not alter logical walkability |
| GEO-012 | Save/load + deterministic rebuild | Same feature data produces byte-equivalent placement plan and same golden image |
| GEO-013 | Missing/unapproved binding | Safe visible fallback/error; candidate art is not silently loaded |
| GEO-014 | Undo/redo feature edit | Overlay and collision state both restore correctly and independently |

Golden images must be captured from the actual renderer at the approved viewport and scale. The current source-role reference sheets are not golden renderer outputs.

## 10. Decisions still required before implementation

1. **DECIDED FOR DESIGN DIRECTION:** use a separate authoritative, map-scoped, versioned `cliffFeatures` sidecar with the approved footprint + directed boundary + elevation model. Exact snapshot envelope, editor integration, and migration contract remain subject to technical reconciliation.
2. Confirm anchor convention and logical footprint for ridge, face, foot, and each corner role.
3. Review source package previews to select crop/clip strategy for each role.
4. Calibrate source-to-destination scale and multi-cell overhang in the actual renderer.
5. Approve semantic draw-band ordering relative to existing objects.
6. Define deterministic TER-004 variant selection seed and adjacency rules.
7. Define how cliff features are created/edited and persisted, including undo/redo.
8. Keep asset license and runtime binding gates separate; unknown license means no runtime binding.

## 11. Current disposition

**SOURCE ROLE MAPPING:** REVIEWED FOR CANDIDATE PLANNING.  
**OPAQUE SOURCE TILE FINDING:** VERIFIED FOR 13 REPRESENTATIVE TILES.  
**GEOMETRY MODEL DIRECTION:** ACCEPTED — separate logical, versioned `cliffFeatures` sidecar; `MapDocument v1` remains unchanged.  
**GEOMETRY PRIMITIVE:** APPROVED DESIGN BASELINE — grid footprint + directed boundary segments + explicit elevation relationship.  
**GEOMETRY VALUES (ANCHOR / CROP / OFFSET):** NOT YET APPROVED.  
**RENDERER GOLDEN TESTS:** NOT RUN — IMPLEMENTATION BLOCKED.  
**RUNTIME BINDINGS:** NOT APPROVED.  
**WORLD-OF-VENDRITH RECONCILIATION:** READ-ONLY AUDIT COMPLETE; NO SOURCE CHANGES.  
**WORLD-OF-VENDRITH INTEGRATION:** NOT AUTHORIZED / NOT PERFORMED.


## 12. Approved geometry baseline — owner decision 2026-11-23

**Decision:** The first cliff-geometry increment MUST use `footprintCells` + `boundarySegments` + `elevationRules`. This supersedes the earlier unresolved-primitive language in sections 4.3 and 10. The decision approves the logical design baseline only; it does not authorize runtime implementation, asset binding, snapshot-version selection, repository integration, or deployment.

### 12.1 Canonical coordinate convention

- Cell coordinates are integer `(x, y)` values; `x` increases east and `y` increases south.
- Grid vertices are integer cell-corner coordinates. A cell `(x, y)` occupies the square bounded by vertices `(x, y)` and `(x + 1, y + 1)`.
- Every v1 boundary segment is a directed, axis-aligned, unit-length edge between adjacent grid vertices. Diagonal, curved, and multi-cell-long segments are invalid in this first contract.
- Every directed segment is ordered so that the high-ground footprint lies on its left side when traversed in the stated screen/grid coordinate convention. Therefore the high side is derived from `from → to`; it is not an independently editable compass field.
- A segment's `from` and `to` must differ by exactly one cell along one axis. Zero-length, diagonal, and longer-than-one-cell edges are rejected.
- The segment direction is semantic, not a sprite rotation instruction. It describes topology and high/low ownership only.

### 12.2 Normative conceptual data contract

The following is the approved logical contract shape for schema design and tests. It is not yet a persisted TypeScript type or a new snapshot envelope.

```ts
 type GridCell = { x: number; y: number };
 type GridVertex = { x: number; y: number };

 type CliffBoundarySegment = {
   id: string;                    // persisted stable identity within the map
   ownerFeatureId: string;        // exactly one map-wide owner
   adjacentFeatureId: string | null; // null when the other side is not a cliff feature
   from: GridVertex;              // directed unit grid edge
   to: GridVertex;
   lowSideElevation: number;      // explicit elevation on the non-owner side
 };

 type CliffFeature = {
   id: string;                    // stable map-scoped identity
   geometryVersion: 1;
   footprintCells: GridCell[];    // cells owned by this feature
   elevation: number;             // feature elevation; integer logical level
 };

 type CliffFeaturesSidecar = {
   version: 1;
   mapId: string;
   features: CliffFeature[];
   boundarySegments: CliffBoundarySegment[]; // map-wide, never nested per feature
 };
```

`elevationRules` is the validated relationship between the owning feature's elevation and each segment's `lowSideElevation`; it is not a separate visual layer. Boundary segments are stored once in a map-wide collection, not duplicated inside each feature. Every geometric edge on a cliff-feature footprint boundary is represented exactly once map-wide, including edges shared by two cliff features. A segment emits cliff art only when `ownerFeature.elevation > segment.lowSideElevation`; equal elevation is a non-cliff adjacency and must not emit cliff art. No negative or fractional elevation values are accepted in the initial contract.

### 12.3 Identity, ownership, and topology invariants

1. Feature and segment IDs are created once, persisted, and retained while the corresponding logical feature/segment survives edits. Do not derive persistent IDs from mutable coordinates.
2. Derived placement IDs may be deterministic from `(featureId, segmentId, role, placementOrdinal)`; derived IDs are not substitutes for persisted feature/segment identity.
3. A footprint cell belongs to at most one cliff feature. Overlapping feature footprints are rejected.
4. Every map-wide boundary segment must correspond to a perimeter edge of its `ownerFeatureId` footprint, with the owner footprint on the directed left side. Interior edges are invalid.
5. Every geometric edge on the union perimeter of all cliff-feature footprints must have exactly one map-wide boundary segment. Shared edges between two feature footprints are represented once, not once per feature. Duplicate segments, missing edges, and multiple owners are validation errors.
6. Segment endpoints must connect into valid directed chains/loops per feature boundary contribution. Gaps, ambiguous branches, duplicate geometric edges, and inconsistent direction are rejected rather than silently repaired.
7. At a shared boundary between different-height features, the higher feature is the sole `ownerFeatureId`; its elevation is the high-side elevation and the adjacent lower feature is `adjacentFeatureId`. The lower feature does not create an opposing duplicate. At equal elevation, the edge remains represented once with `emitsCliff = false`; choose the owner deterministically by lexicographically smaller stable feature ID, and orient the edge with that owner's footprint on the left.
8. A feature may have multiple disconnected boundary loops only if each loop is closed and independently valid. Holes/nested loops remain disabled until dedicated fixtures define their winding and ownership rules.
9. Ground material, terrain semantics, collision, and navigation remain separate authorities. Footprint membership does not rewrite ground cells or automatically create collision.
10. Map bounds and map-type capability validation are mandatory. The first supported authoring scope remains Region and Playable; World Map is excluded pending a separate decision.

### 12.4 Topology-to-art rules

- Straight runs and turn classes are derived from connected directed boundary segments, never from PNG alpha, filenames, or generic ground-neighbor masks alone.
- TER-007 mapping remains fixed to the approved source-art roles: A outer-left, B outer-right, C inner-left, D inner-right. Use the exact authored orientation; no mirroring or rotation to synthesize missing roles.
- TER-003 / TER-004 / TER-005 remain face / ridge / foot visual roles attached to the derived cliff topology. Their A–D variants are texture variants, not compass directions.
- Pixel crop, anchor, offset, scale, clip mask, overhang, and draw-band values remain in a separately reviewed renderer placement contract; none belong in canonical geometry data.
- Collision crossing rules are derived from explicit gameplay/collision authority and elevation relationship, not from overlay pixels.

### 12.5 Required validation outcomes

A sidecar parser/validator must fail closed on: unsupported sidecar version; wrong map identity; duplicate feature/segment IDs; duplicate or overlapping footprint cells; out-of-bounds cells/vertices; non-integer coordinates/elevations; zero-length, diagonal, or non-unit segments; segment not on the owner footprint perimeter; owner footprint not on the directed left side; disconnected/open chains where a closed loop is required; duplicate geometric edges; missing map-wide boundary coverage; nonexistent owner/adjacent feature references; a lower feature owning an unequal-height shared edge; and a cliff-emitting edge where `ownerElevation <= lowSideElevation`. Equal-height shared edges are valid and emit no cliff art.

A valid feature must round-trip without changing IDs, cell ordering semantics, directed endpoints, or elevation relationships. Canonical serialization may sort collections for deterministic output, but sorting must not reverse segment direction or alter identity.

### 12.6 Explicit non-decisions

This approval does not select the next snapshot envelope number, define the active MapDocument v1 migration, settle the v3 provenance-adoption gap, calibrate sprite anchors/crops, approve candidate asset licenses, enable TER-006 snow, define ramps/stairs, or change collision/navigation implementation. Those remain separate gates.


## 13. Technical verification status — 2026-11-23

The isolated geometry fixture harness passes five elementary footprint fixtures, four orientation probes, two negative probes, three adjacent-feature pair cases, and one three-feature junction. Map-wide boundary ownership is now the approved rule: one geometric edge record, one owner, higher feature owns unequal-height shared edges, and equal-height shared edges have a deterministic lexical owner but emit no cliff art. This is not production validator or runtime verification; renderer and persistence remain separate gates.


## 14. Owner-approved map-wide boundary ownership — 2026-11-23

**Owner decision:** Shared-boundary ownership and coverage are defined at map scope. `CliffFeaturesSidecar.boundarySegments` is one map-wide collection; boundary segments are not nested or duplicated per feature. Every geometric edge on the union perimeter of cliff-feature footprints is represented exactly once. Each segment identifies `ownerFeatureId` and, where the other side is another cliff feature, `adjacentFeatureId`.

- Unequal elevations: the higher feature is the sole owner and the directed edge keeps its footprint on the left. `lowSideElevation` equals the adjacent lower-side elevation; cliff art is emitted only for the strict inequality `ownerElevation > lowSideElevation`.
- Equal elevations: retain one shared edge record, choose the lexicographically smaller stable feature ID as deterministic owner, orient with that owner's footprint on the left, and emit no cliff art.
- Exterior/non-feature side: `adjacentFeatureId` is `null`; `lowSideElevation` records the explicit outside/lower-side elevation.
- A lower feature never emits an opposing duplicate for an unequal-height shared edge. Duplicate geometric edges, missing map-wide coverage, or invalid owner references fail validation.

This decision resolves the previous per-feature-versus-map-wide coverage ambiguity. It approves the logical data contract only; no runtime schema, persistence migration, renderer, or asset integration is authorized by this decision.


## 15. Complex topology fixture decisions — 2026-11-23

The standalone logical fixture suite now covers a four-feature four-way junction and diagonal-only corner contact. A four-way grid vertex may be incident to four distinct feature cells, but only the four shared unit sides count as adjacencies; diagonal vertex contact alone is not a shared boundary. The L-shaped footprint fixture records four convex outer turns and one concave inner turn.

TER-007's approved source-role lookup is fixed: outer-left=A, outer-right=B, inner-left=C, inner-right=D. The exact A–D source PNG hashes are checked against the package manifest. Runtime topology classification, pixel-continuous joins, anchor/crop/clip, and renderer draw order remain separate unverified gates. Mirroring or rotating source art to synthesize a missing role is prohibited.


## 16. Corner-to-ridge and cliff-stack evidence reconciliation — 2026-11-23

The fixed TER-007 topology joins are cross-checked against the existing candidate seam report: A-right ↔ B-left (outer headland), C-right ↔ D-left (inner alcove), C-bottom ↔ B-top, and D-bottom ↔ A-top. Corner-to-straight-ridge joins use the documented side pairing with TER-004-A. No source rotation or mirroring is allowed.

The documented vertical visual stack is VMA-GRASS-003 → TER-004 ridge → TER-003 face → TER-005 foot → TER-002 lower dirt. TER-004/TER-003 has a complete reported 4×4 variant seam matrix. TER-005/TER-002 bottom join is documented exact; TER-003/TER-005 face-to-foot is only described as intended and remains numerically unverified. Direct vertical TER-004 self-stacking is prohibited because the asset is a directional turf-to-cliff transition, not a vertically tileable tile.

The contract harness cross-checks source diagnostic tables and verifies PNG manifest hashes. It does not independently decode PNG edge pixels in the current environment; these results must not be represented as fresh pixel QA, renderer placement approval, or runtime binding authorization.


## 17. TER-003 face to TER-005 foot edge evidence — 2026-11-23

Native pixel measurements are now available for the full 4×4 face/foot variant matrix. The verifier compares TER-003's bottom edge (`y=63`) to TER-005's top edge (`y=0`) with matching x coordinates. Mean RGB delta ranges 5.9583–12.9740; the maximum channel delta is 72; alpha matches exactly. Reproducible method and per-pair values are in `fixtures/verify-ter003-ter005-edge.py` and `fixtures/ter003-ter005-edge-verification.json`.

Owner policy VMA-SEAM-01 now defines mean RGB delta ≤14.76 and exact alpha equality. All 16 A–D combinations are allowed and pass the numeric edge gate. Do not select B→B as a preferred pair merely because it has the lowest measured mean. Composed-map visual review remains mandatory; this policy does not authorize asset binding or runtime integration.


## 18. Owner-set TER-003/TER-005 seam acceptance — VMA-SEAM-01

The owner-set policy accepts a face-to-foot edge when mean RGB delta is ≤14.76 and alpha delta is exactly zero. The threshold is grounded in the existing VMA-GRASS-003 native vertical self-tiling mean RGB baseline (14.76), rather than an arbitrary new tolerance. All 16 TER-003 A–D × TER-005 A–D combinations are valid texture-variant pairings and currently pass. A–D are not directional; do not rotate or mirror assets to manufacture variants.

Maximum single-channel delta is retained for diagnostics and visual inspection, not used as an independent hard gate. A numeric edge pass is not final visual approval: inspect full assembled compositions for visible seams, tonal bands, texture discontinuities, and placement/crop artifacts.
