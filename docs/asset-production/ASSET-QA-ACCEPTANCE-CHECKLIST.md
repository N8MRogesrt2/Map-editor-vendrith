# Vendrith Asset QA & Acceptance Checklist

Use this checklist for each new or revised asset version. Record evidence and outcomes; do not mark an item PASS without a reproducible check.

## A. Identity and provenance

- [ ] Unique asset ID and version assigned before review.
- [ ] Intended semantic role and allowed neighbors documented.
- [ ] Source author/tool and production date recorded.
- [ ] Source provenance and license/usage rights evidenced.
- [ ] Source PNG is kept separate from previews and diagnostic images.
- [ ] No existing approved/candidate source was silently overwritten.

## B. Native file integrity

- [ ] Native image is exactly 64×64 pixels unless a separate approved specification says otherwise.
- [ ] File is PNG with RGBA 8-bit channels.
- [ ] Alpha behavior matches the asset contract; if opaque is required, every alpha value is 255.
- [ ] Unique-color count and palette compliance recorded.
- [ ] No unintended anti-aliasing, blur, gradients, interpolation, or stray pixels.
- [ ] No text, labels, borders, watermark, or preview artifacts are baked into the source.
- [ ] File size and SHA-256 are computed from the exact delivered bytes.
- [ ] SHA-256 matches the manifest after copying into the candidate archive.

## C. Pixel-art and visual review

- [ ] Silhouette reads clearly at native size and intended display scale.
- [ ] Pixel clusters are intentional and consistent with the Vendrith style family.
- [ ] Lighting direction and material shading are coherent.
- [ ] Ground, cliff face, ridge, foot, snow, and corner roles are not visually conflated.
- [ ] Repetition is reviewed in 3×3 and 5×5 compositions where tiling is intended.
- [ ] Preview files are nearest-neighbor scaled and clearly marked as previews.
- [ ] Variant differences are meaningful rather than cosmetic duplicates.
- [ ] Directional variants are explicitly named and reviewed in their intended orientation.

## D. Seam, adjacency, and composition tests

- [ ] Horizontal and vertical edge diagnostics are run where the asset is intended to tile.
- [ ] Numeric thresholds are taken from the applicable approved contract, not invented for the test.
- [ ] Alpha compatibility is checked separately from RGB color difference.
- [ ] Every permitted variant pairing is tested where an adjacency contract exists.
- [ ] Representative multi-tile compositions are reviewed, not only isolated tiles.
- [ ] Ridge repetition restrictions are tested for TER-004-like sequences.
- [ ] Cliff-face/foot and foot/ground joins are tested using the exact authored source datums.
- [ ] Corner transitions are tested with their explicit topology and orientation roles.
- [ ] No mirroring or rotation is used to synthesize a missing directional source unless a separate approval explicitly permits it.

## E. Semantic and runtime boundaries

- [ ] Walkability/collision semantics are documented independently of visual appearance.
- [ ] A visual transition is not treated as an independent geometry or collision owner.
- [ ] Feature ownership, source region, anchor, offset, z-order, clipping, overhang, and fallback are documented before renderer integration.
- [ ] Logical-cell scale is taken from a verified renderer contract; it is not inferred from 64×64 source dimensions.
- [ ] Runtime tests are performed in the actual consuming editor/renderer before claiming runtime acceptance.
- [ ] Engine/renderer QA status is reported separately from offline image QA.

## F. Governance and release decision

- [ ] Technical QA result recorded with evidence links and tool/version details.
- [ ] Owner approval recorded as a separate decision.
- [ ] License/provenance clearance recorded as a separate gate.
- [ ] Runtime/editor integration authorization recorded separately.
- [ ] Approved source bytes are immutable; revisions receive a new version and QA record.
- [ ] Candidate archive and production asset directory remain distinct.
- [ ] Any failed or unverified item is explicitly marked FAIL, BLOCKED, or NOT TESTED—not silently omitted.

## Acceptance outcome vocabulary

| Outcome | Meaning |
|---|---|
| PASS | The specific stated check passed with evidence. |
| CONDITIONAL PASS | The check passed subject to named limitations or caveats. |
| FAIL | The check did not meet its stated requirement. |
| BLOCKED | The check cannot be run because a required dependency/contract is missing. |
| NOT TESTED | No evidence of execution exists. |
| OWNER APPROVED | The project owner approved the stated scope; not a technical or license result. |
| LICENSE UNKNOWN | Usage rights have not been established. |
| NOT INTEGRATED | The asset is not wired into runtime/editor loading. |

**Release rule:** an asset is not production/runtime-ready merely because its PNG or offline seam tests pass. Provenance/license, owner approval, composition QA, renderer behavior, and explicit integration authorization are separate gates.
