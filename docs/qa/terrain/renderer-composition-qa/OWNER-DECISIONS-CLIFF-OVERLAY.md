# Owner Decision Sheet — Cliff Overlay Contract

**Status:** OWNER-APPROVED — DESIGN CONTRACT BASELINE  
**Approval:** The owner approved all five proposals in this sheet on 2026-11-23.  
**Scope:** Design baseline for future cliff overlay placement planning only.  
**Safety:** This approval does not authorize runtime renderer changes, asset binding, asset integration, or changes to World-of-vendrith.

## Decision 1 — Logical coordinate convention

**APPROVED**
- Logical map cells use integer `(x, y)` coordinates.
- Cell origin is the top-left corner of the cell.
- Cell centers and edge midpoints are named anchor points derived from cell bounds, not arbitrary pixel coordinates.
- A boundary segment is directed and records its start cell/edge and end cell/edge. Direction is part of identity, not inferred from renderer traversal.
- Source crop coordinates remain source-image pixels. Destination placement is expressed in logical tile units first, then converted to render pixels by the renderer.
- Pixel rounding occurs only at final render conversion; the placement plan retains logical values.

**Still TBD:** Per-role anchor point selection and all numeric offsets/crop dimensions.

## Decision 2 — Semantic draw-band order

**APPROVED — back to front**
1. `GROUND_BASE`
2. `CLIFF_FOOT`
3. `CLIFF_FACE`
4. `CLIFF_RIDGE_TOP`
5. `WORLD_OBJECTS`
6. `EDITOR_SELECTION_AND_DEBUG`

Constraints:
- This is semantic order only; no numeric z-index values are assigned.
- The order must be validated by golden renders, especially where face/foot/top overlap.
- Any required interleaving must be an explicit semantic rule, never an accidental consequence of scene insertion order.
- Placements sort deterministically by band, then stable placement identity.

## Decision 3 — Logical cliff feature model

**APPROVED**
A cliff is represented as a logical feature record, separate from visual placements and separate from `MapLayerKind`.

Conceptual fields:
- `featureId`: stable identifier.
- `featureType`: cliff/ridge feature kind.
- `footprint`: logical cells owned or affected by the feature.
- `boundarySegments`: directed logical edges describing ridge/face boundaries.
- `cornerTopology`: optional topology classification; never an artwork instruction by itself.
- `collisionProfile`: explicit logical walkability/collision data, independent of selected artwork.
- `sourceRevision`: source map/feature revision used for deterministic planning.

The pure planner consumes this feature record and approved asset-role metadata and returns renderer-neutral placements. It does not mutate the map document or infer collision from sprites.

**Still TBD:** Authoring UX, persistence/schema version, and exact footprint/boundary encoding.

## Decision 4 — Determinism

**APPROVED**
- Each placement gets a stable ID derived from feature ID + logical source cell/boundary + role + authored orientation.
- Variant selection uses a stable key from document identity + feature ID + placement identity + asset revision.
- No wall-clock time, random runtime state, or array traversal order may affect variant choice.
- Adjacent-duplicate avoidance is deterministic and tested against a declared neighborhood.

**Still TBD:** Exact variant pool, neighborhood, and duplicate policy after asset variants are approved.

## Decision 5 — Collision and walkability

**APPROVED**
- Collision/walkability comes from the logical feature/map model only.
- Artwork roles, including TER-004 ridge top, never implicitly set collision.
- A feature without an explicit collision profile is non-authoritative for collision and must not silently derive a rule from its sprite.

## Decisions deliberately not covered by this approval

These remain unresolved and MUST NOT be guessed:
- source crop rectangles;
- numeric anchor coordinates and draw offsets;
- pixel overhang and clipping bounds;
- TER-004 walkability semantics for actual map content;
- exact TER-007 topology-to-orientation mapping beyond the reviewed A/B/C/D source distinction;
- asset license/provenance and final asset approval.

These require source-art measurement and/or separate owner direction.

## Governance

- **Five design decisions:** OWNER-APPROVED.
- **Placement contract:** approved as a semantic/design baseline; numeric geometry remains TBD.
- **Runtime renderer / MapDocument v1 / MapLayerKind:** NOT CHANGED.
- **Asset binding / asset integration:** NOT CHANGED / NOT AUTHORIZED.
- **Golden renders:** NOT RUN.
- **Repository operations:** no commit, push, PR, merge, branch switch, or deployment.

**Next gate:** implement and test a pure renderer-neutral placement planner in staging. PixiJS integration and golden rendering remain separate future approvals.
