# TER-014 — Rights and Provenance Review

- **Review date:** 2026-12-11
- **Asset:** TER-014 Gravel Base Terrain, `TER-014-gravel-base.png`
- **Source package:** `docs/asset-candidates/Vendrith-Terrain/TER-014/`
- **Policy basis:** VAL-001, VAL-002, VAL-004 v1.0 (repository policy references)
- **Disposition:** **PRODUCTION CANDIDATE — PROVENANCE INCOMPLETE — LICENSE PENDING REVIEW — RELEASE HOLD**

## 1. Evidence categories

This review separates verified binary facts, package/production statements, owner decisions, and missing evidence. A checksum establishes file identity, not authorship or rights.

## 2. Exact asset identity

| Required field | Evidence | Review result |
|---|---|---|
| Asset/version | `TER-014-gravel-base.png`; SHA-256 `0d9b6a059c348f2fda9da419f548f3ced9594a20eb07d86b720ac6e2b951800d` | VERIFIED identity |
| Technical format | 64×64 PNG, RGBA, fully opaque, 8 discrete colors; verified from extracted source | VERIFIED technical facts |
| Delivery archive | `TER-014-gravel-base-deliverables-corrected.zip` (historical snapshot); SHA-256 `c0e9fd8e9c3d75bf4da68783a5cb7ec0509f92cef3667927e6cd6bb08514314b`; current synchronized snapshot `TER-014-gravel-base-deliverables-synchronized-v3.zip` | Both archive identities and CRC verified |
| Owner approval scope | Exact-revision owner addendum dated 2026-12-11 approves this PNG SHA-256 | OWNER APPROVED for exact hash |

## 3. Creator and production lineage

| Required field | Evidence currently available | Review result |
|---|---|---|
| Creator / contributor | Package does not identify a natural-person creator or complete contributor chain | NOT ESTABLISHED |
| Production method | `PRODUCTION-HISTORY.md` and `LICENSE-AND-PROVENANCE-RECORD.md` report deterministic procedural synthesis using Python 3, NumPy, Pillow, toroidal packing, seed 409 | PRODUCTION-REPORTED |
| Production source code | Generator/source script is not included in the 14-file candidate package | NOT PROVIDED |
| AI tool / exact session | Package reports Gemini-assisted execution, but no direct session export, generation receipt, or platform event record is included | OWNER/PRODUCTION STATEMENT ONLY; DIRECT SESSION EVIDENCE NOT PROVIDED |
| Exact prompt-to-output mapping | Preparation prompts are preserved under `docs/asset-candidates/Vendrith-Terrain/_documentation/TER-014/production-preparation/`; no direct session evidence links a specific prompt execution to the delivered PNG | INCOMPLETE |
| External inputs / references | Production record states no third-party copyrighted assets, photobashing, or external texture scraping were used | PRODUCTION-REPORTED; INPUT INVENTORY / EXECUTION LOG NOT PROVIDED |
| Human contribution | No detailed record of human-authored code, selection, edits, or post-processing beyond the owner/project preparation record | NOT FULLY DOCUMENTED |
| Applicable AI/platform terms | Exact Gemini product/model, account/product terms applicable on production date, and workflow context are not linked | NOT ESTABLISHED |

## 4. License identity and rights

The repository records **Vendrith World** as the owner-designated license identity. The operative `VENDRITH-WORLD-LICENSE-DRAFT.md` remains `OWNER TERMS RECORDED — RIGHTS AND LEGAL REVIEW REQUIRED`; it is not marked `LICENSE_APPROVED`. The TER-014 package itself explicitly says no formal license or legal clearance has been granted.

TER-014 is explicitly designated by the owner under the Vendrith World license identity by addendum dated 2026-12-11, for the exact PNG SHA-256 recorded in this review. This is an owner designation, not a statement that the asset is rights-cleared. It does not by itself establish the creator chain, AI/platform terms, third-party input rights, or legal clearance.

## 5. Current classification

| Dimension | Status |
|---|---|
| Binary identity | VERIFIED |
| Production method | PRODUCTION-REPORTED |
| Creator/contributor chain | INCOMPLETE |
| Exact Gemini session and applicable terms | NOT PROVIDED / NOT ESTABLISHED |
| Source inputs and third-party rights | PRODUCTION-REPORTED; NOT INDEPENDENTLY ESTABLISHED |
| Owner approval of exact PNG revision | APPROVED — exact SHA-256; see OWNER-APPROVAL-ADDENDUM-2026-12-11.md |
| Vendrith World designation for TER-014 | OWNER DESIGNATION RECORDED — exact PNG revision; rights/legal clearance still pending |
| Formal license/legal clearance | PENDING |
| Release | HOLD |

## 6. Evidence required to close review

