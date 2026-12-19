# Anchor & Footprint Candidate Review — TER Cliff Roles

**ID:** `VMA-TER-ANCHOR-REVIEW-001`  
**Status:** VISUAL REVIEW COMPLETE — CANDIDATES NOT OWNER-APPROVED  
**Scope:** source-semantic hypotheses only; no renderer coordinates are assigned.

## 1. Visual findings from all 16 native variants

- **TER-003 A–D:** opaque dirt-face tiles with varied surface detail. No alpha edge or transparent attachment marker. A/B/C/D remain authored variants; filename order does not establish orientation.
- **TER-004 A–D:** opaque grass-over-dirt transition artwork. The grass contour occupies the upper region and is irregular; the dirt cliff body remains part of the same image. The grass mask is not a crop rectangle.
- **TER-005 A–D:** opaque dirt foot-transition artwork. No alpha marker defines a bottom attachment line; variant identity is preserved.
- **TER-007 A/B:** outer-corner composite forms; **C/D:** inner-corner composite forms. All four are opaque, with grass and dirt integrated into one image. They cannot be safely layered as transparent corner overlays.

## 2. Competing anchor models to evaluate

| Model | Definition | Benefit | Risk / missing evidence | Status |
|---|---|---|---|---|
| `CELL_ORIGIN` | Place the complete 64×64 source at the logical cell's top-left origin; no offset | Simple, deterministic, compatible with cell-addressed source assets | May not align the grass/face/foot seams; no destination scale or footprint proof | Candidate only |
| `FEATURE_BOUNDARY` | Attach a role-specific named source landmark to a logical feature boundary or edge midpoint | Expresses actual cliff topology and can support multi-cell features | Source landmark and boundary ownership must be explicitly identified per role | Candidate only |
| `FEATURE_BOUNDS` | Place by an explicit feature-relative rectangle/footprint; source and destination bounds independently declared | Supports overhang and opaque corner composites | Requires approved feature dimensions, crop, scale, and clipping rules | Candidate only |

No model is selected. In particular, the fact that source canvas is 64×64 does not prove a one-cell destination footprint.

## 3. Role-specific attachment hypotheses (not approvals)

| Role | Candidate semantic attachment | Alternative to test | Do not infer |
|---|---|---|---|
| TER-004 `CLIFF_RIDGE_TOP` | Grass/dirt transition contour associated with the upper cliff boundary | Full-cell origin with no semantic attachment | Crop to grass mask; thin-strip destination; exact top-edge anchor |
| TER-003 `CLIFF_FACE` | Face region associated with the vertical cliff boundary below ridge | Full-cell origin | Wall height, walkability, vertical anchor, rotation mapping |
| TER-005 `CLIFF_FOOT` | Lower cliff-to-ground transition associated with cliff base | Full-cell origin | Bottom-edge anchor, walkable region, required overlap amount |
| TER-007-A/B outer corners | Composite attached to an outer-turn feature footprint | Full-cell origin as a single opaque placement | 2×2 decomposition, transparent corner cutout, automatic suppression rules |
| TER-007-C/D inner corners | Composite attached to an inner-turn feature footprint | Full-cell origin as a single opaque placement | 2×2 decomposition, mirrored orientation, band/occlusion policy |

## 4. Minimum fixture set for candidate comparison

1. Straight ridge → face → foot vertical stack, with adjacent ground.
2. Outer-left and outer-right headland corners using TER-007-A/B.
3. Inner-left and inner-right alcove corners using TER-007-C/D.
4. Each corner connected to a straight ridge and a face/foot continuation.
5. Feature at each map edge and map corner, to expose clipping/overhang behavior.
6. Same logical feature rendered at at least two `document.tileSize` values after scale policy is approved.

For each fixture, compare `CELL_ORIGIN` and `FEATURE_BOUNDARY`/`FEATURE_BOUNDS` as separate candidate plans. A plan is not valid merely because source edges visually touch in a 64×64 contact sheet; destination composition must be evaluated in the actual renderer later.

## 5. Proposed decision order

1. Owner selects the semantic attachment model per role (cell origin, boundary landmark, or feature bounds).
2. Owner names the logical attachment target (cell origin, edge midpoint, directed boundary, or feature-relative bounds).
3. Source landmark coordinates are measured from the coordinate board only if a stable visual landmark exists; otherwise the source anchor must be authored explicitly.
4. Destination scale and footprint are defined independently of source crop.
5. Offset, overhang, clip and opaque-overlap ownership are specified.
6. TER-007 corner suppression and role-to-band mapping are decided separately.
7. Only then add a versioned geometry profile to the staging planner and build actual Pixi golden tests.

## 6. Current recommendation

Do not approve a universal anchor for all roles. Keep `CELL_ORIGIN` as a baseline comparison candidate, not a production default. Evaluate `FEATURE_BOUNDARY` for TER-004/003/005 and `FEATURE_BOUNDS` for TER-007 composites, but require fixture-backed visual evidence before selecting any. This recommendation does not assign numeric values or authorize implementation.

## 7. Governance

All 16 source images were inspected read-only. No PNG changed. No anchor, scale, offset, crop, destination bounds, clip policy, or TER-007 overlap rule was inserted into the planner. Runtime, MapDocument, MapLayerKind, asset bindings, commit/push/PR/merge/deploy and World-of-vendrith integration remain untouched.
