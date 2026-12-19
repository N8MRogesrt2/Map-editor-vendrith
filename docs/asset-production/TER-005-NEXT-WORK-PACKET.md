# TER-005 Next Work Packet — Model A

**Asset:** TER-005 Dirt Cliff Foot Transition v1.0  
**Variants:** A, B, C, D  
**Status:** Model A approved as the visual ownership model; renderer geometry/placement remains unapproved.  
**Work mode:** contract clarification and calibration-fixture preparation. No asset edits or runtime integration are authorized by this packet.

## 1. Approved Model A

One logical `CliffFeature` owns the cliff geometry. TER-005 does not create an independent footprint, seam owner, collision owner, or walkability owner.

TER-005 is one visual `CLIFF_FOOT` band whose placement is constrained by two source-art datums:

- The upper join derives from the lower boundary of the same `CliffFeature` that owns the TER-003 `CLIFF_FACE`.
- The lower join is bounded by the upper edge of the TER-002 walkable dirt ground.

There is no fixed TER-003-to-TER-005 variant pairing. TER-005 A–D remain non-directional visual variations unless a future evidence-backed contract explicitly changes that status.

## 2. Official source datums

The project owner approved these visual source datums on 2026-11-23:

| Datum | Native source coordinates | Meaning |
|---|---|---|
| `FOOT_UPPER_JOIN_EDGE` | `x=0..63, y=0` | TER-005 upper visual join edge; relates to the same feature boundary used by TER-003 cliff-face geometry |
| `FOOT_GROUND_JOIN_EDGE` | `x=0..63, y=63` | TER-005 lower visual join edge; relates to the TER-002 ground upper edge |

These are official **visual source datums**, not renderer anchors, placement offsets, or destination rectangles.

## 3. Ownership and placement interpretation

- Geometry owner: one `CliffFeature`.
- Visual role: one `CLIFF_FOOT` band.
- Recommended logical relation for the next design step: `FEATURE_BOUNDARY`, with one placement governed by both source datums.
- TER-003 `CLIFF_FACE` and TER-005 `CLIFF_FOOT` must refer to the same owning feature boundary; do not create a second independent foot feature.
- TER-002 remains the walkable ground surface. TER-005 must not redefine its collision or walkability.
- The source datums constrain the art-to-feature relationship; they do not yet define the renderer transform.

## 4. Explicitly not approved / do not assume

The following remain unresolved and must not be hard-coded:

- renderer anchor coordinates or pivot;
- source-to-destination scale;
- a 32×32 destination size;
- draw offset or origin;
- clipping, crop, overhang, or viewport rules;
- reuse of the TER-002 ground transform;
- z-order or layer implementation details;
- collision, navigation, passability, or walkability behavior;
- a fixed A/B/C/D pairing with TER-003.

Do not rotate, mirror, resize, or re-encode the source art as a workaround.

## 5. Next work: source-datum to logical-boundary calibration

Prepare a small, deterministic calibration fixture that relates the two source datums to a logical `CliffFeature` boundary without selecting a renderer transform prematurely.

The fixture should include:

1. One minimal cliff feature with a known lower boundary.
2. A TER-003 face reference tied to that feature boundary.
3. One TER-005 foot band whose upper and lower source datums are explicitly marked in fixture metadata (not painted into the production PNG).
4. A TER-002 ground reference with its upper join edge identified.
5. A measurement report showing the source coordinate ranges and the corresponding logical boundary references.
6. A clear result for each relationship: verified, inconsistent, or unresolved.
7. A record that the fixture is a contract/calibration aid, not proof of Pixi renderer placement, clipping, scaling, collision, or gameplay.

Keep the fixture deterministic and preserve native PNG bytes. Prefer sidecar metadata/overlays or separate annotated diagnostic images; never alter the production source files to draw guides on them.

## 6. Acceptance gates for this work packet

- [ ] Confirm all four TER-005 source PNG hashes against the package manifest.
- [ ] Confirm the two approved source datum coordinates for A–D.
- [ ] Demonstrate that all variants share the same datum contract.
- [ ] Relate the upper datum to the owning `CliffFeature` lower boundary.
- [ ] Relate the lower datum to the TER-002 ground upper edge.
- [ ] Record any mismatch without compensating by changing source art.
- [ ] Keep renderer anchor/scale/offset/clipping decisions explicitly BLOCKED pending a separate geometry review.
- [ ] No runtime/editor implementation changes as part of this packet.
- [ ] No production asset promotion or repository integration.

## 7. Completion definition

This packet is complete when the source-datum-to-logical-boundary calibration evidence is recorded and independently reviewable. It does **not** approve a renderer transform or make TER-005 runtime-ready.

## 8. Source evidence

- TER-005 source metadata and QA: `../asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/TER-005/`
- Model A and source datum decision: project-owner decisions recorded 2026-11-23.
- Cliff geometry contract verification: `../asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/CLIFF-GEOMETRY-TECHNICAL-VERIFICATION.md`
- Consolidated manifest: `../asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/CONSOLIDATED_MANIFEST.md`
