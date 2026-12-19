# TER-003 Face ↔ TER-005 Foot — Source Edge Compatibility Screen

**Status:** ALL 16 VARIANT PAIRS MEASURED — NO PAIRING SELECTED  
**Method:** Native RGBA rows only; TER-003 bottom source row `y=63` versus TER-005 top source row `y=0`, matching source column `x=0..63`. No transforms or resampling.

## Results

| TER-003 face | TER-005 foot | Exact RGBA matches / 64 | Mean RGB L1 distance / channel | Max RGB L1 distance / pixel |
|---|---|---:|---:|---:|
| TER-003-A | TER-005-A | 14/64 | 10.2656 | 97 |
| TER-003-A | TER-005-B | 27/64 | 6.8854 | 68 |
| TER-003-A | TER-005-C | 20/64 | 7.7656 | 64 |
| TER-003-A | TER-005-D | 26/64 | 8.8229 | 129 |
| TER-003-B | TER-005-A | 14/64 | 10.5052 | 67 |
| TER-003-B | TER-005-B | 34/64 | 5.9583 | 98 |
| TER-003-B | TER-005-C | 16/64 | 8.6927 | 67 |
| TER-003-B | TER-005-D | 19/64 | 10.3750 | 161 |
| TER-003-C | TER-005-A | 11/64 | 12.9740 | 96 |
| TER-003-C | TER-005-B | 31/64 | 7.0938 | 98 |
| TER-003-C | TER-005-C | 14/64 | 9.9115 | 67 |
| TER-003-C | TER-005-D | 14/64 | 12.1771 | 161 |
| TER-003-D | TER-005-A | 25/64 | 7.7240 | 97 |
| TER-003-D | TER-005-B | 13/64 | 12.8021 | 130 |
| TER-003-D | TER-005-C | 10/64 | 11.6823 | 97 |
| TER-003-D | TER-005-D | 8/64 | 12.0729 | 191 |

## Interpretation boundary

- This compares only the two source edge rows at identical column indices. It is a color-similarity screen, not a rendered seam test.
- Exact matches or low color distance do not establish authored compatibility, a preferred A–D pairing, logical adjacency, or placement.
- No pairing is selected. All 16 combinations remain documented.
- TER-005 artwork remains separate from collision and walkability semantics.
- TER-003 semantic ownership, source landmarks, anchors, scale, destination bounds, offsets, crop, clipping, overlap, and walkability remain unresolved.

## Source integrity

No source PNG was edited. This report and JSON are staging-only evidence.
