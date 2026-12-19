# Vendrith Licensing and Provenance Records

This directory contains the Vendrith World owner license draft, asset-specific license records, and internal governance policies.

## Current owner designation

- License name: **Vendrith World**.
- Core model: one canonical Vendrith World Core can be used to create multiple games.
- Commercial use: games made with the core may be sold and monetized.
- Ecosystem boundary: use of the licensed core and covered materials is limited to the Vendrith World ecosystem.
- Draft terms: VENDRITH-WORLD-LICENSE-DRAFT.md.
- License identity/status: VENDRITH-WORLD-LICENSE-IDENTITY.md.
- Administrative registers:
  - asset-register/TER-001-TER-011-VENDRITH-WORLD-REGISTER.md
  - asset-register/TER-012-TER-013-VENDRITH-WORLD-REGISTER.md
- Owner approval records:
  - docs/asset-production/TER-001-TER-011-OWNER-APPROVAL-ADDENDUM-2026-12-10.md
  - docs/asset-production/TER-012-TER-013-OWNER-APPROVAL-ADDENDUM-2026-12-11.md

## Governance policy

The approved VAL v1.0 documents define the internal review framework:
- VAL-v1.0/VAL-001_VENDRITH_ASSET_LICENSE_v1.0.md
- VAL-v1.0/VAL-002_VENDRITH_ASSET_PROVENANCE_STANDARD_v1.0.md
- VAL-v1.0/VAL-003_VENDRITH_ASSET_REGISTRY_v1.0.md
- VAL-v1.0/VAL-004_VENDRITH_THIRD_PARTY_ASSET_RULES_v1.0.md

## Current status

TER-001 through TER-013 are owner-approved. TER-012 and TER-013 were added by the 2026-12-11 owner addendum. The owner-designated license name is Vendrith World.

The recorded owner terms describe one canonical core, multiple games, commercial game distribution within the Vendrith World ecosystem, and no standalone redistribution of the core/source asset packs without separate written permission.

The Vendrith World terms remain a draft and are not marked LICENSE_APPROVED. Rights/provenance review for the core and assets, third-party/platform terms and reference inputs, and final legal details remain outstanding. Owner approval does not replace those reviews or package QA.

Owner approval, package QA, renderer/runtime QA, license-rights review, and actual runtime integration remain separate statuses.

## Core implementation alignment

- `../architecture/VENDRITH-WORLD-CORE-AND-MAP-EDITOR-BOUNDARY-2026-12-10.md` records the repository evidence and current boundary.
- The Map Editor's `editor/core/` is editor infrastructure, not verified Vendrith World game-engine core.
- This repository remains the active workspace for Map Editor, Vendrith Terrain, and current Vendrith World licensing/governance records. Do not move this work into the existing `World-of-vendrith` repository. After the Map Editor work is completed, the owner intends to create a separate `Vendrith World Building` repository to bring the ecosystem components together. Until then, keep all current records and assets here.

## Consolidated rights/provenance audit — 2026-12-12

The consolidated audit for TER-001 through TER-014 is recorded at:
`asset-register/RIGHTS-PROVENANCE-CLEARANCE-AUDIT-TER-001-TER-014-2026-12-12.md`.

The audit confirms that VAL v1.0 is an approved internal governance framework and owner approvals/designations are recorded, but **no TER asset is marked LICENSE_APPROVED or commercially cleared**. The most material unresolved dependency is TER-001's UNKNOWN license and unlocated source-reference binaries; TER-004 and TER-013 depend on TER-001. TER-002–TER-011 otherwise rely primarily on the aggregate E1 owner statement, while TER-012–TER-014 have incomplete asset-specific production/source-chain evidence. The Vendrith World license remains a draft pending legal review.

Original Gemini transcripts are not treated as a mandatory evidence category. Missing historical prompts or session exports must not be fabricated. The current disposition is **DOCUMENTARY RIGHTS/PROVENANCE AUDIT COMPLETE — MATERIAL RIGHTS CLEARANCE OPEN — RELEASE HOLD**.
