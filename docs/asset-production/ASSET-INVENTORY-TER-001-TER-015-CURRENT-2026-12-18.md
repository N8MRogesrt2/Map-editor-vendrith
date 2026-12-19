# Vendrith Terrain — Current Asset Inventory (TER-001–TER-015)

- **Record date:** 2026-12-18
- **Repository:** `rakarakaa775/Map-editor-vendrith`
- **Canonical asset root:** `docs/asset-candidates/Vendrith-Terrain/`
- **Scope:** Current package presence, owner decisions, QA/release gates, and archive locations. This is an additive current index; dated package QA and approval records remain authoritative for exact evidence.

## Inventory

| TER | Asset role | Owner decision | Current QA / release classification | Current archive / note |
|---|---|---|---|---|
| TER-001 | Grass Base | Approved | Conditional visual/periodicity caveat; provenance/license and renderer gates remain open. | `_archives/TER-001.zip` |
| TER-002 | Dirt Base | Approved | Package visual/seam evidence recorded; independent renderer QA not established. | `_archives/TER-002.zip` |
| TER-003 | Dirt Cliff Face, A–D | Approved | Package QA recorded; placement/renderer composition remains separate. | `_archives/TER-003.zip` |
| TER-004 | Grass-over-cliff ridge, A–D | Approved | Approved arrangement with restriction against identical adjacent variants on long ridges. | `_archives/TER-004.zip` |
| TER-005 | Dirt cliff-foot transition, A–D | Approved | Package geometry/seam evidence recorded; runtime placement not tested. | `_archives/TER-005.zip` |
| TER-006 | Snow Ground | Approved | Normal/Compact grouping and transition caveats remain. | `_archives/TER-006.zip` |
| TER-007 | Directional cliff corners, A–D | Approved | Directional semantics must be preserved; do not mirror/rotate as substitutes. | `_archives/TER-007.zip` |
| TER-008 | Sand Base | Approved | Candidate-level seam evidence; runtime not tested. | `_archives/TER-008.zip` |
| TER-009 | Shallow + Deep Water Base | Approved | Independent QA closure recorded 8/8 gates PASS. | `_archives/TER-009.zip` |
| TER-010 | Sand ↔ Shallow Water, cardinal variants | Approved | Scope excludes deep water; stale historical report headers remain documented. | `_archives/TER-010.zip` |
| TER-011 | Shallow ↔ Deep Water, cardinal variants | Approved | Prior independent QA pass recorded; no new QA rerun claimed after documentation correction. | `_archives/TER-011.zip` |
| TER-012 | Stone Base rev3 and rev4 | Approved for rev3 and exact rev4 hash | Rev3 technical QA has seam note; rev3 visual QA has repetition note. Rev4 has separate visual PASS with directional-grain note. Rights/provenance open; development integration/release hold must remain distinct from exact revision status. | `_archives/TER-012.zip` is historical rev3 custody snapshot; rev4 package is under `TER-012/rev4/`. |
| TER-013 | Grass ↔ Stone Transition v1 and rev2 | Approved for v1 and exact rev2 compatibility package | v1 technical QA has source-rim qualification; rev2 independent raster and visual QA PASS. Rights/provenance including TER-001 parent dependency remain open; editor/browser QA and release hold remain. | `_archives/TER-013.zip` is v1 custody snapshot; rev2 package is under `TER-013/rev2-ter012-rev4-compatible/`. |
| TER-014 | Gravel Base | **Approved — exact PNG SHA-256** `0d9b6a059c348f2fda9da419f548f3ced9594a20eb07d86b720ac6e2b951800d` | Production candidate — RELEASE HOLD. Provenance/legal clearance incomplete; advanced QA reproducibility pending. Not runtime-integrated. | Latest synchronized candidate archive: `_source-archives/candidate-deliveries/TER-014-gravel-base-deliverables-synchronized-v6.zip`. Earlier snapshots retained. |
| TER-015 | Mud Base | **Owner-approved candidate: v3 exact PNG hash** | v3 SHA-256 `80881df8ee403a28921c379038ca09181ec9c3919e17d51a4548bc11634ae2f3` approved 2026-12-18. Visual comparison with TER-002/012/014 completed; repetition/seamless QA remains conditional. Rights/provenance and runtime QA/integration remain open. | `_source-archives/candidate-deliveries/TER-015-owner-approved-v3-synchronized-v2.zip`; v2 and v4 retained as separate variants. |

## Governance and integrity summary

- Payload folders: 15/15 present.
- Canonical internal custody ZIPs: 13/13 present for TER-001–TER-013. These are not public-release packages.
- TER-014 and TER-015 have separate candidate-delivery archives; they are not counted as canonical internal custody ZIPs.
- All source PNGs remain in their payload folders; no source PNG was rewritten during this administration audit.
- TER-012 and TER-013 root SHA-256 manifests were refreshed for their current status documents. The ZIPs under `_archives/` remain immutable historical custody snapshots with their own valid embedded manifests.
- TER-014 current payload manifest includes its provenance evidence directory; synchronized v6 matches the current folder. TER-015 manifest includes its root README; synchronized v2 uses a normalized `TER-015/` archive root.
- Exact owner approval is recorded for TER-001–TER-014 and TER-015 v3 (SHA-256 `80881df8ee403a28921c379038ca09181ec9c3919e17d51a4548bc11634ae2f3`). This does not imply independent QA completion, rights clearance, license approval, runtime integration, or release.
- Vendrith World remains an owner-designated license identity with draft terms; rights/legal review and complete per-asset provenance remain open.
- TER-012/013 development runtime integration is not equivalent to release approval. TER-014/015 are not runtime-integrated.

## Historical records retained

- `ASSET-INVENTORY-TER-001-TER-011-CURRENT-2026-12-10.md` remains the dated TER-001–TER-011 snapshot.
- `ASSET-INVENTORY-TER-001-TER-013-ADDENDUM-2026-12-11.md` remains the dated TER-012–TER-013 addendum.
- `TER-001-TER-011-AUDIT-CLOSURE-2026-12-10.md` remains the historical audit closure record.
