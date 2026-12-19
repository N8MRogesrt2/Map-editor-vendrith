# TER-007 Stage 10S — Renderer-Neutral Attachment Datum Specification

**Date:** 2026-11-27  
**Repository:** `Map-editor-vendrith`  
**Status:** **CONTRACT SPECIFICATION PROPOSED — OPTION B PRINCIPLE RETAINED — TOPOLOGY OWNER/PLACEMENT VALUES OPEN — NO RENDERER OR SCHEMA IMPLEMENTATION AUTHORIZED**

## 1. Purpose and boundary

Stage 10S specifies the information a future renderer-neutral attachment record must carry to connect authoritative cliff-turn topology to a fixed-orientation TER-007 A/B/C/D composite. It converts the approved Option B principle into a reviewable field contract while preserving all unresolved values as explicit blockers.

This is documentation-only. It does not create a persisted schema, TypeScript type, resolver, renderer, asset registry entry, map edit, or runtime placement. It does not approve a logical corner owner, exact source variant per turn, numeric transform, crop, footprint, suppression, draw order, or runtime use.

## 2. Binding inputs

- Stage 10P: owner-approved Option B — `V`, `R-in`, and `R-out` belong to authoritative topology; a separate visual attachment datum relates topology to the image.
- Stage 10Q: four source-image joins are normative paired asset-composition relationships, but are not topology rays or proof of one-turn pair cardinality.
- Stage 10R: eight directed turns have verified convex/concave classes and eligible families; exact A/B/C/D assignment remains OPEN for all rows.
- Raster basis: +X = East and +Y = South. The four original 64×64 PNGs remain in authored orientation; no rotate, reflect, mirror, crop, or resample operation is approved.
- R1: observer faces along incoming toward the vertex; high-ground is on the left of the directed cliff boundary.
- The approved Stage 10N sparse traces remain visual feature annotations only, not topology attachment points.

## 3. Authority separation

The future data flow is conceptually:

`validated cliff topology → turn/feature attachment identity → semantic TER-007 role resolution → renderer-neutral attachment datum → renderer-specific draw command`

Authority rules:

1. Topology alone supplies the logical vertex `V`, directed `R-in`/`R-out`, feature/boundary ownership, and high-ground side.
2. The asset identity record supplies immutable source identity, digest, dimensions, format, and authored orientation.
3. The semantic resolver may select a source role only from an explicitly approved lookup. It may not infer a role from PNG pixels, image adjacency, or an unapproved left/right convention.
4. The attachment datum relates the topology identity and source identity to a future placement frame. It does not become a second geometry owner.
5. A renderer adapter may turn an approved datum into renderer coordinates, but must not change topology, feature footprint, boundary ownership, collision, navigation, passability, or walkability.
6. All derived placement data is disposable/read-only and is not canonical map state unless a separate persistence decision explicitly approves it.

## 4. Renderer-neutral record contract

The following is a conceptual record shape, not an approved serialized schema. Field names are descriptive proposals; implementation naming and versioning require a separate design review.

| Field group | Required information | Stage 10S disposition |
|---|---|---|
| Contract identity | contract kind, contract version, deterministic record identity | Required concept; concrete ID/version policy OPEN |
| Logical owner | owning feature identity and ownership proof | Required; feature-owned turn candidate is not yet owner-approved here; OPEN |
| Topology attachment | integer grid vertex `V`, incoming and outgoing canonical boundary references, directed unit directions, shared-vertex incidence proof | Required; values/producer/persistence OPEN |
| Turn semantics | convex/concave classification, R1 frame, high-ground side | Classification basis established; exact source lookup OPEN |
| Source identity | asset ID, exact variant A/B/C/D, repository source path, SHA-256, width/height, pixel format, authored orientation | Required; source identity facts known; row-to-variant mapping OPEN |
| Source bounds | full native source rectangle and any approved crop | Full 64×64 source bounds established; crop OPEN and must remain absent unless separately approved |
| Attachment frame | named topology-to-visual relation and destination coordinate-space identity | Required concept; frame definition/scale OPEN |
| Transform | origin/anchor, translation, scale, rotation/reflection policy, sampling policy | Required before drawing; numeric values OPEN; rotation/reflection prohibited by current source contract |
| Composite extent | destination bounds, overhang, coverage, logical-vs-visual footprint distinction | Required before placement; OPEN |
| Composition | paired-asset relationship and pair-to-topology cardinality | Stage 10Q source pair constraints established; runtime pairing/cardinality OPEN |
| Suppression | exact straight ridge/face/foot primitives replaced or retained | Required before composition; OPEN |
| Occlusion | clipping, overlap, map-edge behavior, semantic band, deterministic ordering | Required before drawing; OPEN |
| Validation | source digest check, unique topology reference resolution, supported-turn check, fail-closed diagnostics | Required behavior; not implemented |
| Evidence | approval references, source evidence, QA/golden-capture references, status | Required provenance; future records must not imply approvals that do not exist |

