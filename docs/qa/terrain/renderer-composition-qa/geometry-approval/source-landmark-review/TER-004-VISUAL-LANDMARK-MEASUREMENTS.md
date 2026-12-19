# TER-004 A–D — Visual Landmark Measurement Review

**Status:** MEASURED VISUAL REFERENCES ONLY — NO ANCHORS NOMINATED  
**Owner semantic model:** Option A — one ridge placement attached to the cliff feature’s authoritative top boundary.  
**Source:** native 64×64 RGBA TER-004 A–D PNGs; exact VMA-GRASS-003 palette in `TER-004/metadata.json`.  
**Reference:** `TER-001/grass_base.png`, row 0.  

## Interpretation boundary

The two observations are deliberately kept as visual evidence inside one logical ridge placement:
- **Turf-surface continuity reference:** source row `y=0` compared byte-for-byte at RGBA pixel level with row `y=0` of `TER-001/grass_base.png`. This is not an anchor or renderer origin.
- **Cliff-facing grass-mask lower envelope:** for each source column `x`, the greatest `y` containing a pixel from the exact eight-color grass palette. This is a palette-mask profile, not a semantic silhouette, crop, or anchor.

## Variant summary

| Variant | Row 0 matches grass-base row 0 | Turf row pixels | Lower-envelope Y min–max | Distinct Y values |
|---|---:|---:|---:|---:|
| TER-004-A | YES | 64 | 18–31 | 14 |
| TER-004-B | YES | 64 | 16–29 | 13 |
| TER-004-C | YES | 64 | 17–30 | 14 |
| TER-004-D | YES | 64 | 21–31 | 11 |

## Per-column measurements

Values are `x=0..63`; each entry is the last grass-palette pixel Y in that column. `—` means no matching grass-palette pixel in that column.

### TER-004-A

```text
x:  00 01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63
y:  25 28 27 27 31 31 29 28 28 30 27 27 28 28 26 25 26 27 26 26 28 29 26 25 26 27 24 23 24 26 25 25 28 28 26 24 25 26 25 25 26 25 21 19 18 20 20 20 21 23 21 19 21 22 21 20 20 21 19 21 23 25 25 25
```

### TER-004-B

```text
x:  00 01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63
y:  25 25 24 27 28 26 28 29 29 26 26 27 27 25 25 26 26 24 22 22 22 19 18 19 18 17 16 19 20 20 22 25 26 25 26 28 28 27 25 25 25 24 23 26 26 26 25 26 27 26 27 29 29 28 26 28 28 26 25 25 25 23 24 25
```

### TER-004-C

```text
x:  00 01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63
y:  25 25 21 21 20 18 18 17 19 19 17 17 18 18 17 18 18 20 21 20 23 23 23 24 26 25 22 24 25 26 24 27 29 30 28 29 30 29 25 24 25 23 22 22 23 22 22 22 23 24 24 26 28 28 24 24 24 24 22 22 24 24 24 25
```

### TER-004-D

```text
x:  00 01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63
y:  25 22 24 24 21 21 22 22 22 22 22 22 21 23 25 26 24 25 27 26 25 25 25 25 23 24 25 26 24 24 26 25 24 23 25 24 23 22 26 27 26 26 29 29 28 28 31 30 29 29 30 30 27 27 28 27 25 23 24 23 22 21 23 25
```

## Decision and geometry gates

- The turf-facing and cliff-facing observations remain internal visual details of one TER-004 ridge placement.
- No independent logical anchors are created for these two edges.
- The row-0 continuity match and lower-envelope profile do not nominate a placement coordinate.
- Scale, destination footprint, offset, crop, clipping, overlap, renderer placement, and collision/walkability remain unresolved.
- Source PNGs remain unchanged; this is staging-only measurement evidence.
