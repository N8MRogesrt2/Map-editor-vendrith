# Cliff Geometry Audit — 2026-11-27

- Target repository: `Map-editor-vendrith`
- Audit scope: TER-003 / TER-004 / TER-005 / TER-007 and logical cliff geometry ownership
- Audit mode: repository evidence review + existing standalone fixture execution
- Runtime implementation: NOT AUTHORIZED / NOT PERFORMED
- Asset integration: NOT AUTHORIZED / NOT PERFORMED
- Disposition: **LOGICAL GEOMETRY CONTRACT RECONCILED; RENDERER AND COMPOSED VISUAL GATES OPEN**

## 1. Executive result

The current approved logical geometry model is internally coherent when the normative decisions are read in their correct precedence:

1. Each `CliffFeature` owns one stable logical footprint and elevation.
2. The sidecar owns one map-wide `boundarySegments` collection. A geometric edge is represented once, never duplicated inside each feature.
3. Each boundary segment has exactly one owner. For unequal elevations, the higher feature owns the edge; for equal elevations, the lexicographically smaller stable feature ID is the deterministic record owner and no cliff art is emitted.
4. TER-003, TER-004, TER-005, and TER-007 are visual roles derived from this same logical cliff topology. None creates a second logical footprint or an independent cliff geometry owner.
5. TER-005 Model A is one visual foot band belonging to the same `CliffFeature` whose wall uses TER-003. It does not create a second footprint, collision feature, navigation surface, or walkability rule.

This reconciles the phrase “one CliffFeature owns the cliff geometry” with map-wide shared-edge ownership: it means one feature owns its own footprint and associated wall geometry; it does not mean the entire map has only one CliffFeature. The map-wide edge collection prevents duplicate ownership where multiple features touch.

## 2. Normative geometry contract

The controlling baseline is the owner-approved logical model in `CLIFF-OVERLAY-GEOMETRY-SPEC-DRAFT.md`, sections 12 and 14, corroborated by `WORLD-OF-VENDRITH-CLIFF-FEATURE-RECONCILIATION.md`, section 9 and its map-wide ownership update.

### 2.1 Feature and boundary ownership

- Grid coordinates: integer cells; x east, y south; vertices are integer cell-corner coordinates.
- `CliffFeature`: stable map-scoped ID, geometry version 1, non-overlapping `footprintCells`, integer elevation.
- `CliffFeaturesSidecar`: map identity, feature collection, and a single map-wide `boundarySegments` collection.
- Each segment: stable ID, one-cell axis-aligned directed edge, one `ownerFeatureId`, optional `adjacentFeatureId`, and explicit low-side elevation.
- Direction keeps the owning high-ground footprint on the directed edge's left side.
- Unequal-height shared edge: higher feature is sole owner; lower feature does not emit an opposing duplicate.
- Equal-height shared edge: one record only, deterministic lexical owner, no cliff art.
- Exterior side: `adjacentFeatureId = null`; outside/lower-side elevation remains explicit.
- A footprint cell belongs to at most one feature. Ground material and collision/navigation remain separate authorities.
- No diagonal, curved, multi-cell-long, zero-length, or fractional geometry is permitted in this first increment.

### 2.2 Asset responsibilities

| Asset | Sole visual responsibility | Variant semantics | Geometry ownership |
|---|---|---|---|
| TER-003 | Vertical cliff-face wall | A–D are non-directional texture variants | Derived from the owning CliffFeature boundary/height |
| TER-004 | Grass-over-cliff ridge / upper lip | A–D are horizontal ridge texture variants, not compass directions | Derived from top boundary/turn topology |
| TER-005 | One lower cliff-foot visual band | A–D are non-directional texture/silhouette variants | Same CliffFeature as TER-003; no separate footprint |
| TER-007 | Explicit corner transition art | A outer-left; B outer-right; C inner-left; D inner-right | Selected from directed boundary turn topology |

TER-007 source orientation is authored and fixed. Mirroring or rotating an image to synthesize a missing role is prohibited. TER-003/004/005 variants must not be interpreted as directional merely because their letters differ.

### 2.3 Ground and gameplay separation

- TER-002 remains the walkable dirt-ground candidate.
- TER-005 is a visual transition band; it is not a ground tile.
- TER-003 is a non-walkable wall-face visual; its opaque pixels do not define collision.
- TER-004's upper turf surface walkability is a separate gameplay decision and remains unresolved.
- TER-007 corner art does not independently create collision or navigation geometry.
- Cliff footprints do not rewrite ground cells or implicitly create collision.

## 3. Visual stack and role relationships

The authored visual relationship from upper surface to lower ground is:

`VMA-GRASS-003 → TER-004 ridge → TER-003 face → TER-005 foot → TER-002 lower dirt`

This is a visual adjacency/stack description, not a renderer z-index prescription. The existing draft's proposed semantic draw bands (lower ground, foot, face, ridge, then objects) remain a provisional back-to-front ordering only; numeric z-index, anchor, crop, destination rectangle, clipping, overlap, and final draw-order behavior are not approved by this audit.

Role relationships:

- TER-004 caps the upper boundary and visually overhangs the face; no vertical TER-004 self-stacking.
- TER-003 fills the vertical face role beneath the ridge.
- TER-005 joins the bottom of the face to the upper boundary of lower ground, per the approved Model A source datums.
- TER-007 replaces/finishes outer and inner turns using its exact authored orientation. It is topology-derived, not a generic neighbor-mask guess.

