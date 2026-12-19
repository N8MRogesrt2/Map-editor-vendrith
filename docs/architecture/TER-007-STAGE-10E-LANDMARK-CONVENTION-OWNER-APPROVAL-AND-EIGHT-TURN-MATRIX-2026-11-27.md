# TER-007 Stage 10E — Landmark Convention Owner Approval and Eight-Turn Evidence Matrix

Date: 2026-11-27  
Repository: `Map-editor-vendrith`  
Status: **LANDMARK-BASED DECISION METHOD APPROVED BY OWNER — EIGHT SOURCE ASSIGNMENTS STILL OPEN — NOT IMPLEMENTED**

## 1. Owner approval recorded

The owner approved the following rule in the conversation dated 2026-11-27:

> Use the original artwork's visual landmarks as the primary reference for mapping TER-007 A/B/C/D, while retaining R1 as the observer/travel reference.

This approves the decision method, not an unverified eight-row asset lookup. It does not alter A1, R1, source roles, or fixed source orientation.

## 2. Binding reference frames

### R1 — travel / observer frame (unchanged)

- Grid x increases east; y increases south.
- Observer faces along incoming travel toward the shared vertex.
- Traveler-left = (dy, -dx).
- Traveler-right = (-dy, dx).

### Artwork landmark frame — newly approved method

Variant selection must compare the local topology to the actual fixed-orientation source artwork, using these visible structural landmarks:

- **Outer / convex:** outward-projecting diagonal corner arris (source QA names D4/D5), upper turf cap, outward-curving cliff-foot apron, and directional wall/overhang details.
- **Inner / concave:** recessed diagonal gully crease (source QA names D0/D1), two-sided upper-turf frame, shaded recessed wall, and lower dirt pocket.
- **Orientation discriminators:** which source edge carries each structural boundary, the direction of the diagonal arris/crease, wall-facing side and shading, turf overhang profile, and authored edge-join signature.

R1 tells the resolver how to describe the incoming/outgoing turn to a human observer. The source-art landmark frame tells the reviewer which fixed PNG has the corresponding authored geometry. Do not equate the words “left/right” in the two frames without a source landmark match.

## 3. Source identities and evidence

| Source | Approved semantic role | Primary landmark family | Fixed orientation |
|---|---|---|---|
| A | Outer-left / convex | Projecting arris + outer apron | Required |
| B | Outer-right / convex | Projecting arris + outer apron | Required |
| C | Inner-left / concave | Recessed gully crease + lower pocket | Required |
| D | Inner-right / concave | Recessed gully crease + lower pocket | Required |

Source QA confirms A/B and C/D are not mirror-equivalent. The exact source binaries and hashes remain those recorded in Stage 8D and candidate metadata. This record does not edit or replace them.

## 4. Eight-turn evidence matrix

The geometric class and R1 handedness below are derived from the approved high-side-left perimeter convention. Candidate family is constrained by the approved source roles. The exact member of each pair remains open until the visible landmark orientation is demonstrably matched.

| # | Incoming | Outgoing | Class | R1 outgoing side | Landmark to match | Eligible source(s) | Selection |
|---:|---|---|---|---|---|---|---|
| 1 | E | N | Convex | Traveler-left | Projecting arris orientation, wall-facing side, turf-cap edge, apron direction | A / B | OPEN |
| 2 | E | S | Concave | Traveler-right | Recessed gully-crease orientation, two turf frame edges, lower pocket | C / D | OPEN |
| 3 | W | N | Concave | Traveler-right | Recessed gully-crease orientation, two turf frame edges, lower pocket | C / D | OPEN |
| 4 | W | S | Convex | Traveler-left | Projecting arris orientation, wall-facing side, turf-cap edge, apron direction | A / B | OPEN |
| 5 | N | E | Concave | Traveler-right | Recessed gully-crease orientation, two turf frame edges, lower pocket | C / D | OPEN |
| 6 | N | W | Convex | Traveler-left | Projecting arris orientation, wall-facing side, turf-cap edge, apron direction | A / B | OPEN |
| 7 | S | E | Convex | Traveler-left | Projecting arris orientation, wall-facing side, turf-cap edge, apron direction | A / B | OPEN |
| 8 | S | W | Concave | Traveler-right | Recessed gully-crease orientation, two turf frame edges, lower pocket | C / D | OPEN |

