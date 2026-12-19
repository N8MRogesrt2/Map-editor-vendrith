# TER-017 Status Reconciliation — 2026-12-19

This note reconciles current administrative status only. Historical QA reports and the rev6 master remain unchanged.

## Selected revision and owner decision

- Current master: `TER-017-dry-grass.png` (rev6).
- Exact SHA-256: `c39552a3e64b54cbef512878545625ae88a1fbbd7ab1c098a31e4a477d621290`.
- Owner decision: APPROVED on 2026-12-18 for this exact rev6 binary; see `OWNER-APPROVAL-RECORD.md`.
- rev5 remains preserved in `revisions/rev5/`; this approval does not apply to rev5 or later regenerated files.

## Current independent gates

| Gate | Current disposition |
|---|---|
| Independent technical QA | COMPLETE (rev6) |
| Independent visual screening | COMPLETE; owner visual approval recorded for exact rev6 hash |
| Owner approval | APPROVED for exact rev6 hash |
| Cross-asset compatibility screening | COMPLETE on 2026-12-19; Stone–Gravel and Dirt–Mud remain visual watch pairs |
| 32×32 editor-context review | OPEN / NOT VERIFIED |
| License / rights | UNKNOWN / NOT CLEARED |
| Runtime integration | NOT AUTHORIZED |
| Release | HOLD |

The cross-asset screening uses aligned-coordinate RGB distance as a diagnostic, not a perceptual or artistic approval metric. The closest pairs were TER-012 Stone ↔ TER-014 Gravel (MAE 17.54) and TER-002 Dirt ↔ TER-015 Mud v3 (MAE 21.63). Final visual judgement at the editor's 32×32 logical scale remains open.

## Historical QA wording

The technical and visual QA reports contain owner-pending wording because they document their state when those reports were produced. Those reports are intentionally not edited. The exact-hash owner approval record dated 2026-12-18 supersedes the pending-owner gate for rev6 only. This does not clear license, runtime, or release gates.

No PNG, ZIP, QA report, provenance record, source generator, or checksum manifest was changed by this reconciliation.
