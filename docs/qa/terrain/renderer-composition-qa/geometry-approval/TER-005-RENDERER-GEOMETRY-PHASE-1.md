# TER-005 Renderer Geometry — Phase 1: Datum Approval and Renderer Boundary

**Contract:** VMA-TER-005-RENDERER-GEOMETRY-001  
**Status:** SOURCE DATUMS AND FEATURE_BOUNDARY MODEL OWNER-APPROVED — PIXI CALIBRATION BLOCKED  
**Date:** 2026-11-23  
**Scope:** TER-005 A–D only; staging audit and renderer-neutral geometry preparation.

## 1. Owner-approved source datums

The owner approved both source-edge loci on 2026-11-23, shared across TER-005 A–D:

| Datum | Source-pixel locus | Renderer-neutral meaning |
|---|---|---|
| FOOT_UPPER_JOIN_EDGE | x=0..63, y=0 | Authored upper seam of the foot band; joins the face side under the approved shared CliffFeature ownership model |
| FOOT_GROUND_JOIN_EDGE | x=0..63, y=63 | Authored lower seam of the foot band; joins the TER-002-v2 ground side |

These are 64-pixel edge loci, not point anchors. They do not specify a destination coordinate, a cell, a feature vertex, or an offset.

## 2. Renderer facts and hard limitation

The Map-editor-vendrith checkout is a foundation repository: editor/README.md reserves the editor for future implementation and the repository contains no Pixi renderer, application package, or active render-plan source. A prior read-only audit of the pinned World-of-vendrith snapshot found an active Pixi ground path but no cliff-overlay placement path, DTO, or cliff render-plan branch.

Therefore no actual TER-005 Pixi placement or golden render can be executed in this workspace. Ground sprite placement (x * document.tileSize, y * document.tileSize) is not evidence for overlay placement and must not be copied as a cliff transform.

## 3. Geometry model candidate for TER-005

**Owner-approved model: FEATURE_BOUNDARY (2026-11-23).**

Reason: TER-005 has two approved source seam datums and one logical CliffFeature owner under Model A. A renderer-neutral placement should be derived from that feature's authoritative topology, with the two source-edge loci constraining opposite ends of the visual band. Neither edge alone defines the placement origin.

The candidate relationship is:

- Upper source datum → face/foot adjacency owned by the same CliffFeature.
- Lower source datum → foot/ground adjacency against TER-002 ground.
- Placement identity → one CLIFF_FOOT visual placement for the logical feature segment, not one placement per datum.
- Variant selection → deterministic A–D texture choice; no directional pairing rule is inferred.

The owner approved FEATURE_BOUNDARY on 2026-11-23. The model defines logical ownership and attachment derivation from CliffFeature topology; it does not approve a numeric renderer anchor point or destination-space transform.

## 3A. Owner decision — FEATURE_BOUNDARY

The owner explicitly approved the FEATURE_BOUNDARY model on 2026-11-23. This is now the governing renderer-neutral geometry ownership rule for TER-005 A–D:

- CliffFeature is the single logical geometry owner.
- TER-005 is one CLIFF_FOOT visual band/placement per logical feature segment.
- FOOT_UPPER_JOIN_EDGE constrains the face-side end of that band; FOOT_GROUND_JOIN_EDGE constrains the ground-side end.
- Placement is derived from authoritative feature topology, not from a guessed source-pixel point or a ground-sprite transform.
- Two source datums do not imply two placements.
- Collision and walkability remain properties of logical feature data, never of the visual sprite.

The approval does not set scale, destination bounds, point anchor, offset, overhang, clipping, overlap policy, numeric z-index, or runtime implementation.

## 4. Geometry fields: evidence and disposition

| Field | Evidence-backed state | Renderer decision |
|---|---|---|
| Source canvas | Full 64×64 RGBA source; opaque | Full source canvas is the only evidenced source rectangle; no smaller crop approved |
| Upper source datum | x=0..63, y=0 | Approved source locus only |
| Lower source datum | x=0..63, y=63 | Approved source locus only |
| Source-to-destination scale | 64×64 source; 32px logical cell appears in package convention only | UNRESOLVED; 0.5× remains a candidate, not a decision |
| Destination bounds | No renderer placement path or composed golden evidence | UNRESOLVED |
| Renderer anchor point | Edge loci do not identify a point or logical cell | UNRESOLVED |
| Draw offset / overhang | No destination bounds | UNRESOLVED |
| Clip policy / clip bounds | Opaque source has no alpha cutout | UNRESOLVED |
| Draw band | Semantic order previously owner-approved: GROUND_BASE → CLIFF_FOOT → CLIFF_FACE → CLIFF_RIDGE_TOP → WORLD_OBJECTS → EDITOR_SELECTION_AND_DEBUG | Semantic band retained; no numeric z-index |
| Collision / walkability | Must remain independent of visual art | No collision or walkability inferred |

## 5. Required next geometry inputs

Before any renderer geometry can be approved, the target renderer must expose or implement a dedicated cliff-overlay placement path and test harness. The harness must capture the placement DTO and actual Pixi output. Required fixture inputs:

