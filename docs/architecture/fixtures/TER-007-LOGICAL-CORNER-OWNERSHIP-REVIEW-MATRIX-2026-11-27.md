# Stage 9A — TER-007 Logical Corner Ownership Review Matrix

Date: 2026-11-27  
Status: **DESIGN REVIEW / OWNER APPROVAL PENDING — NOT A RUNTIME TEST**

| ID | Scenario / question | Required invariant | Current evidence | Disposition |
|---|---|---|---|---|
| OWN-01 | One convex turn on one feature perimeter | One feature-owned turn candidate references exactly two consecutive canonical edges | L-shaped geometry fixture classifies convex turns; no TER-007 attachment resolver | PARTIAL |
| OWN-02 | One concave turn on one feature perimeter | Same ownership rule; concavity derived from directed topology | L-shaped fixture records one concave turn; no TER-007 attachment resolver | PARTIAL |
| OWN-03 | Canonical edge uniqueness | Corner creates no second boundary record and does not change edge owner | Map-wide one-owner contract approved | DESIGN PASS |
| OWN-04 | Diagonal-only feature contact | Vertex-only contact creates no edge adjacency or inferred corner owner | Existing geometry fixture verifies zero shared edges | DESIGN PASS |
| OWN-05 | Multiple continuations at one vertex | Resolver must not guess a turn pair | Upstream ambiguity/fail-closed rule documented; no TER-007-specific fixture | OPEN |
| OWN-06 | Exact directed pair → A/B/C/D | Fixed source role selected from validated directed topology, no transforms | Semantic role names approved; mathematical lookup absent | BLOCKED |
| OWN-07 | A/B authored pair | Source adjacency does not imply one shared topology object | Owner packet explicitly asks this question; no decision | OPEN |
| OWN-08 | C/D authored pair | Preserve C-above-B and D-above-A visual relationships without merging logical owners | Authored pairing approved; object cardinality undecided | OPEN |
| OWN-09 | Straight ridge suppression | No duplicate opaque ridge placement at a corner | No calibrated placement footprint / renderer capture | BLOCKED |
| OWN-10 | Straight face suppression | No duplicate opaque face placement at a corner | No calibrated placement footprint / renderer capture | BLOCKED |
| OWN-11 | Straight foot suppression | No duplicate opaque foot placement at a corner | No calibrated placement footprint / renderer capture | BLOCKED |
| OWN-12 | Active tileSize and destination geometry | No hardcoded 32×32 or pixel-derived footprint | Source profile explicitly leaves destination geometry open | BLOCKED |
| OWN-13 | Gameplay authority | Corner art cannot change footprint, collision, navigation, or walkability | Logical/visual authority separation approved | DESIGN PASS |
| OWN-14 | Production adoption | Owner/turn identities originate from canonical topology producer | No producer/schema in this repository | BLOCKED |

## Owner decision required

Review the candidate in `../TER-007-LOGICAL-CORNER-OWNERSHIP-AUDIT-2026-11-27.md`:

- Approve, revise, or leave unresolved the feature-owned turn-at-vertex ownership candidate.
- Confirm whether A/B and C/D remain independent turn placements or are one paired topology object.
- Do not approve pixel footprint or straight-placement suppression in this logical ownership decision; those require separate renderer evidence.

No source coordinates, destination geometry, clipping, overlap, numeric draw order, collision, or runtime behavior is approved by this matrix.
