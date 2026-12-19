# Cliff Placement Plan — Staging Test Report

**Result:** OWNER-APPROVED SEMANTIC ASSET MAPPING IMPLEMENTED — 15/15 TESTS PASS  
**Date:** 2026-11-23  
**Location:** Local Codespaces staging only.

## Owner-approved baseline applied

The five approved decisions are recorded in `OWNER-DECISIONS-CLIFF-OVERLAY.md`:
1. Integer logical `(x, y)` cells with top-left origin and directed boundaries.
2. Semantic draw bands ordered back-to-front: ground, foot, face, ridge top, world objects, editor selection/debug.
3. Cliff logical feature records separate from visual placements and `MapLayerKind`.
4. Stable placement identity and deterministic variant key; no runtime randomness or traversal-order dependence.
5. Collision/walkability supplied explicitly by logical feature data, never inferred from artwork.

The owner approved the visual-to-logical mapping on 2026-11-23. The approved mapping is recorded in `CLIFF-ASSET-VISUAL-LOGICAL-MAPPING-PROPOSAL.md`.

## Staging implementation

Files:
- `cliff-placement-plan.mjs` — renderer-neutral reference planner.
- `cliff-placement-plan.test.mjs` — Node built-in test suite.
- `CLIFF-ASSET-VISUAL-LOGICAL-MAPPING-PROPOSAL.md` — owner-approved semantic mapping and adjacency evidence.

Planner behavior:
- Accepts explicit artwork intents; it does not infer arbitrary TER roles from junction/corner topology.
- Exports the semantic mapping for TER-004 ridge-top variants, TER-003 face variants, TER-005 foot variants, and fixed TER-007 A/B/C/D corner roles.
- Keeps TER-007-A/B/C/D as distinct outer-left, outer-right, inner-left, and inner-right roles.
- Records the approved vertical turn pairings: C above B (left turn), D above A (right turn).
- Marks TER-007 corner placements as `OPAQUE_COMPOSITE` with `autoDecompose: false`; the planner will not automatically stack ridge/face/foot roles beneath or above those composites.
- Validates logical integer cells and directed boundary endpoints.
- Requires explicit collision profile.
- Requires asset catalog entries to be marked approved and role-compatible; tests use synthetic fixture assets only. This mapping does not itself approve real assets or licenses.
- Creates stable placement IDs including authored orientation.
- Chooses variants deterministically from document/feature/placement/asset revision identity.
- Sorts placements by approved semantic band and stable placement ID.
- Preserves collision profile independently from visual placements.
- Leaves crop, anchor, draw offset, destination bounds, and clipping explicitly null with `geometryStatus: UNRESOLVED`.

## Test results

Command:
`node --test .terrain-transfer-staging/renderer-composition-qa/cliff-placement-plan.test.mjs`

- Tests: 15
- Passed: 15
- Failed: 0
- Skipped: 0
- Duration: approximately 93 ms

Covered:
- approved draw-band order;
- semantic asset-to-role mapping for TER-003/004/005 and fixed TER-007 orientations;
- approved TER-007 vertical pairings;
- opaque composite-corner behavior and no auto-decomposition;
- deterministic ordering independent of input traversal;
- stable variant choice and variant key;
- orientation-sensitive identity;
- duplicate identity rejection;
- unapproved asset and role mismatch rejection;
- directed-boundary coordinate validation;
- exactly-one source cell/boundary validation;
- collision profile independence;
- unresolved geometry remains unfilled;
- missing collision profile rejection.

Additional repository hygiene:
- `git diff --check`: PASS.
- Branch remains `main`.
- No tracked source files changed; all work remains in the existing untracked staging tree.

## Limits

This is a staging reference implementation, not production integration. It is not imported by the Map Editor and does not touch World-of-vendrith.

Not tested or implemented:
- real TER asset binding or licensing;
- crop/anchor/offset/overhang/clipping geometry;
- automatic derivation of a complete corner arrangement from an arbitrary feature footprint;
- adjacent-duplicate neighborhood policy;
- PixiJS rendering or golden PNG generation;
- runtime collision behavior.

## Governance

- Five owner-approved semantic/design decisions: RECORDED.
- Visual-to-logical mapping and TER-007 adjacency: OWNER-APPROVED.
- Staging planner semantic mapping tests: PASS 15/15.
- Runtime renderer: NOT CHANGED.
- MapDocument v1 / MapLayerKind: NOT CHANGED.
- Asset binding/integration: NOT CHANGED / NOT PERFORMED.
- Commit/push/PR/merge/deployment: NOT PERFORMED.

**Next gate:** define and separately approve role-specific numeric crop/anchor/offset/overhang/clipping geometry and the variant-neighborhood policy. Golden-render preparation remains blocked until those details and the runtime overlay path are available.