1. A straight CliffFeature with TER-003 → TER-005 → TER-002 continuity.
2. Multi-cell vertical face depth and both seam datums visible in the same fixture.
3. At least two document.tileSize values; no implicit 32px assumption.
4. Map-edge termination and clipping.
5. Stable feature identity and deterministic variant choice.
6. Draw-band overlap with ground and objects.
7. Collision/walkability assertions sourced from logical feature data, not the sprite.

For TER-005, the initial calibration should compare a single whole-band placement constrained by both approved seam loci against any proposed split/overlap alternatives. Do not create two placements simply because there are two edge datums.


## 5A. Follow-on DTO contract

The owner-approved FEATURE_BOUNDARY model is now expressed as a renderer-neutral handoff contract in `TER-005-FEATURE-BOUNDARY-PLACEMENT-DTO.md` and its machine-readable companion `TER-005-FEATURE-BOUNDARY-PLACEMENT-DTO.json`. The DTO binds one `CLIFF_FOOT` placement to one logical `CliffFeature` segment and carries both topology attachments plus both approved source-art edge constraints. The initial `start.cell / start.edge / end.cell / end.edge` wording has been superseded after reconciliation with the approved map-wide `boundarySegments` design. Each attachment now references a canonical record by `{ boundarySegmentId, ownerFeatureId }`; endpoint/elevation data resolve from that record. Stable segment identity belongs to the approved conceptual geometry design, but no persisted schema, parser, serializer, migration, numeric geometry, or Pixi implementation is created here. The static contract test is `ter005-feature-boundary-placement-dto.test.mjs`; the staging-only pure validator and tests are `validate-ter005-feature-boundary-placement.mjs` and `ter005-feature-boundary-placement-validator.test.mjs`.

## 5B. Topology-reference reconciliation and validator

Read-only reconciliation used the owner-approved geometry baseline in `docs/asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/WORLD-OF-VENDRITH-CLIFF-FEATURE-RECONCILIATION.md`: the canonical `boundarySegments` collection is map-scoped, each edge is represented once, and each record carries stable identity plus ownership and directed grid geometry. The DTO now references those canonical records rather than using the obsolete cell/edge tuple. Attachment resolution must be unique, both owners must match the referenced `CliffFeature`, and each referenced edge must be one axis-aligned unit grid edge with integer vertices and integer `lowSideElevation`.

A pure staging validator rejects missing/ambiguous references, owner mismatches, invalid edge geometry, premature geometry resolution, and gameplay fields on the visual DTO. It validates supplied fixtures only; it is not wired into a runtime planner or persisted sidecar.

A follow-on candidate analyzer now enumerates only map-wide boundary records canonically owned by the feature and satisfying the strict cliff-emission relation (`owner elevation > lowSideElevation`). Tests cover a straight feature with multiple candidate edges, a shared edge owned by a higher adjacent feature, equal-height suppression, and fail-closed inputs. Crucially, it returns **no upper/lower attachment assignment**: the approved logical geometry contract defines boundary ownership and cliff emission but does not yet define which boundary records correspond to the two TER-005 source seam roles. Selecting them from image-space edge loci would conflate source pixels with map topology.

**Validation:** 26 renderer-composition test files; full-suite result recorded below. `git diff --check` and DTO JSON parsing pass.

## 6. Explicit non-decisions

This phase does not approve: a numeric point anchor; 0.5× scale; 32×32 destination bounds; source crop beyond the full canvas; offsets; overhang; clipping; overlap ownership; numeric z-index; a variant pairing; collision; walkability; MapDocument changes; runtime renderer implementation; or World-of-vendrith integration.

## 7. Governance

- Source PNGs: read-only; hashes unchanged.
- Map-editor-vendrith runtime/editor/planner: unchanged.
- World-of-vendrith: read-only GitHub source inspection only; no checkout or write operation performed.
- Asset bindings, database, deployment: untouched.
- No commit, push, PR, merge, branch switch, or integration performed.

**Disposition:** SOURCE_DATUMS_APPROVED / FEATURE_BOUNDARY_OWNER_APPROVED / MAP_WIDE_BOUNDARY_REFERENCE_RECONCILED / CANDIDATE_ENUMERATION_TESTED / UPPER_LOWER_ATTACHMENT_SEMANTICS_UNRESOLVED / PIXI_CALIBRATION_BLOCKED.

## 5C. Attachment semantics decision packet

Prepared `TER-005-ATTACHMENT-SEMANTICS-DECISION-PACKET.md` as a staging-only owner decision artifact. It records the unresolved upper/lower attachment semantics, established topology invariants, four alternative semantic models (explicit boundary-role metadata, fully derived topology, renderer inference, and one-to-many attachment sets), and a fixture matrix covering straight runs, multi-edge faces, convex/concave corners, three-/four-feature junctions, diagonal-only contact, unequal/equal heights, exterior/map edges, and multi-cell faces. It defines acceptance criteria and explicit owner decisions without selecting an alternative. No selector, DTO cardinality change, runtime implementation, or geometry value was approved by creating this packet.

**Current gate remains:** `ATTACHMENT_SEMANTICS_UNRESOLVED / PIXI_CALIBRATION_BLOCKED`.
