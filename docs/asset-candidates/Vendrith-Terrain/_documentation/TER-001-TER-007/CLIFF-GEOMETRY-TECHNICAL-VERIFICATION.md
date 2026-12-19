# Cliff Geometry — Technical Contract Verification

- Date: 2026-11-23
- Scope: logical geometry only; Region/Playable design contract
- Runtime implementation: NOT STARTED
- Repository integration: NOT AUTHORIZED / NOT PERFORMED

## 1. Executed verification

The standalone harness `fixtures/verify-cliff-geometry-contract.mjs` was run with Node.js 24.22.0. It writes its deterministic input fixtures and result report alongside itself.

| Check | Result | Evidence |
|---|---|---|
| Single-cell footprint | PASS | `FIX-01-single-cell` |
| 3×2 rectangular footprint | PASS | `FIX-02-rectangle-3x2` |
| L-shaped footprint with concave turn | PASS | `FIX-03-L-shape` |
| Equal elevation suppresses cliff output | PASS | `FIX-04-equal-elevation` |
| Footprint touching map bounds | PASS | `FIX-05-map-edge` |
| Four canonical directed edge orientations | PASS | Four orientation probes in JSON report |
| Reversed perimeter edge rejected | PASS | Negative probe |
| Diagonal replacement edge rejected | PASS | Negative probe |
| Closed directed perimeter for simple connected footprints | PASS | Incoming/outgoing degree check |

Machine-readable evidence:
- `fixtures/cliff-geometry-contract-fixtures.json`
- `fixtures/cliff-geometry-contract-verification.json`

## 2. Direction convention clarified by fixtures

With screen/grid coordinates (`x` east, `y` south), a directed edge keeps the high-ground footprint on its screen-left side. For a single cell, its perimeter is therefore traversed:

- Top side: east → west (high footprint is south of the edge).
- Right side: south → north (high footprint is west of the edge).
- Bottom side: west → east (high footprint is north of the edge).
- Left side: north → south (high footprint is east of the edge).

This is consistent with the four orientation contract cases stated as edge direction plus high-side location. Do not interpret “top/right/bottom/left” as a universal sprite direction; the names above refer only to the side of the footprint cell.

## 3. Owner decision — map-wide shared-boundary ownership

The owner approved map-wide boundary ownership on 2026-11-23. The map sidecar contains one `boundarySegments` collection; shared edges are not duplicated in each feature. Each edge has one `ownerFeatureId` and optional `adjacentFeatureId`. For unequal elevations, the higher feature owns and orients the edge with its footprint on the left. For equal elevations, the edge is recorded once, assigned to the lexicographically smaller stable feature ID, and emits no cliff art.

The standalone harness now exercises both horizontal high/low orientations, an equal-height pair, and a three-feature junction with one high center adjacent to three lower features. Each case confirms one shared edge record per adjacency, no duplicate geometric edges, and correct high-feature ownership.

## 4. Limits of this verification

This harness is an isolated contract test aid, not production validator code. It does not exercise:
- the editor's active `MapDocument v1` state;
- snapshot v2/v3, persistence, undo/redo, or migration;
- Pixi renderer placement, sprite anchors, crops, clipping, overhang, or draw order;
- collision, navigation, walkability, or gameplay;
- TER-003/004/005/007 runtime asset binding;
- World Map authoring, holes/nested loops, or disconnected multi-loop features.

No application source, asset source, runtime asset directory, database, or World-of-vendrith checkout was modified. No commit, push, PR, merge, or deployment was performed.

## 5. Disposition

**PASS — LOGICAL GEOMETRY CONTRACT VERIFIED WITHIN FIXTURE SCOPE.** The elementary footprint, direction, closure, elevation, pair ownership, and three-feature junction fixtures pass. This is still not production implementation readiness: renderer placement and persistence/migration contracts remain separate gates.


## 6. Shared-boundary execution results

| Case | Shared edges | Cliff edges | Sole cliff owner | Result |
|---|---:|---:|---|---|
| High west / low east | 1 | 1 | `high-west` | PASS |
| Low west / high east | 1 | 1 | `high-east` | PASS |
| Equal-height pair | 1 | 0 | none | PASS |
| One high center / three lower neighbors | 3 | 3 | `high-center` | PASS |

Machine-readable details: `fixtures/cliff-geometry-contract-verification.json`.


## 7. Complex junction and TER-007 contract results

| Case | Result | Evidence |
|---|---|---|
| Four-way junction, four distinct features | PASS | 4 unique shared side edges; 4 cliff edges; higher-feature ownership retained |
| Two high features touching diagonally at one vertex | PASS | 0 shared edges; corner-only contact is not edge adjacency |
| Convex/concave turn fixture | PASS | L-shaped footprint: 4 convex outer turns and 1 concave inner turn |
| TER-007 role lookup | PASS | A outer-left; B outer-right; C inner-left; D inner-right |
| TER-007 native source integrity | PASS | SHA-256 of A–D PNGs matches `TER-007/SHA256SUMS.txt` |

The TER-007 check is a strict source-role/hash contract, not a topology-to-art resolver test. The harness does not prove that a renderer can infer the four corner roles, compose pixel-continuous joins, or place anchors/crops correctly. No image transform is permitted as a fallback.

