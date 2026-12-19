# Vendrith Terrain

Unified source repository for terrain packages TER-001 through TER-018. TER-014 through TER-018 have distinct candidate/approval/QA/release gates; folder presence does not imply production completion or release clearance.

## Governance and roadmap

- Production sequence and progress checklist: `docs/asset-production/VENDRITH-TERRAIN-PRODUCTION-ROADMAP.md`.
- TER-001–TER-011 audit closure: `docs/asset-production/TER-001-TER-011-AUDIT-CLOSURE-2026-12-10.md`.
- Current TER-001–TER-015 inventory: `docs/asset-production/ASSET-INVENTORY-TER-001-TER-015-CURRENT-2026-12-18.md`.
- Latest administrative re-audit: `docs/asset-production/TER-001-TER-015-ADMIN-AUDIT-2026-12-18.md`.
- TER-012–TER-013 owner approval: `docs/asset-production/TER-012-TER-013-OWNER-APPROVAL-ADDENDUM-2026-12-11.md`.
- Original repository organization audit (historical, 2026-12-10; current addendum appended): `ASSET-REPOSITORY-AUDIT.md`.
- Latest consolidated audit TER-001–TER-018 (2026-12-19): `_documentation/CONSOLIDATED-AUDIT-TER-001-TER-018-2026-12-19.md`.

The production roadmap is the canonical sequence. Update its checkboxes only when the corresponding evidence is present.

## Structure

- `TER-001/` through `TER-013/`: existing individual source payloads and per-package README files where available.
- `TER-014/`: extracted Gravel Base candidate package; release hold.
- `TER-015/`: Mud Base package; v3 is owner-approved for its exact hash, with conditional seamless/repetition QA, no renderer integration, and rights/release gates still open.
- `TER-016/`: Forest Floor candidate; independent QA and owner approval remain pending.
- `TER-017/`: Dry Grass rev6 exact-hash owner-approved candidate; compatibility/context and rights gates remain open.
- `TER-018/`: Swamp Ground production brief only; no master PNG or delivery package yet.
- `_documentation/TER-014/production-preparation/`: preserved pre-production briefs, prompts, and initial records.
- `_archives/`: canonical custody ZIPs for TER-001 through TER-013, with approval/release status tracked separately.
- `_source-archives/candidate-deliveries/`: byte-preserved candidate deliveries and synchronized snapshots; latest TER-014 is v6 and latest normalized TER-015 is v2.
- `_source-archives/`: byte-preserved original/consolidated archives and legacy snapshots for provenance. TER-012 and TER-013 source delivery ZIPs remain under `_source-archives/candidate-deliveries/`.
- `_documentation/TER-001-TER-007/`: shared specifications, audits, manifests, fixtures, and supporting records for TER-001..007.

## Classification and license

Owner approval is recorded for TER-001–TER-014, including the exact TER-014 PNG SHA-256. TER-015 v3 is owner-approved for exact PNG SHA-256 `80881df8ee403a28921c379038ca09181ec9c3919e17d51a4548bc11634ae2f3`; v2 and v4 remain preserved variants. Owner approval does not clear licensing, provenance, QA, or runtime gates. The owner-designated license name is Vendrith World. Its terms remain a draft pending rights/provenance and legal review. Independent QA, renderer QA, and runtime integration remain separate statuses. Presence here does not mean runtime integration. Runtime assets remain under `assets/terrain/`.

Latest integrity count correction: `docs/asset-production/TER-001-TER-011-INTEGRITY-RECHECK-CORRECTION-2026-12-10.md`.

## Historical TER-012 / TER-013 status snapshot (superseded)

The earlier statements that TER-012 independent QA was wholly pending, that no canonical internal archives existed, and that neither package was runtime-integrated are superseded by the dated independent QA reports, canonical custody archives, and runtime integration record listed below. Historical reports and the package `RELEASE_STATUS.md` files remain preserved as custody-time evidence; use the current repository index and dated QA addenda in the next section for present status.


## Current TER-012 / TER-013 release and runtime status (2026-12-11)

