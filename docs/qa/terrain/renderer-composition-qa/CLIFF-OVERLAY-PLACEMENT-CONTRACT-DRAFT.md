# Cliff Overlay Placement Contract — Owner-Approved Semantic Baseline

**Status:** OWNER-APPROVED SEMANTIC BASELINE — GEOMETRY STILL TBD  
**Scope:** Renderer-neutral description of cliff overlay placement for the Map Editor.  
**Authority:** Existing TER source review and renderer inspection; no new artwork rules are approved here.

## 1. Purpose

Define the data contract needed to describe cliff artwork placements independently of PixiJS. The contract is intended to make anchor, crop, overhang, clipping, ordering, and collision behavior explicit before a renderer path is implemented.

This document does not add runtime behavior, bind assets, approve licenses, or authorize repository integration.

## 2. Non-goals and safeguards

- Do not treat a terrain junction classification as a complete artwork-placement instruction.
- Do not infer crop rectangles, anchors, offsets, clipping bounds, or draw order from opaque contact sheets.
- Do not assume a 64×64 source image maps to a 32×32 logical tile (or any other scale) until verified against source-art geometry and owner-approved conventions.
- Do not infer a snow-covered cliff or snow/cliff transition. TER-006 remains snow ground only.
- Do not make visual overlays determine walkability or collision.
- Do not change MapDocument v1, MapLayerKind, runtime rendering, asset bindings, or repository contents as part of this draft.

## 3. Placement record

A renderer-neutral placement record SHOULD carry the following fields. Requiredness is at the contract level; values marked TBD must remain unresolved until verified.

| Field | Meaning | Current decision |
|---|---|---|
| placementId | Stable identity for this planned placement | Required; deterministic |
| featureId | Logical cliff feature that generated the placement | Required |
| sourceCell / sourceBoundary | Logical cell or directed boundary segment from which it originates | Required; integer (x,y), top-left cell origin, directed start/end edges APPROVED |
| role | Artwork role: ridge/top, face, foot, or corner | Required |
| assetRef | Approved asset identifier and source provenance | Required before rendering |
| authoredOrientation | Source-authored orientation, where applicable | A/B/C/D only for TER-007 as reviewed |
| sourceCrop | Rectangle in source-image pixels: x, y, width, height | TBD; never guessed |
| anchor | Logical anchor cell plus named anchor point | Required; coordinate convention approved, per-role anchor selection TBD |
| drawOffset | Integer destination offset relative to anchor | TBD |
| destinationBounds | Destination rectangle including any overhang | TBD |
| clipPolicy | No clip / feature clip / map-boundary clip / other approved policy | TBD |
| clipBounds | Explicit clipping rectangle when clipping is used | TBD |
| drawBand | Semantic ordering band, not a raw numeric z-index | Required; back-to-front order OWNER-APPROVED |
| variantKey | Stable key for deterministic variant selection | Required when variants exist |
| collisionSemantics | Independent logical collision/walkability result | Required; not derived from artwork |
| provenance | Source package, file path, revision/hash, and review status | Required |

Coordinates and rectangles MUST declare their coordinate space (source pixels, logical tile units, or renderer pixels). Mixing spaces without an explicit conversion is invalid.

## 4. Semantic artwork roles

The role names below describe intended visual responsibilities only. They do not by themselves establish crop geometry or placement.

- **RIDGE_TOP — TER-004:** top/ridge surface. Walkability and collision remain a separate feature decision.
- **CLIFF_FACE — TER-003:** vertical face below/along the ridge.
- **CLIFF_FOOT — TER-005:** lower transition/foot joining the face to the walkable ground surface.
- **CLIFF_CORNER — TER-007:** corner transition using only the reviewed authored orientations A, B, C, and D.

TER-001 and TER-002 remain ground-surface roles, not cliff overlays. TER-006 remains snow ground and is excluded from cliff overlay roles.

## 5. Anchor and coordinate contract

The placement planner MUST distinguish:
1. logical map coordinates;
2. source-image pixel coordinates;
3. destination/render pixel coordinates.

The owner-approved convention is:
- logical map cells use integer `(x, y)` coordinates with top-left cell origin;
- cell centers and edge midpoints derive from cell bounds;
- boundary segments are directed and record start cell/edge and end cell/edge; direction is part of identity;
- source crop coordinates are source-image pixels; destination placement is expressed in logical tile units before renderer conversion;
- pixel rounding occurs only at final render-pixel conversion.