1. Owner approval and Vendrith World designation are recorded in OWNER-APPROVAL-ADDENDUM-2026-12-11.md; no further owner decision is pending for this exact hash.
2. Where available, the actual generator script or reproducible source artifact, exact prompt used, Gemini model/product and production-session evidence, and a concise record of human contributions. If unavailable, record that limitation rather than reconstructing evidence.
3. Confirmation of the source-input inventory and whether any third-party references, datasets, libraries, or externally sourced materials influenced the output. Python, NumPy, and Pillow dependencies must be distinguished from asset inputs; their software licenses do not automatically determine rights in the generated image.
4. Review against applicable Gemini terms for the actual product/account/workflow and production date. Do not infer terms from a generic product description.
5. Final review under the Vendrith World license draft and VAL policies before marking any rights or legal clearance as complete.

## 7. Review method and limitations

This is a repository-evidence review, not legal advice or a legal opinion. The package and its extracted files were inspected; no external legal conclusion is represented as evidence. The review does not assert that the asset is unowned, uncopyrightable, exclusively owned, or commercially cleared. No TER-014 PNG bytes were modified.


## 8. Gemini Apps public-terms review addendum

The owner confirmed that production used Gemini Apps (`gemini.google.com` / Gemini mobile app). The public-document review and its limitations are recorded in `TER-014-GEMINI-APPS-TERMS-REVIEW-2026-12-11.md`. The Google Terms' non-ownership statement is not treated as an affirmative grant of exclusive rights or legal clearance. The owner-provided Gmail account is treated as a personal-account working classification (not independently authenticated); exact account country/terms, session/model evidence, prompt-to-output mapping, source inputs, and human contribution evidence remain pending.


## 9. Owner clarification: Gemini account category

On 2026-12-11, the owner identified `rakamahandika123@gmail.com` as the primary Google account used for Gemini Apps production. For this review, the `gmail.com` address is treated as a personal Google Account, subject to the caveat that the account configuration and Google-assigned country version have not been independently inspected. See `TER-014-GEMINI-APPS-TERMS-REVIEW-2026-12-11.md` for the platform-terms assessment. This resolves the previously open personal-vs-Workspace question for the working record only; it does not close provenance, source-input, prompt/session, human-contribution, or license review.


## Owner-submitted chat record

The owner-submitted production and audit report from the ChatGPT conversation dated 2026-12-11 is preserved at `docs/asset-candidates/Vendrith-Terrain/TER-014/OWNER-SUBMITTED-CHAT-EVIDENCE-2026-12-11.md`. It is classified as an owner-submitted chat report, not as the original Gemini Apps session export or independent authentication of the production claims.


## 10. Evidence reconciliation and synchronized package update — 2026-12-11

The repository was re-inspected against the owner-submitted chat report and the available package snapshots. This addendum clarifies the evidentiary classification and supersedes any stronger reading of production statements in earlier package notes:

- The reported Python 3 / NumPy / Pillow method and seed 409 remain **PRODUCTION-REPORTED**. The original generator/source script and execution log were not located in the repository or either owner-supplied ZIP inspected for this audit.
- Gemini Apps is the production surface identified by the owner. The repository contains the owner's written chat-evidence report, but not the original Gemini conversation export, a platform generation receipt, or independently authenticated prompt-to-output mapping.
- The statement that no third-party image/reference inputs were used remains **OWNER/PRODUCTION-REPORTED**, not independently established by an input inventory or execution log.
- The three PNG files in the TER-014 folder still match the approved identity records. The main PNG SHA-256 remains 0d9b6a059c348f2fda9da419f548f3ced9594a20eb07d86b720ac6e2b951800d; preview hashes remain 48586bc5815da1c89a4bcc8494f3a58fcff19cd435383ea7d1978f382acb6be8 and 990b7b2b42e99d3a41d5a54bc107806c92ff089da9b98c1ae4066d9910b9ca87.
- LICENSE-AND-PROVENANCE-RECORD.md was revised to distinguish owner-reported claims from independently verified binary facts. README.md, MANIFEST.md, and SHA256SUMS.txt were synchronized with the actual 15-file package.
- A new archive snapshot, TER-014-gravel-base-deliverables-synchronized-v5.zip, was created. It contains 15 entries; CRC and byte-for-byte comparison against the current package folder passed. SHA-256: 92eb5c8b065ee84172c0ee611e6178b6d6b8d7cf996c6fa565b0307deba26d26 (73,683 bytes). Earlier ZIP snapshots were not overwritten or deleted.

This reconciliation is documentation and packaging only. It did not alter the three PNG files, owner approval scope, runtime integration, or any other TER asset. Missing provenance evidence and formal license/legal clearance remain pending. **Overall disposition remains PRODUCTION CANDIDATE — RELEASE HOLD.**

## Public Gemini documentation recheck — 2026-12-12

The public Gemini Apps terms research was rechecked and updated in `TER-014-GEMINI-APPS-TERMS-REVIEW-2026-12-11.md`. Current public Google Terms and Gemini image-generation guidance do not establish the exact TER-014 model/session, actual prompt, uploaded inputs, or human contribution chain. Google's non-ownership statement for original generated content is not treated as an exclusive-rights grant or legal clearance. All prior evidence gaps and RELEASE HOLD remain unchanged.
