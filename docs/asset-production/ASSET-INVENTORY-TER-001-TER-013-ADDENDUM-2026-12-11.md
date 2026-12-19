# Vendrith Terrain — Inventory Addendum TER-012–TER-013

Date: 2026-12-11
Repository: rakarakaa775/Map-editor-vendrith
Canonical payload root: docs/asset-candidates/Vendrith-Terrain/

This is an additive current-location record. The historical TER-001–TER-011 inventory remains unchanged.

| TER | Asset role | Payload directory | Source delivery archive | Current classification |
|---|---|---|---|---|
| TER-012 | Stone Base Terrain, rev3 | TER-012/ | _source-archives/candidate-deliveries/TER-012-rev3-candidate-source.zip | OWNER APPROVED; independent technical QA pass with seam review; visual QA and rights review open; canonical internal ZIP; development runtime integrated — RELEASE HOLD |
| TER-013 | Grass ↔ Stone Transition, eight variants | TER-013/ | _source-archives/candidate-deliveries/TER-013-candidate-source.zip | OWNER APPROVED; independent technical QA pass with source-rim qualification; visual QA and rights review open; canonical internal ZIP; development runtime integrated — RELEASE HOLD |

## File organization

Each package has one payload directory. Original source delivery ZIPs are stored separately under _source-archives/candidate-deliveries/. TER-013's contact sheet is stored under TER-013/previews/. The original ZIPs remain byte-identical to the supplied deliveries.

Canonical internal custody archives now exist at `_archives/TER-012.zip` and `_archives/TER-013.zip`. Both are ZIP_STORED and CRC-validated. They are not public-release archives: visual QA and rights/provenance gates remain open. Byte-identical development runtime copies are present at `assets/terrain/stone/` and `assets/terrain/transitions/grass-stone/`; they remain RELEASE HOLD.

## Integrity

- TER-012 source archive SHA-256: 143a91b22818948fa82482be6e284ee01c01d2f130969c618f93640a46bd102f
- TER-012 embedded manifest: 8/8 PASS.
- TER-013 source archive SHA-256: 0a5d4fb6177fa48658aced459bb387d24f45cd0bb11404cabec9c41f7f97f2f2
- TER-013 embedded manifest: 16/16 PASS.
- TER-001 grass source verified from existing TER-001.zip: 97682afaae999f282d06047b590d0725accb484c3c9735827a58291a8f573a32.
- TER-012 rev3 source PNG: 7471a1a031db2c33840087a3b8e056befce825b577624ba312564614c0a7f226.

## QA and governance

TER-012 owner approval was recorded on 2026-12-11. Independent binary/format/palette QA is PASS with a seam review note; independent visual sign-off remains open. Runtime rendering has been wired into the editor for development preview only.

TER-013 owner approval was recorded on 2026-12-11. Independent verification confirms 0 terrain-class mismatches across 2,560 sampled internal pixel pairs in the reconstructed 5×5 ring, with 162 source-coordinate differences all adjacent to the documented 1 px contact rim. Independent visual sign-off remains open. Runtime rendering/autotile preview is development-only; unsupported multi-direction neighborhoods fail closed to base grass.

Rights/provenance findings for both assets are in `docs/licensing/asset-register/TER-012-TER-013-PROVENANCE-REVIEW-2026-12-11.md`. TER-001 remains `UNKNOWN`, which blocks final clearance for TER-013. Both packages and runtime copies remain RELEASE HOLD.

Both assets are designated under Vendrith World. The license record remains OWNER TERMS RECORDED — RIGHTS AND LEGAL REVIEW REQUIRED; owner approval does not establish LICENSE_APPROVED.

No source PNG was modified or re-encoded. Runtime copies are byte-identical to their candidate source files. No Git operation, commit, push, deployment, branch change, reset, or World-of-vendrith change was performed.
