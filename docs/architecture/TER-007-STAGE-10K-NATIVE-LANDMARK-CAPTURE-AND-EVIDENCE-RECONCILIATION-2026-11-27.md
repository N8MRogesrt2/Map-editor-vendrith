# TER-007 Stage 10K — Native Landmark Capture and Evidence Reconciliation

**Date:** 2026-11-27  
**Repository:** `Map-editor-vendrith`  
**Status:** **SOURCE ROLE DEFINITIONS RECONCILED — TURF REGIONS REUSED AS SUPPORTING EVIDENCE — ARRIS/GULLY POLYLINES AND VERTEX UNRESOLVED — EIGHT-TURN LOOKUP OPEN — NOT IMPLEMENTED**

## 1. Objective

Stage 10K checks whether existing source-art evidence can support exact native-pixel landmark capture and the eight-turn mapping. It reconciles the earlier Stage 10F–10J work with the repository's pre-existing geometry decisions before assigning any new coordinate.

This is a documentation/evidence audit. It does not modify source PNGs or infer renderer placement.

## 2. Important source-role reconciliation

The existing `CLIFF-OVERLAY-GEOMETRY-SPEC-DRAFT.md`, section 12.4 and section 15, already records the fixed TER-007 role lookup:

| Source | Fixed semantic role | Geometry family |
|---|---|---|
| A | Outer-left | Convex |
| B | Outer-right | Convex |
| C | Inner-left | Concave |
| D | Inner-right | Concave |

This agrees with the Stage 10E owner-approved source-role table and visual QA. The source roles themselves are **not an open decision**.

The remaining open question is narrower: for each directed topology turn under R1, which member of the eligible family (A vs B, or C vs D) matches the fixed-orientation authored landmark arrangement? The fixed role names do not independently encode the incoming/outgoing grid-edge correspondence.

## 3. Source identity

The following SHA-256 values are carried forward from the Stage 10F native inspection. They are identity checks, not landmark evidence.

| Source | Dimensions | SHA-256 |
|---|---:|---|
| TER-007-A | 64×64 RGBA | `c5dc70f2b052622bfd5d932bf0bcc124603176f1d261e2891f8637aa563a8c7c` |
| TER-007-B | 64×64 RGBA | `8c6f9f897b18a099957173ea36b8ec9e106e928d37903cbcaf9feac4cf57080c` |
| TER-007-C | 64×64 RGBA | `317058624f7eac6bd47e21f2312a38b5d0fa2d944202de5519b7911e48e9ad48` |
| TER-007-D | 64×64 RGBA | `93ddcd9187b95a4115ad5d73fddeb95dec09613a9e20a76ea27a8546e627cf54` |

Coordinate frame remains top-left origin, integer pixel indices x=0..63/y=0..63, +X east and +Y south. No source transform is permitted.

## 4. Measured turf evidence carried forward

Stage 10F used a documented color heuristic to locate broad green turf regions. These ranges are approximate measured regions, not exact semantic boundaries, logical footprints, vertex coordinates, or D4/D5/D0/D1 centerlines.

| Source | Heuristic turf extent | More stable broad region | Limitation |
|---|---|---|---|
| A | x=36..63, y=0..27 | x≈37..63, y=0..24; fringe y=25..27 | Does not nominate V or arris endpoints |
| B | x=0..27, y=0..27 | x≈0..26, y=0..24; fringe y=25..27 | Does not nominate V or arris endpoints |
| C | x=0..63, y=0..63 | top band y=0..24 and left lower band x≈0..26, y=28..63 | Bounding region is not a logical footprint or crease |
| D | x=0..63, y=0..63 | top band y=0..24 and right lower band x≈37..63, y=28..63 | Bounding region is not a logical footprint or crease |

Interpretation:
- A/B visibly carry an upper turf cap over a projecting outer mass.
- C/D visibly carry a two-sided turf frame around a recessed inner mass.
- These features support the semantic family classification.
- The heuristic does not establish the exact authored arris/crease path or the logical topology attachment point.

