# Core Evidence Audit — TER-001 to TER-014

- Audit date: 2026-12-12
- Repository/workspace: `rakarakaa775/Map-editor-vendrith` (Codespaces workspace)
- Scope: five required evidence categories only.
- Explicit exclusion: original Gemini transcripts are not a required category and are not a release/use prerequisite.
- Change policy: source PNGs, historical QA reports, original archives, approval records, and runtime files are preserved. This report is an index/status reconciliation, not a replacement for underlying evidence.

## 1. Required evidence categories

1. **Source asset:** native PNG payload(s) exist in the TER folder.
2. **Identity and integrity:** metadata and/or SHA-256 manifest exists; repository PNG hashes were recalculated during this audit for the root-level payloads.
3. **Provenance and rights record:** owner declaration, asset lineage, license designation, and unresolved third-party/platform rights are recorded. A project license name is not equivalent to completed legal clearance.
4. **Technical QA:** technical checks/reports are present, with qualifications retained.
5. **Visual QA and owner decision:** visual inspection evidence and a separate owner approval record exist. Owner approval does not substitute for visual QA.

Status terms:
- **PRESENT:** a relevant record/payload exists.
- **PARTIAL / OPEN:** a record exists but a required sub-question, independent review, or rights gate remains unresolved.
- **NOT FOUND:** no evidence was located in the inspected workspace records.

## 2. Per-asset evidence matrix

| Asset | 1. Source PNG | 2. Identity / SHA-256 | 3. Provenance / rights | 4. Technical QA | 5. Visual QA + owner decision |
|---|---|---|---|---|---|
| TER-001 | PRESENT — `grass_base.png` | PRESENT — metadata, SHA256SUMS; current source hash recalculated | PARTIAL — aggregate E1 owner statement for TER-001–011; exact session/reference rights unresolved; original metadata still says license UNKNOWN | PRESENT — seam diagnostic and max-delta investigation; retain periodicity/visual caveat | PARTIAL — visual/seam investigations present; owner approval in 2026-12-10 addendum |
| TER-002 | PRESENT — `dirt_base_v2.png` | PRESENT — metadata and SHA256SUMS | PARTIAL — aggregate E1 owner statement; individual source/session lineage not present | PRESENT — seam diagnostic and technical metadata | PRESENT — visual QA report; owner approval in 2026-12-10 addendum |
| TER-003 | PRESENT — four V4 PNG variants | PRESENT — metadata and SHA256SUMS | PARTIAL — aggregate E1 owner statement; individual source/session lineage not present | PRESENT — seam diagnostic and variant metadata | PRESENT — visual QA report; owner approval in 2026-12-10 addendum; renderer composition remains separate |
| TER-004 | PRESENT — four PNG variants | PRESENT — metadata, SHA256SUMS, archive reconciliation | PARTIAL — aggregate E1 owner statement; documented TER-001 grass-reference relationship, but complete source-rights chain remains open | PRESENT — pixel provenance, seam and archive-integrity records | PRESENT — visual QA and arrangement audit; owner approval in 2026-12-10 addendum; adjacency caveat retained |
| TER-005 | PRESENT — four PNG variants | PRESENT — metadata and SHA256SUMS | PARTIAL — aggregate E1 owner statement; individual source/session lineage not present | PRESENT — seam diagnostic and metadata | PRESENT — visual QA; owner approval in 2026-12-10 addendum |
| TER-006 | PRESENT — four PNG variants | PRESENT — metadata and SHA256SUMS | PARTIAL — aggregate E1 owner statement; individual source/session lineage not present | PRESENT — seam diagnostic and metadata | PRESENT — visual QA; owner approval in 2026-12-10 addendum |
| TER-007 | PRESENT — four PNG variants | PRESENT — metadata and SHA256SUMS | PARTIAL — aggregate E1 owner statement; individual source/session lineage not present | PRESENT — seam diagnostic and metadata | PRESENT — visual QA; owner approval in 2026-12-10 addendum |
| TER-008 | PRESENT — sand base PNG | PRESENT — metadata and SHA256 manifest; source hash recalculated | PARTIAL — aggregate E1 owner statement; rights clearance not established | PRESENT — seam-QA report with measured boundary data | PARTIAL — package QA evidence and owner approval exist; README had stale pending-owner wording and is corrected by this audit update; runtime behavior untested |
| TER-009 | PRESENT — shallow and deep water PNGs | PRESENT — per-variant metadata, SHA256 manifest; source hashes recalculated | PARTIAL — aggregate E1 owner statement; rights clearance not established | PRESENT — production report and per-variant seam QA; independent closure recorded as 8/8 PASS | PRESENT — per-variant QA/previews and owner approval in 2026-12-10 addendum |
| TER-010 | PRESENT — four cardinal PNG variants | PRESENT — SHA256 manifest; source hashes recalculated | PARTIAL — aggregate E1 owner statement; exact per-asset session lineage and rights clearance remain open | PRESENT — geometry/orientation specification and technical QA report | PRESENT — visual inspection report and owner approval in 2026-12-10 addendum; no new QA rerun claimed here |
| TER-011 | PRESENT — four cardinal PNG variants | PRESENT — SHA256 manifest; source hashes recalculated | PARTIAL — aggregate E1 owner statement; exact per-asset session lineage and rights clearance remain open | PRESENT — source verification, correction, archive integrity, geometry and technical QA reports | PRESENT — visual inspection report and owner approval in 2026-12-10 addendum; supplied independent QA result retained |
| TER-012 | PRESENT — root rev3 PNG plus separate rev4 candidate PNG | PRESENT — root metadata/manifest; rev4 hash separately recorded in supplemental approval addendum | PARTIAL — structured provenance record exists; exact creator/session/reference evidence and legal rights clearance remain open | PARTIAL — rev3 independent technical QA PASS WITH SEAM REVIEW NOTE; do not silently apply that result to rev4 without revision-matched QA | OPEN — independent visual QA remains open in the recorded report; owner approval covers rev3 and exact rev4 hash. Rev4 is in a separate subfolder; canonical root archive still identifies rev3 |
| TER-013 | PRESENT — root v1 variants plus separate rev2 compatibility variants | PRESENT — root metadata/manifest; rev2 package hash recorded in supplemental approval addendum | PARTIAL — structured provenance record exists; creator/session/reference evidence and upstream TER-001/012 rights clearance remain open | PARTIAL — independent technical QA PASS WITH SOURCE-RIM QUALIFICATION; preserve the distinction between v1 and rev2 evidence | OPEN — independent visual QA remains open; owner approval covers v1 and exact rev2 compatibility package. Rev2 is in a separate subfolder; canonical root archive still identifies the earlier package |
| TER-014 | PRESENT — gravel base PNG and previews | PRESENT — metadata, manifest; exact source hash recalculated and matches owner addendum | PARTIAL — provenance index, owner-supplied evidence and two supplied conversation-status files exist; those files state original prompt/response bodies were not recovered; legal clearance remains pending | PARTIAL — technical report and archive integrity evidence present; advanced statistical metrics remain production-reported and not independently reproducible without source script | PRESENT WITH LIMITATION — visual QA report records PASS for listed criteria; owner approval applies only to exact source SHA-256 `0d9b6a059c348f2fda9da419f548f3ced9594a20eb07d86b720ac6e2b951800d`; advanced metrics remain unverified |

