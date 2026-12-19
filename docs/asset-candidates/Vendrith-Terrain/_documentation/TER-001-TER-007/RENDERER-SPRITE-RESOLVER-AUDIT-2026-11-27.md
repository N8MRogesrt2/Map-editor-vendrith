# Stage 5 — Renderer & Sprite Resolver Audit

Date: 2026-11-27  
Repository: `Map-editor-vendrith`  
Branch / worktree: inspected in place; no branch operation performed  
Mode: **READ-ONLY**  
Disposition: **AUDIT COMPLETE — NO RENDERER OR SPRITE RESOLVER IMPLEMENTED**

## 1. Executive finding

The current repository contains a framework-neutral editor lifecycle and persistence foundation, but **does not contain a frontend application, canvas renderer, tile renderer, sprite atlas/tileset loader, cliff topology-to-sprite resolver, or runtime visual test harness**.

The `MapEditorRuntime.applyState(completeState, metadata)` callback is an integration boundary for a future UI/store/renderer. It is not itself a renderer and does not specify image placement, source rectangles, destination rectangles, anchors, clipping, z-order, or sprite selection.

Therefore Stage 4's renderer-backed visual composition QA cannot be executed against the current implementation. The correct result is a confirmed implementation gap, not a failed renderer test.

## 2. Inspected repository surfaces

- `editor/README.md` and all files under `editor/core/` and `editor/tests/`.
- `README.md`, `docs/architecture/OPTION-B-COMBINED-STATE-FOUNDATION.md`.
- `assets/`, `map-data/`, and `tools/validation/`.
- TER-001–TER-007 candidate package and the Stage 3/4 cliff audit evidence.

The editor directory contains core state services and unit tests only:
- `combined-state-history.mjs`
- `combined-state-recovery.mjs`
- `combined-state-revision.mjs`
- `hierarchy-provenance-sidecar.mjs`
- `map-editor-runtime.mjs`
- `map-snapshot-v4.mjs`
- `persistence-service.mjs`

No application entry point, frontend framework setup, renderer module, canvas component, sprite resolver, atlas manifest, tileset registry, or render golden fixture was found. There is no repository-root `package.json`; the existing tests run directly with Node's built-in test runner.

## 3. Audit matrix

| Concern | Evidence found | Result |
|---|---|---|
| Frontend / application entry point | `editor/README.md` explicitly states none exists; root has no package manifest or app entry. | ABSENT |
| Canvas / tile renderer | No renderer module or canvas drawing implementation in inspected source. | ABSENT |
| Sprite / atlas / tileset loader | No atlas manifest, loader, or runtime asset registry for TER candidates. | ABSENT |
| TER-007 topology resolver | No source code mapping edge topology to A/B/C/D corner sprites. | ABSENT |
| TER-003/004/005 role resolver | No code selecting face/ridge/foot layers from cliff topology. | ABSENT |
| Transform contract | No source/destination rectangle, scale, anchor, pivot, offset, crop, or clipping contract. | ABSENT |
| Draw order | No renderer layer ordering or z-index contract. | ABSENT |
| Pixel sampling / scaling | No nearest-neighbor or 1×/2×/4× renderer configuration. | ABSENT |
| Runtime golden captures | No renderer-driven screenshot or pixel-diff suite. | ABSENT |
| Collision / navigation | No gameplay collision or walkability projection from cliff features. | ABSENT |
| State lifecycle boundary | Runtime exposes injected `applyState` and publishes complete document-plus-sidecar state. | PRESENT — NOT A RENDERER |
| Persistence / history tests | Existing Node tests cover state, history, recovery, snapshot, and persistence behavior. | PRESENT — NOT VISUAL |

## 4. Important architecture boundary

The runtime's `applyState` callback is the intended atomic hand-off to a future editor store and renderer. A future renderer must consume the complete canonical state but must not become a second owner of map state, sidecar state, history, or persistence.

The asset packages under `docs/asset-candidates/` are archival candidates, not runtime assets. The only currently registered runtime terrain asset is VMA-GRASS-003 under `assets/terrain/grass/`. The TER candidate PNGs must not be loaded by an assumed runtime path or promoted implicitly.

## 5. Implications for the cliff asset family

No implementation evidence currently establishes:
1. How a `CliffFeature` / map-wide `boundarySegments` collection is projected into renderable segments.
2. How directed boundary ownership selects TER-003 face orientation or TER-004 ridge placement.
3. How TER-007 A/B/C/D are selected at outer corners, inner corners, and multi-edge junctions.
4. How TER-005 foot bands are attached to the same `CliffFeature` as TER-003.
5. How TER-002 ground and VMA-GRASS-003 grass are composed beneath/above cliff strata.
6. How source PNGs map to logical cells, destination rectangles, anchors, or offsets.
7. How the renderer handles overhang, alpha, clipping, overlap, and deterministic draw order.
8. Whether any visible cliff surface is walkable or collidable.

The Stage 3 geometry contract and source-art seam checks remain valid within their existing scope. They cannot substitute for a sprite resolver or a renderer.

## 6. Regression verification

Executed:
`node --test editor/tests/*.test.mjs`

Result on 2026-11-27:
- **71 tests passed**
- **0 failed**
- **0 skipped**
- Tests cover combined-state history, gesture coalescing/cancel, recovery, revision ownership, provenance validation, runtime lifecycle, Snapshot v4 migration, and canonical persistence.
- None of these tests exercise image rendering, sprite resolution, TER topology projection, pixel composition, or collision.

The full test suite confirms the existing state foundation remains green; it does not reduce the renderer gap.

## 7. Required next implementation slice (not performed)

Before Stage 4 renderer-backed QA can be resumed, a separately authorized implementation plan should define the minimum renderer boundary:

1. **Asset registry:** explicit allow-listed runtime asset IDs and immutable source hashes. Candidate archive remains separate until approval and license gates clear.
2. **Topology projection:** deterministic conversion from map-wide boundary segments to render primitives, preserving one owner per edge and stable IDs.
3. **Sprite resolver:** explicit role selection for TER-003/004/005 and TER-007 A/B/C/D; no implicit mirror/rotation.
4. **Placement contract:** source size, logical cell size, destination rectangle, anchor/pivot, offset, crop, overhang and clipping semantics.
5. **Layer contract:** deterministic ordering for grass, ridge, face, foot, and lower ground without confusing visual ordering with numeric gameplay elevation.
6. **Renderer:** pure render-plan generation separated from drawing; nearest-neighbor pixel-art scaling.
7. **Golden fixtures:** straight cliff, outer headland, inner alcove, one-high/three-low and four-feature junction; captures at 1×/2×/4× with pixel-diff assertions.
8. **Gameplay semantics:** collision/navigation/walkability must be explicit data, not inferred from opaque sprite pixels.
9. **State integration:** renderer consumes the complete state through the single runtime `applyState` boundary; it creates no parallel state or persistence owner.

This is a proposed audit-derived work sequence only. No architecture option, transform, tile size, renderer framework, or runtime asset acceptance is approved by this report.

## 8. Final disposition

**Stage 5 is complete as a read-only audit.** It confirms the renderer/sprite-resolver implementation is absent from the current Map-editor-vendrith repository. Consequently, the cliff asset family remains not renderer-tested and not runtime-ready.

No source code, PNG, asset staging, schema, database, or World-of-vendrith repository was modified. No commit, push, PR, merge, branch switch, deployment, or hosted database operation was performed.
