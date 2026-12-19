# Full Terrain Chain Compatibility Report

**Status:** SOURCE EDGE EVIDENCE RECONCILED — RENDERER VALIDATION PENDING  
**Chain:** `TER-001/grass_base.png → TER-004 ridge → TER-003 face → TER-005 foot → TER-002/dirt_base_v2.png`

## 1. Consolidated directed-link results

| Directed relationship | Measurement coverage | Exact result | Classification |
|---|---:|---:|---|
| TER-001 grass → TER-004 ridge turf reference | 4 variants × 64 pixels | 4/4 rows exact | Pixel-exact source texture continuity reference; not an anchor |
| TER-004 ridge → TER-003 face | 16 pairs × 64 pixels | 4/16 pairs exact; all 16 measured | Source-edge observations; no pairing rule approved |
| TER-003 face → TER-005 foot | 16 pairs × 64 pixels | 0/16 pairs exact; maximum 34/64 | Similarity screen only; no pairing selected |
| TER-005 foot → TER-002-v2 ground | 4 variants × 64 pixels | 4/4 exact | Pixel-exact source-edge equality |

## 2. Interpretation by link

### TER-001 → TER-004
All four TER-004 turf reference rows (row y=0) match the TER-001 grass-base row (row y=0) across all 64 RGBA pixels. This is a measured texture-continuity reference inside the already owner-approved single TER-004 ridge placement. It is not a placement anchor or renderer origin.

### TER-004 → TER-003
All 16 A–D combinations were measured. Four combinations are byte-identical at the compared source rows; the other 12 are not. This is useful evidence, but it does not authorize same-suffix pairing or any other variant selection. Preserve all 16 observations.

### TER-003 → TER-005
All 16 combinations were measured. None is byte-identical; the highest exact-pixel count is 34/64. Do not choose a pairing from the highest score. The source-edge comparison does not establish a rendered seam or authored variant relationship.

### TER-005 → TER-002
Each of the four TER-005 bottom rows is byte-identical to the single TER-002-v2 top row: 64/64 RGBA pixels, zero RGB distance, zero alpha mismatches. This confirms the measured source-edge equality only.

## 3. Evidence classification

- **Pixel-exact source evidence:** TER-001↔TER-004 turf reference (4/4 rows); TER-005↔TER-002-v2 (4/4 rows); four exact combinations within the TER-004↔TER-003 16-pair matrix.
- **Measured visual compatibility / unresolved pairing:** TER-004↔TER-003 retains all 16 measurements; TER-003↔TER-005 retains all 16 similarity measurements.
- **Unresolved geometry:** anchor coordinates, scale, offsets, crop, destination bounds/footprints, clipping, overlap, and renderer placement remain unapproved.
- **Pending renderer validation:** no conclusion about final rendered seam continuity can be drawn from source-row equality alone.

## 4. Decision and safety boundary

The owner-approved TER-004 Option A remains one ridge placement attached to the cliff feature’s authoritative top boundary. The TER-004 turf and cliff-facing observations remain internal visual references, not two independent anchors. TER-003 and TER-005 remain distinct visual bands; their logical attachment ownership is still open. Collision and walkability remain independent of artwork.

This report does not approve any variant pairing, anchor, scale, offset, crop, destination footprint, clipping, overlap, renderer placement, collision, or walkability. It does not modify assets or runtime and does not authorize repository integration. All artifacts are staging-only.

## 5. Source evidence

- `TER-004-VISUAL-LANDMARK-MEASUREMENTS.md/.json`
- `TER-004-TER-003-EDGE-COMPATIBILITY.md/.json`
- `TER-003-TER-005-EDGE-COMPATIBILITY.md/.json`
- `TER-005-TER-002-EDGE-COMPATIBILITY.md/.json`
- Machine-readable aggregation: `FULL-TERRAIN-CHAIN-COMPATIBILITY.json`
