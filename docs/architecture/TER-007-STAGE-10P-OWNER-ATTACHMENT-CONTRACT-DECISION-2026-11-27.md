# TER-007 Stage 10P — Owner Attachment Contract Decision

**Date:** 2026-11-27  
**Repository:** `Map-editor-vendrith`  
**Status:** **OPTION B APPROVED BY OWNER — CONTRACT PRINCIPLE ONLY — PLACEMENT AND IMPLEMENTATION NOT AUTHORIZED**

## 1. Decision requested

Choose the source-to-topology attachment model for TER-007 A/B/C/D without inventing source coordinates or changing the four approved PNGs.

Owner approval received on 2026-11-27: **Option B — topology-only V + separate renderer-neutral visual attachment datum**. Approval is limited to the attachment contract principle; it does not approve any numeric transform, anchor, footprint, exact eight-turn source lookup, or renderer implementation.

## 2. Binding evidence and constraints

- TER-007-A/B/C/D are fixed-orientation, opaque 64×64 RGBA composites.
- The four Stage 10M diagonal traces are owner-approved unchanged (Stage 10N, 4/4).
- Raster +X = map East and +Y = map South; no source transforms.
- R1 is approved: observer faces along incoming toward the vertex; high-ground is left of the directed cliff boundary.
- A/B are convex outer roles; C/D are concave inner roles.
- Four source-art edge adjacencies are documented: A.right↔B.left; C.right↔D.left; C.bottom↔B.top; D.bottom↔A.top.
- No available source evidence binds a pixel or canvas edge to `V`, `R-in`, or `R-out`.
- Stage 8D leaves logical ownership, composite footprint, straight-placement suppression, crop, destination, anchor, overlap, and clipping open.

## 3. Attachment model options

### Option A — Pixel-encoded vertex and rays

Require each flattened PNG to encode a specific native pixel or pixel boundary for `V`, plus explicit source edges/polylines for `R-in` and `R-out`.

**Evidence status:** NOT SUPPORTED by current evidence. The package metadata, flattened artwork, approved traces, seam joins, and review-board crosshair do not nominate these coordinates. This option is only viable if original authoring evidence is found or the owner explicitly supplies a new source-art construction specification with reproducible coordinates.

**Risk:** assigning a convenient canvas corner, center, trace endpoint, or seam edge would fabricate source metadata and may misregister all eight turns.

### Option B — Topology-only V + separate renderer-neutral visual attachment datum

Keep `V`, `R-in`, and `R-out` exclusively in the authoritative cliff topology. Treat TER-007 PNGs as fixed-orientation visual composites selected by a future topology resolver. A separate placement record supplies the transform/attachment datum from the logical turn to the image canvas, without claiming that the datum is a feature encoded in the PNG.

The future placement record must explicitly define, after separate approval:

- logical owner / boundary pair;
- topology vertex and directed incoming/outgoing directions;
- exact TER-007 role A/B/C/D;
- source identity and full 64×64 source bounds;
- destination transform or placement frame, including origin/anchor and scale relative to active tile size;
- composite footprint and straight ridge/face/foot suppression;
- overlap, clipping, and draw-order ownership;
- proof that the fixed authored PNG is not rotated, reflected, cropped, or resampled contrary to its approved source contract.

No numeric transform, anchor, footprint, or offset is selected in Stage 10P. Those are distinct renderer-placement gates and require evidence/approval of their own.

**Evidence status:** RECOMMENDED. It preserves the authoritative topology model and avoids asserting unsupported pixel semantics. It does not by itself make TER-007 runtime-ready.

## 4. Directed rays and high-ground side

Under Option B:

- `R-in` and `R-out` are derived from the logical directed boundary segments under R1, not from PNG canvas edges.
- High-ground-left remains a topology/feature rule.
- Turf-cap and side-turf pixels remain visual content, not logical footprint or boundary authority.
- The approved D4/D5 and D0/D1 traces remain visual feature annotations only.

## 5. Source adjacency interpretation remains a separate decision

The four documented image-edge joins prove source-art adjacency compatibility only. Stage 10P does not decide whether these joins are normative pair construction or merely preview composition. They must not be used to infer `R-in` or `R-out`.

A later source-composition decision must classify each join as:

- `NORMATIVE_PAIRED_COMPOSITION`, with explicit pairing ownership and intended use; or
- `PREVIEW_ONLY_ADJACENCY`, with no runtime pairing semantics.

Until then, all four joins remain evidence constraints, not renderer instructions.

## 6. Eight-turn consequence under recommended Option B

The geometric family eligibility is unchanged, while exact source selection remains open:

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

Option B resolves only where `V` and rays live. It does not resolve the authored left/right selection, exact asset variant, or placement geometry.

## 7. Recommended decision

**Recommend Option B — topology-only V + separate renderer-neutral visual attachment datum.**

Reasons:
1. It matches the established separation between authoritative cliff topology and visual asset placement.
2. It does not fabricate a source pixel coordinate unsupported by the flattened PNGs.
3. It preserves the four owner-approved visual traces and fixed source orientation.
4. It leaves source composition, placement footprint, and renderer transform as explicit independent approval gates.
5. It can support all eight turn directions without rotating or mirroring the authored images, provided the future resolver proves a unique role and placement for each row.

## 8. Explicit owner decision record

**OWNER APPROVED — 2026-11-27: OPTION B.**

The owner accepts topology-only `V` with a separate renderer-neutral visual attachment datum as the TER-007 attachment contract principle. This records where logical vertex/ray authority resides; it does not authorize renderer placement or implementation.

The four image-edge joins remain a separate unresolved decision: normative paired composition or preview-only adjacency. No owner decision on that question has been supplied; preserve it as OPEN.

## 9. Change boundary

Documentation-only decision proposal. No source PNG, package archive, staging file, existing trace coordinate, editor/renderer code, tests, map schema, database, or `World-of-vendrith` repository was changed. No commit, push, PR, merge, branch operation, deployment, or integration was performed. Existing worktree modifications and untracked content were preserved.

## 10. Stage 10P disposition

**OPTION B APPROVED BY OWNER AS CONTRACT PRINCIPLE. V / R-IN / R-OUT ARE TOPOLOGY FIELDS, NOT PNG PIXEL LANDMARKS. EXACT EIGHT-TURN A/B/C/D LOOKUP, SOURCE PAIRING SEMANTICS, VISUAL TRANSFORM, COMPOSITE FOOTPRINT, AND RENDERER PLACEMENT REMAIN OPEN; IMPLEMENTATION IS NOT AUTHORIZED.**