## 3. Integrity spot-check performed in this audit

SHA-256 was recalculated directly from every root-level native PNG found in TER-001 through TER-014. The resulting hashes are recorded in the audit execution output and match the known identity records for the following specifically cross-referenced source files:

- TER-001 `grass_base.png`: `97682afaae999f282d06047b590d0725accb484c3c9735827a58291a8f573a32`
- TER-008 `TER-008-sand-base.png`: `6780feaf34998acd5e039811955fe60cdfa380977f508c8ef4ad9190de44a9f3`
- TER-014 `TER-014-gravel-base.png`: `0d9b6a059c348f2fda9da419f548f3ced9594a20eb07d86b720ac6e2b951800d`

All root-level PNG file hashes were emitted by the audit command. This spot-check does not claim that every historical ZIP or every nested revision package was revalidated in this pass.

## 4. Owner approval register

- **TER-001–TER-011:** owner approval is recorded in `docs/asset-production/TER-001-TER-011-OWNER-APPROVAL-ADDENDUM-2026-12-10.md`.
- **TER-012–TER-013:** owner approval is recorded in `docs/asset-production/TER-012-TER-013-OWNER-APPROVAL-ADDENDUM-2026-12-11.md`, including the supplemental exact-revision approval for TER-012 rev4 and TER-013 rev2.
- **TER-014:** exact-revision owner approval is recorded in `TER-014/OWNER-APPROVAL-ADDENDUM-2026-12-11.md`.

Historical records are not rewritten. Where older README/metadata headers conflict with these dated addenda, the addenda govern the owner-decision dimension only.

## 5. Required follow-up (not silently treated as complete)

