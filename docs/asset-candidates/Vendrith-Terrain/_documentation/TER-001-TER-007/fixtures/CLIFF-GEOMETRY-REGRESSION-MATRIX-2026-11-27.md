# Cliff Geometry Regression Matrix — 2026-11-27

- Companion audit: `../CLIFF-GEOMETRY-AUDIT-2026-11-27.md`
- Harness: `verify-cliff-geometry-contract.mjs`
- Result artifact: `cliff-geometry-contract-verification.json`
- Execution result: **PASS** (standalone Node harness exited 0)
- Scope: pure logical geometry fixtures and source-art role/evidence checks; not runtime renderer QA.

## A. Logical footprint and directed-edge fixtures

| ID | Scenario | Expected invariant | Evidence / observed result | Status |
|---|---|---|---|---|
| FIX-01 | Single-cell feature | Valid closed perimeter; emits cliff when high side is above lower side | `valid=true`, cliff emission true | PASS |
| FIX-02 | 3×2 rectangle | All perimeter edges represented once; closed directed boundary | `valid=true`, cliff emission true | PASS |
| FIX-03 | L-shaped footprint | Concave turn retained; perimeter topology remains valid | `valid=true`, cliff emission true | PASS |
| FIX-04 | Equal elevation | Shared edge retained once but emits no cliff | `valid=true`, cliff emission false | PASS |
| FIX-05 | Footprint at map bounds | In-bounds boundary accepted; no off-map vertex | `valid=true`, cliff emission true | PASS |
| DIR-01..04 | Four canonical edge orientations | Directed edge leaves high footprint on its left in x-east/y-south coordinates | Four orientation probes passed | PASS |
| NEG-01 | Reversed perimeter edge | Incorrect high-side orientation rejected | Negative probe passed | PASS |
| NEG-02 | Diagonal replacement edge | Diagonal edge rejected in v1 | Negative probe passed | PASS |

## B. Map-wide shared-boundary ownership

| ID | Scenario | Expected ownership | Observed result | Status |
|---|---|---|---|---|
| PAIR-01 | High west / low east | High-west sole owner; one cliff edge | 1 shared edge, 1 cliff edge, owner high-west | PASS |
| PAIR-02 | Low west / high east | High-east sole owner; no opposing duplicate | 1 shared edge, 1 cliff edge, owner high-east | PASS |
| PAIR-03 | Equal-height pair | Deterministic record owner; no cliff art | 1 shared edge, 0 cliff edges | PASS |
| JUNCTION-01 | One high center / three lower neighbors | High-center owns all three unequal-height shared edges | 3 shared edges, 3 cliff edges, owner high-center | PASS |
| JUNCTION-02 | Four-way junction / four features | Four side adjacencies counted once; ownership remains unique | 4 shared edges, 4 cliff edges; higher-feature ownership retained | PASS |
| CORNER-ONLY | Two high features touch diagonally at one vertex | Vertex contact is not edge adjacency | 0 shared edges | PASS |

## C. Turn classification and TER-007 source-role mapping

| ID | Scenario | Expected result | Evidence | Status |
|---|---|---|---|---|
| TURN-01 | L-shaped footprint | Four convex outer turns and one concave inner turn | 4 outer convex, 1 inner concave | PASS |
| TER007-01 | Outer-left corner | Select exact TER-007-A | Hash matches source manifest | PASS |
| TER007-02 | Outer-right corner | Select exact TER-007-B | Hash matches source manifest | PASS |
| TER007-03 | Inner-left corner | Select exact TER-007-C | Hash matches source manifest | PASS |
| TER007-04 | Inner-right corner | Select exact TER-007-D | Hash matches source manifest | PASS |
| TER007-05 | Missing role fallback | No flip or rotation to synthesize role | Horizontal/vertical flips and 90°/180°/270° rotations forbidden | PASS |

Authored corner joins retained as source evidence:
- TER-007-A right ↔ TER-007-B left (outer headland), mean RGB 2.43.
- TER-007-C right ↔ TER-007-D left (inner alcove), mean RGB 3.16.
- TER-007-C bottom ↔ TER-007-B top, mean RGB 10.90.
- TER-007-D bottom ↔ TER-007-A top, mean RGB 12.02.

Corner-to-ridge source evidence uses TER-004-A:
- A right ↔ TER-004-A left: 4.70.
- B left ↔ TER-004-A right: 4.21.
- C right ↔ TER-004-A left: 4.06.
- D left ↔ TER-004-A right: 4.68.

These values are inherited from the existing candidate seam report and are not fresh renderer measurements.

## D. Vertical visual stack evidence

