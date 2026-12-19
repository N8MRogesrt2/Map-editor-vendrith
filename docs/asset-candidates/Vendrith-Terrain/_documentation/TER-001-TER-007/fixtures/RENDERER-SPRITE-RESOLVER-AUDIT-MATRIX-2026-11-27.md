# Stage 5 — Renderer & Sprite Resolver Audit Matrix (2026-11-27)

**Disposition:** AUDIT COMPLETE / RENDERER AND RESOLVER ABSENT  
**Mode:** Read-only source and test inspection.

| Area | Expected implementation evidence | Finding |
|---|---|---|
| App shell | Frontend framework, app entry point | Not present |
| Canvas | Canvas/WebGL/2D drawing component | Not present |
| Asset registry | Runtime allow-list, hashes, asset ID mapping | Candidate archive only; no TER runtime registry |
| Sprite resolver | Topology → TER-003/004/005/007 role selection | Not present |
| TER-007 | Outer/inner/junction A/B/C/D deterministic selection | Not present |
| Transform | 64→logical cell scale, anchors, offsets, crop | Not specified |
| Layering | Grass/ridge/face/foot/ground draw contract | Not specified |
| Rendering tests | Golden captures, pixel diffs, scale tests | Not present |
| Collision | Explicit collision/navigation projection | Not present |
| State integration | Single complete-state `applyState` callback | Present as boundary only |

## Regression

`node --test editor/tests/*.test.mjs` → **71 pass / 0 fail / 0 skipped**.

These tests exercise state lifecycle and persistence. They do not exercise renderer, canvas, sprite selection, topology-to-art projection, pixel composition, or collision.

## Decision gates

- Do not promote TER candidate archives to runtime assets.
- Do not infer tile size, transform, anchor, crop, clipping, or z-order from contact sheets.
- Do not treat `applyState` as an implemented renderer.
- Do not infer collision or walkability from opaque art.
- Any renderer implementation requires separate authorization and an implementation plan.
