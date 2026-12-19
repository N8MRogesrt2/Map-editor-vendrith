# TER-003–TER-007 Repository Contract Reconciliation

**Status:** EVIDENCE RECONCILIATION COMPLETE — TER-003 AND TER-005 MODEL A OWNER-APPROVED; TER-007 LOGICAL OWNERSHIP OPEN  
**Purpose:** Compare the staging landmark questions against the repository's existing terrain and cliff-overlay contracts.  
**Scope:** Read-only review of repository documentation and available source-file inventory. No runtime renderer was found or modified in this pass.

## 1. Evidence hierarchy and limitations

The strongest in-repository role contract is `docs/asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/WORLD-BUILDER-CLIFF-SNOW-TEST-CONTRACT.md` (dated 2026-11-23; explicitly specification-only, not implemented, executed, or integrated). The role-specific geometry requirements are in `CLIFF-OVERLAY-GEOMETRY-SPEC-DRAFT.md` sections 5–8. These documents define intended semantics, not measured renderer coordinates.

The source tree search did not locate a cliff-overlay runtime renderer or TER-003/004/005/007 runtime binding in the current Map-editor-vendrith app source paths. Therefore no runtime behavior can be used to settle the open semantic questions.

## 2. Reconciled role evidence

| Asset family | Existing repository contract | What it supports | What it does not establish |
|---|---|---|---|
| TER-004 A–D | One horizontal grass-to-cliff ridge transition row; a single continuous ridge row for a straight edge; anchor concept references the authoritative top boundary of the cliff feature. | The current written contract describes one ridge role / one top-boundary attachment concept, not two separately approved anchors. | Exact pixel landmark, whether art review should name separate visual subfeatures, crop, offset, overlap, or destination bounds. |
| TER-003 A–D | Vertical cliff-face artwork below the ridge; A–D are texture variants. Face segment placement derives from cliff feature height and boundary. | Face is a separate visual band from ridge and foot. | Exact upper/lower source pixel joins, segment origin, segment count, crop, or independent anchor coordinates. |
| TER-005 A–D | Lower transition band between face and lower ground; aligns conceptually to face bottom and lower-ground upper boundary. | Foot is a separate visual band from face and lower ground. | Whether foot changes collision/walkability. The contract explicitly keeps collision/passability separate from artwork. |
| TER-007 A/B/C/D | Fixed authored roles: outer-left, outer-right, inner-left, inner-right; exact authored orientation, no mirroring/rotation. | The four semantic topology roles are already defined in the written contract. | Exact logical vertex coordinate, source anchor, destination footprint, overlap with ridge/face/foot, or clipping. |

## 3. Important separation: visual bands vs logical boundary ownership

The five-band art-direction stack is documented as:

`TER-001 grass → TER-004 ridge → TER-003 face → TER-005 foot → TER-002 lower dirt`.

That stack does not imply five independently walkable surfaces or five independently persisted terrain rows. The contract requires a separate cliff feature/boundary representation and a renderer-neutral overlay plan. Sprite pixels do not define collision or passability.

The geometry spec also records an owner-approved logical geometry primitive: grid-aligned `footprintCells` plus directed boundary segments with integer grid-vertex endpoints and an explicit elevation relationship. This is approval of the logical primitive only, not a persisted schema or pixel placement. It gives a vocabulary for discussing logical boundary ownership, but it does not assign the TER-004 source pixels to a coordinate.

## 4. TER-004 owner decision — Option A approved

The owner selected **Option A**: TER-004 A–D are modeled as **one ridge placement attached to the cliff feature’s authoritative top boundary**. The turf-facing edge and cliff-facing transition may be documented as separate visual landmarks inside the artwork, but they are not separate logical boundaries and do not create independent placement anchors.

This decision resolves the semantic model only. The exact source-pixel landmarks for both visible edges still require a separate per-variant visual measurement and nomination pass. No coordinate is inferred or approved here.

## 5. TER-003 and TER-005 decision refinement

The written stack supports distinct visual bands: face (TER-003) and foot (TER-005). It also supports separate conceptual joins: ridge-to-face, face-to-foot, and foot-to-lower-ground. These are composition relationships, not yet source-coordinate anchors.

The owner has selected **Model A — Derived from one cliff feature** for TER-003 A–D. One cliff feature owns the complete geometry; its footprint, height/elevation, and boundary model determine both the upper ridge-to-face and lower face-to-foot relationships. TER-003 remains one face segment with no independent logical anchor; this rule is shared across A–D. This is logical ownership only, not a persisted schema or coordinate approval. TER-005 seam ownership is now owner-approved as Model A — Derived transition, shared across A–D: the upper join derives from the same CliffFeature lower boundary, and the lower join is constrained by the TER-002 lower-ground upper boundary. TER-005 remains a visual band with no independent logical seam or footprint. Its collision/walkability intent remains explicitly separate and must not be inferred from the sprite.

## 6. TER-007 decision refinement

The four fixed topology roles are already explicit in the repository contract. The remaining owner review should focus on the logical vertex/boundary owner for each corner junction and the intended relationship to the ridge/face/foot bands. No new directional interpretation, transform, or coordinate is proposed.

## 7. Gate status

| Gate | Result |
|---|---|
| Existing asset-role vocabulary reconciled | COMPLETE |
| TER-004 one-row / top-boundary contract identified | COMPLETE |
| TER-003 face and TER-005 foot visual-band separation identified | COMPLETE |
| TER-007 fixed topology roles reconciled | COMPLETE |
| Runtime renderer evidence | NOT FOUND IN CURRENT APP SOURCE SEARCH |
| TER-004 A–D single-placement semantic model | OWNER-APPROVED (Option A) |
| TER-003/004/005/007 semantic roles, fixed orientations and documented adjacency | OWNER-APPROVED visual/logical mapping |
| TER-003 A–D seam logical ownership | OWNER-APPROVED — Model A, derived from one cliff feature; one face segment, no independent anchor |
| TER-005 A–D seam logical ownership | OWNER-APPROVED — Model A derived transition; source coordinates remain blocked |
| TER-007 vertex/footprint ownership | OPEN — separate owner review remains required |
| Source pixel landmark coordinates | BLOCKED |
| Anchor / scale / destination footprint / clip / overlap | BLOCKED |
| Runtime changes or World-of-vendrith integration | NOT AUTHORIZED; NONE PERFORMED |

## 8. References

- `WORLD-BUILDER-CLIFF-SNOW-TEST-CONTRACT.md`, sections 1, 3.1–3.5, 4.
- `CLIFF-OVERLAY-GEOMETRY-SPEC-DRAFT.md`, sections 4.3, 5–8, 12, 16–18.
- `OWNER-APPROVAL-ADDENDUM.md` (scope TER-006 and TER-007 only; records asset approval, not renderer geometry approval).
- Staging review artifacts: `OWNER-SEMANTIC-DECISION-BOARD.md`, `SOURCE-COORDINATE-NOMINATION-WORKSHEET.md`, and `ROLE-GEOMETRY-APPROVAL-PACKET.md`.

---

This reconciliation is documentation-only. It records the owner-approved semantic role/topology mapping, TER-004 Option A, TER-003 Model A, and TER-005 Model A derived transition; it does not nominate or approve source pixels, approve renderer geometry, or authorize implementation/integration.
