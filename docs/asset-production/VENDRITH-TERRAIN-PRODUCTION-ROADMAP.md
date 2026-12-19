# Vendrith Terrain — Production Roadmap

- **Repository:** `Map-editor-vendrith`
- **Branch/workspace baseline:** `main`
- **Roadmap status:** LOCKED — owner-approved sequence
- **Last updated:** 2026-12-18
- **Canonical asset root:** `docs/asset-candidates/Vendrith-Terrain/`
- **Audit closure record:** `docs/asset-production/TER-001-TER-011-AUDIT-CLOSURE-2026-12-10.md`
- **Latest repository re-audit:** `docs/asset-production/REPOSITORY-RE-AUDIT-2026-12-10.md`
- **Current TER inventory:** `docs/asset-production/ASSET-INVENTORY-TER-001-TER-015-CURRENT-2026-12-18.md` (older dated inventories remain preserved)

## Governance rules

1. This roadmap is the canonical production sequence. Change its scope or order only after an explicit owner decision.
2. Check an item only after the repository contains reproducible evidence for it. File presence alone is not completion.
3. Keep candidate artwork, owner approval, independent QA, provenance/license clearance, runtime QA, and runtime integration as separate status dimensions.
4. Preserve source PNG bytes. A revision receives a new version, checksum, metadata, and QA record; never silently overwrite a source.
5. Keep ground fills separate from transitions, cliff features, decals, and props.
6. Native production source standard: 64×64 PNG RGBA, crisp top-down pixel art, unless an explicitly approved asset contract says otherwise. Runtime logical scale remains a separate renderer decision.
7. Each TER delivery must have one canonical ZIP outside its payload folder, a source manifest, metadata, relevant previews, technical QA, visual QA, and a recorded owner decision.
8. Do not commit, push, merge, deploy, or modify World-of-vendrith as part of this roadmap unless separately authorized.

## Roadmap checklist

### Stage 1 — Close TER-001 through TER-011 audit

**Audit baseline: COMPLETE (2026-12-10).** This means the inventory, integrity, owner-decision, and documentation conflicts have been audited and recorded. It does not mean every TER is license-cleared, QA-complete, or runtime-ready.

- [x] Confirm 11 TER payload folders exist directly under the canonical root.
- [x] Confirm exactly 11 canonical ZIPs exist in `_archives/`, one per TER.
- [x] Re-run ZIP CRC checks: 11/11 pass.
- [x] Re-run canonical TER payload SHA-256 manifests: 109/109 entries pass across 12 manifests.
- [x] Record runtime asset inventory and distinguish stored files from renderer integration.
- [x] Reconcile TER-001..011 owner/QA/license/runtime states without rewriting historical package reports.
- [x] Record TER-010 and TER-011 stale-status/documentation discrepancies and their authoritative decisions.
- [x] Publish audit closure record and link it from the terrain repository README.
- [x] Normalize all 11 canonical ZIPs to a single TER-named root; preserve pre-normalization archives byte-for-byte.
- [x] Separate source PNGs from previews/comparison images; update package manifests and verify source bytes.
- [x] Publish a current TER-001–TER-011 inventory without rewriting the historical TER-001–TER-007 snapshot.
- [x] Record explicit owner approval for TER-001 through TER-011 in TER-001-TER-011-OWNER-APPROVAL-ADDENDUM-2026-12-10.md.
- [x] Record the owner-declared license name Vendrith World and Gemini-assisted creation statement in the license identity record and asset register.
- [ ] Define the operative Vendrith World license terms; review Gemini platform terms, reference inputs, attribution, and rights evidence before license clearance or external/commercial release.
- [ ] Complete per-asset provenance evidence beyond the current E1 owner declaration.
- [ ] Complete editor/renderer QA and explicit integration approvals separately.

**Gate:** all TER-001–TER-011 owner decisions are recorded. License terms/provenance evidence and renderer/runtime gates remain open and visible.

### Stage 2 — Stone Terrain Family

- [ ] Approve a Stone Base production brief and semantic role.
- [ ] Produce immutable 64×64 RGBA Stone Base source.
- [ ] Produce metadata, palette/provenance record, SHA-256 manifest, and previews.
- [ ] Run native-image, pixel-art, palette, alpha, and seam QA.
- [ ] Review in 3×3 and 5×5 compositions.
- [ ] Record owner decision and license/provenance status.
- [ ] Create one canonical TER package ZIP and audit its CRC.

**Production status (2026-12-11):** TER-012 Stone Base rev3 has been produced and owner-approved; independent technical QA passed with a seam review note, visual sign-off and rights/provenance remain open, internal custody archive exists, and development runtime integration is on RELEASE HOLD. TER-013 Grass ↔ Stone Transition has also been produced and owner-approved; independent technical QA passed with a source-rim qualification, visual sign-off and rights/provenance remain open, internal custody archive exists, and development runtime integration is on RELEASE HOLD. See the TER-012–TER-013 inventory addendum and owner-approval addendum.

### Stage 3 — Ground Terrain Expansion

- [ ] Gravel Base
- [ ] Mud Base
- [ ] Forest Floor
- [ ] Dry Grass

Each family requires its own brief, semantic role, source identity, metadata, checksums, previews, QA, owner decision, and canonical archive. Do not batch unrelated families into one TER.

