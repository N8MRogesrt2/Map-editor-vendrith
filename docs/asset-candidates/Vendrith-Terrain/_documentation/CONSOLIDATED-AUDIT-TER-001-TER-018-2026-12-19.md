# Vendrith Terrain — Consolidated Audit TER-001–TER-018

- Audit date: 2026-12-19 (WIB)
- Repository: `rakarakaa775/Map-editor-vendrith`
- Branch: `main`
- Method: read-only Desktop Commander inspection, PNG decode checks, ZIP CRC checks, per-asset SHA-256 manifest verification, status-record reconciliation, runtime-path/hash inspection, and base-terrain pairwise comparison.
- Change scope: this report only. No source PNG, archive, runtime asset, application code, or existing status record was modified during the audit.

## 1. Executive result

The repository contains TER-001 through TER-018 directories. TER-001–TER-017 contain PNG assets; TER-018 currently contains only a production brief and has no master PNG or delivery package.

Integrity results:

| Check | Result |
|---|---:|
| TER directories found | 18 / 18 |
| PNG files decoded | 178; 0 corrupt |
| ZIP archives tested | 54; 0 CRC failures |
| Per-asset SHA-256 manifests | 32 manifests; 473 entries checked; 0 missing; 0 mismatches |
| TER-018 package/master | Not present; brief only |

The 473-entry manifest result covers manifests located inside individual TER folders (including revision subfolders). The older consolidated manifest at `_documentation/TER-001-TER-007/SHA256SUMS.txt` is a historical snapshot: its paths and several recorded hashes do not describe the current reorganized folders. It was not treated as a current per-asset integrity manifest and should remain historical until separately reconciled.

## 2. Lifecycle status register

Owner approval, technical/visual QA, runtime presence, renderer integration, and license clearance are separate gates. `OWNER APPROVED` does not mean release-cleared.

| TER | Asset / canonical revision | Owner decision | QA / remaining technical gates | Runtime disposition | Rights / release |
|---|---|---|---|---|---|
| 001 | Grass Base | Approved (2026-12-10) | Periodicity/visual caveat remains documented | Runtime asset present; hash matches source | License status recorded UNKNOWN; release not cleared |
| 002 | Dirt Base v2 | Approved (2026-12-10) | Historical package QA remains candidate-level; runtime collision/autotile/renderer behavior untested | Not integrated | Provenance/rights review open |
| 003 | Dirt Cliff Face v4 | Approved (2026-12-10) | Renderer placement/composition remains a separate QA gate | Not integrated | Provenance/rights review open |
| 004 | Grass-over-cliff ridge | Approved (2026-12-10) | Arrangement caveat: avoid identical adjacent variants on long ridges | Not integrated | Provenance/rights review open |
| 005 | Dirt Cliff Foot | Approved (2026-12-10) | Runtime placement remains untested | Not integrated | Provenance/rights review open |
| 006 | Snow Ground | Approved (2026-12-10) | Normal/Compact grouping and cross-frequency transition caveats remain | Not integrated | License UNKNOWN in historical records |
| 007 | Cliff Corners | Approved (2026-12-10) | PixiJS runtime, collision polygon, and editor integration not tested | Not integrated | License/provenance open |
| 008 | Sand Base | Approved (2026-12-10) | Package seam/visual evidence exists; runtime behavior untested | Not integrated | License clearance not established |
| 009 | Shallow + Deep Water Base | Approved (2026-12-10) | Independent QA closure recorded PASS, 8/8 gates | Not integrated | License clearance not established |
| 010 | Sand ↔ Shallow Water | Approved (2026-12-10; exact scope in transfer record) | Supplied candidate QA evidence retained; repository organization did not rerun independent QA | Not integrated | License/provenance clearance open |
| 011 | Shallow ↔ Deep Water | Approved (2026-12-10) | Supplied corrected-package QA pass retained; repository organization did not rerun independent QA | Not integrated | License/provenance clearance open |
| 012 | Stone Base rev4 | Approved for exact rev4 hash | Technical PASS with seam review note; independent visual PASS with directional-grain note | Development runtime asset present; hash matches rev4 | Vendrith World owner terms recorded; legal/provenance review open; release hold |
| 013 | Grass ↔ Stone rev2 | Approved for exact rev2 package | Independent raster/visual QA PASS with source-rim qualification; editor/browser QA remains open | Development runtime transition files present | Rights/provenance review open; release hold |
| 014 | Gravel Base | Approved for exact PNG hash `0d9b6a059c348f2fda9da419f548f3ced9594a20eb07d86b720ac6e2b951800d` | PNG/archive integrity verified; advanced statistical reproduction remains pending/optional | Not integrated | Formal license/legal clearance pending; release hold |
| 015 | Mud Base v3 | Approved for exact v3 hash `80881df8ee403a28921c379038ca09181ec9c3919e17d51a4548bc11634ae2f3` | Seam/repetition verdict remains CONDITIONAL; renderer support is recorded NOT SUPPORTED / NOT INTEGRATED | A tracked runtime-folder PNG has the exact v3 hash, but no application/registry code reference was found; classify as unreferenced runtime copy, not renderer integration | License UNKNOWN; release hold |
| 016 | Forest Floor Base | Pending independent QA and owner approval | Candidate package and QA evidence present; independent audit pending | Not integrated | License UNKNOWN; release hold |
| 017 | Dry Grass rev6 | Approved for exact rev6 hash `c39552a3e64b54cbef512878545625ae88a1fbbd7ab1c098a31e4a477d621290` | Independent technical/visual screening complete; cross-asset audit updated below; 32×32 in-editor review remains separate | Not integrated | License UNKNOWN / not cleared |
| 018 | Swamp Ground Base (provisional ID) | No approval recorded | Brief only; no PNG, production package, QA, or checksum manifest | Not integrated | No provenance or license record yet |

