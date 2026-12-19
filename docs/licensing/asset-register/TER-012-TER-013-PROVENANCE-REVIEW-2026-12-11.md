# TER-012 / TER-013 — Rights and Provenance Review

- **Review date:** 2026-12-11
- **Policy basis:** VAL-001, VAL-002, VAL-004 v1.0
- **Scope:** TER-012 Stone Base rev3; TER-013 Grass ↔ Stone Transition (eight variants); parent assets TER-001 and TER-012
- **Disposition:** **OWNER APPROVED — RIGHTS / PROVENANCE INCOMPLETE — RELEASE HOLD**

## 1. Evidence categories

This review separates verified binary facts, owner statements, production-record statements, and missing evidence. A checksum proves file identity, not authorship or rights.

## 2. TER-012 rev3

| Required field | Evidence currently available | Review result |
|---|---|---|
| Exact asset/version | `TER-012-stone-base.png`, rev3; SHA-256 `7471a1a031db2c33840087a3b8e056befce825b577624ba312564614c0a7f226` | VERIFIED identity |
| Creator / contributor | Not identified in the asset record | NOT PROVIDED |
| Production method | `PRODUCTION_HISTORY.md` describes a Python 3 procedural script using periodic harmonic fields | Owner/project production note; underlying script not located in this repository |
| Source inputs / references | Production note describes mathematical fields and no external image/texture source | Recorded production claim; source code/logs not supplied for independent trace |
| AI tool / prompt / session | No direct session export, prompt, or generation receipt recorded for this exact revision | NOT PROVIDED |
| Applicable platform / third-party terms | No exact applicable terms linked to the production event | NOT ESTABLISHED |
| Owner approval | Addendum dated 2026-12-11 | OWNER APPROVED |
| Vendrith World designation | Owner addendum and asset register | RECORDED; operative license remains draft |
| Provenance evidence level | E1 for the available production-history statement; no underlying script/session package | INCOMPLETE |

**Assessment:** the file's technical identity is verified, but the exact creator, source-generation artifact, and rights basis are not sufficiently documented to classify provenance as verified or grant a final license clearance. The production-history statement that a Python script was used is not itself the script or a complete creation record.

## 3. TER-013 eight transition variants

| Required field | Evidence currently available | Review result |
|---|---|---|
| Exact outputs | Eight 64×64 RGBA PNGs with checksums in TER-013 manifest | VERIFIED identity |
| Parent assets | TER-001 `grass_base.png` and TER-012 rev3 | VERIFIED by source hashes |
| Transformation | Production record describes world-aligned periodic pixel-art transition generation and 1 px contact rim | Recorded process statement; complete source script/session not located |
| Creator / contributor | Not identified in TER-013 asset-specific record | NOT PROVIDED |
| AI tool / prompt / session | No direct generation-session export or exact prompt record | NOT PROVIDED |
| Owner approval | Addendum dated 2026-12-11 | OWNER APPROVED |
| Provenance category | Derivative/composite of TER-001 and TER-012; exact production agent/tool not fully evidenced | PROVENANCE_INCOMPLETE |

### Parent-rights dependency: TER-001

TER-001 metadata records `LICENSE STATUS: UNKNOWN`. Existing evidence supplements VAL-REG-EVIDENCE-002 and VAL-REG-EVIDENCE-003 verify the source PNG's checksum and archive identity but explicitly do not establish creator identity, the source reference-image binaries, a direct TER-001 creation transcript, or rights/license grants for the reference images and output.

Because TER-013 is derived from TER-001, this unresolved parent-rights status blocks final rights/provenance clearance for TER-013. TER-012 is also a parent dependency and has the open evidence gaps recorded above.

## 4. Vendrith World owner terms

The owner has designated TER-012 and TER-013 under Vendrith World. The VWL document remains `OWNER TERMS RECORDED — RIGHTS AND LEGAL REVIEW REQUIRED`, not `LICENSE_APPROVED`. The draft's intended ecosystem scope and commercial-use terms cannot override third-party rights in TER-001 or any other parent material.

