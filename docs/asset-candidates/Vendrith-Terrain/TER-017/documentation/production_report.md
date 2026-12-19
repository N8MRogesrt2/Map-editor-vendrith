# Production Report — TER-017 rev6

- Master: `TER-017-dry-grass.png`
- SHA-256: `c39552a3e64b54cbef512878545625ae88a1fbbd7ab1c098a31e4a477d621290` (`3352` bytes)
- Generator SHA-256: `b555a2a98ec0e95c35dab39a52e2f1f306d96ded2b877604f771c40e8dda26b5`
- Seed: `20261363`
- Environment: Python `3.14.2`, NumPy `2.5.5`, Pillow `13.0.0`
- Candidate status: independent QA complete; owner approval pending.

## Changes from rev5

- Exposed dark-soil threshold reduced from `0.25` to `0.20`.
- Thatch border width reduced from `0.13` to `0.11`.
- Soil warp scale reduced from `0.60` to `0.42`.
- Maximum soil component target reduced from `12` to `8` pixels.
- Blade, straw, and tuft motifs now receive randomized quarter-turn rotations to reduce directional alignment.

## Material coverage

- Dark soil/root-shadow pixels (palette indices 0 and 1): `74 / 4096` (`1.81%`).
- Remaining palette: 8 discrete opaque RGBA colors.
- Deterministic clean rerun reproduces the master SHA-256 exactly.
