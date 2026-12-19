# Stage 10 — TER-007 Owner Decision Closure Packet

Date: 2026-11-27  
Status: **DECISION A APPROVED — DECISION B FRAME R1 APPROVED; EIGHT-ROW LOOKUP PENDING — NO IMPLEMENTATION AUTHORIZED**

## 1. Purpose and authority

This packet brings the two unresolved owner decisions into one reviewable record. It does not make either decision on the owner's behalf. The existing 2026-11-23 approval of the TER-007 asset family remains valid and is not being reopened.

The only requested decisions are:

1. whether to approve, revise, or reject the proposed feature-owned turn-at-vertex logical attachment;
2. how to define left/right and map each of the eight directed turns to a fixed-orientation TER-007 source variant or an explicitly unsupported result.

Even if both decisions are approved, placement geometry, pair/junction semantics, straight-role suppression, renderer QA, license/provenance, and repository integration remain separate gates.

## 2. Decision A — logical ownership

### Existing architecture constraints

- `CliffFeature` owns the logical high-ground footprint.
- Canonical map-wide `boundarySegments` remain uniquely owned; each geometric edge appears once.
- TER-007 must not create a second edge owner, new feature, footprint, collision object, navigation surface, or walkability rule.
- Corner art is a visual role derived from topology, not a new gameplay geometry object.

### Proposal A1 — feature-owned turn-at-vertex

A corner visual is eligible only when one owning `CliffFeature` has one unambiguous perimeter continuation through an integer grid vertex, represented by two consecutive directed unit boundary records:

`{ ownerFeatureId, gridVertex, incomingBoundarySegmentId, outgoingBoundarySegmentId }`

The incoming segment ends at the vertex; the outgoing segment starts there. Both resolve uniquely, belong to the same feature and same validated perimeter continuation, and form a supported 90-degree turn. This tuple is a derived resolver input proposal, not a persisted schema or approved stable ID.

Ambiguous, branched, cross-feature, disconnected, duplicate, missing, straight, reversal, or otherwise invalid topology fails closed. It must not be repaired or resolved by array order, lexical IDs, nearest-edge heuristics, image pixels, or terrain-neighbor masks.

### Decision A — owner response

Choose one:

- **A1 APPROVE** — accept the proposal exactly as written, subject to the separate junction/placement gates below.
- **A2 REVISE** — provide the exact replacement owner and attachment semantics.
- **A3 REJECT** — retain current geometry contracts and do not derive TER-007 corners from this model.

Owner decision: **A1 APPROVED**  
Owner note / required revision: **None; proposal accepted exactly as written.**  
Approver and date: **Project owner (user confirmation in ChatGPT), 2026-11-27**  
Approval scope: **Logical ownership only.** See `TER-007-STAGE-10A-LOGICAL-OWNERSHIP-OWNER-APPROVAL-2026-11-27.md`.

## 3. Decision B — directional reference and source lookup

### Fixed facts

- Coordinates: x increases east; y increases south.
- Each canonical directed cliff boundary keeps its high-ground footprint on its left.
- `incoming` ends at vertex `v`; `outgoing` starts at `v`.
- `cross = incoming.dx * outgoing.dy - incoming.dy * outgoing.dx`.
- `cross < 0`: convex/outer; `cross > 0`: concave/inner.
- A = outer-left convex; B = outer-right convex; C = inner-left concave; D = inner-right concave.
- Source artwork is fixed-orientation. No rotation, mirroring, or synthesized replacement.

### Reference-frame choices

Approved frame: R1 incoming-edge travel. The observer faces along the incoming segment toward the vertex; traveler-left/right use the explicit grid-vector basis recorded below. This frame fixes viewpoint, not the A/B/C/D row assignments.

| Code | Candidate frame | Minimum deterministic definition needed |
|---|---|---|
| R1 | Incoming-edge travel | Observer direction and exact left/right side rule relative to incoming vector |
| R2 | Outgoing-edge travel | Observer direction and exact left/right side rule relative to outgoing vector |
| R3 | High-ground feature-local frame | Stable forward/right basis for the feature at every perimeter vertex |
| R4 | Screen/grid quadrant | Explicit named incident-cell/quadrant convention in x-east/y-south coordinates |
| R5 | Authored-art landmarks | Named stable landmark on each source and exact correspondence to incoming/outgoing topology |
| R6 | New frame | Fully specify basis vectors, handedness, and mapping algorithm |

