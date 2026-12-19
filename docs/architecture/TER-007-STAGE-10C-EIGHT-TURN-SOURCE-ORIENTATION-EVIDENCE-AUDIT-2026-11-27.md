# TER-007 Stage 10C — Eight-Turn Source Orientation Evidence Audit

Date: 2026-11-27  
Repository: `Map-editor-vendrith`  
Branch observed: `main`  
Status: **SOURCE REVIEW COMPLETED — EIGHT-ROW A/B/C/D LOOKUP NOT PROVEN — OWNER SOURCE-ORIENTATION DECISION REQUIRED — NOT IMPLEMENTED**

## 1. Purpose

Continue Stage 10 after A1 logical ownership and R1 incoming-edge travel frame approval. This audit checks whether the current TER-007 source package and its documentation provide enough evidence to assign one fixed-orientation source PNG to each of the eight directed 90-degree turns.

This is an evidence audit only. It does not select variants, infer unsupported fallbacks, approve pair cardinality, or authorize renderer placement.

## 2. Binding decisions retained

- A1 feature-owned turn-at-vertex remains approved.
- R1 remains approved: observer faces along the incoming segment toward the vertex.
- Coordinates use x east / y south.
- For incoming unit vector d=(dx,dy), traveler-left=(dy,-dx) and traveler-right=(-dy,dx).
- Canonical directed cliff boundaries keep the high-ground footprint on their left.
- Convex/outer and concave/inner classification remains the verified Stage 9B rule.
- TER-007 source orientation is fixed: no rotation, mirroring, crop, decomposition, or synthesized substitute.

## 3. Source package inspected

The following files were inspected from the staged original package:

- `TER-007-A.png`
- `TER-007-B.png`
- `TER-007-C.png`
- `TER-007-D.png`
- `TER-007_metadata.txt`
- `TER-007_seam_diagnostic.md`
- `TER-007_visual_qa.md`
- `TER-007_preview_3x3.png`
- `TER-007_preview_5x5.png`

The four production PNGs are 64×64 RGBA and fully opaque. Their source identities and SHA-256 values are already recorded in the Stage 8D profile. The source package labels the roles as A outer-left, B outer-right, C inner-left, and D inner-right.

The source QA states that A/B and C/D are not mirror-equivalent. The seam diagnostic records A-right ↔ B-left, C-right ↔ D-left, C-bottom ↔ B-top, and D-bottom ↔ A-top. Those are authored image-edge relationships, not a directed-grid-turn lookup.

The preview sheets are static authored mock compositions. Existing QA explicitly does not treat them as renderer golden images or proof of topology resolver behavior.

## 4. Eight-turn R1 side calculation

For each row, the outgoing direction is compared with the approved traveler-left/right basis of the incoming edge.

| Incoming | Outgoing | Traveler-left | Traveler-right | Outgoing side | Class |
|---|---|---|---|---|---|
| E | N | N | S | Left | Convex |
| E | S | N | S | Right | Concave |
| W | N | S | N | Right | Concave |
| W | S | S | N | Left | Convex |
| N | E | W | E | Right | Concave |
| N | W | W | E | Left | Convex |
| S | E | E | W | Left | Convex |
| S | W | E | W | Right | Concave |

This confirms a critical limitation: with the approved high-ground-left perimeter convention, all four convex rows turn to the traveler's left and all four concave rows turn to the traveler's right.

Therefore, interpreting the authored suffix “left/right” as merely the turn handedness would collapse the lookup to A for every convex row and D for every concave row. That would leave B and C unused and does not establish how the four fixed-orientation artworks correspond to their authored visible wall/grass/gully orientation. This interpretation is not accepted as the source mapping.

## 5. Evidence gap

The source package identifies semantic roles and reports visual differences, including different directional wall lighting and independent grass overhang patterns. However, the reviewed records do not provide a normative correspondence between:

1. the incoming directed grid edge;
2. the outgoing directed grid edge;
3. the high-ground incident cell(s);
4. a named edge/landmark on the fixed 64×64 source PNG; and
5. the authored “left” or “right” label for A/B or C/D.

In particular, the seam pairings do not identify which directed turn uses A rather than B, or C rather than D. The visual QA description of west-facing versus east-facing wall lighting does not, by itself, explicitly bind each named direction to a particular filename in the approved R1 frame.

No row is assigned by this audit.

## 6. Eight-row disposition

| Incoming | Outgoing | Verified class | Variant | Support status | Fallback |
|---|---|---|---|---|---|
| E | N | Convex | OPEN | OPEN | OPEN |
| E | S | Concave | OPEN | OPEN | OPEN |
| W | N | Concave | OPEN | OPEN | OPEN |
| W | S | Convex | OPEN | OPEN | OPEN |
| N | E | Concave | OPEN | OPEN | OPEN |
| N | W | Convex | OPEN | OPEN | OPEN |
| S | E | Convex | OPEN | OPEN | OPEN |
| S | W | Concave | OPEN | OPEN | OPEN |

Class-compatible candidates remain A/B for convex rows and C/D for concave rows. This is a candidate constraint, not a selection.

## 7. Exact owner clarification required

The next owner decision should bind the authored suffixes to a reproducible source-art landmark convention under R1. The decision must specify:

- which visible source edge/face/grass-cap/gully landmark defines the authored “left” role;
- which corresponding landmark defines “right”;
- how those landmarks correspond to the incoming and outgoing directed edges in x-east/y-south coordinates;
- the exact A/B or C/D selection for each supported row;
- any unsupported row and its explicit fallback.

A visual board with all eight directed turns, high-ground incident cells, incoming-edge observer arrows, and the four untransformed source PNGs should accompany that decision. The board must preserve each PNG's native orientation and must not silently rotate or mirror artwork to make a row fit.

## 8. Separate gates remain closed

This audit does not decide or authorize:

- A/B or C/D pair cardinality and junction behavior;
- corner logical attachment beyond approved A1;
- source crop, destination rectangle, anchor, scale, offset, overhang, clipping, or overlap;
- TER-004 ridge, TER-003 face, or TER-005 foot suppression/replacement;
- renderer QA or golden images;
- license/provenance clearance;
- runtime implementation or repository integration.

## 9. Repository and change boundary

The connected Codespace was inspected read-only. At inspection time, the worktree was already dirty with pre-existing modifications and untracked work, including README files, staging assets, architecture/asset documentation, and editor directories. Those pre-existing changes were preserved.

This document is a new architecture audit record only. No source PNG, archive, existing document, runtime code, topology producer, renderer, schema, database, or World-of-vendrith repository was modified. No tests were changed or claimed as newly passing. No commit, push, PR, merge, branch operation, deployment, or integration was performed.

**Disposition: R1 SIDE BASIS VERIFIED; SOURCE-ART LEFT/RIGHT TO GRID-ORIENTATION CORRESPONDENCE NOT PROVEN; EIGHT-ROW LOOKUP REMAINS OPEN; IMPLEMENTATION NOT AUTHORIZED.**