### Approval evidence hierarchy used

- TER-001–TER-011: `docs/asset-production/TER-001-TER-011-OWNER-APPROVAL-ADDENDUM-2026-12-10.md` is authoritative for the owner-decision dimension and supersedes older pending-owner wording only.
- TER-012 rev4 and TER-013 rev2: exact-revision supplemental approval in `docs/asset-production/TER-012-TER-013-OWNER-APPROVAL-ADDENDUM-2026-12-11.md`.
- TER-014: exact-PNG owner approval in `TER-014/OWNER-APPROVAL-ADDENDUM-2026-12-11.md`.
- TER-015 v3: exact-PNG approval in `TER-015/variants/v3/OWNER-APPROVAL-ADDENDUM-2026-12-18.md`.
- TER-016: owner record remains pending.
- TER-017 rev6: exact-PNG approval in `TER-017/documentation/OWNER-APPROVAL-RECORD.md`.

## 3. Runtime inventory and discrepancies

The following terrain files are present under `assets/terrain/`:

- Grass Base: exact SHA-256 match to TER-001 source.
- Mud Base: exact SHA-256 match to owner-approved TER-015 v3 (`80881df8...34ae2f3`). The file is tracked, but a search of `app`, `src`, and `assets` found no mud registry or application-code reference. Presence in the asset directory alone is not renderer integration.
- Stone Base: exact SHA-256 match to TER-012 rev4 (`d7a8a478...755b8a`).
- Grass–Stone transitions: TER-013 v1 and rev2 directional files are present.

Important documentation reconciliation items:

1. TER-015 v3 QA evidence says no runtime asset was copied and renderer support is not integrated, while the repository currently contains a tracked mud PNG with the exact approved v3 hash. The correct current description is: runtime-folder copy present, renderer/application integration not found. The old QA report should not be silently rewritten; add a dated status correction after owner review if desired.
2. TER-017 root README, documentation README, technical QA, and visual QA retain pending-owner wording. The exact-hash `OWNER-APPROVAL-RECORD.md` and `RELEASE-STATUS.md` record approval for rev6. Those older headers need a dated reconciliation, not a change to the approved binary.
3. TER-015 root README has a historical v2 pending header followed by a later section selecting and approving v3. The v3 exact-hash addendum is authoritative; v2 remains a separate preserved revision.
4. TER-009/010/011 historical package reports retain older candidate classifications. The TER-001–TER-011 owner addendum closes owner approval only; it does not convert QA, rights, or runtime gates to PASS.
5. `ASSET-REPOSITORY-AUDIT.md` is dated 2026-12-10 and contains historical inventory statements (for example, runtime contains only grass). It should be treated as a historical organization report, not the current inventory.

