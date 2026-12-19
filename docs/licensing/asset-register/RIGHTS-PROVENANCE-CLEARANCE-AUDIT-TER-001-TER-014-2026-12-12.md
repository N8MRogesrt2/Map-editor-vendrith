# Rights and Provenance Clearance Audit — TER-001 to TER-014

- Audit date: 2026-12-12
- Repository: `rakarakaa775/Map-editor-vendrith`
- Policy basis: approved internal VAL v1.0 (VAL-001 through VAL-004)
- Scope: source provenance, contributor attribution, parent/reference inputs, AI-platform terms, owner designation, and readiness for intended Vendrith World commercial game use.
- Explicit exclusion: original Gemini transcripts are **not** a mandatory evidence category for this audit. Their absence is not, by itself, a rejection or a blocker. Available source evidence must not be fabricated or reconstructed.
- Disposition: **RIGHTS / PROVENANCE NOT CLEARED — RELEASE HOLD FOR ALL ASSETS**

## 1. Executive determination

The repository contains an approved internal asset-governance framework (VAL v1.0), owner decisions for TER-001 through TER-014, asset-specific records of varying depth, and verified binary identities. It does **not** currently contain enough evidence to establish that the project owner has an unbroken, enforceable chain of rights for every source and derivative asset, or that the draft Vendrith World license is ready to operate as a final legal instrument.

The main blockers are:

1. **TER-001 / VMA-GRASS-003:** its metadata still records `LICENSE: UNKNOWN`. The handover archive and PNG identity are verified, but the named reference-image binaries and direct source/creation chain have not been located or rights-cleared. This is the critical upstream dependency for TER-004 and TER-013.
2. **TER-002–TER-011:** the owner’s aggregate statement that these were created with Gemini assistance is recorded as E1 evidence. It does not identify per-asset creators/contributors, exact inputs/references, model/feature, production dates, human modifications, or the applicable platform terms for each workflow. TER-004 has a documented TER-001 grass-reference lineage and therefore inherits that open parent-rights question.
3. **TER-012:** procedural-generation history and exact revision hashes are recorded, but creator/contributor attribution and original generation artifacts are incomplete. The “no external image/texture source” statement is a production-record claim, not independently corroborated source-input evidence.
4. **TER-013:** it is a derivative/composite of TER-001 and TER-012. Its owner-approved v1 and rev2 revisions do not cure either parent's unresolved rights. Rev2 is an exact approved compatibility derivative, not a new independently cleared source.
5. **TER-014:** exact PNG identity and owner approval are recorded; Gemini Apps is the owner-identified production surface. The source generator, exact model/feature/session, prompt-to-output mapping, input inventory, and complete human-contribution chain remain unverified.
6. **Vendrith World License:** owner terms are recorded in a draft, but formal licensor identity/contact, governing law, jurisdiction, notice/cure/termination clauses, and legal review remain open.

**No asset is marked LICENSE_APPROVED or commercially cleared by this audit.** Owner approval and the project license name are not substitutes for source rights, third-party permissions, or a final operative license.

## 2. Evidence classes and status discipline

- **VERIFIED:** directly checked binary/document fact or exact source record.
- **OWNER-STATEMENT (E1):** declaration by the project owner; useful evidence, but not independent session or source proof.
- **PRODUCTION-REPORTED:** statement in a production report or package; not independently corroborated unless a separate QA record says so.
- **NOT LOCATED:** not found in the inspected repository/archive/library evidence. This does not prove it never existed elsewhere.
- **UNKNOWN / NOT PROVIDED:** the record does not establish the fact.
- **OPEN:** material rights or provenance question remains unresolved.

A SHA-256 checksum proves the identity of bytes, not authorship, copyrightability, ownership, license permission, or non-infringement. Visual/technical QA proves asset characteristics, not rights.

## 3. Per-asset rights and provenance matrix

