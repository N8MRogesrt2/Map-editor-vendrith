# TER-007 Stage 10T — Final Decision Closure and Implementation Contract

**Date:** 2026-11-27
**Repository:** `Map-editor-vendrith`
**Disposition:** **STAGE 10T FINAL AUDIT CLOSED — IMPLEMENTATION-PREPARATION BASELINE FROZEN — RUNTIME ASSET RESOLUTION BLOCKED ONLY BY EXPLICIT LOOKUP AND PLACEMENT GATES**

## 1. Purpose and finality

Stage 10T is the final decision-closure stage for the current TER-007 evidence cycle. It consolidates the approved decisions and stops repeated audits of the same source evidence.

This document is the controlling implementation-preparation contract. It supersedes earlier OPEN/PROPOSED wording only where this document explicitly records a later owner decision. It does not claim that TER-007 is renderer-ready, runtime-tested, or integrated.

**No Stage 10U/10V follow-up audit is planned.** Any future work should be an implementation task or a specifically scoped QA task against this contract, not another general evidence-reconciliation stage.

## 2. Stage 10T final findings

### 2.1 Logical ownership and topology input — CLOSED AT CONTRACT LEVEL

A1 is owner-approved (Stage 10A) and reaffirmed in the Stage 10R evidence chain.

One visual corner is eligible only when one owning `CliffFeature` has one unambiguous perimeter continuation through an integer grid vertex, represented by the derived resolver-input tuple:

`{ ownerFeatureId, gridVertex, incomingBoundarySegmentId, outgoingBoundarySegmentId }`

The incoming segment ends at the vertex; the outgoing segment starts there. Both canonical map-wide boundary records must resolve uniquely, have the same owner, and belong to the same validated perimeter continuation.

The tuple is not a persisted schema or stable ID. It must be derived from authoritative topology. The editor repository currently has geometry contracts and standalone fixtures, but no production TER-007 turn producer/resolver was found in `editor/core`. The standalone fixtures are not production runtime proof.

### 2.2 Direction frame and turn class — CLOSED

- Grid/raster basis: +X = East, +Y = South; origin is top-left for source pixels.
- R1: observer faces along the incoming directed segment toward the shared vertex.
- Traveler-left = `(dy, -dx)`; traveler-right = `(-dy, dx)`.
- Canonical cliff boundary direction keeps high-ground on its left.
- For direction vectors `incoming` and `outgoing`, compute `cross = in.dx * out.dy - in.dy * out.dx`.
- Under the approved screen-coordinate convention: `cross < 0` = convex/outer; `cross > 0` = concave/inner; `cross = 0` is not a supported 90-degree turn.

The eight geometric classifications are closed. This does not select the left/right member of each eligible source family.

### 2.3 Source identity and visual landmarks — CLOSED

The four approved visual roles are fixed:

| Variant | Semantic role | Landmark family | Source identity (SHA-256) |
|---|---|---|---|
| A | Outer-left / convex | D4/D5 outer arris | `c5dc70f2b052622bfd5d932bf0bcc124603176f1d261e2891f8637aa563a8c7c` |
| B | Outer-right / convex | D4/D5 outer arris | `8c6f9f897b18a099957173ea36b8ec9e106e928d37903cbcaf9feac4cf57080c` |
| C | Inner-left / concave | D0/D1 inner gully crease | `317058624f7eac6bd47e21f2312a38b5d0fa2d944202de5519b7911e48e9ad48` |
| D | Inner-right / concave | D0/D1 inner gully crease | `93ddcd9187b95a4115ad5d73fddeb95dec09613a9e20a76ea27a8546e627cf54` |

All four are fixed-orientation 64×64 RGBA PNGs. The owner-approved Stage 10M/10N traces remain visual annotations only:

