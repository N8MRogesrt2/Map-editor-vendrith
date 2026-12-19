# Vendrith Map Editor

A dedicated workspace for the Vendrith Map Editor and its approved, project-produced map assets. This repository is the supporting map-authoring tool; it is not the canonical Vendrith World game-engine core.

- Current TER-001–TER-011 inventory: `docs/asset-production/ASSET-INVENTORY-TER-001-TER-011-CURRENT-2026-12-10.md`
- TER-012–TER-013 addendum: `docs/asset-production/ASSET-INVENTORY-TER-001-TER-013-ADDENDUM-2026-12-11.md`

## Current scope

- Develop and validate the Map Editor and its map-document/editor-state services.
- Maintain source custody, technical records, and governance for Vendrith-produced terrain assets.
- Keep candidate/source packages separate from runtime asset files. Owner approval, technical QA, independent QA, provenance, license clearance, renderer QA, and runtime integration are distinct gates.
- Treat World-of-vendrith game-core work as a separate workstream. No game-core integration is implied by this repository.

## Repository layout

- `app/` — React/Vite Map Editor application and canvas UI.
- `editor/core/` — framework-neutral editor-state, history, recovery, persistence, snapshot, object, and terrain-feature services.
- `editor/tests/` — Node.js regression tests for editor services.
- `assets/terrain/` — runtime asset directory. TER-001 grass, TER-012 stone, TER-013 grass↔stone transitions, and TER-015 Mud Base v3 are present as local development integrations under RELEASE HOLD.
- `docs/asset-candidates/Vendrith-Terrain/` — canonical source custody for TER-001 through TER-011, with one payload folder per TER.
- `docs/asset-candidates/Vendrith-Terrain/_archives/` — one internal custody ZIP per TER (`TER-001.zip` through `TER-013.zip`). TER-012/013 archives are CRC-validated but remain RELEASE HOLD; do not combine into a final collection archive while terrain production is ongoing.
- `docs/asset-candidates/Vendrith-Terrain/_source-archives/` — preserved original/consolidated source archives and legacy snapshots; provenance/backups, not canonical per-TER delivery archives.
- `docs/asset-candidates/Vendrith-Terrain/_documentation/` — shared historical specifications, audits, manifests, and fixtures for TER-001–TER-007.
- `docs/asset-production/` — production inventory, roadmap, QA checklist, and dated audit/owner-decision records.
- `docs/asset-register/` and `docs/licensing/` — asset register, Vendrith World license draft/identity, provenance, and internal governance records.
- `docs/qa/` — technical and renderer-composition QA evidence.
- `docs/standards/` — asset and terrain standards.
- `map-data/` — map-data documentation and future schemas.
- `tools/validation/` — validation tooling documentation.

## Terrain status

- TER-001 through TER-011 have individual source payload folders and individual canonical ZIP archives under `docs/asset-candidates/Vendrith-Terrain/`.
- The owner has approved TER-001 through TER-011 as recorded in `docs/asset-production/TER-001-TER-011-OWNER-APPROVAL-ADDENDUM-2026-12-10.md`.
- The repository inventory and package-integrity audit for TER-001–TER-011 is closed. The latest read-only recheck confirms 11/11 ZIP CRC checks and 109/109 recursively located TER-manifest SHA-256 entries pass; see `docs/asset-production/TER-001-TER-011-INTEGRITY-RECHECK-CORRECTION-2026-12-10.md` and `docs/asset-production/REPOSITORY-RE-AUDIT-2026-12-10.md` for the scoped counts and remaining administrative findings.
- Owner approval does not mean all independent QA, provenance, license clearance, renderer QA, or runtime integration gates are complete. Consult `docs/asset-production/TER-001-TER-011-AUDIT-CLOSURE-2026-12-10.md` and `docs/asset-production/VENDRITH-TERRAIN-PRODUCTION-ROADMAP.md` for authoritative current status.
- Terrain production is still ongoing. Keep each new or existing TER independently versioned, reviewed, and archived. Do not create a combined TER-001–TER-011 collection package until explicitly requested after the remaining production work is complete.
- TER-012 and TER-013 now have byte-identical development runtime copies under `assets/terrain/stone/` and `assets/terrain/transitions/grass-stone/`. They remain RELEASE HOLD pending visual QA and rights/provenance closure.
- TER-015 Mud Base v3 has a byte-identical development runtime copy at `assets/terrain/mud/mud_base.png`; the Mud brush is available in the editor. It remains RELEASE HOLD pending remaining QA and rights/provenance closure.

## TER-012 / TER-013 current release gates

- Independent technical QA: TER-012 pass with seam review; TER-013 pass with source-rim qualification.
- Independent visual sign-off: OPEN for both.
- Rights/provenance: INCOMPLETE for both; TER-001 parent license is UNKNOWN.
- Canonical internal ZIPs: created and CRC-validated; public/commercial release remains HOLD.
- Runtime: development-only integration in the Map Editor; not commercial-release clearance.
- Detailed reports: `docs/qa/terrain/TER-012/`, `docs/qa/terrain/TER-013/`, and `docs/licensing/asset-register/TER-012-TER-013-PROVENANCE-REVIEW-2026-12-11.md`.

## Vendrith World license status

The owner has designated **Vendrith World** as the license name and recorded the project model: one canonical Vendrith World Core may support multiple distinct games, and those games may be sold/monetized within the Vendrith World ecosystem. The current terms are a draft, not final legal clearance. Rights/provenance, AI platform terms, third-party materials, licensor identity, governing law, and final legal review remain open. See `docs/licensing/`.

## Validation

- `npm run build` — TypeScript project build and Vite production build.
- `npm run test:core` — Node.js core regression tests.

## Change control

Preserve existing source binaries and worktree changes. Do not rewrite original PNGs or historical QA reports to change status; add dated evidence records instead. No commit, push, merge, deployment, branch switch, reset, or changes to World-of-vendrith are implied by repository administration or terrain production.
