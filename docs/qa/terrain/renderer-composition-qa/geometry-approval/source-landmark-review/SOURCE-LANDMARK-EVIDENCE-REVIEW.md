# TER Source Landmark Evidence Review

**Contract:** `VMA-TER-SOURCE-LANDMARK-EVIDENCE-001`  
**Status:** `SOURCE_PIXEL_LANDMARK_INVENTORY_COMPLETE_NO_ANCHORS_APPROVED`  
**Scope:** TER-003 / TER-004 / TER-005 / TER-007, all primary A–D variants.  
**Method:** read-only native PNG decode; zero-based source pixel coordinates; no resampling or asset edits.

## 1. Authority boundary

This review records measurable pixel observations only. It does not promote visible pixels, palette masks, source edges, or asset canvas corners into logical anchors, logical feature footprints, destination bounds, crop rectangles, offsets, or clip rules. All source files remain read-only.

The exact eight-color grass palette is loaded from `TER-004/metadata.json` (`grass_colors_from_VMA_GRASS_003`). The analyzer decodes the native RGBA PNG scanlines and records per-column/per-row grass-mask spans plus top/bottom edge fingerprints. The JSON is the reproducible machine-readable evidence.

## 2. Reconciled source observations

| Role | Variant | Grass-palette pixels | Grass-mask bbox (inclusive) | What can safely be said |
|---|---|---:|---|---|
| TER-003 face | A–D | 0 each | none | No grass-palette landmark; full opaque face canvas only |
| TER-004 ridge | A | 1,645 | `[0,0,63,31]` | Irregular grass/soil contour, not a crop |
| TER-004 ridge | B | 1,648 | `[0,0,63,29]` | Irregular grass/soil contour, not a crop |
| TER-004 ridge | C | 1,538 | `[0,0,63,30]` | Irregular grass/soil contour, not a crop |
| TER-004 ridge | D | 1,661 | `[0,0,63,31]` | Irregular grass/soil contour, not a crop |
| TER-005 foot | A–D | 0 each | none | No grass-palette landmark; full opaque foot canvas only |
| TER-007 outer | A | 701 | `[36,0,63,27]` | Grass mask is concentrated at the right/top region; not a destination footprint |
| TER-007 outer | B | 699 | `[0,0,27,27]` | Grass mask is concentrated at the left/top region; not a destination footprint |
| TER-007 inner | C | 2,683 | `[0,0,63,63]` | Mask spans full canvas; bbox is non-discriminating and unusable as footprint |
| TER-007 inner | D | 2,686 | `[0,0,63,63]` | Mask spans full canvas; bbox is non-discriminating and unusable as footprint |

All 16 images remain 64×64 RGBA and alpha `[255]`. The mask is a palette classification, not a semantic silhouette: TER-007 C/D demonstrate why a palette bbox cannot stand in for geometry.

## 3. Role-specific landmark disposition

### TER-004 — ridge/top

The grass palette spans the full image width in all four variants. A dedicated follow-up review now records two internal visual references: (1) source row `y=0`, which matches row `y=0` of `TER-001/grass_base.png` exactly for all four variants; and (2) the per-column lower envelope of exact grass-palette pixels, whose Y range varies by variant (A 18–31, B 16–29, C 17–30, D 21–31). These are visual continuity/profile observations only. The lower envelope is a palette-mask profile, not a semantic silhouette or unique ridge anchor. See `TER-004-VISUAL-LANDMARK-MEASUREMENTS.md` and `.json` for the 64-column profiles. Do not crop to the mask or use its bbox as the ridge destination rectangle. The owner-approved logical model remains one ridge placement attached to the cliff feature’s authoritative top boundary; the two visual references do not create separate logical anchors.

### TER-003 — face

No pixels match the shared grass palette. The source top and bottom rows can be fingerprinted and compared with adjacent assets, but no color threshold in the available metadata isolates a semantic face anchor or face bounds. Existing TER-004-bottom ↔ TER-003-top and TER-003-bottom ↔ TER-005-top measurements remain adjacency evidence only.

### TER-005 — foot

No pixels match the shared grass palette. The foot transition is opaque and integrated across its full canvas. The source top edge is an adjacency edge to the face; the bottom edge is an adjacency edge to lower ground. Neither edge establishes the renderer origin or destination bounds.

### TER-007 — corners

A/B grass masks are localized to opposite upper corners (A right, B left), which is consistent with their authored outer-left/outer-right package labels. C/D masks span the complete 64×64 canvas, so their grass-mask bbox cannot distinguish a corner anchor or footprint. All four remain opaque composite art and fixed authored orientations; do not decompose, rotate, mirror, or clip them based on these masks.

## 4. Candidate-model implications (no ranking)

- `CELL_ORIGIN`: source image origin is observable, but no evidence connects it to the logical feature origin.
- `FEATURE_BOUNDARY`: TER-004 contour and source-edge joins are observable, but no single contour pixel or edge midpoint is proven to be the semantic attachment point.
- `FEATURE_BOUNDS`: logical footprint remains defined by the separately approved grid geometry contract; no source-pixel bbox proves the rendered destination bounds.

Therefore this evidence does not rank the three candidate models and does not reduce the geometric blockers in the 96-row symbolic comparison matrix.

## 5. Required next evidence

1. Owner visual review must nominate named *semantic landmarks* per role (for example, attachment boundary, topmost turf datum, face/foot seam datum, corner junction datum) using the coordinate board.
2. Record exact source coordinates only after each nominated landmark is visibly unambiguous across A–D; retain per-variant coordinates where the contour differs.
3. Separately define the logical feature boundary/footprint each landmark attaches to.
4. Define candidate destination scale and bounds in a renderer-neutral table, preserving the 32px default as a baseline rather than assuming every document uses it.
5. Only then generate role-specific fixture bounds and request explicit owner approval. Actual Pixi golden renders remain a separate later authorization.

## 6. Governance

- Source PNGs and archive: unchanged; read-only.
- Runtime, planner, MapDocument, asset bindings: unchanged.
- Numeric anchors, destination bounds, crop, scale and clip: not assigned or approved.
- Candidate model decision: none.
- Commit, push, PR, merge, deployment and World-of-vendrith integration: not performed.
