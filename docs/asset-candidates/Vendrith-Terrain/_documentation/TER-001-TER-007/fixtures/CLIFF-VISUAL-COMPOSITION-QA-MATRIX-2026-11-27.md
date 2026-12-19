# Stage 4 — Visual Composition QA Matrix (2026-11-27)

**Overall:** SOURCE-PREVIEW REVIEW COMPLETE / RENDERER COMPOSITION QA BLOCKED  
**Test mode:** Existing static source-art previews only; no editor runtime or rendering code executed.

| Scenario | Existing evidence | Source-preview finding | Status |
|---|---|---|---|
| Straight cliff | `cliff-stack-source-art-fixture.png`, role reference, TER-003/004/005 previews | Five strata are readable in intended order; contact sheet is not a layered runtime capture. | PASS — source-role readability only |
| Outer headland | TER-007 topology reference and 5×5 preview | A/B outer-left/right forms are identifiable; corner-to-face and corner-to-ridge rendering rules are not established. | PARTIAL |
| Inner alcove | TER-007 topology reference and 5×5 preview | C/D inner-left/right forms are identifiable; no runtime evidence for concave clipping/overlap. | PARTIAL |
| Four-way junction | Logical geometry fixture only | No matching renderer-backed visual capture showing all selected corner/face/ridge/foot roles. | BLOCKED |
| Repeated texture | TER-003/004/005 5×5 previews | Repetition is visible per asset family; cross-family assembly cannot be inferred from independent tiling sheets. | PARTIAL |
| Variant continuity | Existing seam matrices and source hashes | Numeric seam evidence remains valid within its stated scope; it does not prove whole-scene visual continuity. | PASS — numeric only |
| Collision / walkability | No runtime capture or gameplay test | Opaque pixels do not define gameplay semantics. | NOT TESTED |

## Risk register

| ID | Observation | Required action | Gate |
|---|---|---|---|
| VIS-RISK-01 | TER-007 corner surfaces show conspicuous diagonal hatching while TER-003 face previews show horizontal natural strata. | Review intended material continuity in an actual renderer capture; do not recolor or transform source art without owner direction. | OPEN |
| VIS-RISK-02 | Existing straight-stack image is a source-art contact sheet. | Produce renderer-backed golden capture with documented source/destination rectangles and layer order. | OPEN |
| VIS-RISK-03 | No four-way junction composition capture exists in inspected evidence. | Render one-high/three-low and four-feature junction fixtures with exact TER-007 resolver outputs. | OPEN |
| VIS-RISK-04 | Anchor, crop, overhang, clipping, and z-order remain undefined. | Establish renderer contract and verify at 1×/2×/4× nearest-neighbor. | OPEN |

## Gate rules

- A source-art preview PASS is not a renderer QA PASS.
- A numeric edge PASS is not a whole-scene visual PASS.
- A topology harness PASS is not a sprite-resolver or runtime PASS.
- Owner approval, license clearance, runtime acceptance, and repository integration remain separate decisions.
- Do not use TER-003 opaque pixels, TER-005 foot pixels, or TER-007 corner artwork to infer collision or walkability.

## Evidence files

- `../CLIFF-GEOMETRY-AUDIT-2026-11-27.md`
- `../fixtures/TER-005-CALIBRATION-REPORT.md`
- `../fixtures/cliff-geometry-contract-verification.json`
- `../fixtures/ter003-ter005-edge-verification.json`
- `../fixtures/ter005-calibration-verification.json`
- `../fixtures/cliff-stack-source-art-fixture.png`
- `../fixtures/cliff-overlay-role-reference.png`
- `../fixtures/ter007-corner-topology-reference.png`
