# Stage 9C — TER-007 Owner Direction Reference Decision

Date: 2026-11-27  
Repository: `Map-editor-vendrith`  
Status: **OWNER DECISION PACKET PREPARED — DIRECTIONAL VARIANT LOOKUP NOT APPROVED — NOT IMPLEMENTED**

## 1. Purpose

This packet isolates the remaining semantic decision needed to select the four fixed-orientation TER-007 source variants from validated cliff-perimeter turns. It does not change the approved meanings of A–D, the grid coordinate convention, the high-side-left boundary convention, or the feature-owned turn-at-vertex candidate.

The owner must define the reference frame for the words **left** and **right**, then approve one exact source variant for each supported directed turn. The repository evidence does not currently establish that reference frame. No A/B/C/D mapping is inferred in this packet.

## 2. Fixed facts (not reopened by this decision)

- Grid x increases east; grid y increases south.
- Every canonical directed cliff boundary segment keeps its high-ground footprint on its left.
- A turn consists of an incoming segment ending at vertex `v` and an outgoing segment starting at `v`.
- The verified cross product is `incoming.dx * outgoing.dy - incoming.dy * outgoing.dx`.
- `cross < 0` is convex/outer; `cross > 0` is concave/inner; straight continuation is not a corner.
- TER-007 A = outer-left convex; B = outer-right convex; C = inner-left concave; D = inner-right concave.
- A–D are exact fixed-orientation authored files. No rotation, horizontal/vertical flip, or synthesized substitute is permitted.
- The candidate logical owner remains one `CliffFeature` perimeter turn supported by two consecutive canonical boundary records. This is still a candidate, not an approved persisted entity or schema.
- The corner visual does not own a new boundary edge, feature footprint, collision object, navigation surface, or walkability rule.

## 3. The owner decision required

Choose exactly one reference frame for the semantic left/right distinction, and define it operationally so two independent implementations would assign the same result.

| Option | Reference frame | What must be specified to make it deterministic | Current status |
|---|---|---|---|
| R1 | Incoming-edge travel frame | Observer faces in the incoming direction; define which side of the turn is called left/right and how that maps to the authored corner label | NOT DEFINED |
| R2 | Outgoing-edge travel frame | Observer faces in the outgoing direction; define left/right relative to that direction | NOT DEFINED |
| R3 | High-ground feature frame | Define a stable local forward/right basis from the owning feature/perimeter, including how the basis is selected at every vertex | NOT DEFINED |
| R4 | Screen/grid quadrant frame | Define left/right directly from the vertex's screen-space quadrant or named incident cells; state the exact quadrant convention | NOT DEFINED |
| R5 | Authored-art landmark frame | Name a stable landmark/edge on each source image and specify how the landmark corresponds to incoming/outgoing topology | NOT DEFINED |

Do not treat the high-side-left edge convention as automatically choosing R1–R5. It orients individual boundary segments but does not, by itself, define the semantic viewpoint used by the asset names.

## 4. Directed-turn classification to be completed by owner

The geometric class column is already verified. The `Selected TER-007 variant` column must be filled and explicitly approved by the owner. `A/B` are the only class-compatible roles for convex rows; `C/D` are the only class-compatible roles for concave rows. The owner must choose one of the two for every supported row or mark the row unsupported.

| Incoming | Outgoing | Cross | Verified class | Selected TER-007 variant | Supported? | Owner note / fallback |
|---|---|---:|---|---|---|---|
| E | N | -1 | Convex / outer | OPEN: A or B | OPEN | |
| E | S | +1 | Concave / inner | OPEN: C or D | OPEN | |
| W | N | +1 | Concave / inner | OPEN: C or D | OPEN | |
| W | S | -1 | Convex / outer | OPEN: A or B | OPEN | |
| N | E | +1 | Concave / inner | OPEN: C or D | OPEN | |
| N | W | -1 | Convex / outer | OPEN: A or B | OPEN | |
| S | E | -1 | Convex / outer | OPEN: A or B | OPEN | |
| S | W | +1 | Concave / inner | OPEN: C or D | OPEN | |

A complete decision must not leave a supported row with two possible variants. If a row is unsupported, the owner must state the permitted fallback (for example, omit the corner composite and retain only independently valid straight-role visuals, subject to a separately approved suppression/placement contract). No fallback is authorized merely by this example.

## 5. Required owner response

Record all of the following in the decision record:

1. Chosen reference frame: `R1`, `R2`, `R3`, `R4`, `R5`, or a newly defined frame.
2. A precise operational definition of left/right, including observer/view direction or named basis vectors.
3. A completed eight-row mapping table from Section 4.
4. Explicit support status for every row.
5. Explicit fallback for every unsupported row; state whether fallback is no corner visual or another already-approved visual behavior.
6. Confirmation that no source variant may be rotated, flipped, or substituted.
7. Owner name/role and approval date, recorded through the project's normal owner approval process.

If the owner intends a paired construction (A with B or C with D), separately state whether the pair is two independent turn placements or one composite topology construction. Source seam adjacency alone does not answer this.

## 6. Automatic rejection / fail-closed cases

Regardless of the selected left/right frame, no TER-007 variant may be selected when:

- incoming/outgoing boundary IDs are missing, duplicated, or not uniquely resolvable;
- segments have different owners or do not belong to the same validated perimeter continuation;
- endpoints do not meet at the same integer vertex;
- a segment is diagonal, non-unit, or not canonically directed;
- the vertex has branching, competing, or ambiguous continuations;
- the pair is a straight continuation, reversal, or unsupported turn;
- the selected role would require rotating, mirroring, or synthesizing artwork.

Fail closed without repairing topology, selecting by array order, lexical IDs, nearest edges, pixel bounds, or generic terrain-neighbor masks.

## 7. Separate gates not decided here

Approval of the directional lookup will not approve:

- the feature-owned turn-at-vertex candidate as a persisted schema;
- pair cardinality or multi-turn junction handling beyond the explicit fail-closed rule;
- source crop, destination rectangle, scale, anchor, offset, clipping, overhang, or draw order;
- composite logical footprint or suppression/replacement of TER-004 ridge, TER-003 face, or TER-005 foot placements;
- renderer integration, runtime readiness, collision, navigation, or walkability;
- license/provenance clearance or repository integration.

These remain separate evidence and owner-approval gates.

## 8. Stage 9C disposition

**PACKET PREPARED; OWNER DECISION REQUIRED.** Stage 9B established the eight geometric turn classes, but the existing asset approval and source profile only name the four semantic roles; they do not define the left/right reference frame. Therefore the exact A/B/C/D directed-pair mapping remains intentionally open. No selector, runtime behavior, schema, renderer, source art, or integration change is authorized by this packet.
