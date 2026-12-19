# TER-007 Stage 10M — Owner-Approved Native Pixel Annotation Capture

**Date:** 2026-11-27
**Repository:** `Map-editor-vendrith`
**Status:** **ANNOTATION CONVENTION OWNER-APPROVED — FOUR SOURCE ART DIAGONAL TRACES CAPTURED AS RECONSTRUCTED CANDIDATES — PER-SOURCE TRACE REVIEW PENDING — V / RAYS / EIGHT-TURN LOOKUP OPEN**

## 1. Authorization and scope

The project owner explicitly approved the Stage 10L New Flattened-PNG Annotation Convention on 2026-11-27. This authorizes separate, reconstructed visual annotations over the existing unmodified flattened PNGs. It does not convert the annotations into historical authoring metadata and does not authorize renderer placement or implementation.

Stage 10M captures the visible diagonal source-art features:
- D4/D5 outer arris candidates on TER-007-A and TER-007-B.
- D0/D1 inner gully-crease candidates on TER-007-C and TER-007-D.

The per-source traces remain candidate interpretations pending review. Approval of the convention is not blanket approval of every coordinate.

## 2. Source identity and integrity

All four original files were read directly from `.terrain-transfer-staging/extracted/Asset/TER-007/`. Their SHA-256 digests match the package metadata:

| Source | Role | Dimensions | SHA-256 |
|---|---|---:|---|
| TER-007-A.png | Outer-left / convex | 64×64 RGBA | `c5dc70f2b052622bfd5d932bf0bcc124603176f1d261e2891f8637aa563a8c7c` |
| TER-007-B.png | Outer-right / convex | 64×64 RGBA | `8c6f9f897b18a099957173ea36b8ec9e106e928d37903cbcaf9feac4cf57080c` |
| TER-007-C.png | Inner-left / concave | 64×64 RGBA | `317058624f7eac6bd47e21f2312a38b5d0fa2d944202de5519b7911e48e9ad48` |
| TER-007-D.png | Inner-right / concave | 64×64 RGBA | `93ddcd9187b95a4115ad5d73fddeb95dec09613a9e20a76ea27a8546e627cf54` |

Source dimensions, RGBA format, palette counts, and opaque alpha are consistent with the existing TER-007 metadata and visual QA. Hashes were recomputed during this stage.

## 3. Coordinate and trace method

- Native source frame: 64×64 pixels.
- Origin: top-left pixel.
- Coordinates: integer pixel indices, with each `[x,y]` identifying a source pixel center/index.
- +X = East/right; +Y = South/down.
- Valid indices: x=0..63, y=0..63.
- No source image was rotated, mirrored, flipped, cropped, recolored, or resampled.
- For visual inspection only, temporary 8× nearest-neighbor zooms were generated outside the repository from the source PNGs. All recorded coordinates refer back to the original 64×64 frame.
- The ordered points are sparse centerline trace anchors, not an exhaustive contour of every boundary pixel. They follow each visible diagonal from its upper endpoint toward its lower endpoint (increasing y).
- No line was inferred by mirroring another variant. Each source was inspected independently.

## 4. Captured diagonal trace candidates

### 4.1 TER-007-A — D4/D5 outer arris

**Trace order:** upper/north endpoint to lower/south endpoint.

```json
[[31,18],[28,22],[25,26],[22,30],[19,34],[16,38],[13,42],[11,43]]
```

**Observation:** a visible diagonal ridge/arris separates the projecting outer dirt planes, descending toward the lower-left portion of the tile.

**Confidence:** medium — visible feature is distinguishable at nearest-neighbor enlargement; sparse centerline anchors require owner review.

### 4.2 TER-007-B — D4/D5 outer arris

**Trace order:** upper/north endpoint to lower/south endpoint.

```json
[[32,18],[35,22],[38,26],[41,30],[44,34],[47,38],[50,42],[52,43]]
```

**Observation:** independently traced diagonal ridge/arris on the right-hand convex form. It trends toward the lower-right and is not derived by mirroring A.

**Confidence:** medium — visible feature is distinguishable at nearest-neighbor enlargement; sparse centerline anchors require owner review.

### 4.3 TER-007-C — D0/D1 inner gully crease

**Trace order:** upper/north endpoint to lower/south endpoint.

```json
[[30,25],[33,29],[36,33],[39,37],[42,41],[45,45],[48,48],[50,49]]
```

**Observation:** a shaded diagonal crease within the recessed inner corner, descending toward the lower-right dirt pocket.

