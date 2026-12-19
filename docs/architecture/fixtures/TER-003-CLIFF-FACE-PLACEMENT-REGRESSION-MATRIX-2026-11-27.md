# Stage 8B — TER-003 Cliff Face Placement Regression Matrix

Date: 2026-11-27  
Status: **SPECIFICATION MATRIX — SOURCE METRICS DOCUMENTED; RENDERER TESTS NOT EXECUTED**

| ID | Invariant / test | Evidence | Required future assertion | Status |
|---|---|---|---|---|
| F3-01 | Exact binary identity | Four SHA-256 digests in profile | Registry resolves exact approved digest only | Source metadata available |
| F3-02 | Native dimensions | A–D are 64×64 RGBA8 opaque | Decode without mutation or resampling | Source QA pass |
| F3-03 | Variant semantics | A–D are non-directional texture variants | No compass mapping, flip, or rotation | Contract |
| F3-04 | Horizontal self-seam | All four variants mean RGB 0.00 | Renderer preserves intended edge continuity | Source metric pass |
| F3-05 | Vertical self-seam | All four variants mean RGB 0.00 | Test vertical repeat only where topology requires | Source metric pass |
| F3-06 | Mixed horizontal edges | Matrix range 0.00–9.40 | Test all 16 ordered pairs | Source metric; renderer blocked |
| F3-07 | Mixed vertical edges | Matrix range 0.00–13.56 | Test all 16 ordered pairs | Source metric; renderer blocked |
| F3-08 | TER-004 upper join | 16/16 mean RGB ≤13.56 | Capture all ridge/face combinations | Source metric pass |
| F3-09 | TER-005 lower join | 16/16 VMA-SEAM-01 pass; 5.9583–12.9740 | Capture all face/foot combinations | Source calibration pass |
| F3-10 | No fixed A–D pairing | All 16 upper/lower pairings measured | Do not force same-letter variants absent new evidence | Contract |
| F3-11 | Seam report discrepancy | QA summary 0–6.05 / 0–5.98 vs detailed matrix 0–9.40 / 0–13.56 | Recompute from source and reconcile report | Open |
| F3-12 | Source crop | Only file bounds known | No implicit crop | Blocked |
| F3-13 | Destination span | No renderer evidence | Map cliff elevation to explicit destination span | Blocked |
| F3-14 | Anchor / offset | Not established | Integer placement fixture approved | Blocked |
| F3-15 | Clipping / overhang | Not established | Explicit clipping and occlusion tests | Blocked |
| F3-16 | Draw order | Semantic adjacency only | Numeric order proven by golden captures | Blocked |
| F3-17 | Gameplay separation | TER-003 is visual art | Art cannot define collision/navigation/walkability | Architecture requirement |
| F3-18 | Deterministic variation | No runtime resolver exists | Same topology and state yield same variant | Not implemented |
| F3-19 | Save/reload | No renderer persistence test | Identical visual placements after reload | Not implemented |
| F3-20 | Candidate gate | TER-003 remains owner-review candidate | Candidate is excluded from runtime allow-list | Architecture requirement |
| F3-21 | Provenance label | Package label v3, delivered image revision v4 | Preserve and reconcile provenance explicitly | Open |

## Prohibited assumptions

- 64×64 source dimensions do not approve a 32×32 destination.
- Opaque pixels do not constitute collision or a logical cliff boundary.
- Source self-tiling does not prove every topology should repeat that way.
- Seam metric pass does not prove no gap/overlap in renderer composition.
- TER-004/TER-003/TER-005 same-letter variant pairing is not mandatory.
- TER-003 is not an independently owned footprint or boundary.
- Visual stack order is not numeric z-index.
- Candidate QA does not imply owner approval, license clearance, or runtime acceptance.

## Exit criteria

Stage 8B can close as a documentation profile only. Runtime placement remains blocked pending owner approval, provenance/license clearance, seam-report reconciliation, renderer selection, per-role transform decisions, and renderer-backed golden tests.