Machine-readable details are in `fixtures/cliff-geometry-contract-verification.json`.


## 8. TER-007 corner joins and cliff-stack reconciliation

### Authored corner joins

| Join | Required edge connection | Mean RGB delta in source report |
|---|---|---:|
| Outer headland | TER-007-A right → TER-007-B left | 2.43 |
| Inner alcove | TER-007-C right → TER-007-D left | 3.16 |
| Inner-left to outer-right | TER-007-C bottom → TER-007-B top | 10.90 |
| Inner-right to outer-left | TER-007-D bottom → TER-007-A top | 12.02 |

### Corner-to-ridge joins

| Corner | Ridge edge | Mean RGB delta in source report |
|---|---|---:|
| TER-007-A right | TER-004-A left | 4.70 |
| TER-007-B left | TER-004-A right | 4.21 |
| TER-007-C right | TER-004-A left | 4.06 |
| TER-007-D left | TER-004-A right | 4.68 |

### Vertical cliff stack

The candidate composition order is `VMA-GRASS-003 → TER-004 → TER-003 → TER-005 → TER-002`. Existing reports document the grass/ridge baseline (14.76 mean RGB, matching the native grass self-tiling baseline), the full TER-004/TER-003 4×4 matrix (0.00–13.56), and TER-005 bottom-to-TER-002 top exact edge match (0.00). TER-003-to-TER-005 has now been independently measured from the native RGBA PNG scanlines for all 16 A–D pairings. Mean RGB deltas range 5.9583–12.9740. **All 16 pairs meet the owner-set VMA-SEAM-01 numeric edge gate (mean RGB ≤14.76 and exact alpha match); composed-map visual QA remains pending.**

Direct vertical TER-004-on-TER-004 stacking is rejected by the source diagnostic: its bottom is cliff soil while its top is turf, with a reported mean RGB step of 37.82–40.84.

### Source integrity and evidence limitation

The harness verified all PNG entries in the package manifests: TER-003 (6), TER-004 (7), TER-005 (6), and TER-007 (4). The TER-003/TER-005 face-to-foot values are freshly calculated from native PNG pixels by `fixtures/verify-ter003-ter005-edge.py`, using Python standard-library PNG decoding (`struct` + `zlib`). The other TER-007 and TER-004 join values remain cross-checked against existing candidate diagnostic documents. The direct face-to-foot measurements are reproducible and are evaluated against owner-set VMA-SEAM-01. All 16 pairs pass the numeric edge gate; this is not renderer QA or final composed-map visual approval.

**Disposition:** `PASS_NUMERIC_EDGE_GATES_VISUAL_REVIEW_PENDING` — all 16 face-to-foot variant pairs pass VMA-SEAM-01; composed-map visual QA remains open.


## 9. Direct TER-003 face to TER-005 foot pixel measurements — 2026-11-23

A dependency-free verifier, `fixtures/verify-ter003-ter005-edge.py`, decodes each native 64×64, 8-bit, non-interlaced RGBA PNG and compares TER-003 row `y=63` against TER-005 row `y=0` at matching x coordinates. All eight source tiles were confirmed opaque and their SHA-256 values are recorded in `fixtures/ter003-ter005-edge-verification.json`. Mean RGB delta is the arithmetic mean of absolute R/G/B channel differences across 64 pixel pairs (192 channel values); luminance uses Rec.601 coefficients.

| TER-003 face \ TER-005 foot | A | B | C | D |
|---|---:|---:|---:|---:|
| A | 10.2656 | 6.8854 | 7.7656 | 8.8229 |
| B | 10.5052 | **5.9583** | 8.6927 | 10.3750 |
| C | **12.9740** | 7.0938 | 9.9115 | 12.1771 |
| D | 7.7240 | 12.8021 | 11.6823 | 12.0729 |

Overall mean RGB range: **5.9583–12.9740**. Max individual channel delta across all pairs: **72** (TER-003-D → TER-005-D). Mean luminance delta range: **6.3779–13.8943**. Alpha delta is zero for every pair.

**QA interpretation (superseded by VMA-SEAM-01 in section 10):** all 16 combinations pass the numeric threshold (mean RGB ≤14.76) and exact-alpha gate. B→B has the lowest measured delta and C→A the highest, but no pairing is preferred. Composed-map visual review remains mandatory.


## 10. Owner-set seam acceptance policy VMA-SEAM-01 — 2026-11-23

**Policy:** mean RGB delta must be ≤14.76; alpha delta must equal 0. The RGB threshold is anchored to the documented VMA-GRASS-003 native vertical self-tiling baseline (14.76 mean RGB). Maximum individual channel delta remains diagnostic only, not a separate hard gate.

**Variant matrix:** all 16 combinations of TER-003 A/B/C/D × TER-005 A/B/C/D are allowed. A–D are texture variants, not directional variants. No rotation or mirroring is permitted to create missing variants.

**Current result:** all 16 pairs pass the numeric edge gate. This does not waive composed-map visual review, topology validation, crop/anchor/draw-order validation, or renderer QA.
