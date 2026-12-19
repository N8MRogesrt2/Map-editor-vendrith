# TER-005 FEATURE_BOUNDARY Placement DTO Contract

**Contract ID:** `VMA-TER-005-FEATURE-BOUNDARY-PLACEMENT-DTO-001`  
**Status:** DESIGN CONTRACT — OWNER-APPROVED MODEL / RENDERER-NEUTRAL / NOT IMPLEMENTED  
**Owner decision:** `FEATURE_BOUNDARY` approved 2026-11-23  
**Scope:** TER-005 A–D as one `CLIFF_FOOT` placement per logical `CliffFeature` segment.

## 1. Purpose

Define the renderer-neutral handoff from authoritative logical cliff topology to a future `CLIFF_FOOT` placement record. This contract extends the existing staging placement-plan baseline; it does not replace the generic cliff placement contract and does not create a Pixi implementation.

## 2. Governing invariants

1. `CliffFeature` is the sole logical geometry owner.
2. One logical feature segment produces one `CLIFF_FOOT` placement. The two TER-005 source datums are constraints on that one visual band, not separate placements.
3. The upper join is owned by the same `CliffFeature` as TER-003 `CLIFF_FACE`.
4. The lower join is constrained by the TER-002-v2 ground upper boundary.
5. Placement topology is referenced from authoritative logical feature boundaries. No source-art pixel is promoted to a logical point anchor or map coordinate.
6. Collision and walkability remain on the logical feature/map model and are not fields derived from this visual placement.
7. The approved semantic draw band is `CLIFF_FOOT`; no numeric z-index is part of this DTO.
8. Variant choice remains deterministic under the existing planner contract; this DTO does not impose a TER-003/TER-005 suffix pairing.

## 3. DTO shape

The future DTO is a serializable immutable record with these conceptual fields:

| Field | Type / coordinate space | Requiredness | Meaning |
|---|---|---|---|
| `contractId` | string | required | This DTO contract version |
| `placementId` | string | required | Stable identity derived from feature identity, referenced logical topology, role, and authored orientation; not traversal order |
| `documentRef` | `{ documentId, sourceRevision }` | required | Source document identity/revision for deterministic planning |
| `featureRef` | `{ featureId, featureRevision }` | required | The sole `CliffFeature` logical owner |
| `featureSegmentRef` | topology reference | required | Reference to the logical segment whose visual foot band is represented |
| `role` | literal `CLIFF_FOOT` | required | Semantic artwork role |
| `assetRef` | approved asset catalog reference | required before render | TER-005 A–D candidate identity and revision/provenance; no variant pairing rule |
| `sourceConstraints.upper` | source-pixel locus | required | `FOOT_UPPER_JOIN_EDGE`: x=0..63, y=0 |
| `sourceConstraints.lower` | source-pixel locus | required | `FOOT_GROUND_JOIN_EDGE`: x=0..63, y=63 |
| `drawBand` | literal `CLIFF_FOOT` | required | Approved semantic band |
| `geometryProfileRef` | versioned profile reference | unresolved until approved | Role/asset-revision-specific approved numeric geometry profile |
| `geometryResolution` | explicit resolved geometry or unresolved status | required | Crop, scale, anchor, offset, destination bounds, overhang, clipping; must remain unresolved until separately measured and approved |
| `provenance` | source package/path/hash/review state | required | Asset audit trail |

### Logical topology reference

`featureSegmentRef` references the authoritative logical topology, not the artwork. Reconciliation against the approved geometry design establishes that the canonical collection is a **map-scoped `boundarySegments` collection**, not a collection nested or duplicated inside each feature. Each canonical record has a stable `id`, `ownerFeatureId`, optional `adjacentFeatureId`, directed integer-grid `from` / `to` vertices, and `lowSideElevation`.

The DTO's two attachment references therefore use `{ boundarySegmentId, ownerFeatureId }` and resolve to canonical map-wide records. Owner decision 2026-11-24 approves the design metadata `featureSegmentId` (stable per logical cliff run) and `boundaryRole` (exactly `upper_attachment` or `lower_attachment`). Disconnected cliff runs receive distinct `featureSegmentId` values. Exactly one canonical record must resolve for each role, and the two records must be distinct. Corner/junction topology must be disambiguated upstream; missing, duplicate, contradictory, malformed, wrong-owner, wrong-segment, or elevation-ineligible annotations fail closed with both attachment references null. One-to-many attachment references are not approved.

