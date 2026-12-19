# TER-007 Stage 10L — Source Landmark Ownership Decision

**Date:** 2026-11-27
**Repository:** `Map-editor-vendrith`
**Status:** **NO HISTORICAL LANDMARK AUTHORING SOURCE FOUND IN THE AVAILABLE PACKAGE — NEW FLATTENED-PNG ANNOTATION CONVENTION RECOMMENDED — OWNER APPROVAL PENDING — EIGHT-TURN LOOKUP OPEN**

## 1. Objective

Determine whether the available TER-007 package contains original authoring evidence sufficient to establish the logical vertex, incident source edges, and D4/D5 or D0/D1 landmark paths; otherwise define the smallest owner decision needed to proceed without misrepresenting reconstructed annotations as historical authoring data.

This is an evidence and ownership audit only. It does not assign pixel coordinates, select A/B/C/D for any directed turn, or authorize renderer placement.

## 2. Evidence inspected

| Evidence | Inspection result | What it establishes |
|---|---|---|
| `.terrain-transfer-staging/Asset.zip` | TER-007 contains four flattened PNGs, metadata, two preview sheets, seam diagnostic, visual QA, and checksum manifest | Available packaged evidence and source identity |
| TER-007-A/B/C/D PNGs | 64×64 RGBA source images; hashes agree with package metadata | Fixed source identity and visible appearance |
| TER-007 metadata and visual QA | A/B are outer-left/right convex forms; C/D are inner-left/right concave forms; D4/D5 and D0/D1 are described visually | Semantic roles and qualitative landmark families |
| TER-007 3×3 / 5×5 previews | Static mock compositions | Visual composition examples only; not a normative turn-to-source lookup |
| Stage 10J HTML annotation board | Four untransformed TER-007 panels with an 8-pixel grid; blank landmark table | Measurement aid only; it deliberately nominates no landmark |
| `TER-SOURCE-COORDINATE-REVIEW-BOARD.svg` | Cross-asset board contains TER-003, TER-004, TER-005, and TER-007 A–D panels | Generic source inspection board, not TER-007 authoring metadata |
| Layered authoring formats in repository and staging archive | No KRA, PSD, ASE/ASEprite, XCF, ORA, CLIP, or equivalent layered source found | No available native layer/authoring record to recover exact intended landmark ownership |

## 3. Important correction to the Stage 10K source-board note

Stage 10K described the located SVG coordinate board as TER-003-only. Reinspection shows that this was too narrow: the SVG is a cross-asset review board and includes TER-007 A/B/C/D as well as TER-003/004/005.

The SVG places the same generic center crosshair at source coordinate (32,32) on every panel. Its header describes the guides as measurement references, not approved anchors or crops. The mark is therefore a generic visual aid, not an authored TER-007 vertex, arris endpoint, crease endpoint, or R-in/R-out attachment. It must not be promoted to V.

The Stage 10J TER-007 board independently states that it nominates no landmark coordinate. The two boards are consistent when treated as inspection aids rather than authoring evidence.

## 4. Ownership evidence reconciliation

The following approvals are already evidenced and remain binding:

- TER-007 package approval recorded by the project owner on 2026-11-23.
- A/B/C/D semantic roles: A outer-left, B outer-right, C inner-left, D inner-right.
- Fixed source orientation; no rotation, mirroring, flipping, crop, or resampling as a mapping shortcut.
- Landmark-based source selection method approved on 2026-11-27, with R1 retained as the observer/travel frame.
- Raster origin top-left, +X east, +Y south.

Those approvals do **not** establish that the owner has approved a new pixel-annotation convention for flattened PNGs. In particular, package approval is not approval of invented vertex coordinates, and approval of the landmark-based decision method is not approval of a specific annotation.

## 5. Ownership decision

### 5.1 Historical authoring route

**Disposition: NOT AVAILABLE IN THE INSPECTED REPOSITORY PACKAGE.**

No original layered TER-007 authoring file or construction note was found in the package or repository. The available flattened PNGs do not independently encode a proven logical vertex or grid-edge attachment contract.

This is a bounded repository finding, not a claim that no authoring source exists anywhere outside the inspected repository and archive.