**TER-014 Gravel Base status (re-audited 2026-12-18):** The exact source PNG SHA-256 `0d9b6a059c348f2fda9da419f548f3ced9594a20eb07d86b720ac6e2b951800d` **is owner-approved** under the 2026-12-11 addendum. This closes the exact-source owner-decision gate; it does not close advanced QA reproducibility, provenance, Vendrith World rights/legal review, or runtime integration. Current extracted payload and synchronized v6 candidate archive are verified; prior snapshots remain preserved. Overall status remains `PRODUCTION CANDIDATE — RELEASE HOLD`.

**TER-015 Mud Base status (updated 2026-12-18):** Owner approved alternate variant v3, exact PNG SHA-256 `80881df8ee403a28921c379038ca09181ec9c3919e17d51a4548bc11634ae2f3`; approval evidence is `TER-015/variants/v3/OWNER-APPROVAL-ADDENDUM-2026-12-18.md`. v2 remains preserved and v4 remains experimental. v3 visual review and direct material comparison against TER-002/012/014 are documented; repetition/seamless QA remains conditional. Rights/provenance clearance and runtime QA/integration remain open. The owner-approved status applies only to the exact v3 PNG hash, not release or runtime integration. The synchronized owner-approved v3 archive is preserved under `_source-archives/candidate-deliveries/`. Do not mark Mud Base runtime-complete until the remaining gates are closed.

### Stage 4 — Environmental Terrain Expansion

- [ ] Swamp Ground
- [ ] Volcanic Ground
- [ ] Cracked Earth
- [ ] Ice Ground

Confirm biome/gameplay need and distinguish Ice Ground from the existing TER-006 Snow Ground before production.

### Stage 5 — Transition Expansion

Prioritize transitions only after their source base families and neighbor semantics are approved.

- [ ] Grass ↔ Dirt
- [ ] Dirt ↔ Stone
- [ ] Snow ↔ Grass
- [ ] Mud ↔ Grass
- [ ] Stone ↔ Gravel

Each transition needs a documented edge/orientation contract, permitted neighbors, cardinal variants where required, adjacency tests, and multi-tile composition review.

### Stage 6 — Terrain QA and standardization

- [ ] Apply `docs/asset-production/ASSET-QA-ACCEPTANCE-CHECKLIST.md` to every new/revised asset.
- [ ] Verify native dimensions, PNG/RGBA mode, alpha, palette, pixel hygiene, and exact source hashes.
- [ ] Verify seamless tiling or the relevant edge/placement contract.
- [ ] Generate nearest-neighbor 3×3 and 5×5 previews.
- [ ] Record technical QA and visual QA separately.
- [ ] Record owner approval, provenance, and license status separately.
- [ ] Preserve immutable source and canonical ZIP; verify archive CRC and manifest.

### Stage 7 — Map Editor integration

Only assets that pass their applicable source, semantic, governance, and QA gates may enter integration planning.

- [ ] Define approved asset registry entries.
- [ ] Define an asset-backed terrain resolver.
- [ ] Confirm renderer logical scale and source-to-cell mapping.
- [ ] Implement terrain brush and asset-backed rendering.
- [ ] Run editor composition, adjacency, and regression tests.
- [ ] Record exact integrated asset revision and runtime QA.
- [ ] Obtain explicit owner authorization before any integration change.

This roadmap remains scoped to `Map-editor-vendrith`. Do not move or integrate its work into the existing `World-of-vendrith` repository. After the Map Editor work is completed, the owner intends to create a new `Vendrith World Building` repository to bring all Vendrith ecosystem components together. That future repository is a separate project and is not created or authorized by completion of this roadmap.

## Current verified baseline

- Administration cleanup A/B/C completed 2026-12-10; see the cleanup addendum in `REPOSITORY-RE-AUDIT-2026-12-10.md`.
- Current inventory: `ASSET-INVENTORY-TER-001-TER-015-CURRENT-2026-12-18.md`.
- Latest administrative re-audit: `TER-001-TER-015-ADMIN-AUDIT-2026-12-18.md`.
- Preview images are grouped under each TER folder's `previews/`; source PNGs remain at the TER folder root.

- TER folders: 15/15 present.
- Canonical internal custody TER ZIPs: 13/13 present for TER-001–TER-013. TER-014 and TER-015 have separate synchronized candidate-delivery ZIPs under `_source-archives/candidate-deliveries/`; they are not counted as canonical internal custody archives.
- ZIP CRC: 11/11 PASS.
- Canonical TER payload SHA-256 entries: 109/109 PASS across 12 manifests. Shared documentation/fixture manifests: 83/83 PASS; preserved legacy extraction manifests: 135/135 PASS. These latter groups are not additional canonical TER payloads.
- Runtime terrain directory: Grass source file only; current catalog/render path is not evidence of full asset-backed integration.
- Owner approval is recorded for TER-001–TER-014 and TER-015 v3 exact PNG hash `80881df8ee403a28921c379038ca09181ec9c3919e17d51a4548bc11634ae2f3`. This does not imply independent QA completion, rights clearance, license approval, or release. Vendrith World is the owner-designated license name; operative terms and full provenance evidence remain open. TER-012/013 independent technical QA is recorded; independent visual sign-off and rights/provenance remain open; development runtime integration is under RELEASE HOLD.

## Progress update protocol

After each production task, update this file in the same work session:
1. Check only the exact checklist items supported by evidence.
2. Add the evidence path, checksum, QA report, or decision record.
3. Update the stage status and next blocker.
4. Do not mark a whole stage complete while any required item in that stage remains unchecked.
