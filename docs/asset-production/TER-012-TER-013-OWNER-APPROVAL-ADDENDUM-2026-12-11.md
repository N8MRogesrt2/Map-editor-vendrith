# Vendrith Terrain — Owner Approval Addendum (TER-012–TER-013)

- **Decision date:** 2026-12-11
- **Decision authority:** Vendrith project owner
- **Scope:** TER-012 Stone Base Terrain rev3 and TER-013 Grass ↔ Stone Transition (eight variants).
- **Decision:** **OWNER APPROVED — TER-012 and TER-013.**
- **License designation:** **Vendrith World**.

## 1. Approval register

| TER | Asset scope | Owner decision | Scope notes retained |
|---|---|---|---|
| TER-012 | Stone Base Terrain, rev3 | OWNER APPROVED | Approval does not replace independent technical/visual QA, provenance review, or runtime validation. |
| TER-013 | Grass ↔ Stone Transition, eight variants | OWNER APPROVED | Preserve QA qualification: zero terrain-class mismatches across the reconstructed 40 borders; RGB pixel mismatches remain. Runtime validation remains open. |

## 2. What this decision means

- The owner-approval dimension is closed for TER-012 and TER-013.
- Any historical combined status that still says pending owner approval is superseded for the owner-decision dimension only.
- Original source PNGs, delivery ZIPs, manifests, and historical QA reports remain unchanged.
- Owner approval does not convert independent QA, provenance, license-rights review, renderer QA, or runtime integration into PASS.
- This addendum records approval and license designation; it does not authorize an unrecorded runtime integration or a Git commit/push.

## 3. License designation and applicable terms

The owner designates **Vendrith World** as the license name for TER-012 and TER-013, consistent with the existing owner license identity record and the Vendrith World License (VWL) owner-terms draft.

The recorded project model is one canonical Vendrith World Core supporting multiple games; commercial distribution and monetization of those games are permitted within the Vendrith World ecosystem. Standalone redistribution of the core or covered source asset packs is not granted without separate written permission. Third-party materials remain subject to their own terms.

This designation does not mean the draft is a finalized legal instrument or that rights/provenance clearance is complete. The current license status remains **OWNER TERMS RECORDED — RIGHTS AND LEGAL REVIEW REQUIRED**. Do not mark these assets LICENSE_APPROVED until the evidence and review requirements under VAL-001/VAL-002 are satisfied.

## 4. Provenance and QA boundaries

- TER-012 and TER-013 creator/session details, exact prompts, reference inputs, and applicable platform-term evidence are not newly asserted by this addendum. Missing evidence remains UNKNOWN or NOT_PROVIDED.
- TER-013 follow-up QA is documented in `docs/qa/terrain/TER-013/TER-013-INDEPENDENT-QA-FOLLOW-UP-2026-12-11.md`.
- TER-012 independent technical QA is separately recorded as PASS WITH SEAM REVIEW NOTE in `docs/qa/terrain/TER-012/TER-012-INDEPENDENT-QA-2026-12-11.md`; independent visual sign-off remains OPEN.
- TER-013 independent technical QA and its source-rim qualification are recorded in `docs/qa/terrain/TER-013/TER-013-INDEPENDENT-QA-2026-12-11.md`; independent visual sign-off remains OPEN.
- Development runtime integration is separately evidenced in `docs/qa/terrain/TER-012-TER-013-RUNTIME-INTEGRATION-2026-12-11.md`; browser-level visual QA remains OPEN. This integration does not clear either asset for release.

## 5. Related records

- License identity: `docs/licensing/VENDRITH-WORLD-LICENSE-IDENTITY.md`
- Owner terms draft: `docs/licensing/VENDRITH-WORLD-LICENSE-DRAFT.md`
- VAL policy: `docs/licensing/VAL-v1.0/VAL-001_VENDRITH_ASSET_LICENSE_v1.0.md`
- Asset register: `docs/licensing/asset-register/TER-012-TER-013-VENDRITH-WORLD-REGISTER.md`


## 6. Supplemental owner decision — TER-012 rev4 and TER-013 rev2

- **Decision date:** 2026-12-11
- **Decision authority:** Vendrith project owner, explicit approval in the project conversation.
- **Scope approved:**
  - TER-012 Stone Base Terrain rev4, source file TER-012-stone-base-rev4.png, SHA-256 d7a8a4787e667ebda51105d377dc683cd87e9ed1a5012ab66bf4d04849755b8a.
  - TER-013 Grass ↔ Stone Transition rev2, eight directional compatibility variants derived from TER-013 v1 using the TER-012 rev3 → rev4 coordinate remap. Compatibility ZIP SHA-256 1fdcdbf6bb94817808dd82916d835228bb9a83afa0a3169064f3a83a2987b6a6.
- **Decision:** **OWNER APPROVED — TER-012 rev4 AND TER-013 rev2.**
- **License designation:** **Vendrith World**, subject to the same third-party-rights and provenance limitations already recorded in this addendum.

This supplemental decision closes the owner-approval gate for the exact revisions listed above. It supersedes the earlier statement that TER-012 rev4 / TER-013 rev2 lacked a separate owner decision. It does not upgrade provenance, license-rights, independent visual/editor QA, or release status. The 2026-12-11 independent rev2 raster report remains the technical evidence for the eight compatibility variants.
