# TER Role Geometry — Evidence and Owner Approval Packet

**Packet:** `VMA-TER-GEOMETRY-APPROVAL-001`  
**Status:** SOURCE MEASUREMENTS VERIFIED — NUMERIC PLACEMENT DECISIONS OPEN  
**Scope:** TER-003 / TER-004 / TER-005 / TER-007 only; staging review.  
**No runtime implementation, asset binding, or repository integration is authorized.**

## 1. What is measured and safe to state

- All 16 primary images (A–D for each of four roles) are native 64×64 RGBA PNGs.
- All 16 images are fully opaque (alpha 255 for all 4,096 pixels). No alpha-derived crop or transparent padding exists.
- The only source rectangle evidenced for every image is the complete source canvas: `(x=0, y=0, width=64, height=64)`.
- TER-004 grass-palette masks are irregular descriptive masks, not crop rectangles. Cropping to those masks would discard part of the opaque cliff artwork.
- TER-007 A/B/C/D are distinct opaque composite corner artworks; do not split them into TER-003/004/005 layers.
- Source edge compatibility and topology fixtures establish documented adjacency only. They do not establish destination placement or overlap ownership.

Full hashes and per-file pixel measurements are recorded in `../source-art-measurements/TER-SOURCE-ART-GEOMETRY-MEASUREMENTS.json` and its companion report.

## 2. Scale evidence — carefully separated by authority

| Evidence | What it establishes | What it does not establish |
|---|---|---|
| TER-007 metadata states a 32×32 logical game cell and nearest-neighbor 2× source art | TER-007 package authoring convention is 64px source for a stated 32px logical cell | It does not prove the current target renderer uses that convention for every role, the destination bounds, or the placement anchor |
| TER-003/004/005 native files are 64×64 opaque | Source dimensions only | No universal 32px destination size or scale for those roles |
| Existing scale sweep at 0.50× / 0.75× / 1.00× | Mathematical destination/overhang consequences against a 32×32 example cell | No visual/runtime correctness; no scale is approved by the sweep |
| Target renderer ground path uses `document.tileSize` | Ground-cell reference transform | Does not establish overlay transform or cliff feature footprint |

**Disposition:** 0.50× is a documented candidate for a 32px destination, and TER-007 metadata contains a 2× source-density convention. Neither is promoted to a universal renderer rule in this packet. Geometry must be role-profiled and verified against actual authored feature semantics and Pixi output.

## 3. Role-by-role geometry decision matrix

| Role | Source assets | Source crop | Scale / destination | Anchor | Offset / bounds | Clip / overlap |
|---|---|---|---|---|---|---|
| `CLIFF_RIDGE_TOP` / TER-004 | A–D, full 64×64 opaque | Full canvas evidenced; smaller crop unsupported | OPEN | OPEN | OPEN | OPEN; opaque turf + wall composition |
| `CLIFF_FACE` / TER-003 | A–D, full 64×64 opaque | Full canvas evidenced; smaller crop unsupported | OPEN | OPEN | OPEN | OPEN; opaque face tile |
| `CLIFF_FOOT` / TER-005 | A–D, full 64×64 opaque | Full canvas evidenced; smaller crop unsupported | OPEN | OPEN | OPEN | OPEN; opaque foot transition |
| `CLIFF_CORNER_OUTER_LEFT` / TER-007-A | Fixed authored orientation, opaque composite | Full canvas evidenced; smaller crop unsupported | OPEN | OPEN | OPEN | OPEN; composite suppression/neighbor overlap required |
| `CLIFF_CORNER_OUTER_RIGHT` / TER-007-B | Fixed authored orientation, opaque composite | Full canvas evidenced; smaller crop unsupported | OPEN | OPEN | OPEN | OPEN; composite suppression/neighbor overlap required |
| `CLIFF_CORNER_INNER_LEFT` / TER-007-C | Fixed authored orientation, opaque composite | Full canvas evidenced; smaller crop unsupported | OPEN | OPEN | OPEN | OPEN; composite suppression/neighbor overlap required |
| `CLIFF_CORNER_INNER_RIGHT` / TER-007-D | Fixed authored orientation, opaque composite | Full canvas evidenced; smaller crop unsupported | OPEN | OPEN | OPEN | OPEN; composite suppression/neighbor overlap required |