### 5.2 Recommended route — owner-approved flattened-PNG annotation convention

**Recommendation: APPROVE a new source-art annotation convention, explicitly labeled as a reconstructed interpretation of the approved flattened PNGs, not historical authoring metadata.**

The convention should be constrained as follows:

1. Preserve all four source PNGs byte-for-byte and in fixed orientation.
2. Store annotations only in separate documentation/overlay records; never bake them into the PNGs.
3. Use the already approved native raster frame: top-left origin, +X east, +Y south, integer pixel indices x=0..63 and y=0..63.
4. State explicitly whether every coordinate is a pixel-center index or a pixel-boundary coordinate. Do not mix the two.
5. Record D4/D5 as ordered visible arris polylines on A/B and D0/D1 as ordered visible gully-crease polylines on C/D only where the feature can be traced reproducibly. Mark ambiguous segments OPEN.
6. Treat V, R-in, R-out, and source-edge attachment as separate semantic fields. A visible diagonal endpoint or the generic center crosshair does not establish V. If no defensible topology-to-art attachment can be nominated, V and the ray registration remain OPEN.
7. Record the evidence basis, coordinate method, reviewer, confidence, and unresolved ambiguity for each source independently. Do not derive one variant by mirroring another.
8. After owner approval of the convention, submit the four source annotations for a separate review. Only then test the eight directed turns against the annotations.

This route permits careful measurement of visible artwork without silently converting visual interpretation into historical intent or renderer placement.

## 6. Decision ledger

| Decision | Current status |
|---|---|
| TER-007 package approval | APPROVED (2026-11-23) |
| A/B/C/D semantic roles | APPROVED / VERIFIED |
| Landmark-based selection method with R1 | APPROVED (2026-11-27) |
| Native raster axes | APPROVED |
| Historical TER-007 layered authoring source available in inspected package | NOT FOUND |
| New flattened-PNG annotation convention | RECOMMENDED — OWNER APPROVAL PENDING |
| Pixel coordinates for V / R-in / R-out | OPEN |
| D4/D5 and D0/D1 polylines | OPEN |
| Source-edge-to-ray registration | OPEN |
| Eight exact directed-turn source assignments | OPEN |
| Renderer anchor, crop, clipping, draw order, footprint, collision or walkability | OUT OF SCOPE / NOT AUTHORIZED |

## 7. Required owner decision to proceed

The project owner must explicitly approve or reject this statement:

> I approve a new TER-007 source-art annotation convention based on the existing unmodified flattened PNGs. Any measured landmark coordinates and polylines are reconstructed visual annotations, not historical authoring metadata. V and source-edge-to-R-in/R-out registration may remain OPEN wherever the artwork does not establish them. This approval does not authorize renderer placement or implementation.

Until that approval is recorded, no new landmark coordinates should be entered as approved evidence. The existing Stage 10I protocol and Stage 10J worksheet remain valid as specifications and blank inspection aids.

## 8. Change boundary and verification

- Read-only inspected package archive, source metadata, visual QA, Stage 10E/10I/10J evidence, and source-coordinate review board.
- No source PNG, archive, preview, staging fixture, or renderer file was changed.
- No pixel coordinate or eight-turn source assignment was invented.
- No implementation, commit, push, PR, merge, branch operation, deployment, hosted database change, or World-of-vendrith integration was performed.
- Existing modified and untracked worktree content was preserved.

## 9. Stage 10L disposition

**HISTORICAL AUTHORING MATERIAL NOT FOUND IN THE INSPECTED PACKAGE; THE REVIEW-BOARD CROSSHAIR IS NON-NORMATIVE; A NEW FLATTENED-PNG ANNOTATION CONVENTION IS THE RECOMMENDED PATH; OWNER APPROVAL IS THE NEXT GATE; ALL PIXEL LANDMARKS AND EIGHT-TURN SOURCE ASSIGNMENTS REMAIN OPEN.**

Next stage after owner approval: Stage 10M — Owner-Approved Native Pixel Annotation Capture. If the convention is not approved, stop TER-007 pixel annotation and retain the current OPEN status.