## 5. Authored seam evidence — what it proves and what it does not

The source diagnostic documents these exact source-edge joins:

| Join | Mean RGB delta | Supported interpretation |
|---|---:|---|
| A right ↔ B left | 2.43 | Authored outer headland edge compatibility |
| C right ↔ D left | 3.16 | Authored inner alcove edge compatibility |
| C bottom ↔ B top | 10.90 | Authored inner-left to outer-right vertical compatibility |
| D bottom ↔ A top | 12.02 | Authored inner-right to outer-left vertical compatibility |

The joins support source-art adjacency. They do not by themselves prove the direction of a map-grid incoming/outgoing pair. They must not be used as an implicit rule to emit two corner placements, infer pair cardinality, or assign a turn row.

## 6. Why no A/B/C/D row is assigned yet

The source package establishes the semantic class, fixed image orientation, visible structural landmark families, and edge adjacency. The inspected source documentation does not explicitly state the compass/grid orientation of the landmark on each original PNG relative to an incoming/outgoing boundary pair.

The approved landmark method closes the question of **what evidence should control the choice**. It does not manufacture the missing source-to-grid orientation correspondence.

The static 3×3 and 5×5 previews are authored mock compositions, not a normative eight-turn lookup or renderer golden reference. Their visual arrangement cannot be elevated into a resolver rule without a documented mapping from each preview position to grid directions and feature boundary ownership.

Consequently, selecting A vs B or C vs D for any row now would still be an inference rather than a proven source mapping. This audit deliberately leaves all eight assignments open.

## 7. Required evidence to finish the eight rows

For each of the eight turns, a final mapping record must include:

1. A small grid sketch showing incoming and outgoing unit edges, shared vertex, and high-ground incident cell.
2. R1 observer arrow and traveler-left/right labels.
3. The untransformed 64×64 candidate PNG at native orientation.
4. A marked source-art landmark: arris or gully crease, wall-facing edge, turf-cap boundary, and apron/pocket direction.
5. A direct explanation of why the landmark matches that directed turn.
6. Any source seam join used as corroboration, clearly distinguished from the turn-selection rule.
7. Exactly one selected source for a supported row, or an explicit unsupported status and separately approved fallback.

A source landmark must be identified on the PNG by native pixel coordinates or a reproducible edge/region description. Do not use an image that has been rotated, flipped, cropped, or rescaled as the selection authority.

## 8. Decision ledger

| Decision | Status |
|---|---|
| A1 feature-owned turn-at-vertex | APPROVED |
| R1 incoming-edge observer frame | APPROVED |
| Use original artwork landmarks as primary A/B/C/D mapping evidence | APPROVED BY OWNER, 2026-11-27 |
| A/B/C/D semantic source roles | APPROVED / VERIFIED |
| Fixed source orientation, no transforms | BINDING |
| Convex/concave classification for eight turns | VERIFIED |
| Exact A/B assignment for rows 1, 4, 6, 7 | OPEN |
| Exact C/D assignment for rows 2, 3, 5, 8 | OPEN |
| Unsupported-row fallback | OPEN |
| Pair cardinality and junction behavior | OPEN |
| Placement / suppression / renderer QA | BLOCKED / SEPARATE GATES |
| Runtime implementation and repository integration | NOT AUTHORIZED |

## 9. Scope and change boundary

Documentation only. This record does not edit source artwork, staging assets, preview sheets, renderer, topology producer, schema, database, or World-of-vendrith. It does not claim renderer or runtime tests. Pre-existing worktree changes are preserved. No commit, push, PR, merge, branch operation, deployment, or integration was performed.

**Disposition: OWNER APPROVED LANDMARK-BASED MAPPING METHOD; R1 RETAINED; ALL EIGHT A/B/C/D ASSIGNMENTS REMAIN OPEN PENDING PIXEL-LOCATED SOURCE-TO-GRID ORIENTATION EVIDENCE; IMPLEMENTATION NOT AUTHORIZED.**