## 5. Native landmark capture result

The four unmodified source PNGs were reopened through Desktop Commander. Visual inspection confirms the previously recorded broad forms and source roles. No original layered authoring source (for example KRA, PSD, Aseprite, or XCF) was found in the repository search. The only located SVG named as a source-coordinate review board is for TER-003, not TER-007; its TER-003 center crosshair must not be copied or treated as a TER-007 landmark.

The source QA names:
- D4/D5: outward diagonal arris on A/B.
- D0/D1: recessed diagonal gully crease on C/D.

However, the inspected TER-007 QA does not provide native pixel endpoint coordinates or a reproducible pixel-tracing rule for these features. The flattened source images contain strata, texture, shading, and shadow transitions that are not independently identified as logical attachment data.

Therefore the following capture disposition is used:

| Source | Turf evidence | D4/D5 or D0/D1 native polyline | Logical vertex V | R-in/R-out source-edge registration |
|---|---|---|---|---|
| A | Broad region measured | D4/D5 = OPEN | OPEN | OPEN |
| B | Broad region measured | D4/D5 = OPEN | OPEN | OPEN |
| C | Broad region measured | D0/D1 = OPEN | OPEN | OPEN |
| D | Broad region measured | D0/D1 = OPEN | OPEN | OPEN |

No pixel coordinate is promoted to a landmark merely because it lies on a visible color or shading transition. This is a deliberate fail-closed result, not a failed source inspection.

## 6. Eight-turn status after reconciliation

The approved high-ground-left convention and R1 determine the turn class and eligible source family. They do not determine the exact A/B or C/D member without the source-to-grid landmark correspondence.

| Incoming | Outgoing | Class | Eligible family | Exact source |
|---|---|---|---|---|
| E | N | Convex | A/B | OPEN |
| E | S | Concave | C/D | OPEN |
| W | N | Concave | C/D | OPEN |
| W | S | Convex | A/B | OPEN |
| N | E | Concave | C/D | OPEN |
| N | W | Convex | A/B | OPEN |
| S | E | Convex | A/B | OPEN |
| S | W | Concave | C/D | OPEN |

The Stage 10E matrix remains the controlling eight-turn evidence ledger. Stage 10K does not supersede it or assign a source by visual guess.

## 7. Evidence that would close the remaining gap

At least one of the following is required, with explicit owner review:

1. Original layered authoring material or author-provided construction notes that identify the logical vertex and incident source edges for each fixed source role; or
2. An owner-approved native-pixel annotation that identifies the arris/crease endpoints and states how those landmarks correspond to R-in, R-out, and the high-ground side.

A flattened-PNG interpretation can be approved as a new source-art convention, but must not be described as historical authoring metadata. The annotation must separately distinguish pixel-center coordinates from pixel-boundary coordinates.

## 8. Change boundary and verification

- Read-only inspected the four TER-007 PNGs and existing repository evidence.
- Reused Stage 10F turf measurements and hashes without changing their meaning.
- Did not edit, transform, or regenerate any source asset.
- Did not change renderer code, geometry schema, tests, or map data.
- Did not perform commit, push, PR, merge, branch operations, deployment, hosted database changes, or World-of-vendrith integration.
- Existing modified and untracked worktree content remains preserved.

## 9. Stage 10K disposition

**FIXED A/B/C/D SEMANTIC ROLES CONFIRMED; TURF REGIONS RETAINED AS SUPPORTING SOURCE EVIDENCE; EXACT D4/D5 AND D0/D1 POLYLINES NOT PROVEN; LOGICAL V AND EDGE-TO-RAY REGISTRATION OPEN; ALL EIGHT EXACT SOURCE ASSIGNMENTS REMAIN OPEN.**

Next evidence step: Stage 10L — Source Landmark Ownership Decision. Its scope should be limited to resolving whether the asset owner can supply the missing authored vertex/edge registration or explicitly approve a new pixel-annotation convention. No renderer placement or implementation follows automatically.