### 4.1 Conceptual payload (illustrative only)

```json
{
  "kind": "ter007.visual-attachment",
  "contractVersion": "UNASSIGNED",
  "recordId": "UNASSIGNED",
  "status": "blocked-open-decisions",
  "logicalAttachment": {
    "ownerFeatureId": "OPEN",
    "gridVertex": "OPEN",
    "incomingBoundarySegmentId": "OPEN",
    "outgoingBoundarySegmentId": "OPEN",
    "incomingDirection": "OPEN",
    "outgoingDirection": "OPEN",
    "turnClass": "OPEN",
    "highGroundSide": "left-of-directed-boundary"
  },
  "source": {
    "assetId": "TER-007",
    "variant": "OPEN",
    "sha256": "OPEN",
    "sourceBounds": { "x": 0, "y": 0, "width": 64, "height": 64 },
    "authoredOrientation": "fixed-x-east-y-south",
    "crop": "NOT_APPROVED"
  },
  "attachmentFrame": {
    "coordinateSpace": "OPEN",
    "anchor": "OPEN",
    "origin": "OPEN",
    "translation": "OPEN",
    "scale": "OPEN",
    "rotation": "PROHIBITED",
    "reflection": "PROHIBITED",
    "resampling": "NOT_APPROVED"
  },
  "composition": {
    "pairGroup": "OPEN",
    "pairToTopologyCardinality": "OPEN",
    "destinationFootprint": "OPEN",
    "straightRoleSuppression": "OPEN",
    "overlapClippingAndDrawOrder": "OPEN"
  },
  "evidenceRefs": []
}
```

The payload deliberately contains `OPEN`, `UNASSIGNED`, and `NOT_APPROVED` sentinels. These are review placeholders, not production values or a JSON Schema. The conceptual `sourceBounds` records only the established native canvas extent; it does not approve a renderer source rectangle or destination size.

## 5. Topology attachment identity and validation

The previously documented candidate identity tuple is:

`{ ownerFeatureId, gridVertex, incomingBoundarySegmentId, outgoingBoundarySegmentId }`

It remains a derived resolver-input candidate, not a persisted entity or owner-approved stable ID. A future producer must prove, at minimum:

- both canonical boundary references resolve uniquely;
- both directed unit segments are incident to the same integer grid vertex;
- both are owned consistently with the same feature's unambiguous perimeter continuation;
- their ordered directions form one supported 90-degree turn under the approved coordinate basis;
- the turn is not a branch, T/cross junction, duplicate, contradictory continuation, or diagonal-only contact;
- high-ground-left classification is derived from directed topology, never image color or source suffix.

If the topology producer cannot establish a unique attachment, the visual resolver must fail closed. It must not recover missing identity from PNGs, turf masks, image centers, seam endpoints, or visual trace coordinates.

## 6. Source identity and immutable-art constraints

For any future resolved source record:

- source asset must be exactly TER-007-A, -B, -C, or -D and include the verified SHA-256 from Stage 10M;
- native dimensions remain 64×64 RGBA;
- source orientation remains fixed with +X east and +Y south;
- no image rotation, reflection, mirroring, crop, or resampling may be inferred or applied;
- Stage 10N traces are review annotations only and must not be substituted for `V`, `R-in`, `R-out`, an anchor, or a footprint;
- asset eligibility, license/provenance clearance, and runtime approval remain separate gates.

A source digest mismatch, missing source, unapproved variant, or unresolved lookup must block the record rather than silently substituting another asset.

## 7. Pair composition and eight-turn resolution

The Stage 10Q normative source-art constraints must be retained exactly:

