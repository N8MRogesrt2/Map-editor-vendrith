# TER-007 Stage 10E — Owner Variant Mapping Evidence and Decision Record

Date: 2026-11-27  
Repository: `Map-editor-vendrith`  
Status: **SEMANTIC SOURCE ROLES VERIFIED — GRID-TO-SOURCE VARIANT MAPPING NOT PROVEN — OWNER APPROVAL REQUIRED — NOT IMPLEMENTED**

## 1. Purpose

Stage 10E evaluates whether the four approved TER-007 source-role labels and their authored image-edge joins can be mapped deterministically to the eight directed 90-degree grid turns under approved R1.

This record is an evidence and decision-gate document. It does not invent a mapping, change A1/R1, or authorize renderer placement.

## 2. Binding decisions retained

- A1 feature-owned turn-at-vertex remains approved.
- R1 incoming-edge travel frame remains approved.
- Grid coordinates: x increases east; y increases south.
- Observer faces along incoming travel toward the shared vertex.
- Traveler-left = (dy, -dx); traveler-right = (-dy, dx).
- Canonical directed cliff boundary keeps high-ground on its left.
- Stage 9B convex/concave classification remains authoritative.
- Source PNGs remain fixed-orientation; no rotation, mirroring, crop, decomposition, or synthesized replacement.

## 3. Source role identity — verified

The candidate metadata and Stage 8D placement profile agree on these authored semantic roles:

| Source | Authored role | Geometric class | Source orientation |
|---|---|---|---|
| TER-007-A | Outer-left | Convex | Fixed |
| TER-007-B | Outer-right | Convex | Fixed |
| TER-007-C | Inner-left | Concave | Fixed |
| TER-007-D | Inner-right | Concave | Fixed |

The exact source identities are recorded in the metadata and Stage 8D profile. Preserve each source file byte-for-byte.

This verifies the meaning of the four authored asset labels. It does not yet define the reference frame in which the suffix left/right is evaluated for a directed grid turn.

## 4. Authored seam adjacency — verified as image-edge evidence

The candidate seam diagnostic and Stage 8D profile document these four source-edge relationships:

| Source edge relationship | Authored composition |
|---|---|
| A right ↔ B left | Outer headland pair |
| C right ↔ D left | Inner alcove pair |
| C bottom ↔ B top | Inner-left to outer-right vertical join |
| D bottom ↔ A top | Inner-right to outer-left vertical join |

The measured mean RGB deltas recorded by the source diagnostic are:

| Join | Mean RGB delta |
|---|---:|
| A-right ↔ B-left | 2.43 |
| C-right ↔ D-left | 3.16 |
| C-bottom ↔ B-top | 10.90 |
| D-bottom ↔ A-top | 12.02 |

These measurements support the stated authored image-edge compatibility. They do not prove which directed grid turn selects any one source, nor do they approve placement offsets or renderer composition.

### 4.1 Adjacency graph interpretation

The four documented joins can be represented as an authored source-art adjacency graph:

- Horizontal authored joins: A—B and C—D.
- Vertical authored joins: C—B and D—A.

This graph is useful for preserving the source composition relationships. It is not a grid topology lookup and must not be treated as a 2×2 sprite atlas or a placement instruction without a separate owner decision.

## 5. R1 turn classification and candidate constraints

| Incoming | Outgoing | Class | R1 outgoing side | Eligible source candidates | Selected source |
|---|---|---|---|---|---|
| E | N | Convex | Traveler-left | A / B | OPEN |
| E | S | Concave | Traveler-right | C / D | OPEN |
| W | N | Concave | Traveler-right | C / D | OPEN |
| W | S | Convex | Traveler-left | A / B | OPEN |
| N | E | Concave | Traveler-right | C / D | OPEN |
| N | W | Convex | Traveler-left | A / B | OPEN |
| S | E | Convex | Traveler-left | A / B | OPEN |
| S | W | Concave | Traveler-right | C / D | OPEN |

R1 and the high-ground-left convention produce the same handedness within each geometric class: all convex rows turn to traveler-left; all concave rows turn to traveler-right.

Therefore, mapping authored suffix left/right directly to traveler-left/right would select only A for all convex turns and D for all concave turns. That would leave B and C unused and is not a valid complete interpretation of the four authored roles.

## 6. Why the complete mapping is still not derivable

The available evidence establishes:
1. the semantic class (outer/inner) for each source;
2. the authored left/right label for each source;
3. the fixed orientation and non-mirror-equivalence of the PNGs;
4. source-edge compatibility relationships between selected pairs;
5. the R1 observer frame for each directed turn.

The evidence does not establish the missing bridge: a normative mapping from the local geometry of each directed grid turn to the authored left/right landmark on the fixed source image.

In particular, none of the inspected source documents defines a named source-art landmark such as a particular wall-facing edge, grass-cap boundary, diagonal arris, or gully crease as the authoritative left/right reference for the incoming/outgoing edge pair.

The fact that the art has different directional lighting and grass overhang patterns is not enough to assign filenames to grid directions without that explicit landmark rule.

## 7. Owner decision required to close Stage 10E

The owner must approve one of these outcomes:

- **Defined landmark convention:** identify the exact visible landmark(s) that define authored left/right relative to the incoming/outgoing directed edge pair, then populate all eight rows.
- **Explicit per-turn mapping:** approve the eight-row A/B/C/D table directly, with a brief source-art landmark rationale for each distinct assignment.
- **Unsupported rows:** if any turn is not represented by the source pack, mark it unsupported and specify an explicit fallback. No silent mirroring or rotation.

The owner decision must not redefine R1. It must explain how the source-art label is related to R1 and the high-ground-left geometry.

## 8. Stage 10E disposition

| Gate | Result |
|---|---|
| A/B/C/D semantic role identity | VERIFIED |
| Source orientation fixed | VERIFIED |
| Four authored source-edge joins | VERIFIED as source-art evidence |
| R1 observer frame | APPROVED |
| Eight convex/concave classes | VERIFIED |
| A/B selection for four convex turns | OPEN |
| C/D selection for four concave turns | OPEN |
| Explicit unsupported-row fallback | OPEN |
| Renderer placement / footprint | OUT OF SCOPE |
| Implementation / integration authorization | NOT GRANTED |

## 9. Separate gates remain closed

This record does not approve:
- A/B or C/D pair cardinality and junction behavior;
- logical corner ownership beyond A1;
- composite footprint or straight ridge/face/foot suppression;
- source crop, destination bounds, anchor, scale, offset, overhang, clipping, or overlap;
- renderer QA or golden images;
- license/provenance clearance;
- runtime implementation or repository integration.

## 10. Repository change boundary

This is a documentation-only evidence record. No source PNG, candidate archive, staging asset, existing source document, runtime/editor code, topology producer, renderer, schema, database, or World-of-vendrith repository was modified. No tests were changed or claimed as passing.

The worktree contained pre-existing modified and untracked files before this stage; those changes are preserved. No commit, push, PR, merge, branch operation, deployment, or integration was performed.

**Final disposition: STAGE 10E EVIDENCE REVIEW COMPLETED; AUTHORED ROLES AND SOURCE ADJACENCY VERIFIED; EIGHT-ROW GRID-TO-SOURCE MAPPING REMAINS OPEN FOR EXPLICIT OWNER DECISION; IMPLEMENTATION NOT AUTHORIZED.**
