# TER-007 Stage 10D — Eight-Turn Visual Decision Board

Date: 2026-11-27  
Status: **VISUAL REVIEW AID CREATED — NO VARIANT SELECTION APPROVED — LOOKUP OPEN**

## 1. Artifact

Visual board: `TER-007-STAGE-10D-EIGHT-TURN-VISUAL-DECISION-BOARD-2026-11-27.html`

The HTML board displays the four original TER-007 source PNGs at fixed orientation and eight directed-turn diagrams using the approved R1 incoming-edge observer frame. Source images are referenced directly from the existing read-only staging package; they are not copied, edited, rotated, mirrored, cropped, or recompressed.

## 2. R1 legend

- Orange arrow: incoming travel, directed toward the shared vertex.
- Blue arrow: outgoing travel, directed away from the shared vertex.
- Observer faces along the orange incoming direction toward the vertex.
- Grid: x increases east; y increases south.
- Traveler-left = (dy, -dx); traveler-right = (-dy, dx).

The diagrams are directional reference sketches only. They do not depict renderer destination rectangles, collision geometry, source crop, anchor, overlap, or final high-ground footprint.

## 3. Eight-turn reference

| # | Incoming | Outgoing | Class | Outgoing side from R1 | Class-compatible candidates | Owner selection |
|---:|---|---|---|---|---|---|
| 1 | E | N | Convex | Left | A / B | OPEN |
| 2 | E | S | Concave | Right | C / D | OPEN |
| 3 | W | N | Concave | Right | C / D | OPEN |
| 4 | W | S | Convex | Left | A / B | OPEN |
| 5 | N | E | Concave | Right | C / D | OPEN |
| 6 | N | W | Convex | Left | A / B | OPEN |
| 7 | S | E | Convex | Left | A / B | OPEN |
| 8 | S | W | Concave | Right | C / D | OPEN |

## 4. Source artwork reference

| Source | Authored role | Eligible geometric class |
|---|---|---|
| TER-007-A | Outer-left | Convex only |
| TER-007-B | Outer-right | Convex only |
| TER-007-C | Inner-left | Concave only |
| TER-007-D | Inner-right | Concave only |

The source suffix left/right is not yet proven to mean the same thing as traveler-left/right or turn handedness. The visual board intentionally does not make that inference.

## 5. Owner decision still required

To close the eight-row lookup, the owner must identify the source-art landmark convention that maps each fixed-orientation image to the incident incoming/outgoing grid edges, then select exactly one compatible source for every supported row. Any unsupported row needs an explicit fallback.

The board is not itself an approval and does not change A1 or R1. No row is preselected.

## 6. Gates not covered

This stage does not approve pair cardinality, junction behavior, placement geometry, straight-role suppression, renderer QA, license/provenance, implementation, or integration. Those remain separate gates.

## 7. Change boundary and verification

- Created one HTML visual review board and this Markdown companion.
- Reused the existing staged PNGs by relative reference; source assets remain unchanged.
- No runtime/editor code, schema, database, staging contents, or World-of-vendrith repository was modified.
- No tests were added or claimed as passing.
- No commit, push, PR, merge, branch switch, deployment, or integration was performed.
- The repository already contained unrelated dirty and untracked work before this stage; it was preserved.

**Disposition: STAGE 10D VISUAL BOARD CREATED. A1 AND R1 RETAINED. EIGHT-ROW SOURCE LOOKUP REMAINS OPEN FOR OWNER DECISION. IMPLEMENTATION NOT AUTHORIZED.**
