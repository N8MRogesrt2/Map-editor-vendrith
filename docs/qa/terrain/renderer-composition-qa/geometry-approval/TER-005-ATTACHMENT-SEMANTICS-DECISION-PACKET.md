# TER-005 Attachment Semantics Decision Packet

**Packet ID:** VMA-TER-005-ATTACHMENT-SEMANTICS-DECISION-001  
**Status:** OWNER_DECISION_RECORDED_MODEL_A_APPROVED / DESIGN_ONLY  
**Decision date:** 2026-11-24  
**Scope:** Renderer-neutral semantics for choosing the two canonical `boundarySegments` referenced by one TER-005 `CLIFF_FOOT` placement.

## 1. Recorded owner decision

The owner approved **Model A — Explicit Boundary-Role Annotation**.

The approved design contract is:

1. Each logical `CliffFeature` segment has a stable `featureSegmentId`.
2. Canonical map-wide boundary records may carry an explicit `boundaryRole` with exactly these supported values:
   - `upper_attachment`
   - `lower_attachment`
3. The upper and lower roles each resolve to exactly one canonical boundary record, scoped to the same `ownerFeatureId` and `featureSegmentId`.
4. The two roles must reference different canonical boundary records.
5. Corner/junction topology must be disambiguated upstream. The resolver does not support one-to-many attachment references.
6. Missing, duplicated, contradictory, malformed, wrong-owner, wrong-segment, or elevation-ineligible annotations fail closed. Both output attachments remain null.
7. Multiple disconnected cliff runs are represented by distinct stable `featureSegmentId` identities; they do not collapse into one ambiguous segment.
8. No role is inferred from source pixels, edge direction, array order, nearest-edge heuristics, renderer coordinates, or lexicographic IDs.

**Not approved:** persisted schema migration, sidecar parser/serializer changes, planner/editor/runtime wiring, Pixi renderer integration, geometry profile values, asset integration, or repository integration.

## 2. Established evidence and unchanged invariants

1. `CliffFeature` remains the single logical geometry owner.
2. `CliffFeaturesSidecar.boundarySegments` remains map-wide; each canonical unit edge occurs once.
3. A cliff candidate must be canonically owned by the feature and satisfy `owner.elevation > lowSideElevation`.
4. A shared edge owned by the higher neighboring feature is not reassigned.
5. Equal-height shared edges emit no cliff art.
6. Exterior edges may have `adjacentFeatureId = null` and explicit `lowSideElevation`.
7. TER-005 source upper/lower loci remain source-art constraints, not logical selectors.
8. Two attachments constrain one `CLIFF_FOOT` placement, not two placements.
9. Collision and walkability remain sourced from logical feature data.
10. Numeric renderer geometry remains unresolved; Pixi remains blocked pending an approved geometry profile and harness.

## 3. Required metadata contract

| Field | Scope | Rule |
|---|---|---|
| `id` | canonical boundary record | stable, globally unique boundary ID |
| `ownerFeatureId` | canonical boundary record | must match the logical CliffFeature owner |
| `featureSegmentId` | canonical boundary record | stable identity of the logical cliff run/segment |
| `boundaryRole` | annotated canonical boundary record | `upper_attachment` or `lower_attachment` |
| `lowSideElevation` | canonical boundary record | integer and strictly below owner elevation |

The role is semantic metadata only. It does not encode orientation, source-image pixels, screen-space position, or renderer transforms.

## 4. Resolution and fail-closed rules

For a requested pair `(featureId, featureSegmentId)`:

1. Read only canonical records matching both owner and segment identity.
2. Require globally unique canonical IDs.
3. Require supported explicit role labels, integer low-side elevation, and strict cliff-emission elevation.
4. Require exactly one record for each role.
5. Require upper and lower to be distinct canonical records.
6. On any error or ambiguity, return `FAIL_CLOSED` and set both attachments to null.
7. Never select by source pixel loci, edge direction, array order, nearest edge, renderer coordinates, or lexicographic ID.
8. Upstream topology authoring must resolve corner/junction semantics before annotations reach this resolver. If it cannot provide one record per role, no attachment is emitted.

## 5. Fixture matrix

| Fixture | Required behavior |
|---|---|
| Straight single-edge run | exactly one explicit upper and lower record |
| Straight multi-edge / multi-cell face | role labels identify semantic limits, not longitudinal edges |
| Convex outer corner | upstream disambiguation yields unique roles or fail closed |
| Concave inner corner / L footprint | no inferred crossing or turn collapse; ambiguous role fails closed |
| Three-feature junction | canonical owner preserved; unique annotations or fail closed |
| Four-feature junction | no duplicated/reassigned shared edge; unique annotations or fail closed |
| Diagonal-only contact | vertex contact is not edge adjacency |
| Unequal-height neighbors | canonical higher-side owner only |
| Equal-height neighbors | no cliff attachment |
| Exterior/map edge | explicit valid low-side elevation required |
| Multi-cell vertical face | one placement and two distinct semantic boundary references |
| Disconnected cliff runs | distinct stable `featureSegmentId` per logical run |

This matrix defines contract expectations; it does not claim all geometry fixtures have been constructed or rendered.

## 6. Remaining implementation ownership question

The owner has approved the metadata and fail-closed semantics. The authoritative producer and enforcement point for writing/validating `featureSegmentId` and `boundaryRole` are not yet assigned. This must be resolved before any persisted sidecar/schema implementation.

## 7. Implementation gate and governance

The pure staging resolver and tests may be used to validate this design. They are not wired to persisted topology, DTO production, planner, editor, or renderer.

Until a separate implementation authorization:
- keep existing candidate analyzer behavior unchanged;
- do not modify canonical sidecar data or persisted schema;
- do not change runtime/editor/planner code or source assets;
- do not resolve numeric anchors, scale, offsets, bounds, clipping, overhang, or z-index;
- do not change World-of-vendrith;
- do not commit, push, open a PR, merge, or deploy.

## 8. Evidence references

- `TER-005-EXPLICIT-BOUNDARY-ROLE-CONTRACT-PROPOSAL.md`
- `TER-005-EXPLICIT-BOUNDARY-ROLE-RESOLUTION-QA.md`
- `resolve-ter005-boundary-role-attachments.mjs`
- `resolve-ter005-boundary-role-attachments.test.mjs`
- `TER-005-FEATURE-BOUNDARY-PLACEMENT-DTO.md`
- `TER-005-FEATURE-BOUNDARY-PLACEMENT-DTO.json`
- `TER-005-RENDERER-GEOMETRY-PHASE-1.md`
