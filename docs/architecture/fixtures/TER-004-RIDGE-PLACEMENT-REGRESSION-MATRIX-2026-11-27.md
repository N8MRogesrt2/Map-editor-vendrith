# Stage 8A — TER-004 Ridge Placement Regression Matrix

Date: 2026-11-27  
Status: **SPECIFICATION MATRIX — NOT EXECUTED IN A RENDERER**

| ID | Test / invariant | Source evidence | Required future assertion | Current status |
|---|---|---|---|---|
| R4-01 | Exact asset identity | Four TER-004 SHA-256 digests in profile | Registry resolves only exact approved digest | Blocked: no runtime registry |
| R4-02 | Native source dimensions | A–D are 64×64 RGBA8 opaque | Decode without mutation or resampling | Source metadata pass; runtime absent |
| R4-03 | Top source datum | y=0 matches VMA-GRASS-003 y=0 for all A–D | Preserve row correspondence in composition | Source evidence pass |
| R4-04 | Upper-band provenance | Only y=0 exact; y=1..7 intentionally diverge | Do not label whole band pixel-identical | Documentation assertion |
| R4-05 | Silhouette envelope | First-dirt row ranges y=17..32 | Do not force one common crop line | Source evidence pass |
| R4-06 | Horizontal self-tiling | A/A, B/B, C/C, D/D mean RGB 0.00 | Preserve horizontal edge continuity | Source metric pass |
| R4-07 | Horizontal cross-tiling | 12 directed cross-pairs mean RGB 5.28–8.82 | Capture every directed pair in renderer | Source metric pass; runtime blocked |
| R4-08 | Adjacent repetition | Repeated landmarks visible in A-A, B-B, C-C, D-D risk | Deterministic non-repeat policy evaluated | Candidate rule only |
| R4-09 | Top grass adjacency | VMA-GRASS-003 y=63 → TER-004 y=0 mean RGB 14.76 | Inspect actual renderer top join | Source metric pass; runtime blocked |
| R4-10 | Bottom face adjacency | 16 pairings; mean RGB 0.00–13.56 | Exercise all TER-004→TER-003 combinations | Source metric pass; runtime blocked |
| R4-11 | No fixed variant pairing | All 16 bottom pairings pass source metric | Resolver must not hard-code same-letter pairs | Contract assertion |
| R4-12 | Vertical self-stack rejection | TER-004 self-stack mean RGB 37.82–40.84 | Reject TER-004 directly above TER-004 | Source metric pass |
| R4-13 | Destination transform | No renderer or placement spec exists | Exact destination rectangle approved per role | Blocked |
| R4-14 | Anchor and offset | No evidence establishes anchor or offset | Integer anchor/offset fixture approved | Blocked |
| R4-15 | Crop and clipping | Opaque full images; crop not approved | No implicit crop or clip | Blocked |
| R4-16 | Overhang | Lip/roots visible; logical extent unknown | Measure and approve overhang footprint | Blocked |
| R4-17 | Draw order | Semantic stack only; no numeric order | Golden captures and explicit ordering | Blocked |
| R4-18 | Gameplay separation | TER-004 is visual-only | Art selection cannot mutate collision/navigation/walkability | Not implemented |
| R4-19 | Determinism | A–D are texture variants | Same topology/state produces same variant | Not implemented |
| R4-20 | Save/reload stability | No renderer persistence test exists | Identical placements after reload | Not implemented |
| R4-21 | Source immutability | Source hashes available | Registry/render pipeline never rewrites source PNGs | Not implemented |
| R4-22 | Candidate gating | TER-004 still awaiting owner review | Candidate cannot enter runtime allow-list | Architecture requirement |

## Explicitly prohibited assumptions

- A 64×64 source does not automatically authorize a 32×32 destination.
- Source row y=0 is not automatically the renderer anchor.
- The mean first-dirt row (including 24.03 for C) is not a universal crop line.
- A zero or low seam metric is not proof of renderer composition correctness.
- Same-letter TER-004/TER-003 pairings are not mandatory.
- TER-004 opacity is not a collision mask.
- Source-art visual approval is not owner approval, license clearance, or runtime acceptance.

## Exit criteria

Stage 8A may be closed as a documentation profile only. Runtime placement remains blocked until owner approval, license clearance, renderer selection, per-role transform decisions, and renderer-backed golden tests are complete.
