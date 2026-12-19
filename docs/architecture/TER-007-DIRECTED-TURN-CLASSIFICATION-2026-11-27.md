# Stage 9B — TER-007 Directed Turn Classification

Date: 2026-11-27  
Status: **TURN CLASSIFICATION CONTRACT VERIFIED — A/B/C/D DIRECTIONAL LOOKUP PARTIALLY UNRESOLVED — OWNER REVIEW REQUIRED — NOT IMPLEMENTED**

## 1. Executive result

The approved geometry convention is sufficient to classify a valid directed perimeter turn as convex (outer) or concave (inner): coordinates use x east / y south, and every directed boundary edge keeps its owning high-ground footprint on its left.

It is **not sufficient to select all four TER-007 variants**. The owner-approved labels `outer-left`, `outer-right`, `inner-left`, and `inner-right` identify authored source roles, but the current owner board does not define what “left/right” means relative to the incoming/outgoing directed-edge pair, the high-side cell, or the corner's local frame. The four authored source joins (A-right ↔ B-left, C-right ↔ D-left, C-bottom ↔ B-top, D-bottom ↔ A-top) describe image adjacency, not the grid turn lookup.

Therefore this stage closes the mathematical turn-classification rule and identifies the exact missing decision. It deliberately does not invent A/B/C/D mappings.

## 2. Coordinate and direction convention

- Grid vertices are integer `(x,y)`; x increases east and y increases south.
- A canonical directed unit boundary segment is ordered with the high-ground footprint on its left.
- Direction vectors: `E=(+1,0)`, `S=(0,+1)`, `W=(-1,0)`, `N=(0,-1)`.
- For a connected perimeter continuation, `incoming` ends at vertex `v`; `outgoing` starts at `v`.
- Compute the signed turn cross product from the incoming and outgoing direction vectors:

  `cross = incoming.dx * outgoing.dy - incoming.dy * outgoing.dx`

Because screen y increases south, the sign is interpreted in this screen-coordinate convention, not copied from a y-up Cartesian diagram.

## 3. Classification truth table

A supported 90-degree turn has perpendicular incoming/outgoing unit directions. With high-side-left perimeter orientation:

| Incoming | Outgoing | Cross | Geometric class | TER-007 role |
|---|---|---:|---|---|
| E | N | -1 | Convex outer | A/B left-right unresolved |
| E | S | +1 | Concave inner | C/D left-right unresolved |
| W | N | +1 | Concave inner | C/D left-right unresolved |
| W | S | -1 | Convex outer | A/B left-right unresolved |
| N | E | +1 | Concave inner | C/D left-right unresolved |
| N | W | -1 | Convex outer | A/B left-right unresolved |
| S | E | -1 | Convex outer | A/B left-right unresolved |
| S | W | +1 | Concave inner | C/D left-right unresolved |

Thus, under this exact direction convention:
- `cross < 0` means convex / outer;
- `cross > 0` means concave / inner;
- `cross = 0` is not a 90-degree corner and must not select TER-007.

This classification is consistent with the existing L-shaped fixture (four convex outer turns and one concave inner turn). It is independent of asset pixels and does not authorize image transforms.

## 4. Resolver preconditions and fail-closed behavior

A turn is eligible for classification only when all of the following are true:
1. The incoming and outgoing segments are canonical map-wide boundary records, each uniquely resolvable by stable ID.
2. Both segments belong to the same `ownerFeatureId` and same validated perimeter continuation.
3. Incoming endpoint equals outgoing start point at one integer grid vertex.
4. Both segments are axis-aligned, unit length, and directed with the high feature on their left.
5. The pair is one unambiguous continuation of that feature's perimeter; no branch or competing continuation exists.
6. The direction vectors form a supported 90-degree turn.

Fail closed for missing/duplicate IDs, owner mismatch, disconnected endpoints, invalid edge geometry, branching, ambiguous continuation, U-turn, or unsupported topology. Do not resolve by array order, feature ID ordering, nearest edge, source image center, terrain-neighbor masks, or visual pixel bounds.

A straight continuation (cross 0) is not a corner. A reversal (cross 0 with opposite vectors) is invalid perimeter topology, not a corner.

## 5. Why the A/B/C/D lookup remains open

The semantic decision board approves:
- A = outer-left convex;
- B = outer-right convex;
- C = inner-left concave;
- D = inner-right concave.

But it does not define the reference frame for left/right. In particular, it does not state whether left/right is determined by:
- the incoming directed edge's travel direction;
- the outgoing edge's travel direction;
- the high-side cell's local orientation;
- the visible/front-facing side of the cliff;
- a named corner quadrant in screen coordinates.

Those interpretations can assign different A/B or C/D labels to the same turn. Source seam adjacency does not disambiguate them. The non-mirrorable artwork also rules out synthesizing the missing mapping by flipping one role.

**Required owner clarification:** define “left/right” with one explicit reference frame and approve the eight-row truth table mapping each convex/concave directed pair to exactly one of A/B/C/D. If some directed pairs are unsupported by the authored four assets, mark them unsupported and specify the approved fallback separately; do not silently rotate or mirror.

## 6. Relationship to corner ownership and authored pairs

This stage does not change the Stage 9A candidate: one corner visual may be derived from a unique turn on one owning `CliffFeature`, supported by its two consecutive canonical boundary records. The corner remains a visual role; it does not create another edge owner, feature, footprint, collision object, or walkability rule.

The authored joins A-right ↔ B-left, C-right ↔ D-left, C-bottom ↔ B-top, and D-bottom ↔ A-top remain source composition constraints only. They do not establish that the two assets share one topology object or that two separate grid turns must always be emitted together.

## 7. Decision ledger

| Item | Result | Authority |
|---|---|---|
| x-east / y-south coordinate convention | APPROVED | Cliff feature reconciliation |
| High-side-left directed boundary convention | APPROVED | Cliff feature reconciliation |
| Convex/concave sign rule above | VERIFIED DERIVATION | Convention + turn fixtures |
| Eight directed 90-degree turn cases | VERIFIED CLASSIFICATION | New Stage 9B test |
| Exact A/B mapping | OPEN | Owner left/right reference frame absent |
| Exact C/D mapping | OPEN | Owner left/right reference frame absent |
| Unsupported turn / fallback behavior | OPEN | Requires owner decision |
| Pair cardinality A/B and C/D | OPEN | Stage 9A logical ownership review |
| Composite footprint / straight suppression | BLOCKED | Requires renderer geometry evidence |

## 8. Next gate

Stage 9C should be a narrowly scoped owner-decision packet, not a renderer implementation. It should ask for the left/right reference frame and the explicit directed-pair-to-variant truth table. Once approved, add fixture assertions for all eight cases, plus branch, reversal, straight-run, disconnected-edge, owner-mismatch, and diagonal-invalid cases. Only then can the semantic variant selector be considered specified. Renderer footprint and suppression remain a separate later gate.

No runtime, topology producer, persistence schema, renderer, PNG, source art, collision, navigation, walkability, branch, database, or integration state was changed in this stage.
