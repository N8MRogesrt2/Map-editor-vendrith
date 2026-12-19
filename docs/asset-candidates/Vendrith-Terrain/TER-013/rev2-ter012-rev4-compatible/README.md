# TER-013 rev2 — TER-012 rev4 Compatibility Derivative

- Status: **CANDIDATE COMPATIBILITY DERIVATIVE — INDEPENDENT RASTER QA PASS — INTERACTIVE EDITOR QA OPEN — OWNER APPROVED — RIGHTS / PROVENANCE AND EDITOR QA OPEN — RELEASE HOLD**
- Parent: TER-012 Stone Base rev4, SHA-256 `d7a8a4787e667ebda51105d377dc683cd87e9ed1a5012ab66bf4d04849755b8a`
- Variants: eight 64×64 RGBA PNGs
- Package: `TER-013-rev2-TER-012-rev4-compatible.zip`
- Package SHA-256: `1fdcdbf6bb94817808dd82916d835228bb9a83afa0a3169064f3a83a2987b6a6`

Only source-matched stone pixels were remapped from the immutable TER-012 rev3 parent to rev4 at identical coordinates. Grass and custom contact-rim pixels were preserved. Original TER-013 v1 files and archive remain unchanged.

This compatibility derivative is used by the local editor runtime so the rev4 stone base and grass transitions share the same stone source. It is not represented as a new owner-approved or release-cleared asset. See the TER-012 rev4 QA record.


## Independent verification update — 2026-12-11

The rev2 raster derivation has now passed independent deterministic pixel-by-pixel verification for all eight directions. The expected remap was recomputed from TER-013 v1 + TER-012 rev3 → TER-012 rev4: 8,370 expected stone pixels changed, 0 unexpected differences, 0 grass pixel changes, and 0 non-opaque pixels. All eight runtime copies are byte-identical to these candidate files. The 5×5 reconstructed composition has 0 terrain-class mismatches across 2,560 border pairs; RGB-identical pairs are 624/2,560, so pixel-identical seams are not claimed. Full evidence: docs/qa/terrain/TER-013/TER-013-REV2-INDEPENDENT-RASTER-QA-2026-12-11.md.

This closes raster-derivation and package-integrity checks only. It does not record separate owner approval for rev2 or TER-012 rev4, and it does not close browser/editor interaction QA or rights/provenance review. Release remains **HOLD**.


## Supplemental owner approval — 2026-12-11

The project owner explicitly approved TER-012 Stone Base rev4 and this TER-013 rev2 eight-direction compatibility derivative, with the Vendrith World designation. The decision is recorded in docs/asset-production/TER-012-TER-013-OWNER-APPROVAL-ADDENDUM-2026-12-11.md. Owner approval is now **CLOSED / APPROVED** for these exact revisions. Rights/provenance and interactive editor QA remain open; release remains **HOLD**.

## Independent visual QA update — 2026-12-12

The exact rev2 compatibility derivative has passed independent visual review of all eight variants and the reconstructed 5×5 ring composition. See `docs/qa/terrain/TER-013/TER-013-REV2-INDEPENDENT-VISUAL-QA-2026-12-12.md`. This closes visual suitability only; interactive editor QA, upstream rights/provenance, and release clearance remain open.