| Asset | Origin / source chain | Parent and reference rights | Owner decision | Current rights disposition |
|---|---|---|---|---|
| TER-001 | Owner says TER-001–011 were created with Gemini assistance (aggregate E1); exact TER-001 creation chain remains incomplete | Metadata names reference files `1795169202164.jpg` and `1795169265854.jpg`; binaries not located in prior repository/library search; `input_file_36.png` comparison not performed; metadata license UNKNOWN | OWNER APPROVED | **CRITICAL BLOCKER — LICENSE UNKNOWN / PROVENANCE OPEN** |
| TER-002 | Aggregate E1 owner statement; per-asset prompt/session and contributor history not supplied | Specific input/reference inventory not established | OWNER APPROVED | **OPEN — E1 ONLY** |
| TER-003 | Aggregate E1 owner statement; per-asset prompt/session and contributor history not supplied | Specific input/reference inventory not established | OWNER APPROVED | **OPEN — E1 ONLY** |
| TER-004 | Aggregate E1 statement; pixel-lineage record exists | Documented grass-over-cliff relationship to TER-001; inherits TER-001 reference/rights uncertainty | OWNER APPROVED | **OPEN — PARENT-RIGHTS DEPENDENCY** |
| TER-005 | Aggregate E1 owner statement; per-asset prompt/session and contributor history not supplied | Specific input/reference inventory not established | OWNER APPROVED | **OPEN — E1 ONLY** |
| TER-006 | Aggregate E1 owner statement; per-asset prompt/session and contributor history not supplied | Specific input/reference inventory not established | OWNER APPROVED | **OPEN — E1 ONLY** |
| TER-007 | Aggregate E1 owner statement; per-asset prompt/session and contributor history not supplied | Specific input/reference inventory not established | OWNER APPROVED | **OPEN — E1 ONLY** |
| TER-008 | Aggregate E1 owner statement; per-asset source/session detail not supplied | Specific input/reference inventory not established | OWNER APPROVED (2026-12-10 addendum) | **OPEN — E1 ONLY** |
| TER-009 | Aggregate E1 owner statement; production/QA records exist | Exact input/reference inventory and per-asset session detail not established | OWNER APPROVED | **OPEN — E1 ONLY** |
| TER-010 | Aggregate E1 owner statement; transfer and technical/visual records exist | Parent/input rights inventory not sufficiently recorded in current rights register | OWNER APPROVED | **OPEN — E1 ONLY** |
| TER-011 | Aggregate E1 owner statement; source verification/correction/QA records exist | Parent/input rights inventory not sufficiently recorded in current rights register | OWNER APPROVED | **OPEN — E1 ONLY** |
| TER-012 rev3 | Procedural Python/NumPy/Pillow production described in history; creator/contributor and source script/log not fully supplied | No external image/texture source is production-reported; original script/input evidence not supplied | OWNER APPROVED | **OPEN — CREATOR / PROCESS EVIDENCE INCOMPLETE** |
| TER-012 rev4 | Separate exact revision/hash and production/QA record exist; no automatic inheritance from rev3 | Rev4-specific creator/contributor and reproducible generation evidence not fully documented | OWNER APPROVED for exact hash | **OPEN — REVISION-SPECIFIC PROVENANCE** |
| TER-013 v1 | Generated transition composite; production history records source parents and process | Depends on TER-001 and TER-012 rev3; both parent rights remain open | OWNER APPROVED | **OPEN — DERIVATIVE PARENT-RIGHTS BLOCKER** |
| TER-013 rev2 | Deterministic compatibility derivative; independent raster QA and exact package identity recorded | Depends on TER-001 grass plus TER-012 rev4 stone; parent rights remain open | OWNER APPROVED for exact package | **OPEN — DERIVATIVE PARENT-RIGHTS BLOCKER** |
| TER-014 | Procedural Python/NumPy/Pillow method (seed 409) and Gemini Apps surface are owner/production-reported; generator script and direct session evidence not supplied | No external image/reference input is production-reported; complete input inventory/execution log not supplied | OWNER APPROVED for exact PNG SHA-256 | **OPEN — INPUT / SESSION / CONTRIBUTION CHAIN INCOMPLETE** |

## 4. Platform terms review — Gemini Apps

Public official documentation reviewed on 2026-12-12:

- Google Terms of Service: https://www.google.co.id/policies/terms/
- Gemini Apps image generation guidance: https://support.google.com/gemini/answer/14286560
- Gemini Apps Privacy Hub: https://support.google.com/gemini/answer/13594961?hl=en

Findings relevant to this repository:

1. The Google Terms page surfaced in this review states an effective date of 2026-07-30 and displays the **United States** country version. It says Google does not claim ownership over original content generated through certain Google services. This is not an affirmative grant of exclusive copyright, a warranty of non-infringement, or proof that a particular output is copyright-protected or exclusively owned.
2. Google's Gemini image-generation guidance directs users to the Google Terms and Generative AI Prohibited Use Policy, warns users to respect third-party copyright/privacy rights, and advises discretion before relying on, publishing, or using generated outputs. It also notes that work/school accounts may be subject to different terms.
3. The Gemini Apps Privacy Hub says Gemini Apps are provided by Google LLC outside the EEA/Switzerland and describes prompts, shared files, and related interaction data. This is data-handling context, not output-rights evidence.
4. The owner previously identified a personal Gmail account for TER-014. That is an owner-provided account-category statement, not independent account inspection. It does not identify the exact model/feature, exact session, production-time account country version, prompt, references, or output event.
5. The current help page may describe newer image models/features than those used in 2026-12-11 production. It must not be used to infer the model or feature used for any earlier TER asset.

**Platform review result:** public-document policy research is partially documented. Account/session-specific applicability and per-asset workflow evidence remain open. Do not treat Google's non-ownership statement as a commercial license or exclusive-rights certificate.

## 5. Owner designation and VAL policy

- VAL v1.0 was approved by the owner on 2026-11-21 as an **internal governance framework**. Its approval explicitly does not create copyright ownership, override third-party terms, or grant commercial clearance.
- The Vendrith World name and product rules (one canonical core, multiple games, commercial game distribution within the ecosystem, no standalone source-pack redistribution absent separate permission) are recorded owner terms.
- `VENDRITH-WORLD-LICENSE-DRAFT.md` remains a draft, not an operative final license.
- Outstanding legal instrument details include formal licensor identity/contact, governing law, jurisdiction, notice/cure/termination mechanics, and legal review.
- Do not apply the Vendrith World draft to third-party materials unless the project has sufficient rights to license those materials.

