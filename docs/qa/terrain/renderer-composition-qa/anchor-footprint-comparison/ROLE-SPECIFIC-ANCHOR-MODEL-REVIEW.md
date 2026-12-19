# Role-Specific Anchor Model Review — TER Cliff Assets

**Contract:** `VMA-TER-ANCHOR-ROLE-MATRIX-001`  
**Status:** ROLE-SPECIFIC CANDIDATE MODEL REVIEW COMPLETE — NO MODEL APPROVED

## Model comparison

| Model | Best use case | Main limitation | Disposition |
|---|---|---|---|
| `CELL_ORIGIN` | Simple deterministic baseline; uses approved logical cell origin convention. | No evidence links source canvas origin to any cliff feature attachment; no footprint/overhang proof. | KEEP_AS_BASELINE_ONLY |
| `FEATURE_BOUNDARY` | Expresses directed logical topology and named boundary ownership for ridge/face/foot roles. | Source landmark and exact logical attachment are still unresolved; source edge contact is not an anchor. | PREFERRED_CANDIDATE_FOR_STRAIGHT_ROLES_ONLY |
| `FEATURE_BOUNDS` | Represents multi-cell/opaque composite placements and overhang without assuming one source pixel equals one cell. | Requires explicit footprint cells, destination rectangle, overlap ownership, and clipping. | PREFERRED_CANDIDATE_FOR_TER007_COMPOSITES_ONLY |

## Role-by-role candidate matrix

| Role | Candidate model | Evidence-based rationale | Status |
|---|---|---|---|
| `CLIFF_RIDGE_TOP` (TER-004 A-D) | `FEATURE_BOUNDARY` | One owner-approved ridge placement attaches to the cliff feature's authoritative top boundary. TER-004 row y=0 and grass lower-envelope profiles remain internal visual references, not anchors. | CANDIDATE_FOR_OWNER_REVIEW |
| `CLIFF_FACE` (TER-003 A-D) | `FEATURE_BOUNDARY` | Face is semantically between ridge/face and face/foot joins. Both joins may constrain the placement, but do not create two independent placements or anchors without separate evidence. | CANDIDATE_FOR_OWNER_REVIEW |
| `CLIFF_FOOT` (TER-005 A-D) | `FEATURE_BOUNDARY` | Foot transition connects the face to lower ground; the upper and ground-facing edges are adjacency evidence, not a renderer origin. | CANDIDATE_FOR_OWNER_REVIEW |
| `CLIFF_CORNER_OUTER_LEFT` (TER-007-A) | `FEATURE_BOUNDS` | Opaque authored outer-left composite; should be treated as one logical corner footprint rather than decomposed layers. | CANDIDATE_FOR_OWNER_REVIEW |
| `CLIFF_CORNER_OUTER_RIGHT` (TER-007-B) | `FEATURE_BOUNDS` | Opaque authored outer-right composite; fixed orientation and documented edge adjacency support a feature-relative footprint model. | CANDIDATE_FOR_OWNER_REVIEW |
| `CLIFF_CORNER_INNER_LEFT` (TER-007-C) | `FEATURE_BOUNDS` | Opaque authored inner-left composite; palette mask spans full canvas and cannot define an anchor or footprint, so logical bounds must come from feature topology. | CANDIDATE_FOR_OWNER_REVIEW |
| `CLIFF_CORNER_INNER_RIGHT` (TER-007-D) | `FEATURE_BOUNDS` | Opaque authored inner-right composite; fixed orientation and documented adjacency support feature-relative bounds, not a guessed center anchor. | CANDIDATE_FOR_OWNER_REVIEW |

## Interpretation

- `CELL_ORIGIN` remains the common baseline, but no role has evidence supporting it as the final placement model.
- `FEATURE_BOUNDARY` is the strongest semantic candidate for TER-004/003/005 because their documented relations are boundary-to-boundary. This does not identify which boundary owns each placement or nominate source pixels.
- `FEATURE_BOUNDS` is the strongest semantic candidate for TER-007 because each asset is an opaque composite corner. The logical footprint must come from feature topology, never from the grass-mask bounding box.
- This is a role-specific candidate split, not a hybrid numeric transform and not approval to add values to the planner.
- TER-004 Option A remains one ridge placement attached to the authoritative top boundary; row y=0 and lower grass-envelope profiles are internal visual references only.

## Explicitly unresolved

- Exact source pixel landmark per role and variant.
- Logical boundary/vertex or footprint cell ownership.
- Source-to-destination scale and destination rectangle.
- Offset and overhang.
- Map-edge clipping and opaque overlap ownership.
- TER-007 band/overlap mapping and suppression of neighboring straight placements.
- Variant-neighborhood and duplicate-avoidance policy.

## Next approval gate

Owner review should confirm or revise the candidate model per role, then identify the logical attachment target. Source coordinates are nominated only after that semantic decision. Numeric geometry and Pixi golden renders remain separate later gates.

## Governance

- Staging documentation and contract tests only.
- No source assets, runtime, MapDocument, MapLayerKind, planner geometry, or asset bindings changed.
- No commit, push, PR, merge, deployment, or World-of-vendrith integration performed.
