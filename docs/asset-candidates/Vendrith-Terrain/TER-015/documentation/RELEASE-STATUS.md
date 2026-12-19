# Release Status — TER-015 Mud Base

- Current selected candidate: v3 (`variants/v3/TER-015-mud-base-v3.png`)
- Approved SHA-256: `80881df8ee403a28921c379038ca09181ec9c3919e17d51a4548bc11634ae2f3`
- Owner approval: APPROVED for exact v3 hash on 2026-12-18.
- Overall classification: `OWNER-APPROVED CANDIDATE — RELEASE HOLD`.

## Gate status

| Gate | Status | Evidence / note |
|---|---|---|
| PNG format, dimensions, opacity, palette | PASS | 64×64 RGBA, alpha 255, 8 colors; exact v3 hash verified |
| Owner selection | APPROVED | `../variants/v3/OWNER-APPROVAL-ADDENDUM-2026-12-18.md` |
| Seamless / repetition QA | CONDITIONAL PASS | Macro-clod repetition remains perceptible; border diagnostics retain a caveat |
| Renderer support | NOT SUPPORTED / NOT INTEGRATED | Renderer inspection in `../variants/v3/qa-evidence/SEAMLESS-AND-RENDERER-QA-2026-12-18.md` |
| Runtime-folder copy | PRESENT | Exact-hash copy observed at `assets/terrain/mud/mud_base.png` on 2026-12-19 |
| Application/renderer reference | NOT FOUND | Repository audit did not find a mud registry/application reference; presence is not integration |
| License / rights clearance | UNKNOWN / NOT CLEARED | Separate provenance/legal gate remains open |
| Release authorization | HOLD | Do not publish or treat as runtime-ready |

## Revision scope

- v3 is the only owner-approved revision, and approval applies only to the exact SHA-256 above.
- v2 remains preserved as a historical candidate; v4 remains an experimental alternate.
- The 2026-12-18 QA reports retain their original findings and wording. The 2026-12-19 repository audit adds the later observation of an exact-hash runtime-folder copy but does not change the renderer QA result.
- See `STATUS-RECONCILIATION-2026-12-19.md` for the dated administrative reconciliation.