| ID | Upper role | Lower role | Source comparison | Current evidence | Status |
|---|---|---|---|---|---|
| STACK-01 | VMA-GRASS-003 | TER-004 ridge | Bottom → top | Mean RGB baseline 14.76 in existing seam report | DOCUMENTED |
| STACK-02 | TER-004 ridge | TER-003 face | Bottom → top | 4×4 matrix; mean RGB range 0.00–13.56 | DOCUMENTED |
| STACK-03 | TER-003 face | TER-005 foot | TER-003 y=63 → TER-005 y=0 | 16/16 pass VMA-SEAM-01; mean RGB 5.9583–12.9740; exact alpha | PASS |
| STACK-04 | TER-005 foot | TER-002 lower dirt | TER-005 y=63 → TER-002 y=0 | 4/4 exact RGBA scanline matches | PASS |
| NEG-STACK-01 | TER-004 ridge | TER-004 ridge | Bottom → top self-stack | Directional turf-to-cliff transition; mean RGB step 37.82–40.84 | REJECT |

VMA-SEAM-01: mean RGB delta ≤14.76 and alpha delta exactly zero. Maximum individual channel delta is diagnostic, not a separate hard gate. A numeric pass does not replace composed-map visual review.

## E. Asset role invariants for future resolver tests

| Asset | Required resolver behavior | Forbidden behavior |
|---|---|---|
| TER-003 | Attach face texture to the owning CliffFeature's derived vertical cliff boundary/height | Register as walkable `dirt` ground or derive geometry from opaque pixels |
| TER-004 | Attach ridge to top boundary; choose deterministic horizontal texture variant | Rotate A–D as cardinal directions or vertically self-stack |
| TER-005 | Attach one foot band to the same CliffFeature as TER-003; use approved source datums | Create another footprint, seam owner, collision, or walkability rule |
| TER-007 | Resolve outer-left=A, outer-right=B, inner-left=C, inner-right=D from topology | Mirror, rotate, or infer corner type from generic terrain mask alone |
| TER-002 | Remain lower walkable dirt ground beneath the visual foot band | Treat cliff-face/foot overlay pixels as ground semantics |

## F. Not yet covered — required future regression gates

These are **OPEN**, not failed tests. They require new fixtures or an authorized runtime harness.

| ID | Future test | Acceptance condition | Why still open |
|---|---|---|---|
| OPEN-01 | Duplicate feature/segment IDs | Validator rejects duplicates | Not evidenced by current fixture set |
| OPEN-02 | Overlapping footprint cells | Reject cell owned by multiple features | Not evidenced by current fixture set |
| OPEN-03 | Missing/duplicate map-wide edge coverage | Reject missing perimeter edge, duplicate geometric edge, or multiple owners | Current harness tests representative adjacency cases, not exhaustive mutation cases |
| OPEN-04 | Invalid owner/adjacent references | Reject nonexistent feature references and lower owner on unequal-height edge | Needs explicit negative payload fixtures |
| OPEN-05 | Open chains, branch ambiguity, disconnected loops | Fail closed unless explicitly supported and each loop valid | Current first increment excludes holes/nested loops and disconnected multi-loop authoring |
| OPEN-06 | Out-of-bounds vertices and fractional elevation | Reject invalid coordinates/elevation | Needs explicit negative fixtures |
| OPEN-07 | Runtime topology-to-TER-007 resolver | Correct authored corner chosen for each turn and orientation | Current test checks source-role lookup only |
| OPEN-08 | Full TER-007/004/003/005 composition | No visible gaps, overlaps, tonal bands, or invalid joins in representative maps | No renderer composition harness |
| OPEN-09 | Renderer placement | Approved anchors, crops, destination sizes, clipping, overhang, and draw bands are deterministic | All remain unapproved |
| OPEN-10 | Gameplay/collision | Ground, cliff obstacle, top-surface walkability, and navigation rules match explicit design | Not part of source-art geometry harness |
| OPEN-11 | Persistence/history | Sidecar survives save/load, snapshot adoption, undo/redo, and migration without ID or direction changes | Runtime schema and migration not authorized |
| OPEN-12 | Map-type and bounds policy | Region/Playable scope enforced; World Map remains excluded until separately approved | Runtime validation not implemented |

## G. Reproduction

From repository root:

```bash
node docs/asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/fixtures/verify-cliff-geometry-contract.mjs
```

The companion result JSON is generated by the existing harness. Do not hand-edit generated results; correct the authoritative fixture/verifier and regenerate instead.

## H. Interpretation

The current evidence supports **logical geometry contract PASS** and **source-role mapping PASS** within the documented fixture scope. It does not establish renderer correctness, runtime integration readiness, asset license clearance, or final visual approval.