- A.right ↔ B.left — horizontal outer/headland composition;
- C.right ↔ D.left — horizontal inner/alcove composition;
- C.bottom ↔ B.top — C above B;
- D.bottom ↔ A.top — D above A.

They constrain source compatibility only. They do not prove that a pair is one topology turn, that every turn emits both images, or that a source edge is an incoming/outgoing ray.

The Stage 10R eligible-family matrix remains unchanged:

| Incoming | Outgoing | Class | Eligible family | Exact source |
|---|---|---|---|---|
| E | N | Convex / outer | A or B | OPEN |
| E | S | Concave / inner | C or D | OPEN |
| W | N | Concave / inner | C or D | OPEN |
| W | S | Convex / outer | A or B | OPEN |
| N | E | Concave / inner | C or D | OPEN |
| N | W | Convex / outer | A or B | OPEN |
| S | E | Convex / outer | A or B | OPEN |
| S | W | Concave / inner | C or D | OPEN |

No row can be resolved by this contract specification alone. A later exact lookup requires explicit source-role-to-R1-frame semantics, a unique attachment record, pair cardinality rules, and owner approval for supported/unsupported rows and fallback behavior.

## 8. Placement and composition gates

The datum must not be considered drawable until all of the following are independently approved and evidenced:

1. logical owner and canonical boundary references;
2. topology vertex and directed rays from the authoritative producer;
3. exact A/B/C/D role lookup for the directed turn;
4. deterministic topology-to-visual coordinate frame;
5. destination transform, anchor/origin, scale, offset, sampling, and source crop policy;
6. composite visual extent and explicit distinction from logical feature footprint;
7. whether the normative paired source composition is one or multiple topology placements;
8. exact straight TER-004 ridge, TER-003 face, and TER-005 foot suppression/retention behavior;
9. overlap, clipping, occlusion, map-edge handling, and semantic draw ordering;
10. asset owner approval, license/provenance clearance, and runtime eligibility;
11. renderer-backed golden captures and deterministic regression fixtures.

No default, including 32×32 destination size, image center anchor, full-canvas draw, nearest-neighbor sampling, or one-cell footprint, may be silently adopted from source dimensions or preview magnification.

## 9. Fail-closed behavior

A future consumer must block placement and emit a stable diagnostic when any required identity, source, topology, lookup, transform, composition, or approval input is missing, ambiguous, contradictory, unsupported, or stale. It must not:

- invent or persist a topology vertex from image coordinates;
- infer rays from source canvas edges or the four Stage 10Q joins;
- infer a source variant from the words left/right without an approved R1 mapping;
- create a new feature, boundary owner, footprint, collision object, or walkable surface;
- draw a candidate-only or license-uncleared asset as if runtime-approved;
- suppress straight roles based on opaque pixel bounds or visual intuition;
- silently rotate, mirror, crop, resample, or substitute a source image.

## 10. Stage 10S disposition and next gate

**CONTRACT FIELD GROUPS ARE SPECIFIED; THE RECORD IS NOT READY TO INSTANTIATE. OPTION B REMAINS THE APPROVED PRINCIPLE. TOPOLOGY OWNERSHIP/PRODUCER, EXACT A/B/C/D LOOKUP, NUMERIC ATTACHMENT FRAME, COMPOSITE FOOTPRINT, PAIR CARDINALITY, STRAIGHT-ROLE SUPPRESSION, OCCLUSION, DRAW ORDER, LICENSE/RUNTIME ELIGIBILITY, AND RENDERER QA REMAIN OPEN. NO RENDERER PLACEMENT OR IMPLEMENTATION IS AUTHORIZED.**

Recommended next audit: Stage 10T — topology attachment identity and producer feasibility. Inspect the existing cliff geometry contracts and determine whether the repository's current artifacts can supply a unique feature-owned turn identity and canonical boundary references. Do not implement a producer or schema; report exact evidence and gaps only.

## 11. Change boundary and verification

- Added this Stage 10S Markdown specification and its machine-readable companion record.
- No existing file was overwritten; no source PNG, package archive, staging payload, approved trace, renderer/editor code, tests, map schema, database, or `World-of-vendrith` content was changed.
- No commit, push, PR, merge, branch operation, deployment, hosted database operation, or repository integration was performed.
- Existing modified and untracked worktree content was preserved.
- This stage does not claim runtime or renderer tests.
