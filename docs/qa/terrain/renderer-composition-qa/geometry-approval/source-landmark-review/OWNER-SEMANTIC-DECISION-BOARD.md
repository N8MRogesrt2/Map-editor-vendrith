# TER-003–TER-007 Owner Semantic Decision Board

**Board status:** SEMANTIC ROLE MAPPING APPROVED — TER-003 AND TER-005 LOGICAL OWNERSHIP DECIDED; TER-007 LOGICAL OWNERSHIP OPEN  
**Authority:** reconciled with `../CLIFF-ASSET-VISUAL-LOGICAL-MAPPING-PROPOSAL.md` and `REPOSITORY-CONTRACT-RECONCILIATION.md`.  
**Scope:** semantic role, authored orientation, and documented adjacency only. This board does not approve source pixels, renderer anchors, scale, destination rectangles, offsets, crop, clipping, overlap, collision, or walkability.

## Decision vocabulary

- `APPROVED`: semantic role / authored topology / documented adjacency is accepted within the stated scope.
- `OPEN`: a further logical attachment owner or gameplay rule still requires an explicit decision.
- `REVISE`: the accepted semantic description must be changed; record the replacement and rationale.
- `UNRESOLVED`: evidence or design intent is insufficient.

An approval applies only to the named semantic scope. It does not silently approve source coordinates or numeric geometry. Do not use image center, bottom-center, source edge, palette-mask bounds, or the red crosshair as an inferred anchor.

## 1. TER-004 A–D — ridge / turf datum

**Semantic role:** `CLIFF_RIDGE_TOP` — APPROVED.  
**Placement model:** one ridge placement attached to the cliff feature’s authoritative top boundary — APPROVED (Option A). The turf-facing and cliff-facing visible edges are internal visual references only; they are not separate logical boundaries or independent placement anchors.  
**Still open:** exact source pixel landmark(s), variant-specific coordinate nomination, and renderer geometry.

| Variant | Semantic role / model | Logical owner | Source coordinate |
|---|---|---|---|
| TER-004-A | APPROVED — one ridge placement | Cliff feature authoritative top boundary | NOT NOMINATED |
| TER-004-B | APPROVED — one ridge placement | Cliff feature authoritative top boundary | NOT NOMINATED |
| TER-004-C | APPROVED — one ridge placement | Cliff feature authoritative top boundary | NOT NOMINATED |
| TER-004-D | APPROVED — one ridge placement | Cliff feature authoritative top boundary | NOT NOMINATED |

Measured turf row and lower-envelope profiles remain visual evidence only; none is an anchor, crop, or destination bound.

## 2. TER-003 A–D — cliff face

**Semantic role:** `CLIFF_FACE` — APPROVED. A–D are texture variants, not directional orientations.  
**Documented adjacency:** face continues below TER-004 ridge and above TER-005 foot — APPROVED as composition relationships.  
**Logical ownership:** APPROVED — Model A, `DERIVED_FROM_ONE_CLIFF_FEATURE`. One cliff feature owns the complete geometry; both TER-003 seams are derived consequences of that feature’s footprint, height/elevation, and boundary model. TER-003 has no independent logical anchor. The upper seam relates to the feature’s authoritative top boundary / TER-004 ridge; the lower seam relates to the feature’s derived lower boundary / TER-005 foot. TER-003 remains one face segment, never two placements. Shared across A–D; no variant exception approved.

**Still open:** exact feature boundary representation, source pixel landmarks, and renderer geometry. This decision does not assign coordinates or destination bounds.

| Variant | Upper seam relation | Lower seam relation | Logical attachment ownership |
|---|---|---|---|
| TER-003-A | Ridge-to-face adjacency APPROVED | Face-to-foot adjacency APPROVED | APPROVED — derived from one cliff feature |
| TER-003-B | Ridge-to-face adjacency APPROVED | Face-to-foot adjacency APPROVED | APPROVED — derived from one cliff feature |
| TER-003-C | Ridge-to-face adjacency APPROVED | Face-to-foot adjacency APPROVED | APPROVED — derived from one cliff feature |
| TER-003-D | Ridge-to-face adjacency APPROVED | Face-to-foot adjacency APPROVED | APPROVED — derived from one cliff feature |

## 3. TER-005 A–D — cliff foot

**Semantic role:** `CLIFF_FOOT` — APPROVED. A–D are visual variants, not directional orientations.  
**Documented adjacency:** foot continues below TER-003 and above TER-002 lower dirt — APPROVED as composition relationships.  
**Logical ownership:** **APPROVED — Model A, DERIVED_TRANSITION**, shared across A–D with no variant exception. The upper face/foot join is derived from the lower boundary of the same CliffFeature that owns TER-003 Model A. The lower foot/ground join is constrained by the upper boundary of the lower-ground region represented visually by TER-002. TER-005 remains one visual CLIFF_FOOT band between those boundaries; it owns no independent logical seam, cliff feature, collision profile, walkability rule, or footprint.