The full source canvas is a source-texture rectangle, not an approved destination rectangle. Destination scale, anchor, and clipping remain independent fields.

## 4. Anchor candidates — no role assignment made

The existing experiment tested nine generic anchor candidates: top-left, top-center, top-right, center-left, center, center-right, bottom-left, bottom-center, bottom-right. These are candidate coordinate points only. No evidence currently maps any of these points to a TER semantic role.

The approved logical coordinate convention remains:
- integer `(x,y)` logical cells;
- cell origin is top-left;
- cell centers and edge midpoints derive from cell bounds;
- boundary segments are directed;
- source crop remains source-image pixels;
- destination placement is expressed in logical tile units before renderer conversion.

**Still required:** select a named anchor per role and identify the logical feature boundary/cell to which that anchor attaches.

## 5. Required composition decisions

The owner-approved semantic draw order remains:
`GROUND_BASE → CLIFF_FOOT → CLIFF_FACE → CLIFF_RIDGE_TOP → WORLD_OBJECTS → EDITOR_SELECTION_AND_DEBUG`.

Additional decisions are required before geometry can be frozen:
1. Whether each role is positioned by a cell anchor, a directed boundary midpoint, or a feature-relative anchor.
2. Whether TER-004/003/005 placements occupy one logical cell or extend over multiple logical cells.
3. How TER-007 opaque composite corners suppress or replace straight ridge/face/foot placements in their footprint.
4. Which feature/map bounds own clipping at map edges and where opaque artwork may cover adjacent terrain.
5. Whether the scale profile is expressed as a fixed source-to-logical ratio or a document-tile-size-derived rule; the result must be explicit and stable.
6. Which exact feature fixtures define expected destination bounds for straight cliff, outer headland, inner alcove, turns, and map edges.

## 6. Approval record — intentionally unfilled

No numeric geometry has been approved by this packet. Do not change the fields below without a separate explicit owner decision.

| Decision | Proposed value | Owner status |
|---|---|---|
| TER-004 scale / destination size | TBD | NOT APPROVED |
| TER-004 anchor / attachment boundary | TBD | NOT APPROVED |
| TER-003 scale / destination size | TBD | NOT APPROVED |
| TER-003 anchor / attachment boundary | TBD | NOT APPROVED |
| TER-005 scale / destination size | TBD | NOT APPROVED |
| TER-005 anchor / attachment boundary | TBD | NOT APPROVED |
| TER-007 A/B/C/D scale / destination size | TBD | NOT APPROVED |
| TER-007 composite footprint / anchor | TBD | NOT APPROVED |
| offsets / overhang | TBD | NOT APPROVED |
| clip / occlusion ownership | TBD | NOT APPROVED |

## 7. Exit gate

Geometry may be added to the staging planner only when the role-specific values above are explicitly approved and accompanied by fixture-backed expected bounds. Runtime Pixi implementation and actual-renderer golden tests remain separate authorizations.

## 8. Governance

- Source PNGs: read-only; hashes unchanged.
- Existing scale/anchor sweep: retained as experiment, not promoted to golden.
- Planner: unchanged; no numeric geometry values inserted.
- Runtime / MapDocument / MapLayerKind / asset bindings: unchanged.
- Commit / push / PR / merge / deployment / World-of-vendrith integration: not performed.

## 9. Visual coordinate reference

`TER-SOURCE-COORDINATE-REVIEW-BOARD.svg` displays all 16 exact source variants at 4× nearest-neighbor size, with source-coordinate guides every 8 pixels and a visual center crosshair. The guides are only for discussing visible pixel locations. The center crosshair is not a proposed anchor, and the grid does not authorize cropping, scaling, offsets, or destination bounds. The adjacent JSON records the source paths and SHA-256 hashes embedded in the board.
