# Cliff Overlay Render Path — Implementation Specification

**Spec ID:** `VMA-CLIFF-RENDER-PATH-SPEC-001`  
**Status:** DESIGN SPECIFICATION — STAGING ONLY — NOT IMPLEMENTED  
**Target:** World Builder / PixiJS map editor renderer  
**Evidence baseline:** source snapshot `ffb9d5b987c16264b33e45a1b36d8239604b4300`; owner decision sheet dated 2026-11-23; renderer calibration contract `VMA-RENDERER-CAL-001`.

## 1. Purpose and scope

Specify the future render path needed to draw cliff feature artwork (TER-003 face, TER-004 ridge/top, TER-005 foot, TER-007 authored corner composites) through the actual Pixi renderer.

This is an implementation design only. It does not modify World-of-vendrith, add runtime files, change `MapDocument v1`, change `MapLayerKind`, bind assets, or authorize asset integration. No numeric geometry is selected here.

## 2. Design principles

1. **Feature first, artwork second.** A logical cliff feature is authored/stored independently of `MapLayerKind` and independently of its rendered sprites.
2. **Pure planning.** The planner consumes an immutable document/feature snapshot and approved asset metadata; it returns a deterministic renderer-neutral placement plan. It does not mutate the document, select collision, or access Pixi objects.
3. **Explicit geometry only.** Every renderable placement must resolve coordinate space, crop, anchor, scale/conversion, offset, destination bounds, clipping, and draw band. An unresolved value is a validation error at the Pixi adapter boundary, not an implicit default.
4. **One-way dependency.** Feature model → pure placement planner → validated placement plan → Pixi adapter. Pixi must not decide topology or invent placement geometry.
5. **Collision independence.** Walkability/collision comes from the logical feature/map model and remains unchanged if the selected image or render order changes.
6. **Deterministic output.** Same document identity, feature revision, asset revision, and planner version produce the same placement identities, variants, and ordering.
7. **Source integrity.** TER-007 A/B/C/D remain authored opaque composite assets. No auto-decomposition or inferred 2×2 decomposition.

## 3. Proposed module boundaries

| Module | Responsibility | Must not do |
|---|---|---|
| `cliff-feature-model.ts` | Runtime-validated logical cliff feature DTO/schema; integer cells, directed boundaries, footprint, collision profile, revision | Store sprite coordinates, Pixi objects, or inferred collision from art |
| `cliff-feature-validation.ts` | Validate feature topology, ownership, boundary direction, collision profile, stable IDs | Pick asset variants or geometry |
| `cliff-asset-catalog.ts` | Resolve approved asset ID, role compatibility, source revision/hash, authored orientation, atlas region metadata | Infer crop/anchor/offset from image appearance |
| `cliff-placement-planner.ts` | Pure deterministic role/intent → placement records; stable IDs, variant keys, semantic bands | Import Pixi, read canvas, mutate map, calculate unapproved geometry |
| `cliff-placement-geometry.ts` | Apply explicitly approved role geometry profile and document tile-size conversion; compute destination bounds | Supply fallback anchors/scales or guess missing values |
| `cliff-placement-validator.ts` | Reject missing/invalid coordinate spaces, crop rectangles, anchors, offsets, bounds, clipping and draw bands | Silently repair invalid plans |
| `pixi-cliff-overlay-renderer.ts` | Convert validated placements into Pixi textures/sprites and attach to semantic containers | Resolve junction topology, select collision, make variant decisions |
| `cliff-render-debug.ts` | Optional debug bounds/anchor/clip visualizations behind editor debug mode | Affect saved map data or collision |

Names are proposed module boundaries, not claims that these files already exist.

## 4. Data flow

```text
MapDocument + logical CliffFeature + approved asset catalog
                         |
                         v
             feature/topology validation
                         |
                         v
              pure placement planner
                         |
                         v
           geometry profile resolution
          (only approved numeric values)
                         |
                         v
             placement-plan validation
                         |
                         v
                 Pixi adapter
                         |
                         v
       semantic containers / rendered output
```

The planner output must be serializable and testable without Pixi. The Pixi adapter accepts only a validated plan; it does not infer missing values.

## 5. Logical feature contract

The feature record follows the owner-approved conceptual model:

- `featureId`: stable identity.
- `featureType`: cliff/ridge feature kind.
- `footprint`: integer logical cells owned or affected.
- `boundarySegments`: directed start cell/edge and end cell/edge.
- `cornerTopology`: optional topology classification; never an artwork instruction by itself.
- `collisionProfile`: explicit logical walkability/collision data.
- `sourceRevision`: source map/feature revision.

Persistence and authoring UX remain a separate schema/version decision. Initial render-path work should consume a validated in-memory DTO and must not silently migrate or mutate MapDocument v1.

## 6. Placement record contract

Each placement must carry:

- stable `placementId`, `featureId`, role, asset reference and asset revision;
- source cell or directed source boundary (exactly one);
- authored orientation when applicable;
- source crop in source-image pixels;
- named logical anchor and anchor cell;
- draw offset in declared logical/render coordinate space;
- destination bounds and explicit overhang;
- clip policy and clip bounds where applicable;
- semantic draw band;
- deterministic variant key and selected asset reference;
- provenance and geometry profile revision.