- TER-012: owner approved; independent technical PASS WITH SEAM REVIEW NOTE; independent visual QA NEEDS REVISION due recurring 3×3/5×5 motif; rights/provenance INCOMPLETE; internal custody ZIP present; development runtime integrated; browser QA open; RELEASE HOLD.
- TER-013: owner approved; independent technical PASS WITH SOURCE-RIM QUALIFICATION; transition-art visual review PASS WITH PARENT-ASSET QUALIFICATION; full visual sign-off remains open pending TER-012 revision; rights/provenance INCOMPLETE (including TER-001 parent dependency); internal custody ZIP present; development runtime integrated; browser QA open; RELEASE HOLD.
- Independent technical reports: `docs/qa/terrain/TER-012/TER-012-INDEPENDENT-QA-2026-12-11.md` and `docs/qa/terrain/TER-013/TER-013-INDEPENDENT-QA-2026-12-11.md`.
- Independent visual QA: `docs/qa/terrain/TER-012-TER-013-INDEPENDENT-VISUAL-QA-2026-12-11.md`.
- Runtime build/HTTP smoke: `docs/qa/terrain/TER-012-TER-013-RUNTIME-SMOKE-2026-12-11.md`.
- Rights/provenance review: `docs/licensing/asset-register/TER-012-TER-013-PROVENANCE-REVIEW-2026-12-11.md`.
- Canonical internal custody archives are maintained under `_archives/TER-012.zip` and `_archives/TER-013.zip`; both remain **RELEASE HOLD** pending visual and rights/provenance closure. Package status files are preserved as original custody snapshots.
- Runtime copies are under `assets/terrain/stone/` and `assets/terrain/transitions/grass-stone/` for local development only. They are not commercially cleared.


## TER-014 and TER-015 current package status (2026-12-18)

- TER-014 owner approval is recorded for exact PNG SHA-256 `0d9b6a059c348f2fda9da419f548f3ced9594a20eb07d86b720ac6e2b951800d`. Overall status remains `PRODUCTION CANDIDATE — RELEASE HOLD`; provenance/legal clearance and advanced QA reproducibility remain open. The current folder now has a synchronized v6 archive; v2–v5 and earlier snapshots are preserved.

## TER-015 Mud Base candidate — historical package update (2026-12-18)

- Extracted the 16-file documentation-revision package into `TER-015/`; all extracted bytes matched their ZIP entries.
- The v2 source PNG remains preserved (SHA-256 `bd3f44aa38a255f5c46dfce51ae34714eeafb109970a75b5b5db341007ef908e`). Owner-selected v3 is approved for exact SHA-256 `80881df8ee403a28921c379038ca09181ec9c3919e17d51a4548bc11634ae2f3`; see its approval addendum. Repetition/seamless QA, rights/provenance clearance, and runtime integration remain open.
- Visual QA is explicitly CONDITIONAL PASS because the 3×3 review identifies recognizable repetition. Cross-asset screening was completed on 2026-12-19; mud renderer integration remains NOT SUPPORTED / NOT INTEGRATED.
- Original received ZIP and normalized synchronized v2 candidate ZIP are preserved under `_source-archives/candidate-deliveries/`.
- The 2026-12-19 exact-hash status reconciliation supersedes the older pending-owner summary: v3 is owner-approved, but remains RELEASE HOLD. License/provenance clearance is not established.


## Current consolidated audit pointer (2026-12-19)

Use `_documentation/CONSOLIDATED-AUDIT-TER-001-TER-018-2026-12-19.md` as the current consolidated inventory and status audit. This root README and `ASSET-REPOSITORY-AUDIT.md` retain historical organization notes; dated addenda clarify later state without rewriting historical QA or custody records.

- TER-015 current status: `TER-015/documentation/RELEASE-STATUS.md` and `TER-015/documentation/STATUS-RECONCILIATION-2026-12-19.md`.
- TER-017 current status: `TER-017/documentation/RELEASE-STATUS.md` and `TER-017/documentation/STATUS-RECONCILIATION-2026-12-19.md`.
- Owner approval applies only to the exact hashes in their approval records. License/rights clearance and runtime integration remain separate gates.
