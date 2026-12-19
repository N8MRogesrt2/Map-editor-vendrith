# TER-005 Model A — Source-Datum Calibration Report

- Fixture ID: `TER-005-MODEL-A-CAL-01`
- Execution: 2026-11-27
- Status: **SOURCE-PIXEL CALIBRATION PASS; COMPOSED VISUAL REVIEW PENDING**
- Runtime integration: NOT AUTHORIZED / NOT PERFORMED

## 1. Scope

This calibration verifies the two approved TER-005 source-art boundary datums against adjacent source-image scanlines:

1. Upper join: TER-003 cliff-face bottom edge to TER-005 foot-band top edge.
2. Ground join: TER-005 foot-band bottom edge to TER-002 walkable dirt top edge.

The fixture reads the original PNGs and measures pixels only. It does not render a map or infer any renderer placement values.

## 2. Source datum convention

Source image origin is top-left; x increases right and y increases down. Coordinates are inclusive pixel indices.

| Datum | Source coordinates | Meaning |
|---|---|---|
| `FOOT_UPPER_JOIN_EDGE` | x=0..63, y=0 | TER-005 upper visual join boundary |
| `FOOT_GROUND_JOIN_EDGE` | x=0..63, y=63 | TER-005 lower visual join boundary |

These are source-art datums only. They are not renderer anchors, pivots, destination rectangles, offsets, or transforms. The datum coordinates are treated as the previously owner-approved Model A baseline; the repository search did not locate a standalone datum approval record, so this report does not claim to create a new owner approval.

## 3. Integrity verification

The calibration script decoded all nine source PNGs as 64×64, 8-bit, non-interlaced RGBA and confirmed fully opaque alpha. Current SHA-256 values:

| Asset | SHA-256 |
|---|---|
| TER-002 | `c5ffea87b4dd5515801a49a2e6ee43c4bc5413e1acd952a13ad4499e43dddfc9` |
| TER-003-A | `fa0c6d81a2738edc174e7326b079ff2f1128a48a99015bc8089284d58d29eb53` |
| TER-003-B | `baa3ac5ab5ff474a6f3cb24b82aabf623069143962a7e1a346c2c1258709d238` |
| TER-003-C | `b48ce454545585bba191557ce475beef6d5ee041c893192125e648b47b655774` |
| TER-003-D | `aa91957329845e13a902b673857b994bee2b1ad816a05c6bc7a9a62b39e5e195` |
| TER-005-A | `9f511bc375027cf6ed1b84e2ac4a2adc2bb2114b52272fa028b2502a1c856a50` |
| TER-005-B | `21bc169b89a3de39db8b17ca74519c6f01e32c34478c5cc5f3df63f7f008efa3` |
| TER-005-C | `fb9bac3c40c56d332524d751b626d3edc297a239d95e143e4c1b99f262e30da3` |
| TER-005-D | `d2942161db58e2a0be8d04c3e757460c69f6719c9fc2eecd509c3359de3870c9` |

All four TER-005 hashes match the existing `TER-005/SHA256SUMS.txt` entries and metadata. The TER-002 and TER-003 hashes match their existing metadata/manifests.

## 4. Upper join — TER-003 to TER-005

Comparison: TER-003 row `y=63` against TER-005 row `y=0`, same x index 0..63.

- Pairings measured: 16 of 16.
- VMA-SEAM-01: mean RGB delta ≤14.76 and exact alpha equality.
- Numeric result: **16/16 PASS**.
- Mean RGB delta range: **5.9583–12.9740**.
- All A–D combinations remain permitted; no fixed variant pairing is selected.

This independently reproduces the existing 16-pair measurement set using the calibration fixture. It is a numeric scanline gate, not a claim of pixel-identical RGB edges or final visual acceptance.

## 5. Ground join — TER-005 to TER-002

Comparison: each TER-005 row `y=63` against TER-002 row `y=0`, same x index 0..63.

| TER-005 variant | Mean RGB delta | Exact RGBA match |
|---|---:|---|
| A | 0.0000 | PASS |
| B | 0.0000 | PASS |
| C | 0.0000 | PASS |
| D | 0.0000 | PASS |

Result: **4/4 exact RGBA scanline matches**. The lower source datum is therefore numerically aligned with the TER-002 upper source edge for every TER-005 texture variant.

## 6. Calibration disposition

**PASS — SOURCE-DATUM RELATIONSHIP VERIFIED.**

The source scanline evidence supports the Model A visual relationship:

`TER-003 face bottom → TER-005 foot band → TER-002 ground top`

The TER-005 foot band remains a visual band owned by the same `CliffFeature`; it does not acquire a separate footprint, collision, seam owner, or walkability behavior.

## 7. Explicitly unresolved / blocked

This fixture does not establish or approve:

- Renderer anchor or pivot.
- Source-to-destination scale or logical destination dimensions.
- Draw origin, pixel offset, or placement transform.
- Crop, clipping, overhang, or destination rectangle.
- Z-order / draw order.
- Collision, navigation, passability, or walkability.
- Whether TER-002's renderer transform is reused.
- Any fixed TER-003 ↔ TER-005 A/B/C/D pairing.
- Final composed-map visual QA.

Those decisions remain blocked until a separate renderer-coordinate contract and visual composition harness provide evidence.

## 8. Reproduction

From repository root:

```bash
python3 docs/asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/fixtures/verify-ter005-calibration.py
```

Machine-readable result: `fixtures/ter005-calibration-verification.json`.

No source PNG, runtime asset, editor implementation, staging file, database, or World-of-vendrith checkout was modified. No commit, push, PR, merge, or deployment was performed.
