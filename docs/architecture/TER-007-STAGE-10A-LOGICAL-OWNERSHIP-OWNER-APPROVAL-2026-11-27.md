# TER-007 Stage 10A — Logical Ownership Owner Approval

Date: 2026-11-27  
Decision: **A1 APPROVED**  
Approver: **Project owner (user confirmation in ChatGPT)**

## Exact approved scope

The owner explicitly approved Proposal A1 exactly as written in the Stage 10 decision packet: a corner visual is eligible only when one owning `CliffFeature` has one unambiguous perimeter continuation through an integer grid vertex, represented by two consecutive directed unit boundary records:

`{ ownerFeatureId, gridVertex, incomingBoundarySegmentId, outgoingBoundarySegmentId }`

The incoming segment ends at the vertex; the outgoing segment starts there. Both must resolve uniquely, belong to the same feature and same validated perimeter continuation, and form a supported 90-degree turn. The tuple remains a derived resolver-input proposal, not a persisted schema or approved stable ID.

Ambiguous, branched, cross-feature, disconnected, duplicate, missing, straight, reversal, or otherwise invalid topology fails closed. It is not repaired or resolved by array order, lexical IDs, nearest-edge heuristics, image pixels, or terrain-neighbor masks.

## Explicit exclusions

This approval does **not** approve or decide:

- directional left/right reference frame or any of the eight A/B/C/D mappings;
- pair cardinality, junction semantics, placement geometry, anchor, crop, scale, offset, overhang, draw band, clipping or overlap;
- suppression/replacement rules for TER-004, TER-003 or TER-005;
- renderer-backed QA, license/provenance, implementation, or repository integration;
- any persisted schema, stable identifier, runtime or gameplay geometry change.

Existing TER-007 asset-family approval dated 2026-11-23 remains independently valid. Collision, navigation, passability and walkability remain owned by logical geometry. Source art remains fixed-orientation.

**Disposition: Decision A closed. Decision B and all other gates remain open. Implementation is not authorized.**