### Eight-row mapping requiring explicit approval

| Incoming | Outgoing | Cross | Geometric class | Variant | Supported? | Fallback if unsupported |
|---|---|---:|---|---|---|---|
| E | N | -1 | Convex / outer | OPEN: A or B | OPEN | OPEN |
| E | S | +1 | Concave / inner | OPEN: C or D | OPEN | OPEN |
| W | N | +1 | Concave / inner | OPEN: C or D | OPEN | OPEN |
| W | S | -1 | Convex / outer | OPEN: A or B | OPEN | OPEN |
| N | E | +1 | Concave / inner | OPEN: C or D | OPEN | OPEN |
| N | W | -1 | Convex / outer | OPEN: A or B | OPEN | OPEN |
| S | E | -1 | Convex / outer | OPEN: A or B | OPEN | OPEN |
| S | W | +1 | Concave / inner | OPEN: C or D | OPEN | OPEN |

Reference frame: **R1 APPROVED — Incoming-edge travel frame**  
Operational definition: **The observer faces from the incoming segment toward the shared vertex, in the direction of travel. In grid coordinates (x east, y south), for incoming unit vector `d = (dx, dy)`, traveler-left is `(dy, -dx)` and traveler-right is `(-dy, dx)`. This fixes the viewpoint and side basis only; it does not assign A/B/C/D to any turn.**  
Owner decision on all eight rows: **PENDING**  
Approver and date: **Project owner (user confirmation in ChatGPT), 2026-11-27 — R1 only**  
Approval scope: **Reference-frame selection and operational basis only.** See `TER-007-STAGE-10B-DIRECTIONAL-REFERENCE-R1-OWNER-APPROVAL-2026-11-27.md`.

No row may have two selected variants. Every unsupported row needs an explicit fallback; no fallback is inferred by this packet. A/B are the only class-compatible outer roles; C/D are the only class-compatible inner roles.

## 4. Questions deliberately not decided by A or B

The following remain independent gates even after A and B:

1. Whether authored A/B or C/D seam pairs represent independent vertex placements or one larger construction.
2. Multiple turns at one vertex; branch/T/cross junctions; perimeter continuation selection; feature boundaries.
3. Source crop, destination bounds, scale under active `tileSize`, anchor, offset, overhang, draw band, clipping and overlap ownership.
4. Exact TER-004 ridge, TER-003 face, and TER-005 foot placements retained or suppressed for every supported case.
5. Renderer-backed golden images and composition tests, including neighboring straight runs, adjacent features, map edges, clipping/occlusion and save/reload.
6. License/provenance evidence and clearance.
7. Explicit implementation and later integration authorization.

## 5. Non-negotiable invariants

- No second logical boundary owner or new gameplay footprint.
- No changes to collision, navigation, passability, or walkability from visual corner assets.
- No asset rotation, flip, crop, decomposition, or synthesized variant unless a separate explicit asset-owner decision changes that source contract.
- No suppression based on opaque pixel bounds, visual center, source canvas, or assumed one-cell coverage.
- No runtime, schema, renderer, production topology producer, source PNG, staging, database, branch, or integration changes as part of this decision packet.

## 6. Closure record

Decision A is closed by the explicit A1 approval recorded in the Stage 10A owner addendum. The R1 incoming-edge travel reference frame and its operational basis are now approved and recorded in the Stage 10B addendum. The eight directed-turn variant selections, support statuses and unsupported-row fallbacks remain pending. Stage 10 as a whole therefore remains open. No approval is inferred for placement, suppression, renderer QA, rights, implementation, or integration.

**Current disposition: DECISION A APPROVED; DECISION B FRAME R1 APPROVED, EIGHT-ROW LOOKUP PENDING. ASSET APPROVAL RETAINED. IMPLEMENTATION NOT AUTHORIZED.**
