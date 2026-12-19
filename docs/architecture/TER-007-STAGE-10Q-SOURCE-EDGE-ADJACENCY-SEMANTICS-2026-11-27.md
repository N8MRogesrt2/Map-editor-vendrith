# TER-007 Stage 10Q — Source Edge Adjacency Semantics

**Date:** 2026-11-27  
**Repository:** `Map-editor-vendrith`  
**Status:** **FOUR SOURCE-EDGE JOINS CLASSIFIED AS OWNER-APPROVED NORMATIVE ASSET-PAIR COMPOSITION — NOT A RUNTIME PLACEMENT CONTRACT — TOPOLOGY ATTACHMENT AND RENDERER PLACEMENT REMAIN OPEN**

## 1. Objective and boundary

Stage 10Q determines whether the four documented TER-007 source-image edge joins are normative paired-composition relationships or preview-only adjacency. This is a documentation/evidence audit. It does not infer `V`, `R-in`, or `R-out`, assign the pairs to one topology turn, define a destination transform, or authorize renderer implementation.

## 2. Evidence reviewed

1. `.terrain-transfer-staging/extracted/Asset/TER-007/TER-007_seam_diagnostic.md` — quantitative edge-pair measurements and explicit 2-tile / vertical pairing notes.
2. `.terrain-transfer-staging/extracted/Asset/TER-007/TER-007_metadata.txt` — source identities, 64×64 opaque RGBA source format, and fixed source-art specification.
3. `.terrain-transfer-staging/extracted/Asset/TER-007/TER-007_visual_qa.md` — compatibility demonstrated in 3×3 and 5×5 previews; runtime testing disclosure.
4. `.terrain-transfer-staging/renderer-composition-qa/CLIFF-ASSET-VISUAL-LOGICAL-MAPPING-PROPOSAL.md` — explicit owner approval (2026-11-23) of semantic roles, documented adjacency, and opaque composite-corner handling.
5. `.terrain-transfer-staging/renderer-composition-qa/OWNER-DECISIONS-CLIFF-OVERLAY.md` — owner-approved logical feature / placement separation and explicit statement that approval does not authorize runtime renderer changes or asset binding/integration.
6. `docs/architecture/TER-007-STAGE-10O-LOGICAL-LANDMARK-REGISTRATION-AUDIT-2026-11-27.md` — reconciliation of edge adjacency as source-art facts that do not register topology rays.

## 3. Classification decision

**Decision: `NORMATIVE_PAIRED_COMPOSITION` at the source-art semantic-contract level.**

This classification is supported by more than a preview image: the seam diagnostic names the two-tile headland connection, the two-tile alcove connection, and the prescribed vertical pairings; the visual/logical mapping proposal explicitly records these adjacency relations as owner-approved semantic mapping. Therefore the joins are not merely incidental preview-only contacts.

The normative scope is limited to authored asset-pair compatibility and orientation:

| Pair | Source edge join | Approved semantic interpretation | Scope |
|---|---|---|---|
| Outer headland | A.right ↔ B.left | A and B form the documented horizontal two-tile outer/headland composition | Asset-pair composition |
| Inner alcove | C.right ↔ D.left | C and D form the documented horizontal two-tile inner/alcove composition | Asset-pair composition |
| Inner-left / outer-right | C.bottom ↔ B.top | C is paired above B in the documented left-turn composition | Asset-pair composition |
| Inner-right / outer-left | D.bottom ↔ A.top | D is paired above A in the documented right-turn composition | Asset-pair composition |

## 4. What this decision does NOT mean

The classification does **not** establish any of the following:

- that a horizontal or vertical pair is one logical topology turn rather than a multi-piece visual composition;
- that any source edge equals `R-in` or `R-out`;
- that a source corner, seam intersection, trace endpoint, or pixel coordinate is `V`;
- the exact A/B/C/D lookup for all eight directed turns;
- source crop, destination anchor, scale, offset, overhang, footprint, clipping, overlap, or draw-order geometry;
- automatic stacking of TER-003/004/005 under or over the opaque TER-007 composites;
- runtime renderer behavior, PixiJS compatibility, golden-render success, or asset integration.

The four PNGs remain fixed-orientation opaque composites. Pair semantics do not authorize rotating, reflecting, mirroring, cropping, or resampling them. Their source edge joins are compatibility constraints for a future placement plan, not renderer instructions by themselves.

## 5. Reconciliation with Stage 10P / Option B

Stage 10P Option B is owner-approved as the attachment contract principle: `V`, `R-in`, and `R-out` belong to authoritative cliff topology, while a separate renderer-neutral placement datum will eventually attach the fixed-orientation composite to the topology.

Stage 10Q closes only the semantic status of the four authored edge joins. It does not close the source-to-topology registration gap. The future placement record must still provide a unique and testable mapping from logical feature/boundary data to the relevant asset role and placement frame.

## 6. Remaining OPEN gates

| Field / gate | Result after Stage 10Q |
|---|---|
| Four source-edge adjacency semantics | **CLOSED — normative paired asset composition** |
| Whether a pair corresponds to one topology turn or separate placements | **OPEN** |
| `V`, `R-in`, `R-out` | **Topology-owned under approved Option B; values/geometry still require topology evidence** |
| Exact A/B/C/D lookup for eight directed turns | **OPEN** |
| Logical owner / boundary pair per placement | **OPEN** |
| Source-to-destination transform, anchor, scale, offset | **OPEN** |
| Composite footprint and straight ridge/face/foot suppression | **OPEN** |
| Overlap, clipping, map-edge behavior, draw-order proof | **OPEN** |
| Renderer implementation and golden render | **NOT AUTHORIZED / NOT READY** |

## 7. Change boundary and verification

- Added this Stage 10Q Markdown report and its machine-readable JSON record.
- Updated the Stage 10P decision record to reflect the owner's explicit Option B approval, limited to the contract principle.
- Source PNGs, package archive, staging payload, existing approved trace coordinates, editor/renderer code, tests, map schema, database, and `World-of-vendrith` were not modified.
- No commit, push, PR, merge, branch operation, deployment, hosted database operation, or repository integration was performed.
- Existing modified and untracked worktree content was preserved.

## 8. Stage 10Q disposition

**THE FOUR EDGE JOINS ARE OWNER-APPROVED NORMATIVE ASSET-PAIR COMPOSITION RELATIONSHIPS, NOT PREVIEW-ONLY ADJACENCIES. THIS DOES NOT TURN THEM INTO TOPOLOGY RAYS OR PROVE A SINGLE-TURN TOPOLOGY BINDING. EXACT EIGHT-TURN SOURCE LOOKUP AND ALL NUMERIC PLACEMENT GEOMETRY REMAIN OPEN. RENDERER IMPLEMENTATION IS NOT AUTHORIZED.**
