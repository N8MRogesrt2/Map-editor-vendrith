# Vendrith Terrain — Current Asset Inventory (TER-001–TER-011)

- **Record date:** 2026-12-10
- **Repository:** `rakarakaa775/Map-editor-vendrith`
- **Canonical asset root:** `docs/asset-candidates/Vendrith-Terrain/`
- **Canonical archives:** `docs/asset-candidates/Vendrith-Terrain/_archives/TER-xxx.zip`
- **Owner decision:** OWNER APPROVED for TER-001–TER-011 (see `TER-001-TER-011-OWNER-APPROVAL-ADDENDUM-2026-12-10.md`).
- **License designation:** Vendrith World; draft / rights review required.
- **This document:** Current administrative inventory after the 2026-12-10 folder and archive normalization. It supersedes the older TER-001–TER-007 inventory for current locations and owner-status summary; it does not replace package QA reports.

## 1. Canonical folder and package structure

Each package has one payload folder `TER-xxx/`, one archive `_archives/TER-xxx.zip`, source PNGs at the payload-folder root, and non-source preview/comparison PNGs under `TER-xxx/previews/`. The canonical ZIP has exactly one top-level folder named after its TER ID. `README.md` files in payload folders are repository-side notes and are intentionally not duplicated into the distributable ZIP; the original pre-normalization ZIPs are retained under `_source-archives/pre-normalization-2026-12-10/`.

| TER | Asset role | Source PNG(s) at package root | Preview / QA images | Owner status |
|---|---|---|---|---|
| TER-001 | Walkable grass base; canonical identity VMA-GRASS-003 | `grass_base.png` | `previews/` | OWNER APPROVED |
| TER-002 | Walkable dirt ground | `dirt_base_v2.png` | `previews/` | OWNER APPROVED |
| TER-003 | Non-walkable dirt cliff face; variants A–D | `dirt_cliff_face_A_v4.png` through `dirt_cliff_face_D_v4.png` | `previews/` | OWNER APPROVED |
| TER-004 | Grass-over-cliff-top ridge transition; variants A–D | `TER-004-A.png` through `TER-004-D.png` | `previews/` (including variant comparison); historical revision previews are in `TER-004-visual-arrangement-audit-revision1/previews/` | OWNER APPROVED |
| TER-005 | Dirt cliff-foot transition; variants A–D | `TER-005-A.png` through `TER-005-D.png` | `previews/` | OWNER APPROVED |
| TER-006 | Snow ground; Normal / Compact grouping | `TER-006-A.png` through `TER-006-D.png` | `previews/` | OWNER APPROVED |
| TER-007 | Directional cliff corners; A outer-left, B outer-right, C inner-left, D inner-right | `TER-007-A.png` through `TER-007-D.png` | `previews/` | OWNER APPROVED |
| TER-008 | Sand base ground surface | `TER-008-sand-base.png` | `previews/` | OWNER APPROVED |
| TER-009 | Shallow and deep water base | `TER-009A-shallow-water.png`; `TER-009B-deep-water.png` | `previews/` | OWNER APPROVED |
| TER-010 | Sand ↔ shallow-water transition; four cardinal variants | `TER-010-north.png`, `TER-010-east.png`, `TER-010-south.png`, `TER-010-west.png` | `previews/` | OWNER APPROVED |
| TER-011 | Shallow ↔ deep-water transition; four cardinal variants | `TER-011-north.png`, `TER-011-east.png`, `TER-011-south.png`, `TER-011-west.png` | `previews/` (comparison board and water-depth map included) | OWNER APPROVED |

## 2. QA and technical status (not upgraded by owner approval)

| TER | Recorded QA disposition / caveat | Runtime disposition |
|---|---|---|
| TER-001 | Conditional pass / visual periodicity caveat remains documented. | Not renderer-integrated by this inventory. |
| TER-002 | Package visual/seam evidence recorded; runtime behavior not tested. | Not integrated. |
| TER-003 | Package technical/visual evidence recorded; cliff placement contract remains separate. | Not integrated. |
| TER-004 | Owner-approved arrangement with caveat: avoid identical adjacent variants on long ridges. | Not integrated. |
| TER-005 | Package geometry/seam evidence recorded; runtime placement not tested. | Not integrated. |
| TER-006 | Normal/Compact frequency grouping and transition caveats remain. | Not integrated. |
| TER-007 | Directional source variants must not be mirrored/rotated as substitutes; placement contract remains separate. | Not integrated. |
| TER-008 | Candidate-level seam evidence remains; no runtime test claimed. | Not integrated. |
| TER-009 | Independent QA closure recorded as 8/8 gates PASS. | Not integrated. |
| TER-010 | Four cardinal variants; shallow-water-only scope; TER-009B deep water excluded. No new QA rerun claimed by this inventory. | Not integrated. |
| TER-011 | Prior independent QA pass remains the recorded result; no new QA rerun claimed by this inventory. | Not integrated. |

Owner approval closes only the owner-decision dimension. It does not convert technical, visual, independent, provenance, licensing, renderer, or runtime gates into PASS.

## 3. Licensing and provenance

The owner designated **Vendrith World** as the license name and declared Gemini-assisted creation for TER-001–TER-011. The current register records E1 owner-declaration provenance. Exact per-asset prompts, reference inputs, generation/session metadata, human edits, third-party inputs, Gemini/platform terms, rights chain, formal licensor identity, governing law, and final legal review are not fully established. The license remains a draft and these assets are not represented as legally cleared for external/commercial release.

## 4. Runtime separation and change control

- Candidate package custody remains under `docs/asset-candidates/Vendrith-Terrain/`.
- The existing runtime terrain directory is separate; this inventory does not authorize runtime integration.
- No source PNG was edited or regenerated during the 2026-12-10 administration normalization. Source PNG bytes were verified against preserved pre-normalization archives.
- Historical canonical ZIPs were copied byte-for-byte to `_source-archives/pre-normalization-2026-12-10/` before canonical ZIP repacking.
- The older `ASSET-INVENTORY-TER-001-TER-007.md` remains as a historical snapshot and must not be used as the current TER-001–TER-011 location/status index.

## 5. Integrity evidence

The normalization record is `docs/asset-production/REPOSITORY-RE-AUDIT-2026-12-10.md` (administration cleanup addendum). Each package retains its own SHA-256 manifest. The canonical ZIP set contains one ZIP per TER, with one TER-named top-level folder; CRC and manifest checks are recorded in the re-audit addendum.