- A: `[(31,18),(28,22),(25,26),(22,30),(19,34),(16,38),(13,42),(11,43)]`
- B: `[(32,18),(35,22),(38,26),(41,30),(44,34),(47,38),(50,42),(52,43)]`
- C: `[(30,25),(33,29),(36,33),(39,37),(42,41),(45,45),(48,48),(50,49)]`
- D: `[(32,25),(29,29),(26,33),(23,37),(20,41),(17,45),(14,48),(12,49)]`

These annotations establish the visible landmark identity and handed appearance of each authored source. They do not encode `V`, `R-in`, `R-out`, source canvas edge ownership, a placement anchor, or a logical footprint.

### 2.4 Source-pair composition — CLOSED AT SOURCE-ART LEVEL

The four owner-approved normative source-art joins are:

- A.right ↔ B.left — horizontal outer/headland composition.
- C.right ↔ D.left — horizontal inner/alcove composition.
- C.bottom ↔ B.top — C above B.
- D.bottom ↔ A.top — D above A.

These are compatibility constraints between source images. They do not prove that a pair is one topology turn, define a topology ray, or establish one-to-one pair cardinality. No runtime pair-emission rule is approved.

### 2.5 Attachment model — CLOSED IN PRINCIPLE

Option B is owner-approved: `V`, `R-in`, and `R-out` belong exclusively to authoritative topology. A separate renderer-neutral visual attachment datum relates the topology identity to the fixed-orientation source image.

The image is not a second geometry owner. Attachment data must not change feature footprint, boundary ownership, collision, navigation, passability, or walkability.

**Correction to stale Stage 10S wording:** Stage 10S describes the feature-owned turn candidate as not yet owner-approved. That statement is superseded by the explicit A1 approval recorded in Stage 10A and reaffirmed by Stage 10R. A1 is approved at the logical contract level; no persisted schema or production producer is thereby approved.

## 3. Eight-turn decision matrix

| # | Incoming | Outgoing | Cross | Class | Eligible source family | Exact variant |
|---:|---|---|---:|---|---|---|
| 1 | E | N | -1 | Convex / outer | A or B | **UNRESOLVED** |
| 2 | E | S | +1 | Concave / inner | C or D | **UNRESOLVED** |
| 3 | W | N | +1 | Concave / inner | C or D | **UNRESOLVED** |
| 4 | W | S | -1 | Convex / outer | A or B | **UNRESOLVED** |
| 5 | N | E | +1 | Concave / inner | C or D | **UNRESOLVED** |
| 6 | N | W | -1 | Convex / outer | A or B | **UNRESOLVED** |
| 7 | S | E | -1 | Convex / outer | A or B | **UNRESOLVED** |
| 8 | S | W | +1 | Concave / inner | C or D | **UNRESOLVED** |

**Final decision:** the evidence closes all eight geometric classes and narrows every row to the correct semantic family, but it does not uniquely prove A versus B or C versus D for any row.

The accepted source landmarks do not close this final bridge: they identify the visible arris/crease in each authored image, while the approved R1 frame identifies world-space travel-left/right. No approved evidence binds a source-image side/edge to the incoming/outgoing topology pair. The source-pair graph is inter-image composition, not that missing binding. Assigning filenames now would create a new convention rather than record a result proven by the current approvals.

This is a bounded unresolved decision, not a reason to reopen the completed trace, axis, turn-classification, or pair audits. No row is declared unsupported; the evidence proves neither unsupported status nor a valid fallback.

## 4. Final renderer-neutral attachment contract

This is the frozen conceptual contract for implementation preparation, not a serialized schema or permission to draw.

### 4.1 Required logical input

- `ownerFeatureId`
- `gridVertex` (integer grid-corner coordinate)
- `incomingBoundarySegmentId`
- `outgoingBoundarySegmentId`
- resolved incoming/outgoing unit directions
- validated convex/concave class
- high-ground-left ownership proof

Reject missing or duplicate references, owner mismatch, disconnected endpoints, non-unit or diagonal segments, branch/ambiguous continuation, straight continuation, reversal, and unsupported junction topology. Never recover identity from PNG pixels, image centers, turf masks, trace endpoints, array order, lexical IDs, or neighbor masks.

