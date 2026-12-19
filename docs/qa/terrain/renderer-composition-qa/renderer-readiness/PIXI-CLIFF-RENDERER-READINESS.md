# Pixi Cliff Renderer Readiness Audit

**Audit date:** 2026-11-23  
**Target repository:** `rakarakaa775/World-of-vendrith`  
**Pinned source snapshot:** `ffb9d5b987c16264b33e45a1b36d8239604b4300`  
**Workspace:** `rakarakaa775/Map-editor-vendrith` staging repository  
**Disposition:** `PIXI_GROUND_RENDERER_CONFIRMED / CLIFF_OVERLAY_PATH_ABSENT / GOLDEN_RENDER_BLOCKED`

## 1. Scope and method

Read-only source inspection of the pinned World-of-vendrith snapshot. The audit checked the Map Editor package manifest, `PixiMapCanvas`, active `MapDocument` contract, terrain render-plan builder, terrain binding/resolver, and the repository test-file inventory. No source checkout, renderer, assets, schema, Supabase data, or World-of-vendrith files were changed. No Pixi scene was launched and no runtime pixels were captured.

## 2. Confirmed renderer foundation

| Concern | Source evidence | Finding |
|---|---|---|
| Pixi version | `apps/map-editor/package.json` | `pixi.js` dependency is `^8.19.0`; resolved lockfile version was not established in this audit. |
| Application lifecycle | `components/pixi-map-canvas.tsx` | Creates `new Application()`, calls async `app.init(...)`, attaches `app.canvas`, and destroys the application on cleanup. |
| Scene graph | `components/pixi-map-canvas.tsx` | Uses `Container`, `Graphics`, `Sprite`, `Text`, and `TilingSprite`. |
| Texture loading | `components/pixi-map-canvas.tsx`, `editor/asset-resolver.ts` | Uses `Assets.load({ src, parser: "texture" })` through a cache; asset I/O is asynchronous and fallback rendering is retained. |
| Ground transform | `components/pixi-map-canvas.tsx` | Ground-bound sprite origin is `x * document.tileSize`, `y * document.tileSize`; sprite width/height equal `document.tileSize`. |
| Atlas crop | `components/pixi-map-canvas.tsx` | `textureForTerrainBinding` creates a `Texture` from a supplied `Rectangle`; atlas region is source cropping, not an overlay placement/anchor policy. |
| View transform | `components/pixi-map-canvas.tsx`, `editor/viewport.ts` | World container receives viewport translation and uniform zoom. This is a camera/view transform, not per-role sprite geometry. |

## 3. Active document and render-plan boundaries

- `editor/map-document.ts` declares `MapDocument.version: 1` and `MapLayerKind = 'ground' | 'objects' | 'collision'`.
- `TileCell` stores `tileId`; no cliff-feature collection or cliff-overlay layer is declared in this contract.
- `editor/terrain-renderer.ts` builds `TerrainRenderPlan` for visible `ground` layers only. Each cell carries terrain variant, binding/fallback mode, blend, and junction resolution.
- `editor/terrain-resolver.ts` resolves terrain identity, autotile mask, and approved asset binding. It does not return cliff feature geometry, destination bounds, anchor, crop policy, clipping, or draw band.
- The Pixi canvas's texture sprite branch is for the ground layer. The object branch renders object assets/fallbacks. No TER cliff overlay placement branch was found in the inspected canvas implementation.

## 4. Existing draw ordering observations

The current scene is assembled in this broad sequence: logical terrain/grid `Graphics`; optional collision/object-bounds/invalid-cell/debug overlays; ground texture sprites; object sprites or fallback graphics; then brush preview. Child insertion order is therefore currently used as a practical draw-order mechanism for these elements.

This does **not** define the future cliff overlay ordering. In particular, no dedicated cliff band or explicit interleaving contract was found for cliff art relative to ground, objects, selection, collision/debug overlays, and brush preview. The renderer-neutral semantic band decision in the asset staging documents is not implemented by this Pixi scene.

## 5. Test-harness readiness

The pinned repository tree contains unit tests for terrain engine, resolver, variation, asset bindings, and editor state. The test inventory contains no dedicated `pixi-map-canvas` renderer test, no cliff-overlay renderer test, and no Pixi golden-image/pixel-diff fixture. This is an inventory finding, not a claim that all tests in the application were executed.

The staging source-art boards and edge tests remain useful for source continuity and topology. They are not output from `PixiMapCanvas` and do not satisfy a renderer golden test.

## 6. Calibration gates

| Gate | Status | Reason |
|---|---|---|
| Pixi runtime exists | CONFIRMED | PixiJS 8 dependency and active canvas implementation exist. |
| Ground coordinate reference | SOURCE-CONFIRMED | Ground uses `document.tileSize` for position and destination size. |
| Cliff placement DTO / plan | ABSENT | No cliff render placement data in active render plan. |
| Cliff asset role binding | ABSENT IN ACTIVE PIXI PATH | Existing terrain binding resolves ground terrain masks; no TER cliff role resolver found. |
| Role-specific anchor / offset / bounds | UNRESOLVED | Ground transform cannot establish cliff geometry. |
| Clip / overhang policy | UNRESOLVED | No cliff clipping path or bounds contract. |
| Explicit cliff draw band | ABSENT | Current insertion sequence is not a cliff band contract. |
| Actual Pixi cliff golden | BLOCKED | No cliff placement path to feed a target-renderer fixture. |
| Multi-tile-size renderer validation | NOT RUN | No cliff placement path or Pixi golden harness. |

## 7. Safe next step

The next valid engineering gate is a renderer-neutral cliff placement DTO/plan contract and an isolated Pixi test harness design. That work must consume owner-approved semantic feature data and approved geometry; it must not infer numeric anchors, offsets, destination dimensions, crop, or clipping from the ground sprite path. The harness should capture both the resolved placement plan and actual Pixi output, with explicit draw-order and collision-independence assertions.

Until those prerequisites exist, do not calibrate or approve TER overlay coordinates and do not claim renderer QA complete.

## 8. Governance

This is a staging-only audit report. No runtime or source assets were changed; no MapDocument/MapLayerKind changes, asset bindings, World-of-vendrith integration, commit, push, PR, merge, branch switch, deployment, or hosted database action was performed.
