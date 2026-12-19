# TER-005 Foot ↔ TER-002 Lower Dirt Ground — Source Edge Compatibility

**Status:** ALL FOUR TER-005 VARIANTS ARE PIXEL-EXACT AGAINST TER-002-v2 TOP EDGE  
**Method:** Native RGBA pixels only; compare each TER-005 bottom source row `y=63` with TER-002-v2 top source row `y=0`, matching columns `x=0..63`. No transforms, resampling, crop, or asset edits.

## Results

| TER-005 foot | TER-002 ground | Exact RGBA matches / 64 | Mean RGB L1 distance / channel | Max RGB L1 distance / pixel | Alpha mismatches |
|---|---|---:|---:|---:|---:|
| A | v2 | 64/64 | 0.0000 | 0 | 0/64 |
| B | v2 | 64/64 | 0.0000 | 0 | 0/64 |
| C | v2 | 64/64 | 0.0000 | 0 | 0/64 |
| D | v2 | 64/64 | 0.0000 | 0 | 0/64 |

## Interpretation

- All 4 × 64 compared RGBA pixels are identical for every TER-005 variant against the TER-002-v2 top row.
- This is stronger source-edge evidence than a color-similarity score: the compared rows are byte-value identical at every pixel.
- TER-002 is a single v2 ground asset, not an A–D variant family. Therefore this result does not define an A–D pairing rule; it establishes that each tested TER-005 variant shares the same measured lower edge with TER-002-v2.
- This is a source-row equality check, not a rendered seam test and not proof of semantic ownership, correct placement, or a renderer geometry model.
- Collision and walkability remain independent of artwork.

## Decision boundary

**Supported:** TER-005 bottom edge ↔ TER-002-v2 top edge has exact source-pixel equality for A, B, C, and D.

**Not approved by this result:** anchors, scale, offsets, crop, destination bounds, clipping, overlap, renderer placement, collision, walkability, runtime integration, or asset promotion.

## Source integrity

The verifier checks the SHA-256 of all five source PNGs before measurement. No source PNG was modified. The report, JSON, verifier, and test remain in `.terrain-transfer-staging/` as QA evidence only.
