# TER-007 Stage 10B — R1 Directional Reference Owner Approval

Date: 2026-11-27  
Decision: **R1 APPROVED — Incoming-edge travel frame**  
Approver: **Project owner (user confirmation in ChatGPT)**

## Approved operational definition

The observer faces from the incoming segment toward the shared vertex, in the direction of travel. In the established grid coordinates (`x` increases east; `y` increases south), for incoming unit vector `d = (dx, dy)`:

- traveler-left is `(dy, -dx)`;
- traveler-right is `(-dy, dx)`.

This defines the viewpoint and side basis deterministically for the incoming edge. It does not by itself assign any turn to a TER-007 source variant. The existing high-ground-left boundary convention and the verified convex/concave classification remain unchanged.

## Explicit exclusions

This approval does **not** select A/B/C/D for any of the eight directed turns. The owner must still approve exactly one variant per supported row, or mark the row unsupported with an explicit fallback. It also does not approve pair cardinality, junction behavior, placement geometry, suppression, renderer QA, license/provenance, implementation, or integration.

Fixed-orientation artwork remains mandatory: no rotation, mirroring, or synthesized substitute.

**Disposition: R1 reference frame approved. Eight-row directional lookup remains open. Implementation is not authorized.**