**Confidence:** medium — visible feature is distinguishable at nearest-neighbor enlargement; sparse centerline anchors require owner review.

### 4.4 TER-007-D — D0/D1 inner gully crease

**Trace order:** upper/north endpoint to lower/south endpoint.

```json
[[32,25],[29,29],[26,33],[23,37],[20,41],[17,45],[14,48],[12,49]]
```

**Observation:** independently traced shaded diagonal crease within the right-hand recessed form. It trends toward the lower-left and is not derived by mirroring C.

**Confidence:** medium — visible feature is distinguishable at nearest-neighbor enlargement; sparse centerline anchors require owner review.

## 5. Required unresolved fields

The following fields are deliberately not inferred from the diagonal traces:

| Field | A | B | C | D | Reason |
|---|---|---|---|---|---|
| Logical vertex V | OPEN | OPEN | OPEN | OPEN | No proven topology-to-art attachment is encoded by the flattened artwork |
| R-in | OPEN | OPEN | OPEN | OPEN | No source evidence identifies a directed incoming ray |
| R-out | OPEN | OPEN | OPEN | OPEN | No source evidence identifies a directed outgoing ray |
| High-ground-left registration | OPEN | OPEN | OPEN | OPEN | Requires a proven directed boundary and ray registration |
| Turf-cap / side-turf attachment to logical boundary | OPEN | OPEN | OPEN | OPEN | Visible turf boundaries do not by themselves define logical ray attachments |
| D4/D5 or D0/D1 candidate trace | CAPTURED — REVIEW PENDING | CAPTURED — REVIEW PENDING | CAPTURED — REVIEW PENDING | CAPTURED — REVIEW PENDING | Candidate visual interpretation only |
| Per-source owner trace decision | PENDING | PENDING | PENDING | PENDING | Requires review of the recorded overlay/coordinates |

The generic review-board crosshair at (32,32) is not used as V. The upper or lower endpoint of a diagonal is not automatically V.

## 6. Annotation record and review gate

Machine-readable sparse trace records are stored in:

`docs/architecture/TER-007-STAGE-10M-NATIVE-PIXEL-ANNOTATIONS-2026-11-27.json`

The records include source hash, source size, coordinate convention, semantic role, feature ID, ordered trace points, trace direction, evidence basis, confidence, unresolved topology fields, and pending reviewer decision.

The owner-approved convention authorizes creating these reconstructed candidates. The four per-source polylines still require a separate explicit review decision before being treated as approved source-art evidence.

## 7. Eight-turn consequence

No exact A/B or C/D mapping is made in Stage 10M. The captured diagonal traces establish only the visible orientation of each candidate feature within its own source image. They do not yet establish:
- which source edge corresponds to R-in or R-out;
- the logical vertex V;
- the high-ground-left relation to a directed boundary;
- whether the left/right semantic suffix corresponds to traveler-left or traveler-right for a particular turn.

Therefore all eight directed-turn rows remain OPEN. The Stage 10I matrix is unchanged.

## 8. Separation from renderer placement

This capture does not establish logical footprint, tile replacement count, destination bounds, renderer anchor/pivot, offsets, clipping, overlap, occlusion, draw order, collision, navigation, passability, or walkability. No implementation or integration is authorized by this stage.

## 9. Change boundary and verification

- Original TER-007 PNGs and `Asset.zip` were read-only.
- Four source SHA-256 digests were recomputed and matched the existing metadata.
- Temporary nearest-neighbor inspection images were created under `/tmp/ter007-stage10m/`; they are not source assets and are not repository deliverables.
- The new JSON and this report are separate documentation artifacts.
- No renderer/editor implementation, candidate source image, staging asset, World-of-vendrith repository, branch state, or hosted database was changed.
- No commit, push, PR, merge, deployment, or integration was performed.
- Existing worktree modifications and untracked files were preserved.

## 10. Stage 10M disposition

**OWNER-APPROVED ANNOTATION CONVENTION APPLIED; FOUR INDEPENDENT SOURCE-ART DIAGONAL TRACE CANDIDATES CAPTURED IN THE ORIGINAL 64×64 PIXEL FRAME; SOURCE HASHES VERIFIED; PER-SOURCE TRACE REVIEW STILL PENDING; V / R-IN / R-OUT / HIGH-GROUND REGISTRATION / EIGHT-TURN MAPPING REMAIN OPEN.**

Next gate: owner review of the four captured D4/D5 and D0/D1 trace candidates. Only after those trace decisions are approved should a later stage attempt topology-to-source-edge registration and the eight-turn lookup.