## 6. What this audit can close now

The following documentary reconciliation is complete:

- Owner approval records are located for TER-001–TER-014 (including exact revision approvals for TER-012 rev4, TER-013 rev2, and TER-014's exact PNG hash).
- The internal VAL v1.0 policy approval record is located.
- TER-001 source package and PNG integrity evidence are indexed; the named reference binaries and complete source-rights chain remain missing.
- TER-012/TER-013 structured provenance records, parent lineage, and exact revision distinctions are recorded.
- TER-014's two supplied conversation-evidence reports are correctly classified as evidence-status/owner-submitted records, not fabricated verbatim Gemini transcripts.
- Independent visual QA is now revision-matched for TER-012 rev3/rev4 and TER-013 v1/rev2. This closes visual suitability only, not rights.

No missing prompt, conversation, script, source image, account record, or permission has been reconstructed.

## 7. Required evidence to move each blocker

### A. TER-001 and TER-004 (highest priority)

1. Locate the actual binaries for the two metadata-named reference images, or document their source/origin if they cannot be recovered.
2. Identify who created or supplied each reference, its source URL/acquisition context, exact license/permission, and whether commercial adaptation/derivative use is allowed.
3. Resolve the `input_file_36.png` claim only if the actual file and chain-of-custody evidence can be supplied; otherwise retain NOT LOCATED / NOT VERIFIED.
4. Provide an owner/contributor declaration identifying who made the final TER-001 raster, what was changed from references, and the actual human/AI workflow.
5. Update TER-001's `LICENSE: UNKNOWN` only after a source-rights basis is actually documented and reviewed. TER-004 and TER-013 parent dependency must then be reassessed.

### B. TER-002 through TER-011

For each asset separately, record:
- creator/contributors and their roles;
- exact source/reference inventory (including an explicit “none used” declaration where true);
- whether the asset is generated, manually created, modified, or derived from another TER;
- AI platform/product and terms applicable to its production date, if AI was used;
- human post-processing and exact output revision/hash;
- any third-party permission and attribution obligations.

The aggregate E1 statement may remain as background evidence, but should not be promoted to E2/E3 without supporting source records. TER-004 must explicitly retain its TER-001 parent dependency.

### C. TER-012 rev3 and rev4

For each exact revision, identify creator/operator, source script/version, dependencies, seed/parameters, inputs, and the exact output hash. If the original script or logs no longer exist, record that fact and provide a truthful owner/contributor declaration; do not recreate an alleged historical script and label it original.

### D. TER-013 v1 and rev2

Record each derivative's exact parent revision, transformation method, responsible contributor, source script or reproducible derivation evidence, and output hashes. Preserve the dependency on TER-001 and TER-012. Parent-rights clearance is required before derivative commercial clearance.

### E. TER-014

The owner-supplied ZIP and two separate conversation references remain indexed. The ZIP's two Markdown members say the original verbatim messages were not recovered. No transcript is required by this audit. To strengthen provenance, obtain if available: generator script and run log, exact model/feature/session evidence, actual input/reference inventory, and a human-contribution statement. If unavailable, retain NOT PROVIDED.

### F. Vendrith World license

Obtain legal review and owner confirmation of formal licensor identity/contact, governing law, jurisdiction, notice/cure/termination clauses, and the intended scope of rights actually controlled by the licensor. Only then decide whether to issue a final license version. Do not label the draft LICENSE_APPROVED in the interim.

## 8. Release decision

| Use | Current decision |
|---|---|
| Internal custody, audit, and documentation | Allowed within project controls |
| Local development/testing | Existing candidate/development use only; preserve release-hold notices |
| Public distribution of source asset packs | **NOT CLEARED** |
| Commercial game release containing these assets | **NOT CLEARED by this audit** |
| Applying Vendrith World license as final operative license | **NOT APPROVED — draft only** |

This is an evidence and governance assessment, not legal advice or a legal opinion. Before commercial release, resolve the material parent/reference rights and obtain appropriate legal review. If a source cannot be cleared, exclude or replace that asset and its derivatives rather than assuming rights.

## 9. Change log / action boundary

- 2026-12-12: consolidated the existing TER-001–TER-014 records, VAL policy approval, owner addenda, TER-001 source-trace supplements, TER-012/013 revision-specific records, TER-014 evidence index, and current official Gemini public documentation.
- No source PNG, historical ZIP, source archive, runtime asset, or application code was changed.
- No owner approval was fabricated or expanded.
- No license status was upgraded.
- No Git staging, commit, push, merge, deployment, branch switch, reset, or repository integration was performed.

**Final status: DOCUMENTARY RIGHTS/PROVENANCE AUDIT COMPLETE — MATERIAL RIGHTS CLEARANCE OPEN — RELEASE HOLD.**
