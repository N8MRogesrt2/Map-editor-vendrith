# TER-004 Ridge ↔ TER-003 Face — Source Edge Compatibility Screen

**Status:** ALL 16 VARIANT PAIRS MEASURED — NO PAIRING SELECTED  
**Method:** Native RGBA rows only; TER-004 bottom source row `y=63` versus TER-003 top source row `y=0`, matching source column `x=0..63`. No transforms or resampling.

## Results

| TER-004 ridge | TER-003 face | Exact RGBA matches / 64 | Mean RGB L1 distance / channel | Max RGB L1 distance / pixel |
|---|---|---:|---:|---:|
| TER-004-A | TER-003-A | 64/64 | 0.0000 | 0 |
| TER-004-A | TER-003-B | 39/64 | 4.4688 | 62 |
| TER-004-A | TER-003-C | 34/64 | 5.9375 | 62 |
| TER-004-A | TER-003-D | 14/64 | 11.7917 | 62 |
| TER-004-B | TER-003-A | 39/64 | 4.4688 | 62 |
| TER-004-B | TER-003-B | 64/64 | 0.0000 | 0 |
| TER-004-B | TER-003-C | 42/64 | 3.7396 | 62 |
| TER-004-B | TER-003-D | 17/64 | 10.4479 | 62 |
| TER-004-C | TER-003-A | 34/64 | 5.9375 | 62 |
| TER-004-C | TER-003-B | 42/64 | 3.7396 | 62 |
| TER-004-C | TER-003-C | 64/64 | 0.0000 | 0 |
| TER-004-C | TER-003-D | 11/64 | 13.5625 | 62 |
| TER-004-D | TER-003-A | 14/64 | 11.7917 | 62 |
| TER-004-D | TER-003-B | 17/64 | 10.4479 | 62 |
| TER-004-D | TER-003-C | 11/64 | 13.5625 | 62 |
| TER-004-D | TER-003-D | 64/64 | 0.0000 | 0 |

## Interpretation boundary

- This compares only the two source edge rows at identical column indices. It is a color-similarity screen, not a rendered seam test.
- Exact matches or low color distance do not establish authored compatibility, a preferred A–D pairing, logical adjacency, or placement.
- No pairing is selected. All 16 combinations remain documented so a future semantic review can use the full evidence rather than a guessed one-to-one mapping.
- TER-004 remains one owner-approved ridge placement attached to the cliff feature’s authoritative top boundary. The two measured TER-004 visual references remain internal details.
- TER-003 semantic ownership, source landmarks, anchors, scale, destination bounds, offsets, crop, clipping, overlap, and walkability remain unresolved.

## Source integrity

No source PNG was edited. This report and JSON are staging-only evidence.
