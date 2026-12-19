# Provenance Record — TER-017: Dry Grass Base Terrain

- Asset ID: `TER-017`
- Semantic key: `terrain.base.dry_grass`
- Target: `rakarakaa775/Map-editor-vendrith`
- Original production approach: Gemini-assisted deterministic Python toroidal procedural synthesis.
- Original prompt: `source/original_prompt.txt`.

## Current Candidate — rev6

- Master SHA-256: `c39552a3e64b54cbef512878545625ae88a1fbbd7ab1c098a31e4a477d621290` (`3352` bytes).
- Generator SHA-256: `b555a2a98ec0e95c35dab39a52e2f1f306d96ded2b877604f771c40e8dda26b5`.
- Seed: `20261363`.
- Execution environment: Python `3.14.2`, NumPy `2.5.5`, Pillow `13.0.0`.
- Clean CLI regeneration reproduced the exact master SHA-256.

## Revision Preservation

- rev5 master, generator, and its five QA images are retained under `revisions/rev5/`; rev5 is not overwritten.
- rev6 adjusts soil coverage and warp parameters and introduces randomized quarter-turn motif rotations. See `source/revision_history.md`.
- The earlier unpackaged candidate hash remains documented in revision history; its generator was not retained.

## Rights Status

License status remains `UNKNOWN`; legal clearance has not been granted. AI-assisted provenance does not by itself establish rights clearance or a license assignment.
