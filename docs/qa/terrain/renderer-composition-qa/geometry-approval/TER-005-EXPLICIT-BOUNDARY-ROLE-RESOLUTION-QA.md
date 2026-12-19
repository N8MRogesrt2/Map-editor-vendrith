# TER-005 Explicit Boundary-Role Resolution — QA Record

**Contract:** VMA-TER-005-EXPLICIT-BOUNDARY-ROLE-001
**Status:** OWNER-APPROVED DESIGN CONTRACT / STAGING RESOLVER TESTED
**Date:** 2026-11-24

## 1. Work completed

Created three new staging-only artifacts:

- `TER-005-EXPLICIT-BOUNDARY-ROLE-CONTRACT-PROPOSAL.md`
- `resolve-ter005-boundary-role-attachments.mjs`
- `resolve-ter005-boundary-role-attachments.test.mjs`

The proposal follows the owner-selected Model A: canonical map-wide boundary records carry explicit `boundaryRole` metadata, scoped to a stable `featureSegmentId`. The pure resolver requires exactly one valid record for each role and returns both attachments as null on any ambiguity or invalidity.

## 2. Validation results

- New resolver tests: **12/12 passed**.
- Existing related topology analyzer tests: **5/5 passed**.
- Existing DTO validator tests: **6/6 passed**.
- Full geometry-approval staging suite after owner-decision reconciliation: **53/53 passed**.
- Existing DTO JSON parse: **passed**.
- JavaScript module syntax checks: **passed**.
- Whitespace scan of newly created files: **passed**.

## 3. Covered failure and determinism cases

- explicit upper/lower role resolution;
- boundary record reordering;
- missing role annotation;
- multiple records for one role;
- unannotated eligible edges (no inference);
- owner mismatch and feature-segment mismatch;
- one record assigned both roles;
- duplicate canonical IDs;
- unsupported role labels;
- invalid/equal-height cliff elevation;
- incomplete input;
- disconnected-run isolation using distinct stable `featureSegmentId` values.

## 4. Fixture matrix status

The proposal now defines expected annotation/resolution behavior for straight runs, multi-edge faces, convex and concave corners, three-/four-feature junctions, diagonal-only contact, unequal/equal-height neighbors, map edges, and multi-cell faces.

**Important:** 52/52 passing refers to executable geometry-approval tests, not proof that every geometric fixture in the matrix has been built or rendered. Corner and junction annotation authoring remains an upstream topology responsibility and must fail closed if it does not produce unique role records.

## 5. Owner decision and remaining gate

Owner approval recorded 2026-11-24:
1. `featureSegmentId` and `boundaryRole` are approved design-contract metadata.
2. Corner/junction topology must be disambiguated upstream; ambiguous cases fail closed, not one-to-many.
3. Disconnected cliff runs use distinct stable `featureSegmentId` identities.
4. Exactly one canonical record per role; upper and lower reference distinct records.

Still open before persistence/integration: the authoritative producer and validation/enforcement point, plus any sidecar/schema migration/versioning plan.

The resolver remains a pure staging artifact. It is not wired to the DTO validator, persisted sidecar, planner, editor, or renderer. The existing candidate analyzer remains diagnostic-only and does not write role annotations.

## 6. Governance

Staging-only. No existing file overwritten. No runtime/editor/planner changes; no source asset or World-of-vendrith changes; no persisted schema/sidecar mutation; no commits, pushes, PRs, merges, or deploys. Existing untracked staging directories were preserved.