## 4. Updated base-terrain compatibility screen

The 2026-12-18 compatibility report used the original TER-015 root PNG (v2). This audit reran the same aligned-coordinate RGB comparison using the owner-approved TER-015 v3 binary and the current eight-base set:

- TER-001 Grass
- TER-002 Dirt v2
- TER-008 Sand
- TER-012 Stone rev4
- TER-014 Gravel
- TER-015 Mud v3 (owner-approved exact hash)
- TER-016 Forest Floor
- TER-017 Dry Grass rev6 (owner-approved exact hash)

All eight files are 64×64 RGBA, fully opaque, and contain 7–8 colors. All 28 pairwise comparisons had 0.00% exact aligned RGB pixel overlap.

Closest pairs by RGB MAE (a raw pixel-distance statistic, not a perceptual metric):

| Pair | RGB MAE | RGB RMSE | Interpretation |
|---|---:|---:|---|
| TER-012 Stone rev4 ↔ TER-014 Gravel | 17.54 | 21.63 | Closest pair; preserve distinct large angular stone facets vs small gravel clusters |
| TER-002 Dirt v2 ↔ TER-015 Mud v3 | 21.63 | 26.92 | Related brown family; preserve granular dirt vs cohesive wet/clay-like mud structure |
| TER-002 Dirt v2 ↔ TER-016 Forest Floor | 22.55 | 29.04 | Similar dark-earth value range; retain forest-litter detail distinction |
| TER-015 Mud v3 ↔ TER-016 Forest Floor | 29.65 | 38.49 | Brown palette overlap; material structure remains the differentiator |
| TER-001 Grass ↔ TER-016 Forest Floor | 31.10 | 41.23 | Green vegetation vs dark organic litter |

Conclusion: the v3 rerun does not change the main watch items from the previous compatibility report. Keep Stone/Gravel and Dirt/Mud under visual review. These metrics do not establish artistic approval or 32×32 logical-scale readability. Actual map-editor cluster/context review and renderer validation remain NOT TESTED by this comparison.

## 5. Archive and package organization

- `_archives/` contains canonical internal archives TER-001 through TER-013.
- TER-014 through TER-017 retain multiple candidate-delivery/synchronized ZIP revisions in source/archive locations; preserve them as revision history rather than replacing them with a single ambiguous ZIP.
- TER-018 has no delivery ZIP.
- All 54 ZIP files found under the terrain tree passed CRC testing. This proves ZIP structural integrity, not that every archive is the current canonical release package.
- Per-asset manifests in TER-001–TER-017 passed the 473-entry check. TER-018 has no manifest yet.

## 6. Recommended consolidation actions

1. Keep all existing source PNGs, revisions, and ZIPs immutable.
2. Add dated status-reconciliation notes for TER-015 and TER-017; do not rewrite historical QA conclusions or hashes.
3. Update the old repository inventory/index to point to this current audit, while clearly retaining its 2026-12-10 findings as historical.
4. Decide whether the tracked TER-015 v3 runtime-folder copy should remain staged there or be formally registered by a separate owner-approved renderer task. Do not treat it as integrated until the application actually references it and renderer QA passes.
5. Complete independent QA and owner decision for TER-016; produce TER-018 only under its existing brief and separate change-control gates.
6. Keep all assets on release hold until applicable provenance, license terms, and rights/legal clearance are resolved.

## 7. Change and verification record

- This audit created this report only.
- No asset PNG, ZIP archive, runtime file, application source, branch, or commit was modified by the audit.
- No commit, push, merge, deployment, or branch operation was performed as part of the audit.
- Repository worktree was clean at the start of the audit and remains subject to a final post-report status check.
