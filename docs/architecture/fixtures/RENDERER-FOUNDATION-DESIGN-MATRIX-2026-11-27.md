# Stage 6 — Renderer Foundation Design Regression & Decision Matrix

Date: 2026-11-27  
Status: **PLANNED / NOT EXECUTED**  
Related design: `../RENDERER-FOUNDATION-DESIGN-2026-11-27.md`

This matrix defines evidence required before and during a future renderer implementation. It is not a test suite; no renderer-backed capture is claimed to exist.

## A. Contract regression matrix

| ID | Scenario | Expected contract | Current evidence / status |
|---|---|---|---|
| RF-001 | Registry loads VMA-GRASS-003 | Exact ID/path/digest; preserve conditional approval | Source README and SHA recorded; registry absent |
| RF-002 | Registry sees TER candidate | Candidate-only / blocked; no runtime binding | Candidate archive exists; registry absent |
| RF-003 | Source digest mismatch | Fail closed; no fallback substitution | Planned; not implemented |
| RF-004 | Terrain sidecar absent | Preserve absent state; no fabricated terrain | Snapshot v4 exists; renderer consumer absent |
| RF-005 | Provenance unknown/sparse | Missing entries remain unknown/protected | Sidecar validator exists; renderer consumer absent |
| RF-006 | Unique directed cliff edge | One projected primitive from one map-wide owner | Logical geometry fixture passes; projection absent |
| RF-007 | Unequal elevations | Higher feature owns edge | Logical geometry fixture passes; projection absent |
| RF-008 | Equal elevations | One deterministic lexical owner; emit no cliff art | Logical geometry fixture passes; projection absent |
| RF-009 | Unsupported geometry v1 | Explicit diagnostic / blocked output | Planned; projection absent |
| RF-010 | TER-003 A–D | Non-directional texture variants | Role contract audited; resolver absent |
| RF-011 | TER-004 A–D | Ridge texture variants, not compass directions | Role contract audited; resolver absent |
| RF-012 | TER-005 A–D | One foot band; same feature as TER-003; no walkability | Model A/calibration and geometry audit exist; resolver absent |
| RF-013 | TER-007 A/B/C/D | A outer-left, B outer-right, C inner-left, D inner-right; no transform | Role contract and source hashes audited; resolver absent |
| RF-014 | TER-007 complex junction | Exact deterministic topology mapping | Not fully specified; blocked |
| RF-015 | Missing placement transform | Do not draw guessed placement | Transform values unresolved; blocked |
| RF-016 | Draw order tie | Stable deterministic order after approval | Numeric order unresolved; blocked |
| RF-017 | Stale asynchronous render | Discard stale result; never publish over newer state | Planned; no renderer/UI |
| RF-018 | Render pass completes | No state mutation, history/revision advance, or persistence call | Planned; no renderer/UI |

## B. Required visual golden fixtures

| Fixture ID | Scene | Required evidence | Acceptance status |
|---|---|---|---|
| GOLD-01 | Single grass source tile | Runtime capture at 1×/2×/4×; sampling and scale approved | Blocked: no renderer |
| GOLD-02 | Straight cliff stack | Approved ground/ridge/face/foot arrangement; no gap/overlap | Blocked: transforms and draw order unresolved |
| GOLD-03 | Outer headland | TER-007 A/B with adjacent ridge/face/foot | Blocked: resolver and placement unresolved |
| GOLD-04 | Inner alcove | TER-007 C/D with adjacent ridge/face/foot | Blocked: resolver and placement unresolved |
| GOLD-05 | Four-way junction | Exact edge ownership, selected corner roles, complete visual capture | Blocked: resolver and renderer absent |
| GOLD-06 | Multi-row cliff | Stable joins across repeated segments and rows | Blocked: renderer absent |
| GOLD-07 | Unsupported topology | Deterministic diagnostic; no guessed art | Planned |
| GOLD-08 | Candidate asset unavailable | Fail-closed behavior; no fallback | Planned |
| GOLD-09 | Hash mismatch | Registry rejects source before draw | Planned |
| GOLD-10 | Rapid successive edits | Older render result cannot replace newest state | Planned |

Each accepted visual fixture must record:
- canonical input state and topology fixture hash;
- registry snapshot and source asset digests;
- resolver version and normalized resolver output;
- source/destination rectangles, anchor/pivot, offsets, clipping/overhang, sampling mode;
- approved semantic layer order;
- capture scale (1×/2×/4×), dimensions, expected image digest;
- pixel-diff method/tolerance and human visual-review disposition.

## C. Required non-visual integration tests

1. Projection and resolver are pure and deterministic for identical canonical inputs.
2. Reordering source arrays does not change normalized render output.
3. Equal-height boundaries never emit cliff sprites.
4. A boundary segment cannot be rendered twice by competing owners.
5. Candidate-only assets and unknown IDs are rejected.
6. Asset digest mismatch is rejected before renderer submission.
7. Missing sidecars remain absent/unknown; no synthetic feature/provenance rows appear.
8. Render-plan generation does not mutate input state or serialized Snapshot v4.
9. Render-plan generation does not change History cursor, local generation, or authoritative revision.
10. Stale asynchronous render work is discarded after a newer state generation is published.
11. Failed projection/resolution/placement produces stable diagnostics and does not partially draw an invalid plan.
12. Renderer cannot call persistence or create a parallel state owner.

## D. Decisions still required

| Decision | Why required | Current disposition |
|---|---|---|
| Renderer platform/framework | Determines lifecycle and drawing API | Not selected |
| Coordinate system / logical cell size | Required for destination geometry | Unresolved; do not assume 32×32 |
| Source-to-destination scale | Source dimensions alone do not establish it | Unresolved |
| Anchor/pivot and draw origin | Required for repeatable placement | Unresolved |
| Per-role source/destination rectangles | Required for cropping and overhang | Unresolved |
| Clipping/alpha/overlap policy | Required to prevent visual gaps and occlusion | Unresolved |
| Sampling mode | Required for pixel-art consistency | Unresolved |
| Semantic draw bands and stable ordering | Visual adjacency is not numeric z-order | Unresolved |
| TER-007 junction lookup | Role labels do not define all multi-edge cases | Unresolved |
| TER-004 walkability | Must be gameplay authority, not art inference | Unresolved |
| Collision/navigation source | Separate from visual pixels | Unresolved |
| Candidate license/provenance | Required before runtime eligibility | Open per asset |

## E. Stage 6 exit criteria

Documentation is complete when:
- renderer absence and source contracts are recorded;
- subsystem boundaries and failure behavior are explicit;
- candidate/runtime eligibility is separated;
- transform, draw-order, and gameplay uncertainties remain visible;
- implementation gates and required test evidence are enumerated.

Stage 6 does **not** exit into implementation until the owner explicitly approves the design and blocking decisions have evidence-backed resolutions.
