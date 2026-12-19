# Stage 9A — TER-007 Logical Corner Ownership Audit

Date: 2026-11-27  
Repository: `Map-editor-vendrith`  
Status: **LOGICAL OWNERSHIP CANDIDATE IDENTIFIED — OWNER APPROVAL REQUIRED — COMPOSITE FOOTPRINT / STRAIGHT SUPPRESSION BLOCKED — NOT IMPLEMENTED**

## 1. Executive disposition

The approved cliff geometry model provides a map-wide collection of unique directed unit boundary edges, high-ground feature footprints, elevations, and deterministic edge ownership. The approved TER-007 source contract provides four fixed visual roles and authored source-edge adjacencies. These two contracts do not yet define a persisted or derived corner entity, a corner-to-feature attachment record, or the visual footprint replaced by a corner.

The safest logical ownership candidate is **feature-owned turn-at-vertex**, not a new edge owner:

- A TER-007 corner candidate is derived from a unique turn in one `CliffFeature` perimeter at an integer grid vertex.
- The turn is supported by its two incident, consecutive, directed unit boundary segments from that same feature boundary loop.
- The `CliffFeature` remains the sole logical geometry owner. The corner is a derived visual role, not a new feature, boundary segment, footprint, collision object, or walkability rule.
- The two canonical boundary records remain independently unique and retain their existing `ownerFeatureId` values. TER-007 does not claim either edge or create a duplicate edge record.

This is an architecture recommendation for owner review, **not an approved decision**. Existing evidence is insufficient to bind A/B/C/D to exact directed in/out edge pairs or to state which straight placements are suppressed. Therefore no renderer placement or suppression rule is authorized by this audit.

## 2. Evidence reconciled

1. `WORLD-OF-VENDRITH-CLIFF-FEATURE-RECONCILIATION.md` approves `footprintCells` plus directed, axis-aligned, one-cell boundary segments; high ground is on the directed edge's left in x-east/y-south coordinates.
2. The same reconciliation makes `boundarySegments` map-wide. Each geometric edge appears once; unequal-height edges belong to the higher feature, equal-height edges use deterministic lexical record ownership and emit no cliff art.
3. `CLIFF-GEOMETRY-AUDIT-2026-11-27.md` confirms TER-003/004/005/007 are visual roles derived from the same cliff topology and none creates a second logical footprint.
4. `OWNER-SEMANTIC-DECISION-BOARD.md` approves TER-007 A outer-left convex, B outer-right convex, C inner-left concave, D inner-right concave; authored pairings A-right ↔ B-left, C-right ↔ D-left, C-above-B, and D-above-A. It explicitly leaves vertex/boundary ownership and footprint open.
5. `OWNER-LOGICAL-ATTACHMENT-REVIEW-PACKET.md` asks whether each pair is two placements or one topology object and which straight placements are replaced. No answer is recorded there.
6. The geometry regression matrix demonstrates convex/concave turn classification on an L-shaped footprint and distinguishes vertex-only contact from edge adjacency. It does not test a production corner-to-art resolver.
7. `TER-005-TOPOLOGY-PRODUCER-ENFORCEMENT-AUDIT.md` finds no production topology producer, persisted schema, or validator in this repository. Corner/junction ambiguity must be resolved upstream; the TER-005 attachment resolver does not implement one-to-many mapping.

## 3. Candidate logical ownership contract

### 3.1 Owner

Candidate owner: the `CliffFeature` whose validated perimeter contains the turn. The canonical map-wide boundary records remain the source of the two incident edges. The visual corner does not become an owner of either edge.

### 3.2 Attachment shape

Candidate attachment identity is the tuple:

`{ ownerFeatureId, gridVertex, incomingBoundarySegmentId, outgoingBoundarySegmentId }`

The tuple is a derived resolver input proposal only. It is not a persisted schema and no stable corner ID format is approved. Both segment references must resolve uniquely, be incident to the same integer grid vertex, belong to the same owning feature's unambiguous perimeter continuation, and form one supported 90-degree turn. Missing, duplicate, branched, contradictory, cross-feature, or non-unique continuations must fail closed.

### 3.3 Turn classification

