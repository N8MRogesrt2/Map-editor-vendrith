# TER-005 Explicit Boundary-Role Contract — Model A

**Contract:** VMA-TER-005-EXPLICIT-BOUNDARY-ROLE-001
**Status:** OWNER-APPROVED DESIGN CONTRACT — NOT PERSISTED OR INTEGRATED
**Scope:** TER-005 A–D; renderer-neutral geometry approval only

## 1. Decision carried forward

The owner selected **Model A — Explicit Boundary-Role Annotation**. The existing approved invariants remain unchanged:

- One logical `CliffFeature` owns the geometry.
- One `CLIFF_FOOT` placement represents one logical feature segment.
- The upper and lower source datums constrain opposite ends of that one visual band.
- Source-image coordinates do not select map boundary IDs.
- Collision and walkability remain sourced from logical feature data.
- The canonical `boundarySegments` collection remains map-wide and each canonical unit edge occurs once.

This proposal adds semantic meaning to canonical boundary records; it does not add a second geometry owner or duplicate an edge.

## 2. Proposed metadata

Each canonical boundary record eligible to participate in a TER-005 foot attachment may carry:

| Field | Type | Meaning |
|---|---|---|
| `featureSegmentId` | stable string | Identifies the logical CliffFeature segment this annotation belongs to |
| `boundaryRole` | enum | `upper_attachment` or `lower_attachment` |
| `id` | existing stable ID | Canonical map-wide boundary record identity |
| `ownerFeatureId` | existing stable ID | Must equal the referenced CliffFeature ID |
| `lowSideElevation` | integer | Must satisfy owner elevation > low-side elevation |

The role is semantic metadata, not an orientation, pixel coordinate, screen-space position, or renderer transform.

## 3. Proposed resolution contract

For a requested pair `(featureId, featureSegmentId)`:

1. Read only canonical records whose `ownerFeatureId` and `featureSegmentId` match.
2. Consider only explicit supported role labels.
3. Require a globally unique canonical `boundarySegmentId`.
4. Require integer `lowSideElevation` and strict cliff emission (`ownerElevation > lowSideElevation`).
5. Resolve exactly one record for `upper_attachment` and exactly one for `lower_attachment`.
6. Require the two roles to reference different canonical records.
7. If either role is missing, duplicated, malformed, owned by another feature/segment, or elevation-ineligible, return no attachments (fail closed).
8. Never fall back to edge direction, array order, source-pixel loci, renderer coordinates, nearest edge, or lexicographic ID.

This preserves the DTO's existing one-record-per-attachment reference shape. It does not approve a one-to-many attachment cardinality.

## 4. Fixture matrix and what role metadata must prove

| Fixture | Required annotation behavior | Expected resolver behavior |
|---|---|---|
| Straight single-edge run | One upper and one lower record | Resolve both |
| Straight multi-edge / multi-cell face | Roles identify the two semantic limits, not longitudinal run edges | Resolve only explicit role records |
| Convex outer corner | Topology author annotates the intended canonical edge(s) | Resolve only if each role remains unique; otherwise fail closed |
| Concave inner corner / L footprint | No inferred crossing or turn collapse | Ambiguous/missing role fails closed |
| Three-feature junction | Only canonical owner records may be annotated for this feature segment | Foreign-owner edges ignored; missing/duplicate role fails closed |
| Four-feature junction | No duplicate/reassigned shared edge | Duplicate IDs or multiple same-role edges fail closed |
| Diagonal-only contact | Vertex contact is not edge adjacency | No annotation is inferred from diagonal contact |
| Unequal-height neighbors | Annotation must be on canonical higher-side owner record | Lower-side/non-emitting record fails closed |
| Equal-height neighbors | No cliff attachment | Equal-height record is ineligible |
| Exterior/map edge | Explicit low-side elevation required | Resolve only with valid explicit annotation and elevation |
| Multi-cell vertical face | Both roles bind the same logical segment | Resolve one record per role; no extra placement |

The fixture table defines validation expectations; it does not claim that all geometry fixtures have already been constructed or passed.

## 5. Test artifact and scope

`resolve-ter005-boundary-role-attachments.mjs` is a pure staging resolver proposal. Its companion tests cover explicit resolution, record-order determinism, missing and duplicate roles, absent annotations, owner/segment mismatch, same-edge dual roles, duplicate IDs, unsupported roles, elevation rejection, and invalid input.

The resolver is not wired to a persisted sidecar, editor, planner, DTO producer, renderer, or Pixi runtime. No canonical boundary records are modified by this proposal.

## 6. Owner decision and remaining implementation ownership

Owner approval recorded 2026-11-24:
- `featureSegmentId` and `boundaryRole` are approved design-contract metadata.
- Corner/junction topology must be disambiguated upstream; this resolver fails closed rather than allowing multiple IDs per role.
- Disconnected cliff runs use distinct stable `featureSegmentId` values.
- One canonical record per role; upper and lower must be distinct records.

Still unresolved before persistence/integration:
- The authoritative producer and validation/enforcement point for these annotations.
- The migration/versioning plan for any future persisted sidecar/schema.

The contract is approved as a renderer-neutral design only. It does not authorize persisted schema or sidecar changes, nor runtime integration.

## 7. Governance

Staging-only. No runtime/editor/planner changes, no persisted schema or sidecar changes, no source asset changes, no World-of-vendrith changes, no commits, pushes, PRs, merges, or deploys.