1. Complete rights/provenance review for every asset, including reference-image rights, applicable Gemini platform terms where relevant, third-party exclusions, and final operative Vendrith World license terms.
2. Perform independent visual QA for TER-012 and TER-013; retain the existing OPEN status until signed off.
3. Resolve revision-canonicalization for TER-012 rev4 and TER-013 rev2: their approved exact revisions are stored in nested revision folders while the root-level manifests/canonical custody archives still identify earlier revisions. Do not replace canonical files until a separately approved, hash-verified revision promotion is performed.
4. Keep TER-014 advanced statistical QA metrics marked as not independently reproduced unless the original source script is supplied and run.
5. Keep runtime/editor QA and game-engine integration separate from this five-category evidence audit. This audit does not authorize runtime copying, deployment, or changes to `World-of-vendrith`.

## 6. Final determination

The five evidence categories have identifiable records or payloads for TER-001 through TER-014, but **they are not all fully closed for every asset**. In particular, provenance/rights remain partial across the pack, TER-012/013 independent visual QA remains open, and TER-012/013 exact-revision promotion remains unresolved.

Original Gemini transcripts are excluded from the required evidence set. Their absence does not invalidate the presence of the source PNGs or the recorded technical/visual QA, but it limits session-level provenance detail.

No source PNG, historical report, archive, approval record, runtime asset, or game repository was modified by this audit. No commit, push, merge, deployment, branch switch, reset, or integration was performed.

## Audit addendum — independent visual QA completed for root revisions (2026-12-12)

This dated addendum supersedes the TER-012 and TER-013 root-revision visual-QA entries above; historical rows are retained for audit traceability.

- **TER-012 root rev3:** independent visual QA completed; **PASS WITH REPETITION / SEAM REVIEW NOTE**. Exact source hash verified as `7471a1a031db2c33840087a3b8e056befce825b577624ba312564614c0a7f226`. See `docs/qa/terrain/TER-012/TER-012-INDEPENDENT-VISUAL-QA-2026-12-12.md`.
- **TER-013 root eight-variant set:** independent visual QA completed; **PASS — ROOT CANDIDATE ONLY**. Cardinal joins, corner variants, and the displayed 5×5 island composition were visually inspected. See `docs/qa/terrain/TER-013/TER-013-INDEPENDENT-VISUAL-QA-2026-12-12.md`.

The independent visual-QA task is therefore closed for these two root revisions only. **TER-012 rev4 and TER-013 rev2 remain unreviewed visually**; no result is inherited across revisions. The earlier follow-up item about independent visual QA is partially closed, not globally closed.

All other limitations remain: rights/provenance are partial, TER-012 seam continuity carries a review note, TER-013 source-rim qualification remains, runtime/editor behavior is not cleared by these visual reports, and release/commercial clearance remains on hold. No canonical revision promotion, runtime integration, or Git operation was performed.

## Revision-matched visual QA addendum — 2026-12-12

The revision-specific visual QA gap identified above is now closed for the owner-approved revisions as well:

- **TER-012 rev4:** **PASS WITH DIRECTIONAL-GRAIN NOTE**. Exact source hash is recorded in the rev4 administration record. A 320×320 5×5 preview was generated and preserved at `docs/qa/terrain/TER-012/previews/TER-012-rev4-5x5-2026-12-12.png`. Report: `docs/qa/terrain/TER-012/TER-012-REV4-INDEPENDENT-VISUAL-QA-2026-12-12.md`.
- **TER-013 rev2:** **PASS** for the exact eight-variant compatibility derivative. All eight PNGs were inspected individually; a 320×320 reconstructed 5×5 ring preview was generated and preserved at `docs/qa/terrain/TER-013/previews/TER-013-rev2-ring-5x5-2026-12-12.png`. Report: `docs/qa/terrain/TER-013/TER-013-REV2-INDEPENDENT-VISUAL-QA-2026-12-12.md`.

TER-012 rev3 and TER-013 root v1 have their separate revision-matched visual reports above. Visual QA is now complete for the four reviewed revision targets (TER-012 rev3/rev4 and TER-013 root v1/rev2). This does **not** close browser/editor interaction QA, rights/provenance, or release clearance. No canonical promotion or runtime modification was performed in this pass.

## Rights/provenance audit cross-reference — 2026-12-12

The consolidated rights and provenance determination is now recorded in `docs/licensing/asset-register/RIGHTS-PROVENANCE-CLEARANCE-AUDIT-TER-001-TER-014-2026-12-12.md`. It identifies TER-001 reference-image rights as the critical upstream blocker, the aggregate E1-only evidence for TER-002–TER-011, incomplete creator/process evidence for TER-012 and TER-014, and parent-rights dependencies for TER-013. No license status was upgraded; all commercial-release holds remain.
