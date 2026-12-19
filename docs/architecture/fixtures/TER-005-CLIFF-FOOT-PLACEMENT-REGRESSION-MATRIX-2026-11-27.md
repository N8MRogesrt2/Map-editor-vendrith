# Stage 8C — TER-005 Cliff Foot Placement Regression Matrix

Date: 2026-11-27
Status: **DOCUMENTATION / SOURCE-CONTRACT MATRIX — SOURCE CALIBRATION VERIFIED; RENDERER TESTS NOT EXECUTED**

| ID | Invariant / test | Evidence | Required future assertion | Status |
|---|---|---|---|---|
| F5-01 | Exact binary identity | Four TER-005 SHA-256 digests in candidate metadata and this profile | Registry resolves only the exact approved digest | Source hash check pass |
| F5-02 | Native dimensions / encoding | A–D are 64×64 RGBA8 | Decode without resampling or mutation | Source QA pass |
| F5-03 | Alpha integrity | All four variants are fully opaque | Do not infer silhouette, crop, or collision from alpha | Source QA pass |
| F5-04 | Variant semantics | A–D are texture variations | No compass direction, rotation, mirror, or suffix semantics | Contract |
| F5-05 | Upper datum | `FOOT_UPPER_JOIN_EDGE`: x=0..63, y=0 | Preserve the exact source-edge locus for all variants | Owner-approved source datum |
| F5-06 | Lower datum | `FOOT_GROUND_JOIN_EDGE`: x=0..63, y=63 | Preserve the exact source-edge locus for all variants | Owner-approved source datum |
| F5-07 | No internal point anchor | Visual review finds no shared internal landmark across A–D | Do not invent a center, pivot, or point anchor | Source evidence |
| F5-08 | TER-003 upper adjacency | All 16 bottom-to-top row pairs; mean RGB 5.9583–12.9740; alpha equal | Test all 16 pairs in actual renderer | Source calibration 16/16 pass |
| F5-09 | TER-002 lower adjacency | All four TER-005 bottom rows equal TER-002-v2 top row at 64/64 RGBA pixels | Preserve exact edge pixels through the approved rendering transform | Source calibration 4/4 exact |
| F5-10 | No fixed variant pairing | All 16 TER-003×TER-005 pairs measured; none selected | Resolver must not force same-letter pairing | Contract |
| F5-11 | One logical owner | Model A owner decision | All TER-005 visual output references the same `CliffFeature` as TER-003 | Owner-approved semantic model |
| F5-12 | One visual foot band | One `CLIFF_FOOT` placement constrained by two datums | Do not emit two placements because there are two source datums | Owner-approved semantic model |
| F5-13 | No independent footprint | Feature owns logical footprint/elevation | TER-005 must not create footprint or boundary geometry | Architecture invariant |
| F5-14 | Gameplay separation | Collision/walkability sourced from logical feature/map data | Artwork and variant selection cannot change gameplay state | Architecture invariant |
| F5-15 | Explicit topology roles | `featureSegmentId`, `upper_attachment`, `lower_attachment` design contract | Exactly one distinct canonical map-wide record per role, same owner/segment; fail closed otherwise | Design approved; producer/persistence open |
| F5-16 | Source vs logical coordinate separation | Source datums are 64-pixel scanline loci | Never use source pixels as logical boundary IDs or renderer anchors | Contract |
| F5-17 | Source crop | Only full 64×64 file bounds are known | No implicit crop or alpha-derived bounds | Blocked |
| F5-18 | Destination / scale | No approved role-specific transform; 32×32 / 0.5× remains a hypothesis | Resolve against active document tile size and renderer evidence | Blocked |
| F5-19 | Anchor / offset | No point anchor or draw origin evidenced | Require named anchor and integer offset in an approved profile | Blocked |
| F5-20 | Overhang / clipping / overlap | Opaque full-canvas artwork; no renderer capture | Define explicit clipping, occlusion, and overlap behavior | Blocked |
| F5-21 | Draw order | `CLIFF_FOOT` is a semantic band only | Prove numeric order in renderer captures | Blocked |
| F5-22 | Deterministic variants | No runtime resolver accepted by this profile | Same document/feature/topology/asset revision yields stable output | Not implemented |
| F5-23 | Save/reload and editor operations | No renderer persistence test | Stable visual result after save/reload and undo/redo | Not implemented |
| F5-24 | Renderer composition | Source-edge metrics only | Capture upper and lower joins across required topology cases | Not executed |
| F5-25 | Candidate gate / provenance | Package remains candidate; license/owner runtime approval separate | Exclude from runtime allow-list until gates close | Blocked |
| F5-26 | Datum approval record consistency | Calibration prose conflicts with nomination and next-work packet | Reconcile documentation without silently rewriting source evidence | Open |

## Prohibited assumptions

- The two 64-pixel source-edge loci are not point anchors or destination coordinates.
- Two attachment constraints do not mean two logical seam owners or two `CLIFF_FOOT` placements.
- Exact TER-005→TER-002 source-row equality does not establish renderer placement.
- VMA-SEAM-01 pass does not prove a gap-free or overlap-free rendered composition.
- No TER-003/TER-005 suffix pairing is mandatory.
- Opaque art does not define footprint, collision, navigation, passability, or walkability.
- 64×64 source bounds do not approve a 32×32 destination or 0.5× scale.
- Semantic `CLIFF_FOOT` does not establish a numeric z-index.
- Owner approval of Model A and source datums does not equal asset runtime approval, license clearance, or renderer acceptance.

## Exit criteria

Stage 8C can close as a documentation profile when the source identity, approved Model A ownership, two source-edge datums, adjacency evidence, topology constraints, and unresolved renderer gates are recorded. Runtime placement remains blocked pending documentation reconciliation, topology producer/persistence decisions, owner/provenance clearance, role-specific renderer geometry, and composed golden tests.
