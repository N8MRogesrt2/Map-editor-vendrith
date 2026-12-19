# Technical QA Report — TER-017 rev6

- Master: `TER-017-dry-grass.png`
- SHA-256: `c39552a3e64b54cbef512878545625ae88a1fbbd7ab1c098a31e4a477d621290`
- Size: `3352` bytes
- Generator SHA-256: `b555a2a98ec0e95c35dab39a52e2f1f306d96ded2b877604f771c40e8dda26b5`
- Execution: Python `3.14.2`, NumPy `2.5.5`, Pillow `13.0.0`
- Classification: production candidate; owner approval and license clearance remain pending.

## Core specification

| Check | Result |
|---|---|
| Dimensions | PASS — 64×64 |
| PNG / RGBA / 8-bit | PASS |
| Alpha | PASS — min/max 255 |
| Palette | PASS — 8 unique RGBA colors |
| 200% and 400% | PASS — exact nearest-neighbor 2×2 and 4×4 replication |
| Preview | PASS — pixel-identical to master |
| 3×3 and 5×5 evidence | PASS — exact tile replication |
| Deterministic regeneration | PASS — clean rerun reproduced identical master SHA-256 |

## Seam continuity

| Axis | Boundary MAD | Interior-step MAD | Ratio |
|---|---:|---:|---:|
| Horizontal | 8.8802 | 11.9685 | 0.742 |
| Vertical | 9.7344 | 11.7835 | 0.826 |

Both boundary ratios are below 1.0; no boundary discontinuity outlier is indicated by this metric.

## Macro-pattern comparison against rev5

| Metric | rev5 | rev6 |
|---|---:|---:|
| Exposed dark-soil pixels (palette indices 0 and 1) | 297 | 74 |
| 2D FFT magnitude peak / mean (DC removed) | 10.022 | 5.141 |
| Dominant frequency bin | (1, 61) | (4, 3) |

The dark-soil pixel count fell by approximately 75.1%; the FFT peak-to-mean score fell by approximately 48.7%. These are comparative screening metrics, not a guarantee that no visual repetition will be perceived.

## Evidence integrity

All five QA images were independently checked against the master: preview exact match; 2× and 4× images exact nearest-neighbor replication; 3×3 and 5×5 images exact repeated matrices. File hashes and sizes are recorded in `asset_metadata.json` and `SHA256SUMS.txt`.

## Cross-asset compatibility scope

The prior rev5 pixel-comparison measurements are not treated as rev6 results. Rev6 cross-asset compatibility remains pending revalidation against the complete base-terrain set.
