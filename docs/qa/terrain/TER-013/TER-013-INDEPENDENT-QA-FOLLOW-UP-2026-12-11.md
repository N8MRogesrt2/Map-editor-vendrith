# TER-013 — Independent QA Follow-up Addendum

Date: 2026-12-11
Disposition: PASS WITH DOCUMENTATION / RELEASE GAPS — KEEP CANDIDATE

## Scope and preservation

The candidate delivery archive was CRC-checked. Its 16 manifest entries were recomputed against extracted files. The eight source transition PNGs were not modified. The original delivery ZIP is preserved byte-for-byte under docs/asset-candidates/Vendrith-Terrain/_source-archives/candidate-deliveries/.

## TER-001 source verification

The repository's existing TER-001.zip was inspected. Its grass_base.png entry SHA-256 is:

97682afaae999f282d06047b590d0725accb484c3c9735827a58291a8f573a32

This matches the expected TER-001 digest. PASS.

## TER-012 source verification

The TER-012 rev3 source extracted from the supplied candidate archive has SHA-256:

7471a1a031db2c33840087a3b8e056befce825b577624ba312564614c0a7f226

This matches the digest recorded in TER-013 metadata. PASS.

## Source-coordinate comparison

All 8 transition PNGs were classified by membership in the verified TER-001 and TER-012 source palettes. No foreign RGB values were found. Across all variants, 162 pixels differ from the same-coordinate source pixel: 140 in grass-class pixels and 22 in stone-class pixels. All 162 occur immediately adjacent (4-neighbour) to a terrain-class boundary; none occur away from that boundary. This is consistent with the documented 1 px contact rim. Documentation must qualify exact source-coordinate preservation at that rim.

## Reconstructed 5 × 5 composition

The test composition used a grass perimeter, the eight directional transition variants in a ring around a central TER-012 stone tile, with each variant's stone side facing the center:

G   G   G   G   G
G  SE   S  SW   G
G   E  ST   W   G
G  NE   N  NW   G
G   G   G   G   G

G = TER-001 grass; ST = TER-012 stone. The 40 horizontal/vertical internal borders were sampled at 64 pixel pairs each (2,560 pairs total).

- Terrain-class mismatches: 0
- RGB-identical pixel pairs: 732 / 2,560
- RGB-different pixel pairs: 1,828 / 2,560
- Mean absolute per-channel RGB delta across pairs: 12.898
- Maximum single-channel RGB delta: 101

The valid claim is zero terrain-class mismatches, not zero RGB pixel mismatches. The reconstruction is explicit and repeatable; it is a QA reconstruction of the ring composition described by the eight-variant contract, not evidence that every arrangement shown on the producer contact sheet was reproduced.

## Archive / binary integrity

- Candidate ZIP CRC: PASS.
- Manifest: 16/16 PASS.
- Eight transition PNGs: 64 × 64, RGBA, 8-bit.
- The earlier full-opacity and 15-color-palette checks remain recorded in the initial independent audit.
- No canonical approved ZIP created.

## Open gates

1. Independent visual QA for TER-012 rev3 and TER-013 variants.
2. Runtime / editor rendering and autotile-selection QA.
3. Vendrith World operative license terms and legal/provenance clearance.
4. Explicit owner approval.

Final classification remains: CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL.

No runtime assets, application code, Git state, branches, commits, pushes, or deployments were changed.

## Owner approval status update — 2026-12-11

The owner subsequently approved TER-013 and designated it under Vendrith World in `docs/asset-production/TER-012-TER-013-OWNER-APPROVAL-ADDENDUM-2026-12-11.md`. This closes the owner-decision gate only. The QA disposition remains **PASS WITH DOCUMENTATION / RELEASE GAPS — KEEP CANDIDATE**. Independent visual QA, rights/provenance clearance (including TER-001's UNKNOWN license status), runtime/editor QA, and canonical archival gates remain open. No runtime integration is implied.