The DTO's two attachment references resolve to canonical map-wide records:

- `upperAttachment`: the feature-owned logical boundary used for the TER-003/TER-005 face-to-foot join.
- `lowerAttachment`: the feature-owned boundary constrained against the TER-002-v2 upper ground edge.

Both references must resolve to records whose `ownerFeatureId` equals `featureRef.featureId`; the canonical records remain the source of endpoint and elevation data. The DTO does not duplicate boundary geometry or promote source pixels to logical coordinates. The segment identity and map-wide ownership are part of the approved **design contract**, but no persisted TypeScript type, sidecar parser, serializer, or migration is implemented. A staging-only candidate analyzer enumerates owner-matching, cliff-emitting map-wide edges, but deliberately does not assign either attachment. A pure staging resolver validates explicit role annotations but is not connected to persisted topology or runtime. The authoritative producer and enforcement point for the annotations, and any persisted sidecar/schema migration plan, remain unassigned. Source-pixel loci cannot be used as logical edge selectors.

## 4. Geometry resolution gate

The DTO may be planned while geometry is unresolved, but it MUST NOT be accepted by a Pixi adapter until a complete approved geometry profile resolves all fields below:

- source crop in source-image pixels;
- source-to-destination scale/conversion using the active document's `tileSize`;
- named anchor and logical attachment point;
- draw offset and overhang;
- destination bounds;
- clipping policy and clip bounds;
- geometry profile revision and approval provenance.

No fallback values are permitted. In particular, this contract does not approve 0.5× scale, 32×32 destination bounds, a point anchor, offsets, or a clip rectangle. The 64×64 source canvas and its two approved edge loci do not determine those values.

## 5. Cardinality and identity rules

- Exactly one `CLIFF_FOOT` placement is emitted for each logical feature segment requiring a foot band.
- `upperAttachment` and `lowerAttachment` are two topology constraints on that same placement.
- A second placement MUST NOT be created merely because a second source datum exists.
- Placement identity must remain stable if input arrays are traversed in a different order.
- Variant selection must remain deterministic for the same document, feature, topology, and asset revision; no TER-003/TER-005 suffix matching is inferred.

## 6. Separation from gameplay and rendering

The placement DTO is visual-only. The feature's collision/walkability profile travels through the logical feature contract and is not copied from TER-005 pixels, selected variants, crop, or destination bounds. Pixi receives only a fully validated placement plan and must not infer topology, collision, scale, anchors, or clipping.

## 7. Validation requirements

A future contract validator must reject:

1. missing feature/document identity or topology references;
2. mismatched feature ownership between upper and lower attachments;
3. any role other than `CLIFF_FOOT` for this DTO;
4. absent or altered approved source datum loci;
5. more than one foot placement for the same logical feature segment;
6. topology references represented as source pixel coordinates;
8. attachment IDs that do not resolve uniquely in the map-wide `boundarySegments` collection;
9. an attachment whose canonical `ownerFeatureId` differs from `featureRef.featureId`;
7. geometry marked resolved while any required numeric field/profile approval is absent;
10. collision/walkability values derived from the visual DTO;
11. implicit variant suffix pairing or nondeterministic identity.

## 8. Status and non-authorization

This is a renderer-neutral design contract and calibration input only. It does not modify the existing staging planner implementation, runtime editor, Pixi renderer, `MapDocument v1`, `MapLayerKind`, asset bindings, source PNGs, or World-of-vendrith. It does not authorize asset integration, commit, push, PR, merge, branch switch, or deployment.

**Disposition:** `FEATURE_BOUNDARY_MODEL_APPROVED / MAP_WIDE_BOUNDARY_REFERENCE_RECONCILED / EXPLICIT_ATTACHMENT_ROLE_DESIGN_OWNER_APPROVED / NOT_PERSISTED_OR_INTEGRATED / NUMERIC_GEOMETRY_UNRESOLVED / PIXI_ADAPTER_BLOCKED`.
