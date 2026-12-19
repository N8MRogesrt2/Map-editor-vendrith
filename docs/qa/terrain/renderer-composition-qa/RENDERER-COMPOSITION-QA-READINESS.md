# Renderer Composition QA — Source Inspection and Golden Fixture Readiness

Date: 2026-11-23
Target: `rakarakaa775/World-of-vendrith/apps/map-editor`
Inspected source snapshot: `ffb9d5b987c16264b33e45a1b36d8239604b4300`

**Status: SOURCE INSPECTION COMPLETE — GOLDEN RENDER EXECUTION BLOCKED — NO RUNTIME CHANGES**

## 1. Scope and safety

This inspection reads World Builder source through the connected GitHub integration. This report is kept in the Map-editor-vendrith staging workspace. It does not modify World-of-vendrith, runtime code, asset bindings, Supabase, or deployment state.

No asset was promoted or copied into runtime. No commit, push, PR, merge, branch switch, or deployment was performed.

## 2. Confirmed renderer facts

Inspected:
- `apps/map-editor/editor/terrain-renderer.ts`
- `apps/map-editor/editor/terrain-engine.ts`
- `apps/map-editor/editor/terrain-junction-resolver.ts`
- `apps/map-editor/editor/terrain-asset-binding.ts`
- `apps/map-editor/editor/map-document.ts`
- `apps/map-editor/components/pixi-map-canvas.tsx`
- `apps/map-editor/package.json`

Findings:

1. `MapLayerKind` is currently `'ground' | 'objects' | 'collision'`. There is no `terrain-overlay` layer kind in this source snapshot.
2. `buildTerrainRenderPlan()` accepts only visible `ground` layers and emits terrain variants, blend metadata, and junction metadata. It emits no cliff overlay placements.
3. The junction resolver classifies edge / dual-corner / triple-corner / quad-corner and neighbor directions. It does not choose TER artwork, crop rectangles, sprite anchors, clipping bounds, or z-order bands.
4. The binding type is ground-terrain keyed (`TerrainKey + mask`) and carries an asset ID, source rule key, and optional atlas region. It has no overlay role, orientation, draw offset, clipping, or z-order fields.
5. Pixi's current terrain crop helper constructs a `Texture` with a `Rectangle(region.x, region.y, region.width, region.height)`. This is atlas-region cropping only; it does not define an overhanging sprite's anchor or clipping against adjacent bands.
6. Current ground sprites are positioned at `x * document.tileSize`, `y * document.tileSize`, then resized to exactly `document.tileSize × document.tileSize`. This is a cell-sized ground placement, not a verified 64×64 source / 32×32 logical cliff composition.
7. Scene children are appended as layers/cells are traversed. No cliff-specific draw-order band or explicit z-index policy is present. Objects and ground have separate render branches; no terrain overlay render branch exists.
8. `terrain-engine.ts` has no `snow` semantic key in the inspected snapshot. TER-006 remains out of this renderer fixture scope.
9. Package scripts expose `vitest run`; package dependencies include PixiJS 8 and Vitest 3.2.4. No renderer-specific golden test file was found by the targeted source search.

## 3. Consequence for golden-render QA

A true golden render cannot yet be executed against the current renderer for TER-003/004/005/007: there is no runtime overlay placement path to render these pieces through. Creating a static composite outside the application would test an invented compositor, not the World Builder renderer, and must not be reported as renderer QA.

The current implementation therefore fails the readiness prerequisite for renderer composition QA. This is an architecture gap, not a failed pixel comparison.

## 4. Golden fixture matrix — ready for implementation once the overlay contract exists

| Fixture ID | Scene | Required assertions |
|---|---|---|
| GF-CLIFF-001 | Straight ridge, 8 logical cells | One TER-004 ridge row; deterministic variant pool; no adjacent duplicate |
| GF-CLIFF-002 | Ridge + vertical face | TER-003 below TER-004; anchor and crop alignment; no grass-cap loss |
| GF-CLIFF-003 | Face + lower foot + dirt ground | TER-005 joins TER-003 and TER-002; no gap or double opaque band |
| GF-CLIFF-004 | Outer headland | TER-007 A→B authored orientation and edge continuity |
| GF-CLIFF-005 | Inner alcove | TER-007 C→D authored orientation and edge continuity |
| GF-CLIFF-006 | Vertical corner joins | C-bottom→B-top and D-bottom→A-top |
| GF-CLIFF-007 | Map edge / termination | No out-of-bounds crop, accidental wrap, or stray pixels |
| GF-CLIFF-008 | Layer occlusion | Ground, cliff overlay, objects, selection/debug overlays render in explicit bands |
| GF-CLIFF-009 | Scale sweep | 1×, 2×, 4× nearest-neighbor; integer-aligned origins; no filtering blur |

Each fixture must save:
- authored logical map/feature input;
- renderer-neutral overlay placement plan;
- rendered PNG;
- pixel-diff baseline and tolerance policy;
- assertions for placement, crop, anchor, clip rectangle, draw band, and collision independence.

The golden image must be produced by the actual Pixi renderer in the target app test environment, not by a substitute renderer.

## 5. Missing decisions before fixture implementation

The existing candidate specification does not yet define numeric placement values. The following must be specified from the source art and accepted composition:

- logical anchor convention for each role;
- exact source crop rectangles (where a source tile is not used whole);
- integer draw offsets relative to the anchor cell;
- visual overhang bounds and clipping rectangle;
- explicit draw-order bands for ground, TER-004 top, TER-003 face, TER-005 foot, objects, and editor overlays;
- how the cliff feature/boundary is authored and where it is stored;
- whether TER-004's top-facing surface is walkable and how that maps to collision;
- deterministic asset-variant selection key and duplicate-avoidance rule.

Do not fill these values by guessing from opaque contact sheets.

## 6. Recommended implementation sequence

1. Approve a renderer-neutral cliff feature and placement contract (no asset binding changes).
2. Add a pure placement-plan builder and unit tests for anchors, bounds, duplicate prevention, and deterministic ordering.
3. Add a dedicated Pixi overlay draw path that consumes only that plan.
4. Add a headless/browser-capable Pixi render test harness and produce the GF-CLIFF-001…009 PNG baselines.
5. Verify pixel output and plan assertions together.
6. Only after renderer QA, separately revisit asset/license approval and any binding proposal.

## 7. Disposition

- Source inspection: **PASS**
- Existing ground crop helper inspection: **PASS**
- Existing cliff overlay runtime path: **NOT PRESENT**
- Golden-render baseline generation: **BLOCKED — no overlay render path / placement contract**
- Runtime QA: **NOT RUN**
- Asset integration: **NOT AUTHORIZED / NOT PERFORMED**
- Repository mutation: **NONE**
