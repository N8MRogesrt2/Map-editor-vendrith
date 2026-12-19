# Owner Review Packet — Logical Attachment Ownership (TER-003–TER-007)

**Purpose:** close the semantic-to-logical ownership gap before any source pixel coordinates are nominated.  
**Status:** PARTIALLY RESOLVED — TER-003 MODEL A APPROVED; TER-005 / TER-007 REVIEW STILL REQUIRED.  
**Authority reconciled:** owner-approved visual/logical role mapping, TER-004 Option A, documented TER-007 topology and composite handling.

## Already decided — do not reopen

- TER-004 A–D are one `CLIFF_RIDGE_TOP` placement attached to the cliff feature’s authoritative top boundary (Option A). Turf-facing and cliff-facing visible contours are internal visual references, not separate placements.
- TER-003 A–D are `CLIFF_FACE` texture variants; TER-005 A–D are `CLIFF_FOOT` visual variants. Their documented stack is TER-004 → TER-003 → TER-005 → TER-002.
- TER-007-A/B are fixed outer-left / outer-right roles. TER-007-C/D are fixed inner-left / inner-right roles. No mirroring or rotation.
- TER-007 is opaque composite artwork and remains one composite placement; do not auto-decompose it into ridge/face/foot placements.
- Authored topology: A-right joins B-left; C-right joins D-left; C is above B; D is above A.
- Semantic draw bands, back-to-front: `GROUND_BASE → CLIFF_FOOT → CLIFF_FACE → CLIFF_RIDGE_TOP → WORLD_OBJECTS → EDITOR_SELECTION_AND_DEBUG`. This is semantic order, not numeric z-index.

## Owner decisions and remaining questions

### A. TER-003 — Model A APPROVED

The owner selected **Model A — Derived from one cliff feature**. One `CliffFeature` owns the complete logical geometry. Its footprint, height/elevation, and boundary model determine both the upper ridge-to-face relationship and lower face-to-foot relationship. TER-003 itself has no independent logical anchor and remains one `CLIFF_FACE` segment, not two sprite placements or two independent anchors. The decision applies to TER-003-A/B/C/D with no variant exception.

This does not define the persisted feature schema, exact boundary coordinates, source pixel landmarks, destination rectangle, offsets, clipping, overlap, or renderer implementation. The feature’s authoritative top boundary remains the approved TER-004 attachment owner; the lower boundary is derived from the same feature geometry and relates to TER-005.

### B. TER-005 — foot seam ownership

For the upper face-to-foot seam and lower foot-to-TER-002 seam, choose:

1. **Derived transition:** both are derived from the cliff feature’s lower boundary and the lower-ground boundary.
2. **Two explicit boundary constraints:** upper seam belongs to the face/foot boundary; lower seam belongs to the foot/ground boundary.
3. **Other:** specify the exact logical owner and why.

Collision/passability must remain independently specified by logical terrain/feature rules; do not infer a collision profile from TER-005 artwork. State separately if the cliff feature blocks traversal.

### C. TER-007-A/B — outer-turn vertex ownership

Identify the logical vertex or directed boundary pair that owns the convex outer turn. Confirm whether A and B are two placements at the two ends of one two-cell authored pair, or one topology object containing both artwork pieces. State which straight ridge/face/foot placements are suppressed or replaced in the composite footprint.

### D. TER-007-C/D — inner-turn vertex ownership

Identify the logical vertex or directed boundary pair that owns the concave inner turn. Confirm whether C and D are two placements at the two ends of one authored pair, or one topology object containing both artwork pieces. State which straight ridge/face/foot placements are suppressed or replaced in the composite footprint. Preserve the approved vertical pairings C-above-B and D-above-A.

## Required answer record

For each remaining decision, record: `APPROVE`, `REVISE`, or `UNRESOLVED`; semantic role; logical owner expressed using integer grid cells / grid vertices / directed boundary segments; shared-vs-variant scope; rationale; any exceptions. If a precise logical owner cannot yet be stated, mark `UNRESOLVED`.

## Explicitly out of scope for this review

Do not choose source pixel coordinates, image pivots, cell-origin defaults, scale, destination width/height, offsets, overhang, crop, clipping, overlap masks, numeric z-index, collision geometry, or renderer implementation here. Those are separate approval gates and require fixture-backed evidence.

## Current readiness

| Role | Semantic role / topology | Logical attachment owner | Next gate |
|---|---|---|---|
| TER-004 A–D | APPROVED | Authoritative cliff-feature top boundary APPROVED | Separate source-coordinate nomination |
| TER-003 A–D | APPROVED | APPROVED — Model A, derived from one cliff feature; shared across A–D | Source pixel landmark nomination remains a separate blocked gate |
| TER-005 A–D | APPROVED | OPEN | Owner selects seam ownership model; gameplay rule remains separate |
| TER-007 A/B | APPROVED | OPEN | Owner identifies outer-turn vertex/topology object and suppression |
| TER-007 C/D | APPROVED | OPEN | Owner identifies inner-turn vertex/topology object and suppression |

This packet is staging documentation only. It changes no source assets, planner values, runtime, bindings, branches, or integration state.
