# Renderer Calibration Test Contract — TER Cliff Composition

**Contract:** `VMA-RENDERER-CAL-001`  
**Status:** **BLOCKED — NO CLIFF OVERLAY PLACEMENT / RENDER PATH**  
**Scope:** staging-only test contract; no runtime implementation or asset integration.

## 1. Purpose

Define the evidence and test gates required to calibrate TER-003 (face), TER-004 (ridge/top), TER-005 (foot), and TER-007 (corner) against the actual World Builder renderer. This contract does not invent geometry or substitute a hand-built composite for a renderer test.

## 2. Source-backed renderer facts

The source inspection recorded in `RENDERER-COMPOSITION-QA-READINESS.md` inspected the target World-of-vendrith snapshot `ffb9d5b987c16264b33e45a1b36d8239604b4300` and found:

- Existing ground cells are positioned at `x * document.tileSize`, `y * document.tileSize` and sized to `document.tileSize × document.tileSize`.
- Pixi atlas cropping uses the declared atlas region rectangle. That does not define destination anchors, overhang, or clipping.
- The junction resolver classifies adjacency/topology but does not choose artwork, crop, anchor, offset, clipping, or z-order.
- The current layer model has `ground`, `objects`, and `collision`; no cliff overlay layer kind was found.
- The terrain render plan emits ground-terrain information, not cliff overlay placements. No cliff overlay render branch or cliff-specific draw band was found.

**Interpretation:** the ground path provides a known reference for ground-cell calibration only. It is not evidence for cliff placement. A true TER cliff calibration/golden render cannot run until an explicit overlay placement path exists.

## 3. Calibration fixture contract

| Fixture | Required test | Current disposition |
|---|---|---|
| CAL-GROUND-001 | Verify ground origin and destination dimensions using actual `document.tileSize` values | Existing implementation evidence only; not cliff calibration |
| CAL-CLIFF-001 | Verify TER-004 ridge placement relative to an authored logical feature anchor | Blocked: no overlay placement path |
| CAL-CLIFF-002 | Verify TER-003/TER-005 crop, anchor, overhang, clipping, and adjacency | Blocked: no overlay placement path |
| CAL-CLIFF-003 | Verify TER-007 A/B/C/D authored orientation, destination bounds, and joins | Blocked: no overlay placement path |
| CAL-CLIFF-004 | Verify explicit ordering against ground, objects, selection, and debug overlays | Blocked: no overlay draw bands |
| CAL-CLIFF-005 | Verify map-edge termination and collision/walkability independence | Blocked: no overlay path / logical feature contract |

## 4. Mandatory assertions when implementation exists

1. The fixture records the exact `MapDocument` and its `tileSize`; it must not silently substitute the 32px default.
2. The placement plan exposes coordinate space, source crop, anchor, integer draw offset, destination bounds, clipping policy, and semantic draw band for each placement.
3. The same document and feature identity produce the same placement plan regardless of traversal order.
4. TER-007 is treated as one authored opaque composite per A/B/C/D orientation; no decomposition into other TER roles without a separately approved rule.
5. Pixel output is rendered by the target Pixi renderer. A static Node canvas or manually composed board is not a renderer golden.
6. Ground, visual overlay, objects, and editor/debug overlays have explicit ordering assertions.
7. Collision and walkability are asserted from logical map/feature data independently of the selected image or draw order.
8. Map-edge clipping and feature-boundary behavior are tested with explicit expected bounds.
9. Pixel-diff thresholds are documented; a numeric seam metric alone is not visual approval.

## 5. Geometry that remains unresolved

No numeric value is approved here for scale, anchor, offset, crop, destination bounds, overhang, or clip rectangle. The owner-approved semantic draw-band order is recorded in `OWNER-DECISIONS-CLIFF-OVERLAY.md`; the TER-007 corner role-to-band/overlap mapping remains unresolved. The source-art scale/anchor sweep is a geometry experiment only. In particular, 64×64 source art does not automatically imply 0.5× scaling to a 32×32 logical cell, and a ground-cell transform cannot be reused as an overlay transform without evidence.

## 6. Exit criteria

This contract may move from BLOCKED only after:

- the renderer-neutral cliff placement contract has owner-approved geometry values;
- the target application implements a dedicated overlay placement/render path;
- a test harness can capture both the placement plan and actual Pixi output;
- fixtures cover more than one `document.tileSize`;
- golden images and a pixel-diff policy are generated/documented;
- draw ordering, map-edge behavior, deterministic placement, and collision independence pass.

## 7. Current disposition and governance

- Ground coordinate reference: **SOURCE-CONFIRMED**.
- Cliff overlay coordinate calibration: **BLOCKED / NOT RUN**.
- Actual Pixi cliff golden renders: **BLOCKED / NOT RUN**.
- Numeric scale, anchor, crop, offset, and clipping: **UNRESOLVED / NOT APPROVED**.
- Semantic draw-band order: **OWNER-APPROVED**; TER-007 role-to-band/overlap mapping remains **UNRESOLVED**.
- Runtime, assets, bindings, MapDocument, and production repositories: **UNCHANGED**.
- Commit, push, PR, merge, deployment, and asset integration: **NOT PERFORMED**.

The earlier source-art composition boards remain useful for source-edge review, but they do not satisfy this renderer calibration contract.
