# Vendrith World — Terrain Asset Administrative Register (TER-012–TER-013)

- **Record date:** 2026-12-11
- **License designation:** Vendrith World
- **Owner decision:** TER-012 and TER-013 OWNER APPROVED
- **License record status:** OWNER TERMS RECORDED — RIGHTS AND LEGAL REVIEW REQUIRED
- **Governance:** VAL-001 / VAL-002 / VAL-003

| TER | Asset | Owner approval | Provenance | License designation/status | QA and runtime disposition |
|---|---|---|---|---|---|
| TER-012 | Stone Base Terrain rev3 | OWNER APPROVED | `PROVENANCE_INCOMPLETE`; creator/session/script evidence not supplied | Vendrith World / `LICENSE_PENDING_REVIEW` | Independent technical QA pass with seam review; independent visual QA NEEDS REVISION (3×3/5×5 motif); canonical internal ZIP present; development runtime integrated; browser QA open; RELEASE HOLD |
| TER-013 | Grass ↔ Stone Transition, eight variants | OWNER APPROVED | `PROVENANCE_INCOMPLETE`; derived from TER-001 (license UNKNOWN) and TER-012 (review open) | Vendrith World / `LICENSE_PENDING_REVIEW` | Independent technical QA pass with source-rim qualification; transition-art visual review PASS WITH PARENT-ASSET QUALIFICATION; full visual sign-off blocked by TER-012 revision; canonical internal ZIP present; development runtime integrated; browser QA open; RELEASE HOLD |

## Administrative interpretation

1. OWNER APPROVED is settled for both packages by the dated owner addendum. Historical package headers may retain their original packaging-time status; this addendum is authoritative for the owner-decision dimension.
2. Vendrith World is the owner's designated project license name, not an OSI or Creative Commons license.
3. The owner terms draft permits multiple games and commercial game distribution within the Vendrith World ecosystem, while restricting standalone redistribution of the core/source asset packs without separate written permission.
4. The license remains a draft: rights, provenance, third-party and platform-term review remain required. Do not label these assets LICENSE_APPROVED on the basis of owner approval alone.
5. TER-001–TER-011 have an E1 owner statement of Gemini-assisted creation recorded in `VENDRITH-WORLD-LICENSE-IDENTITY.md`; this does not automatically establish TER-012/013 provenance or close TER-001 reference-image rights. TER-012 and TER-013 creator/session evidence remains incomplete.
6. Independent tool-based technical QA reports are recorded under `docs/qa/terrain/TER-012/` and `docs/qa/terrain/TER-013/`. Independent visual findings are in `docs/qa/terrain/TER-012-TER-013-INDEPENDENT-VISUAL-QA-2026-12-11.md`; TER-012 needs revision, TER-013 transition artwork passes with parent qualification.
7. Canonical internal custody ZIPs now exist at `_archives/TER-012.zip` and `_archives/TER-013.zip`; both are RELEASE HOLD, not public release packages.
8. TER-012 and TER-013 have development runtime copies. This does not establish commercial clearance; runtime and packages remain RELEASE HOLD pending visual and rights/provenance closure.


## Detailed rights review

See `docs/licensing/asset-register/TER-012-TER-013-PROVENANCE-REVIEW-2026-12-11.md` for the evidence-level review and exact blockers.

## Dated revision and visual-QA reconciliation — 2026-12-12

This addendum supersedes only the older visual-QA status wording in the table above; it does not change the rights disposition.

- TER-012 rev3: independent visual QA **PASS WITH REPETITION / SEAM REVIEW NOTE**.
- TER-012 rev4: independent visual QA **PASS WITH DIRECTIONAL-GRAIN NOTE**; exact revision is separately owner-approved.
- TER-013 root v1: independent visual QA **PASS — ROOT CANDIDATE ONLY**.
- TER-013 rev2: independent raster QA **PASS** and independent visual QA **PASS**; exact compatibility derivative is separately owner-approved.

Revision-specific reports are stored under `docs/qa/terrain/TER-012/` and `docs/qa/terrain/TER-013/`. No QA result is inherited across revisions.

**Rights disposition unchanged:** TER-012 rev3/rev4 remain `PROVENANCE_INCOMPLETE / LICENSE_PENDING_REVIEW`; TER-013 v1/rev2 remain `PROVENANCE_INCOMPLETE / LICENSE_PENDING_REVIEW` because of TER-001 and TER-012 parent-rights dependencies. Browser/editor QA and final license review remain open. Release hold remains.
