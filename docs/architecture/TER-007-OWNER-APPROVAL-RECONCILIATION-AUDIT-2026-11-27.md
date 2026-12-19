# Stage 9D — TER-007 Owner Approval Reconciliation Audit

Date: 2026-11-27  
Status: **EXISTING ASSET APPROVAL CONFIRMED — DIRECTIONAL LOOKUP NOT EVIDENCED — RUNTIME BINDING BLOCKED**

## 1. Question

Does the existing owner approval for TER-007 already settle the Stage 9C question: which exact authored A/B/C/D image is selected for each directed incoming/outgoing perimeter turn?

**Finding: no.** Existing records support owner approval of the TER-007 asset and its four semantic visual roles. They do not document an operational left/right reference frame or an eight-row directed-turn-to-file lookup.

## 2. Primary repository evidence

| Evidence | What it establishes | What it does not establish |
|---|---|---|
| `docs/asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/OWNER-APPROVAL-ADDENDUM.md` (2026-11-23) | Owner explicitly confirmed TER-006 and TER-007 approved in chat; TER-007 source package remains v1.0; license unknown; not integrated; runtime not tested | No left/right frame, directed turn table, unsupported-turn policy, or resolver contract |
| `.../VARIANT-ORIENTATION-AUDIT.md`, Section 2 and TER-007 discussion | A/B are outer left/right; C/D are inner left/right; roles are directional; authored preview composition distinguishes the roles; variants are not simple horizontal mirrors | No observer direction, basis vectors, screen quadrant rule, mapping of incoming/outgoing edge pairs, or topology resolver test |
| `.../TER-007/TER-007_metadata.txt` | Exact source file identities, convex/concave descriptions, 64×64 RGBA opaque tiles, and historical package status | It still says `CANDIDATE — NOT INTEGRATED — AWAITING OWNER REVIEW`; that status is superseded for owner approval by the later addendum, but it supplies no directional lookup |
| `.../CLIFF-GEOMETRY-TECHNICAL-VERIFICATION.md`, Sections 2 and 7–8 | High-ground-left directed-edge convention; convex/concave fixture; authored corner joins and source-role/hash verification | The report explicitly says its TER-007 check is a strict source-role/hash contract, not a topology-to-art resolver test |
| `.../fixtures/verify-cliff-geometry-contract.mjs` | Fixed semantic lookup `outerLeft→A`, `outerRight→B`, `innerLeft→C`, `innerRight→D`; exact PNG hash verification; forbidden transforms | The lookup begins with semantic keys already supplied. It does not derive those keys from any of the eight directed turn pairs |
| `docs/architecture/TER-007-DIRECTED-TURN-CLASSIFICATION-2026-11-27.md` | All eight perpendicular turn pairs classified as convex or concave under screen y-down coordinates | It deliberately leaves the A/B and C/D choice unresolved |
| `docs/architecture/TER-007-OWNER-DIRECTION-REFERENCE-DECISION-2026-11-27.md` | Defines the missing owner decision and eight-row review template | It is a new review packet, not an approval record |

Paths shortened with `...` above are relative to `docs/asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/`.

## 3. Approval scope reconciliation

The 2026-11-23 addendum supersedes the embedded archive's historical `AWAITING OWNER REVIEW` state for the question of whether the TER-007 asset itself is owner-approved. Do not keep reporting the asset as awaiting general owner approval.

The approval must not be expanded beyond its evidence. The available record does not say that the owner approved:

- a particular meaning of left/right (incoming travel, outgoing travel, high-ground frame, screen quadrant, or authored landmark);
- any directed-turn-to-variant mapping;
- a persistent corner-attachment schema;
- pair cardinality or multi-turn junction semantics;
- renderer placement, composite footprint, suppression of straight roles, clipping, anchors, or draw order;
- collision, navigation, walkability, license clearance, or repository integration.

Accordingly, current status is:

- **TER-007 asset owner approval:** APPROVED (2026-11-23 addendum).
- **A/B/C/D semantic role labels:** RECORDED in source metadata and visual audit; approved as asset-role descriptions under the broad asset approval.
- **Eight directed-turn variant lookup:** NOT EVIDENCED / NOT APPROVED.
- **Runtime resolver and rendering:** NOT IMPLEMENTED / NOT APPROVED.
- **License/provenance:** UNKNOWN.
- **Repository integration:** NOT INTEGRATED.

## 4. Why the current contract test does not close the gap

The existing harness checks a dictionary equivalent to:

- `outerLeft` → `TER-007-A.png`
- `outerRight` → `TER-007-B.png`
- `innerLeft` → `TER-007-C.png`
- `innerRight` → `TER-007-D.png`

This is a valid semantic-role-to-source-file integrity check. It proves exact filenames and hashes after a caller has already determined the semantic role. It does not prove how a caller obtains `outerLeft` rather than `outerRight` from an incoming/outgoing pair such as E→N or W→S. The turn classifier only yields `convex` or `concave`, which narrows the candidates to A/B or C/D respectively.

The four authored seam joins (A-right↔B-left, C-right↔D-left, C-bottom↔B-top, D-bottom↔A-top) prove composition relationships among source images. They do not uniquely define the geometric lookup for each perimeter turn.

## 5. Stage 9D decision

Do not request re-approval of TER-007 as an asset. Retain the 2026-11-23 owner approval.

Keep the Stage 9C directional decision open and request only the missing technical decision through the existing owner review process:

1. Define the left/right reference frame operationally.
2. Map all eight directed perpendicular turns to exactly one of A/B/C/D, or mark a row unsupported.
3. Define fallback for unsupported rows.
4. State whether A/B and C/D authored joins are independent placements or paired topology constructions.
5. Record approver and date.

No runtime implementation should begin on the basis of the generic asset approval alone. Existing authored orientation remains fixed; no mirror, rotation, or synthesized art fallback is allowed.

## 6. Disposition

**STAGE 9D AUDIT COMPLETE.** Existing TER-007 asset approval is confirmed and preserved. The remaining blocker is narrower than a general owner review: it is the missing deterministic left/right reference frame and directed-turn lookup. This audit makes no code, schema, renderer, asset, or integration change.