## 5. Current classifications

| Asset | Provenance | License / rights | Owner decision | Release |
|---|---|---|---|---|
| TER-012 rev3 | `PROVENANCE_INCOMPLETE` | `LICENSE_PENDING_REVIEW` | OWNER APPROVED | HOLD |
| TER-013 | `PROVENANCE_INCOMPLETE` | `LICENSE_PENDING_REVIEW` (TER-001 dependency) | OWNER APPROVED | HOLD |
| TER-001 parent | `PROVENANCE_PENDING_REVIEW` | `UNKNOWN` | Existing approval/QA records do not grant new rights | HOLD for covered commercial use |

## 6. Evidence required to close the review

1. TER-012 exact creator/contributor attribution and original generation/production script or session record, including the actual source inputs used.
2. TER-012 applicable AI/platform/tool terms or other rights basis for the exact creation workflow, if applicable.
3. TER-013 creator/contributor and transformation-script/session evidence, with source revisions and output mapping.
4. TER-001 direct creation/handover evidence and the actual reference-image files or a documented explanation of their origin and rights; exact applicable license/permission terms must be established.
5. Final Vendrith World license review and confirmation that the licensor has sufficient rights to grant its stated permissions.

Until these are supplied and reviewed, do not mark either TER-012 or TER-013 `PROVENANCE_VERIFIED`, `LICENSE_APPROVED`, or commercially cleared. Internal development integration remains explicitly marked `RELEASE_HOLD`.

## 7. Review method

This is a repository-evidence review under VAL-002/VAL-004, not a legal opinion. No web search or external legal conclusion is represented as evidence. No source PNG bytes were modified by this review.


## 8. TER-001 owner-statement evidence reconciliation — 2026-12-11

A repository cross-check found `docs/licensing/VENDRITH-WORLD-LICENSE-IDENTITY.md`, which records the owner's statement that TER-001 through TER-011 were created by the owner with Gemini assistance. Under the project's VAL evidence convention, this is E1 owner-statement evidence. The TER-001 evidence index also records a VMA-GRASS-003 handover archive and verified PNG identity.

This corrects the narrower wording that TER-001 had no creator statement at all: an owner statement is recorded. It does **not** close the source chain. The exact VMA-GRASS-003 prompt/session, named reference-image binaries (`1795169202164.jpg` and `1795169265854.jpg`), source-raster/transfer evidence, and applicable reference-image rights remain unlocated or unestablished in the existing evidence index. The original `TER-001/ASSET_METADATA.txt` license field remains `UNKNOWN`.

Updated TER-001 disposition: `OWNER-STATEMENT E1 RECORDED; PROVENANCE_PENDING_REVIEW; LICENSE_UNKNOWN / LICENSE_PENDING_REVIEW; COMMERCIAL CLEARANCE NOT ESTABLISHED`. TER-013 remains blocked on the unresolved TER-001 parent-rights dependency.

No license status was upgraded by this correction.


## 9. Supplemental owner approval — revision scope update

On 2026-12-11 the project owner explicitly approved TER-012 Stone Base rev4 (SHA-256 d7a8a4787e667ebda51105d377dc683cd87e9ed1a5012ab66bf4d04849755b8a) and TER-013 rev2 (eight-direction compatibility derivative; ZIP SHA-256 1fdcdbf6bb94817808dd82916d835228bb9a83afa0a3169064f3a83a2987b6a6) under the Vendrith World designation. The decision is recorded in the supplemental section of docs/asset-production/TER-012-TER-013-OWNER-APPROVAL-ADDENDUM-2026-12-11.md.

The owner-decision field is therefore **OWNER APPROVED** for these exact revisions. This is an update to approval scope only. It does not change the evidence gaps, parent-rights dependency on TER-001, PROVENANCE_INCOMPLETE, LICENSE_PENDING_REVIEW, or the **RELEASE HOLD** disposition.