## 4. Evidence reconciliation and stale-record findings

### 4.1 Normative contract precedence

The following older text is superseded and must not be treated as the active schema direction:

- `CLIFF-OVERLAY-GEOMETRY-SPEC-DRAFT.md` section 4.1 shows an illustrative `boundary` array nested inside `CliffFeature`. The later normative sections 12 and 14 place `boundarySegments` once at sidecar/map scope.
- `WORLD-OF-VENDRITH-CLIFF-FEATURE-RECONCILIATION.md` section 8 shows an earlier conceptual sketch with `boundarySegments` inside each feature. Section 9 and the later owner decision update supersede that placement.
- Section 4.3 of the overlay draft is an earlier primitive approval note; section 12 is the normative frozen contract and must control.

No original historical document was rewritten during this audit. This report records precedence rather than silently altering source evidence.

### 4.2 Face-to-foot evidence stale note

`CLIFF-OVERLAY-GEOMETRY-SPEC-DRAFT.md` section 16 says TER-003/TER-005 edge values were unverified. That statement is superseded by sections 17–18, `fixtures/ter003-ter005-edge-verification.json`, and the new `fixtures/TER-005-CALIBRATION-REPORT.md`.

Current evidence:
- TER-003 bottom row y=63 → TER-005 top row y=0: 16/16 combinations pass owner-set VMA-SEAM-01 (mean RGB ≤14.76 and exact alpha equality).
- TER-005 bottom row y=63 → TER-002 top row y=0: 4/4 variants match exact RGBA.
- These are source-scanline checks, not renderer or composed-map visual acceptance.

### 4.3 Machine-readable stale QA disposition

`fixtures/cliff-geometry-contract-verification.json` contains a contradictory nested `faceFootPixelVerification.qaDisposition` string claiming no numeric threshold or approved pairing matrix exists, while the same object reports `PASS_ALL_16_NUMERIC_EDGE_GATES` and includes owner-set VMA-SEAM-01. Sections 17–18 and the dedicated TER-005 calibration report establish the current result.

The stale nested string is a documentation/data hygiene defect. It was not edited in place to preserve audit provenance. A future controlled reconciliation should update that field and regenerate the verification artifact from its authoritative source, not hand-edit a generated report.

### 4.4 Approval status versus archive-time status

The consolidated archive manifest records historical package-time candidate states. The separate owner addendum explicitly approves TER-006 and TER-007 as of 2026-11-23. These records are not interchangeable: use the addendum for current owner approval, while retaining the archive manifest as a historical record. TER-007 approval does not imply license clearance, runtime acceptance, or integration.

## 5. Existing geometry fixture execution

The standalone Node harness `fixtures/verify-cliff-geometry-contract.mjs` was executed during this audit and exited successfully. Its machine-readable result reports top-level `PASS`.

Verified fixture coverage:
- 5/5 elementary footprint fixtures.
- 4 direction/orientation probes.
- 2 negative probes (reversed perimeter edge and diagonal replacement edge).
- 4 shared-boundary cases (high-west/low-east, low-west/high-east, equal height, one high center with three lower neighbors).
- 3 complex topology cases (four-way junction, diagonal-only corner contact, convex/concave turns).
- TER-007 A/B/C/D role lookup and four source hashes.
- Existing seam evidence: TER-007 corner joins, corner-to-ridge joins, TER-004/TER-003 4×4 matrix, TER-003/TER-005 4×4 matrix, and TER-005/TER-002 exact edge.

Detailed case-by-case coverage is recorded in `fixtures/CLIFF-GEOMETRY-REGRESSION-MATRIX-2026-11-27.md`.

## 6. Open gates — do not infer approval

The audit does not close these gates:

1. Renderer-neutral placement table and source-to-destination calibration for TER-003/004/005/007.
2. Anchor/pivot, crop, destination size, offset, clipping/occlusion, overhang, and numeric draw order.
3. Runtime topology-to-TER-007 resolver and actual image composition.
4. Full composed-map visual QA at representative 3×3, 5×5, multi-row, and junction arrangements.
5. Collision/navigation/passability and TER-004 top-surface walkability gameplay rules.
6. Persistence, snapshot/version migration, undo/redo, and sidecar adoption in the editor.
7. License/provenance clearance and owner review for TER-003/004/005; TER-007 owner approval does not clear its license.
8. Holes/nested loops and disconnected multi-loop features, which remain outside the first geometry increment.

## 7. Final disposition

**PASS — LOGICAL CLIFF GEOMETRY OWNERSHIP AND SOURCE ROLE CONTRACT RECONCILED.**

The map-wide ownership model, one-feature footprint ownership, and TER-003/004/005/007 visual responsibilities can coexist without duplicate geometry ownership. Existing logical fixtures pass within their stated scope.

**NOT APPROVED:** renderer implementation, asset binding, composed visual acceptance, gameplay/collision rules, persistence migration, runtime integration, or deployment.

No source PNG, runtime asset, editor implementation, staging file, database, or World-of-vendrith checkout was modified. No commit, push, PR, merge, branch operation, or deployment was performed.