### 4.2 Required visual attachment input

- contract kind and version (implementation naming/version policy to be defined in implementation design);
- deterministic derived record identity (not persisted by this document);
- reference to the validated logical turn tuple;
- exact approved source variant and immutable source digest;
- native source bounds: `{x:0,y:0,width:64,height:64}`;
- explicit topology-to-visual coordinate-space identity;
- approved origin/anchor, translation, scale, destination extent, and sampling policy;
- explicit logical-footprint versus visual-extent distinction;
- pair-composition cardinality;
- exact straight-role suppression/retention;
- overlap, clipping, occlusion, map-edge behavior, and deterministic draw order;
- evidence/approval references and fail-closed diagnostics.

No numeric anchor, transform, scale, destination size, crop, offset, footprint, suppression, or draw order is approved by Stage 10T.

### 4.3 Immutable source rules

- Preserve the four source PNGs byte-for-byte and in authored orientation.
- No rotation, reflection, mirroring, crop, resampling, recoloring, or generated substitute.
- A source digest mismatch or missing source blocks resolution.
- Do not decompose the opaque composite into TER-004/003/005 primitives without a separately approved composition rule.
- The approved sparse traces are annotations, never runtime attachment coordinates.

### 4.4 Resolver behavior

The resolver may classify a validated topology turn and return its eligible family. It must not return an exact filename until an explicit eight-row lookup is approved. An unresolved/ambiguous row returns a stable blocked diagnostic; it must not choose a family member by intuition or fallback transform.

The visual attachment datum remains derived/read-only and is not canonical map state. It cannot create or modify geometry or gameplay behavior.

## 5. Implementation-preparation boundary

The following are now stable enough to prepare implementation tasks without further evidence audits:

1. topology input and feature-owned turn identity;
2. canonical boundary validation and high-ground-left rule;
3. eight-row convex/concave classification;
4. immutable TER-007 source identity and semantic role registry;
5. Option B separation between topology and visual attachment;
6. normative source-pair compatibility constraints;
7. fail-closed behavior and prohibition on image transforms.

The following are hard runtime-draw blockers and must remain explicit implementation gates:

1. owner-approved exact A/B/C/D lookup for all eight rows (or explicit unsupported rows and approved fallback);
2. deterministic topology-to-visual coordinate frame and numeric placement calibration;
3. pair-to-topology cardinality;
4. composite visual extent/footprint;
5. exact TER-004 ridge, TER-003 face, and TER-005 foot suppression/retention;
6. clipping, overlap, occlusion, map-edge behavior, and draw ordering;
7. license/provenance and runtime asset eligibility;
8. renderer-backed golden captures and regression QA.

Do not start a new general audit for these items. Resolve them as concrete design/implementation decisions when their responsible evidence or owner decision is available.

## 6. Final disposition

**STAGE 10T IS CLOSED. THE TER-007 IMPLEMENTATION-PREPARATION CONTRACT IS FROZEN AT THE LOGICAL/SEMANTIC BOUNDARY.**

The current evidence is sufficient to stop auditing topology ownership, raster orientation, visual landmark identity, source-pair semantics, and turn classification. It is not sufficient to instantiate a runtime visual attachment or render TER-007 because the exact eight-row source lookup and placement/composition values remain unresolved.

TER-007 is therefore **not declared functionally complete, renderer-ready, QA-passed, or integrated**. The next work should be implementation preparation against this contract, with the explicit runtime gates above—not Stage 10U or another repetitive audit.

## 7. Change boundary and verification

- Added this final Stage 10T contract document only.
- No existing file was overwritten.
- No source PNG, archive, staging file, annotation, renderer/editor implementation, test, schema, database, or `World-of-vendrith` content was modified.
- No commit, push, PR, merge, branch switch, reset, deployment, hosted database operation, or integration was performed.
- Existing modified and untracked worktree content was preserved.
- This document does not claim renderer execution, runtime tests, or visual golden-capture QA.
