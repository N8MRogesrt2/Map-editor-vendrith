# APPROVAL_RECORD.md — TER-013

- **Asset Series ID:** `TER-013` — Grass ↔ Stone Transition
- **Canonical Candidate Path:** `docs/asset-candidates/Vendrith-Terrain/TER-013/`
- **Current Classification:** `OWNER APPROVED — TECHNICAL PASS WITH SOURCE-RIM QUALIFICATION; VISUAL / RIGHTS RELEASE GATES OPEN`
- **Owner Approval:** `OWNER APPROVED — 2026-12-11`
- **License Designation:** `Vendrith World`
- **License Status:** `OWNER TERMS RECORDED — RIGHTS AND LEGAL REVIEW REQUIRED`

---

## Gate Status

| Review Gate | Status | Notes |
|---|---|---|
| **Producer Technical Checks** | `PASS (Producer)` | Dimensions, opacity, 15-color palette lock, SHA-256 manifest, and 5×5 seam checks recorded. |
| **Independent Technical QA** | `PASS WITH SOURCE-RIM QUALIFICATION` | See `docs/qa/terrain/TER-013/TER-013-INDEPENDENT-QA-2026-12-11.md` and the prior follow-up addendum. |
| **Independent Visual QA** | `OPEN` | Independent visual inspection remains required. |
| **Legal & Provenance Clearance** | `PENDING RIGHTS / PROVENANCE REVIEW` | TER-001 license status is UNKNOWN; TER-012 rights/provenance review remains open; final Vendrith World terms are still a draft. |
| **Owner Decision** | `OWNER APPROVED` | `docs/asset-production/TER-012-TER-013-OWNER-APPROVAL-ADDENDUM-2026-12-11.md`. |
| **Runtime / Editor QA** | `DEVELOPMENT INTEGRATED — SMOKE QA PENDING` | Eight variants wired into `app/src/MapCanvas.tsx`; visual browser verification remains open. |

## QA qualification retained

The independent follow-up found zero terrain-class mismatches across the reconstructed 40 internal borders, but RGB-identical pairs were only 732 / 2,560. Do not describe this result as zero RGB pixel mismatches. The 162 source-coordinate differences at the 1 px contact rim and the remaining composition differences stay documented in the follow-up report.

## Conditions before canonical archival or runtime integration

1. Close the remaining independent visual and technical QA qualifications.
2. Resolve the rights/provenance chain, including TER-001's UNKNOWN license status and TER-012's pending clearance.
3. Complete renderer/editor QA and record explicit owner authorization for integration.
4. Canonical internal custody archive exists at `docs/asset-candidates/Vendrith-Terrain/_archives/TER-013.zip`; public/commercial release remains deferred until independent visual sign-off and rights/provenance gates close.

Owner approval is complete; it does not waive QA, rights/provenance, archival, or runtime gates.