The coordinate spaces remain distinct: logical map cells, source image pixels, and renderer pixels. The conversion to renderer pixels uses the actual document's `tileSize`; 32px must not be hard-coded as a universal value.

## 7. Approved semantic draw order

The owner-approved back-to-front semantic order is:

1. `GROUND_BASE`
2. `CLIFF_FOOT`
3. `CLIFF_FACE`
4. `CLIFF_RIDGE_TOP`
5. `WORLD_OBJECTS`
6. `EDITOR_SELECTION_AND_DEBUG`

The Pixi adapter should create explicit semantic containers (or an equivalent stable ordering mechanism) and sort placements by band, then stable `placementId`. Scene insertion/traversal order must not determine output.

**Still requiring explicit mapping/validation:** how the `CLIFF_CORNER` role (TER-007) participates in the approved bands and how it overlaps adjacent face/top placements. The current staging planner's mapping of all corner roles into `CLIFF_FACE` is a provisional test-planner choice, not a newly approved renderer rule. Do not harden that mapping until representative fixtures and owner review.

No numeric Pixi `zIndex` values are specified. The adapter maps semantic bands to renderer containers; the approved semantic order is the source of truth.

## 8. Geometry profile and hard blockers

Geometry must be data-driven and versioned by role/orientation/asset revision. No default profile may be activated until all fields below are measured and explicitly approved.

| Geometry field | Required content | Current status |
|---|---|---|
| source crop | x/y/width/height in source pixels | TBD |
| source-to-destination scale | explicit conversion/profile; document-aware | TBD |
| anchor | named point and logical anchor cell per role/orientation | TBD |
| draw offset | explicit integer-aligned destination offset | TBD |
| destination bounds | full rectangle including overhang | TBD |
| clip policy | no clip / feature clip / map-boundary clip | TBD |
| clip bounds | explicit rectangle when clipping is active | TBD |
| TER-007 corner mapping | A/B/C/D to logical topology and overlap behavior | TBD beyond reviewed source distinction and tested edge pairings |
| variant neighborhood | approved pool and adjacent duplicate constraint | TBD |

Opaque source canvases do not supply alpha-derived crop bounds. The 0.5× scale candidate is not approved merely because it fits a 32×32 cell.

## 9. Pixi adapter behavior

The adapter should:

1. Receive a validated, immutable placement plan and the current document tile size.
2. Resolve source texture/atlas region using the catalog's approved source rectangle.
3. Apply the approved destination rectangle, anchor, and clip policy exactly as provided.
4. Add each sprite to the semantic band container; order within a band by stable placement ID.
5. Avoid modifying the base ground renderer or using ground cell dimensions as a cliff placement fallback.
6. Keep debug bounds/anchor overlays separate from the final artwork and disable them in golden captures unless a debug fixture explicitly requests them.
7. Dispose/rebuild only the cliff overlay display objects when the feature revision changes; it must not mutate logical map state.
8. Fail loudly on unknown asset, stale revision, unresolved geometry, invalid crop, unsupported orientation, or invalid destination bounds.

## 10. Test strategy and acceptance gates

### Pure unit tests (no Pixi)

- feature schema validation, directed boundary validation and stable feature identity;
- placement identity includes feature/source location/role/orientation;
- role/asset compatibility and source revision enforcement;
- deterministic variant selection independent of array traversal order;
- stable semantic band ordering;
- geometry profile completeness and coordinate-space validation;
- destination bounds, overhang and clip rectangle calculations;
- collision profile remains identical when art/variant/band changes;
- TER-007 remains opaque and is never decomposed.

### Pixi adapter tests

- actual texture region/crop applied as specified;
- destination position/size/anchor matches validated plan;
- explicit semantic containers produce approved back-to-front order;
- multiple `document.tileSize` values are exercised (including default and non-default documents where supported);
- stale/missing geometry and asset metadata are rejected;
- no accidental texture filtering/resampling for pixel art where nearest-neighbor is required by the approved render profile.

### Actual-renderer golden fixtures

Implement the previously defined GF-CLIFF-001…009 only after geometry profiles and role/band mappings are approved. Capture the actual Pixi renderer output, placement plan, map/feature input, asset revisions, and pixel-diff report together. Source-edge contact sheets remain source-art evidence, not golden images.

## 11. Suggested implementation sequence

1. Freeze the renderer-neutral feature and placement DTO interfaces in a staging design review.
2. Resolve and approve role geometry profiles and TER-007 corner band/overlap mapping.
3. Implement pure feature validation and planner integration in an isolated feature branch only after explicit implementation authorization.
4. Implement geometry resolution/validation with no fallback defaults.
5. Implement Pixi adapter and semantic containers behind a feature flag or isolated test harness.
6. Add unit and adapter tests; then render GF-CLIFF-001…009 with the actual Pixi renderer.
7. Review golden images and pixel-diff results; only then consider separate asset binding/integration approval.

## 12. Non-goals and governance

- No MapDocument v1 migration or `MapLayerKind` extension is prescribed by this spec.
- No terrain-junction resolver changes are prescribed.
- TER-006 snow remains outside this cliff render path.
- No TER assets are copied into runtime or production asset bindings.
- No numeric scale, anchor, crop, offset, clipping, or collision semantics are approved here.
- No runtime implementation, commit, push, PR, merge, deployment, or World-of-vendrith integration is performed.

**Current result:** implementation design is documented; runtime implementation remains a separately authorized phase.
