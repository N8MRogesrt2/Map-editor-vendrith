# PRODUCTION_HISTORY.md — TER-013

- **Asset Series ID:** `TER-013` — Grass ↔ Stone Transition
- **Date:** `2026-12-11`
- **Status:** `CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL`

---

## Revision Log

### `v1` (`2026-12-11`) — Initial 8-Variant Candidate Generation
- Loaded immutable `TER-001/grass_base.png` (`SHA-256: 97682afaae999f282d06047b590d0725accb484c3c9735827a58291a8f573a32`) and immutable `TER-012/TER-012-stone-base.png` (`rev3`, `SHA-256: 7471a1a031db2c33840087a3b8e056befce825b577624ba312564614c0a7f226`).
- Generated all 4 cardinal edge transitions (`north`, `east`, `south`, `west`) and all 4 outer corner transitions (`northeast`, `southeast`, `southwest`, `northwest`) at `64 × 64` RGBA using periodic multi-harmonic pixel-art turf boundaries and a `1 px` palette-locked turf contact shadow.
- Built `TER-013-preview-contact-sheet.png` (`1×`, `3×`, lateral strips, and `5×5` world-map autotile composite), verified zero cross-tile boundary mismatches, and packaged `TER-013-grass-stone-transition-candidate.zip`.


## Owner approval and independent verification update — 2026-12-11

Owner approval is recorded in `docs/asset-production/TER-012-TER-013-OWNER-APPROVAL-ADDENDUM-2026-12-11.md`. Independent tool-based technical verification is recorded in `docs/qa/terrain/TER-013/TER-013-INDEPENDENT-QA-2026-12-11.md`; it confirms palette membership, directional edge classes, and the reconstructed ring composition while retaining the source-rim qualification. Independent visual sign-off and rights/provenance clearance remain open.