Convex/concave classification must be computed from the directed boundary topology and high-side convention, never from PNG pixels or generic ground-neighbor masks. The existing approved source-role table remains authoritative for names A/B/C/D, but a mathematical mapping from directed edge-pair orientation to those four labels has not been evidenced in the current owner board. That mapping must be separately fixture-backed and explicitly approved before source selection.

### 3.4 Pairing

The authored source adjacencies A-right ↔ B-left and C-right ↔ D-left, plus C-above-B and D-above-A, are visual composition relationships. They do not prove that a pair is one logical topology object, nor that two neighboring vertices must always be rendered as a paired placement. Each resolved turn must remain independently attributable to its owning feature/vertex unless a separate owner decision defines a larger paired construction.

## 4. Straight placement suppression and footprint

**UNRESOLVED — do not implement suppression.**

The logical turn candidate does not define which TER-004 ridge, TER-003 face, or TER-005 foot placements are replaced. Those assets have distinct logical attachment contracts, and TER-007 is a fully opaque 64×64 composite. Suppressing by source rectangle, pixel bounds, visual center, or assumed one-cell coverage would conflate source art with logical topology.

Required future evidence:
- renderer-neutral placement ownership for each straight role;
- calibrated source-to-destination geometry at the active `tileSize`;
- an explicit overlap/occlusion/clipping owner at each corner;
- renderer-backed outer and inner corner fixtures showing no duplicate opaque placements, no gaps, and correct neighboring straight continuation;
- explicit owner approval of the resulting suppression footprint.

Until then, TER-007 remains non-runtime-ready and no straight-role suppression list may be emitted.

## 5. Junction and failure policy

- A grid vertex with only diagonal feature contact is not an edge adjacency and does not create a corner owner by itself.
- A vertex with multiple possible continuations, branch/T/cross junctions, or incident edges owned by incompatible features is ambiguous for this four-role corner contract.
- Do not pick a corner by array order, lexical feature ID, nearest edge, visual center, or generic terrain junction classification.
- Do not merge multiple vertices into one TER-007 placement based only on authored pairwise image joins.
- Fail closed for unresolved topology; retain the canonical geometry and report a blocking diagnostic rather than mutate or repair it.

## 6. Decision ledger

| Question | Audit disposition | Reason |
|---|---|---|
| Does TER-007 own a new logical edge? | REJECT as candidate | Conflicts with one canonical owner per geometric edge; corner is visual only |
| Does TER-007 own a new footprint / CliffFeature? | REJECT as candidate | Existing feature footprint remains sole logical geometry authority |
| Candidate logical owner | PROPOSED, not approved | Unique turn vertex on one owning CliffFeature perimeter |
| Candidate attachment | PROPOSED, not approved | One vertex plus two consecutive canonical boundary references |
| Exact A/B/C/D directed-pair mapping | OPEN | Current approved board names visual roles but not mathematical edge-pair mapping |
| A/B or C/D as paired topology object | OPEN | Authored image adjacency is not logical object identity |
| Straight ridge/face/foot suppression | OPEN | No renderer placement footprint or overlap evidence |
| Collision / navigation / walkability | OUT OF SCOPE | Must remain separate logical gameplay authority |
| Production producer / persisted schema | ABSENT IN THIS REPOSITORY | Separate application-repository work required |

## 7. Required next gate

1. Obtain owner approval or revision of the feature-owned turn-at-vertex candidate.
2. Define and test the exact directed-edge-pair-to-A/B/C/D lookup under x-east/y-south and high-side-left conventions.
3. Define behavior for multiple turns at one vertex and all non-degree-two junctions; unsupported cases must fail closed.
4. Only after logical ownership is approved, nominate source landmarks and renderer placement geometry as separate gates.
5. Do not approve straight-role suppression until renderer-backed footprint/overlap fixtures exist.

## 8. Final status

**STAGE 9A AUDIT COMPLETE AT DESIGN-REVIEW LEVEL.** A coherent feature-owned turn candidate is documented, but logical corner ownership is not closed because the owner decision is pending and the exact directed-pair mapping is not yet established. Composite footprint and straight-placement suppression remain blocked. No runtime, schema, topology producer, renderer, source PNG, staging harness, database, branch, or integration state was changed. No commit, push, PR, merge, or deployment was performed.