**Unresolved:** per-role anchor point selection, attachment cell/boundary, document-aware tile-size conversion profile, and numeric offsets. No numeric placement values are approved by this draft.

## 6. Crop, overhang, and clipping

A crop is a source-image rectangle and MUST be recorded explicitly. Atlas-region cropping alone does not define destination overhang or clipping.

For every placement, the eventual renderer contract must make clear:
- the source crop rectangle;
- the destination rectangle after scale;
- the overhang beyond the logical anchor cell;
- the clip policy and clip rectangle;
- behavior at map edges and adjacent feature boundaries.

Unknown crop/overhang/clipping values remain TBD until the source PNG geometry is inspected and the owner approves the mapping. No crop should be synthesized from visual guesses.

## 7. Draw-order bands

**Owner-approved back-to-front semantic order (2026-11-23):**

1. GROUND_BASE
2. CLIFF_FOOT
3. CLIFF_FACE
4. CLIFF_RIDGE_TOP
5. WORLD_OBJECTS
6. EDITOR_SELECTION_AND_DEBUG

This is semantic order only; no numeric Pixi z-index values are assigned. Placements sort by band and then stable placement identity. Golden renders must still validate overlap behavior, especially where face, foot, ridge, and opaque TER-007 composites meet. Any interleaving must be an explicit semantic rule, never an accidental consequence of scene insertion order.

## 8. Determinism and variant selection

Variant choice MUST be deterministic for the same document, feature identity, and asset revision. The key SHOULD include stable logical identity (for example, map/document identity plus feature and cell/boundary identity) and MUST NOT depend on traversal order, wall-clock time, or random state.

Adjacent-duplicate avoidance, if required, must be a deterministic constraint over the relevant neighborhood. The exact variant pool and duplicate rule remain TBD until the approved source assets and desired visual behavior are documented.

## 9. Collision and walkability separation

Visual placement is descriptive only. Walkability and collision MUST be supplied by the logical feature/map model and evaluated independently of the selected sprite, crop, anchor, or draw band.

In particular, TER-004 ridge appearance does not automatically make a cell walkable or non-walkable. That semantic decision requires a separate owner-approved feature rule and tests.

## 10. Validation requirements before runtime implementation

A future placement-plan builder should have unit tests for:
- valid role and asset-role compatibility;
- coordinate-space declarations and rectangle validity;
- anchor and offset resolution;
- destination bounds and map-edge clipping;
- deterministic variant selection and duplicate constraints;
- stable ordering independent of traversal order;
- collision/walkability independence from visual placements;
- missing or unapproved asset provenance being rejected.

A later PixiJS golden-render suite should cover GF-CLIFF-001 through GF-CLIFF-009 from the readiness report, with saved inputs, placement plans, rendered PNGs, and an explicit pixel-diff policy.

## 11. Decisions still required

The following are blockers, not implementation defaults:

1. Per-role logical anchor point and attachment cell/boundary (the general coordinate convention is approved).
2. Exact source crop rectangles for each approved artwork role/orientation.
3. Integer draw offsets and destination bounds, including overhang.
4. Clipping policy and bounds for feature joins and map edges.
5. Golden-render validation of the approved semantic draw-band order and explicit overlap rules, including TER-007 composites.
6. Logical cliff feature authoring/storage model, independent of MapLayerKind.
7. TER-004 walkability/collision semantics.
8. Variant pool, stable key definition, and adjacent-duplicate policy.
9. Asset provenance/license status and final owner approval for each role.

## 12. Governance and current result

- **Contract:** OWNER-APPROVED semantic baseline; numeric geometry remains TBD.
- **Asset binding:** NOT CHANGED.
- **Runtime renderer:** NOT CHANGED.
- **Placement planner:** staging reference implemented; unit tests PASS 12/12.
- **Golden renders:** NOT RUN; blocked until geometry is measured and a runtime overlay path exists.
- **Asset integration:** NOT AUTHORIZED / NOT PERFORMED.
- **Repository operations:** no commit, push, PR, merge, branch switch, or deployment.

**Next gate:** complete role-specific source-to-destination geometry proposals and obtain separate approval for anchor, scale, offset, destination bounds, clipping, and variant-neighborhood rules. The full 64×64 source canvas is measured and opaque; that source measurement does not approve destination geometry. Then extend the staging planner and proceed to golden-render preparation. Numeric geometry remains TBD until measured and explicitly approved.