**Evidence basis:** all 16 TER-003 × TER-005 upper-edge combinations were measured and passed the VMA-SEAM-01 numeric gate without selecting a variant pairing. Each TER-005 A–D bottom edge exactly matches the TER-002-v2 top edge across all 64 RGBA pixels. These are source-art adjacency findings only, not renderer coordinates or gameplay semantics.

**Still open:** source pixel landmark nomination and renderer geometry. Collision/passability remains a separate logical system; artwork alone does not decide it.

| Variant | Upper seam relation | Ground seam relation | Logical attachment ownership |
|---|---|---|---|
| TER-005-A | Face-to-foot adjacency APPROVED | Foot-to-TER-002 adjacency APPROVED | APPROVED — Model A derived transition |
| TER-005-B | Face-to-foot adjacency APPROVED | Foot-to-TER-002 adjacency APPROVED | APPROVED — Model A derived transition |
| TER-005-C | Face-to-foot adjacency APPROVED | Foot-to-TER-002 adjacency APPROVED | APPROVED — Model A derived transition |
| TER-005-D | Face-to-foot adjacency APPROVED | Foot-to-TER-002 adjacency APPROVED | APPROVED — Model A derived transition |

## 4. TER-007-A / TER-007-B — outer corner pair

**Semantic roles:** `CLIFF_CORNER_OUTER_LEFT` and `CLIFF_CORNER_OUTER_RIGHT` — APPROVED. Fixed authored orientations; do not mirror or reinterpret as generic variants.  
**Documented adjacency:** A right edge joins B left edge; ridge adjacency is documented — APPROVED as authored topology.  
**Composite rule:** each is one opaque composite placement; do not decompose automatically into ridge/face/foot layers — APPROVED.  
**Still open:** logical vertex/boundary ownership, footprint, suppression of straight placements, and overlap/clipping policy.

| Variant | Semantic topology | Logical vertex / boundary owner | Composite footprint |
|---|---|---|---|
| TER-007-A | Outer-left convex turn APPROVED | OPEN | OPEN |
| TER-007-B | Outer-right convex turn APPROVED | OPEN | OPEN |

## 5. TER-007-C / TER-007-D — inner corner pair

**Semantic roles:** `CLIFF_CORNER_INNER_LEFT` and `CLIFF_CORNER_INNER_RIGHT` — APPROVED. Fixed authored orientations; do not mirror or rotate.  
**Documented adjacency:** C right edge joins D left edge; C is above B and D is above A for the documented vertical pairings — APPROVED as authored topology.  
**Composite rule:** each is one opaque composite placement; do not decompose automatically into ridge/face/foot layers — APPROVED.  
**Still open:** logical vertex/boundary ownership, footprint, suppression of straight placements, and overlap/clipping policy.

| Variant | Semantic topology | Logical vertex / boundary owner | Composite footprint |
|---|---|---|---|
| TER-007-C | Inner-left concave turn APPROVED | OPEN | OPEN |
| TER-007-D | Inner-right concave turn APPROVED | OPEN | OPEN |

## Decision log (reconciled)

| Role / scope | Accepted decision | Still open | Evidence / authority |
|---|---|---|---|
| TER-004 A–D | `CLIFF_RIDGE_TOP`; Option A single placement at authoritative top boundary | Source pixels and renderer geometry | Owner semantic decision; repository contract reconciliation |
| TER-003 A–D | `CLIFF_FACE`; Model A `DERIVED_FROM_ONE_CLIFF_FEATURE`; one face segment, no independent logical anchor; shared across A–D | Exact feature boundary representation, source pixels and renderer geometry | Explicit owner decision recorded in this board; both seams are derived from one feature geometry |
| TER-005 A–D | CLIFF_FOOT; Model A DERIVED_TRANSITION; upper join derived from the same CliffFeature, lower join constrained by TER-002 ground boundary; shared across A–D | Source pixel landmarks and renderer geometry; collision/passability separate | Explicit owner approval 2026-11-23; 16 upper combinations passed gate; four lower edges exact to TER-002-v2 |
| TER-007 A–B | Fixed outer-left/right topology; A-right ↔ B-left; opaque composite | Logical vertex, footprint, suppression and overlap | Owner-approved visual/logical mapping |
| TER-007 C–D | Fixed inner-left/right topology; C-right ↔ D-left; C above B; D above A; opaque composite | Logical vertex, footprint, suppression and overlap | Owner-approved visual/logical mapping |

## Gate after semantic reconciliation

Semantic roles and documented topology are approved for all listed families. The remaining owner review is narrower: identify logical vertex/boundary ownership and footprints for TER-007. TER-003 Model A ownership, TER-004 top-boundary ownership, and TER-005 Model A derived-transition ownership are approved. Only after logical ownership is explicit may a separate source-coordinate nomination pass begin. Record independently: (1) source pixel coordinate, (2) logical boundary/vertex, (3) destination rectangle/footprint, and (4) clipping/overlap ownership.

No source coordinate, anchor point, scale, destination bounds, offset, crop, clipping, overlap, collision, or walkability is approved by this board. No runtime, MapDocument, planner geometry, asset binding, or World-of-vendrith integration change is authorized.
