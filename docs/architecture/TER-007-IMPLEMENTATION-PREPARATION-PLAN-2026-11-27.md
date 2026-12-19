# TER-007 Implementation Preparation Plan

**Date:** 2026-11-27  
**Status:** IMPLEMENTATION PREPARATION COMPLETE — WORK ITEMS 1–4 COMPLETE (21/21 TER-007 TESTS; 92/92 EDITOR TESTS) — RUNTIME RENDERER STILL GATED BY STAGE 10T OWNER DECISIONS  
**Controlling contract:** `TER-007-STAGE-10T-FINAL-IMPLEMENTATION-CONTRACT-2026-11-27.md`

## 1. Purpose

Turn the Stage 10T contract into a bounded engineering sequence. This is an implementation plan, not another evidence audit. Do not reopen decisions already frozen by Stage 10T.

The current repository contains editor core modules for history, revisions, snapshots, persistence, recovery, and hierarchy provenance. It does not yet contain a production cliff-perimeter/TER-007 turn producer or renderer. Existing editor tests use Node's built-in test runner and modules use ESM.

## 2. Implementation boundary

### Safe to implement before exact art lookup / placement is approved

These tasks are geometry- and renderer-neutral:

1. Pure cardinal-direction and 90-degree turn classification using the Stage 10T coordinate convention.
2. Validation of a feature-owned turn input tuple against canonical boundary records supplied by the caller.
3. Stable diagnostics for invalid, ambiguous, non-cardinal, straight, reversed, mismatched-owner, and disconnected inputs.
4. Semantic family classification only: convex → outer family {A,B}; concave → inner family {C,D}.
5. Immutable source registry containing approved variant IDs, dimensions, and SHA-256 digests; verify source bytes at build/test time without transforming them.
6. Contract tests for all eight direction pairs and all rejection cases.

These functions must not select A/B or C/D individually. They must not create visual offsets or infer topology from PNG content.

### Blocked until owner decisions are supplied

Do not implement runtime draw placement, final source lookup, pair emission, footprint, suppression, or draw ordering until the relevant values are explicitly approved:

- exact eight-row A/B/C/D lookup or explicitly unsupported rows and approved fallback;
- topology-to-visual coordinate frame and numeric anchor/transform calibration;
- pair-to-topology cardinality;
- visual extent versus logical footprint;
- TER-004 ridge / TER-003 face / TER-005 foot suppression and retention;
- clipping, overlap, occlusion, map-edge behavior, and deterministic draw order;
- provenance/license and runtime asset eligibility.

## 3. Proposed module boundaries

Keep the first implementation isolated from the current persistence/history modules.

| Module | Responsibility | Must not own |
|---|---|---|
| `editor/core/cliff-turn-classifier.mjs` | Validate unit cardinal directions; classify convex/concave 90° turns using approved screen-coordinate cross product | Feature lookup, image selection, placement |
| `editor/core/cliff-turn-input.mjs` | Validate feature-owned tuple and canonical boundary continuity using injected topology records | Persisted map schema, renderer state |
| `editor/core/ter-007-source-registry.mjs` | Immutable A/B/C/D IDs, role family, dimensions, expected digests | Turn-to-variant lookup, image transforms |
| `editor/core/ter-007-attachment-contract.mjs` | Validate shape/version/references of future renderer-neutral attachment records; reject absent calibration | Inventing anchor/offset/scale or footprint |
| `editor/tests/*` | Pure unit/contract tests for the modules above | Golden renderer approval before renderer exists |

These names are proposed implementation targets, not approved public API names. Keep functions pure and dependency-injected. Do not import browser canvas, filesystem, or renderer packages into geometry modules.

## 4. Required behavior and diagnostics

The safe geometry layer should return structured results rather than throw for expected invalid input. Exact diagnostic names can be standardized during implementation, but each condition must remain distinguishable:

- `INVALID_DIRECTION`
- `NON_CARDINAL_SEGMENT`
- `NOT_A_RIGHT_ANGLE`
- `STRAIGHT_OR_REVERSED_TURN`
- `MISSING_BOUNDARY_REFERENCE`
- `DUPLICATE_BOUNDARY_REFERENCE`
- `BOUNDARY_ENDPOINT_MISMATCH`
- `OWNER_FEATURE_MISMATCH`
- `AMBIGUOUS_PERIMETER_CONTINUATION`
- `SOURCE_DIGEST_MISMATCH`
- `EXACT_VARIANT_LOOKUP_UNAPPROVED`
- `ATTACHMENT_CALIBRATION_MISSING`

The resolver may return `eligibleFamily: "outer" | "inner"` and candidate variants `["A","B"]` or `["C","D"]`. It must return a blocked status for exact visual resolution until the lookup is approved. It must never silently choose the first candidate.

## 5. Test-first implementation sequence

### Work item 1 — Cardinal turn classifier

**Status: COMPLETE.** Implemented in `editor/core/cliff-turn-classifier.mjs`; focused tests are in `editor/tests/cliff-turn-classifier.test.mjs`. Focused suite: 5/5 passed. Full editor suite: 76/76 passed.

- Test all eight approved pairs from Stage 10T.
- Assert E→N, W→S, N→W, S→E are convex/outer.
- Assert E→S, W→N, N→E, S→W are concave/inner.
- Reject zero vectors, diagonal vectors, magnitude other than one, same direction, reversal, and non-90-degree input.
- Verify coordinate signs with +X East and +Y South.

**Exit:** all pure classifier tests pass; no source image or renderer dependency.

### Work item 2 — Feature-owned topology input validator

**Status: COMPLETE.** Implemented in `editor/core/cliff-turn-input.mjs`; focused tests are in `editor/tests/cliff-turn-input.test.mjs`.

- Accepts the Stage 10T tuple against caller-supplied normalized boundary records.
- Requires unique incoming/outgoing references, matching feature ownership, incoming end == declared vertex, and outgoing start == declared vertex.
- Requires unit cardinal directed segments and delegates convex/concave classification to Work Item 1.
- Requires an injected authoritative `validatePerimeterContinuation` check. Missing, declining, or throwing checks fail closed with `AMBIGUOUS_PERIMETER_CONTINUATION`.
- Does not declare or persist a canonical map/topology schema and does not infer perimeter continuity from endpoint coincidence alone.
- Focused tests: 6/6 passed. Combined TER-007 tests: 11/11 passed. Full editor suite: 82/82 passed. `git diff --check` passed.

**Exit:** fixture-based accept/reject behavior is covered; no topology is inferred from visual assets.

### Work item 3 — Immutable TER-007 source registry

**Status: COMPLETE.** Implemented in `editor/core/ter-007-source-registry.mjs`; tests are in `editor/tests/ter-007-source-registry.test.mjs`.

- Registers A/B/C/D semantic family and visual landmark, 64×64 PNG RGBA dimensions, filenames, and Stage 10T SHA-256 values.
- Verified all four original staged PNG digests against the approved hashes; all four matched exactly.
- Registry array and records are frozen. Digest verification accepts a measured digest from the caller; the registry itself does not load files.
- No direction-to-filename resolver, image transform, or placement helper is exposed.
- Focused tests: 5/5 passed. Combined TER-007 tests: 16/16 passed. Full editor suite: 87/87 passed. `git diff --check` passed.

**Exit:** source identity and integrity are covered without modifying source PNGs or selecting art from topology.

### Work item 4 — Attachment contract validator

**Status: COMPLETE AS A FAIL-CLOSED GATE.** Implemented in `editor/core/ter-007-attachment-contract.mjs`; tests are in `editor/tests/ter-007-attachment-contract.test.mjs`.

- Requires a previously validated logical turn and preserves its feature/vertex/segment references.
- Accepts an opaque JSON-safe attachment payload; deliberately does not invent coordinate-space, anchor, transform, footprint, or visual-extent field names.
- Requires an injected authoritative calibration validator. Missing, declining, or throwing validators fail with `ATTACHMENT_CALIBRATION_MISSING`.
- Returns a deep-frozen derived copy, does not mutate caller-owned payload, and explicitly marks `canonicalMapStateMutation: false`.
- Focused tests: 5/5 passed. Combined TER-007 tests: 21/21 passed. Full editor suite: 92/92 passed. `git diff --check` passed.

**Exit:** incomplete/unapproved calibration is rejected; no invented placement schema or canonical map mutation is introduced.

### Work item 5 — Renderer adapter (deferred)

Begin only after the Stage 10T runtime blockers are explicitly resolved. Then implement the smallest adapter that consumes validated topology + approved attachment data and emits draw commands. Do not couple it to map editing, history, or persistence.

**Exit:** golden captures and regression QA cover all supported turns, pair joins, suppression, clipping, overlap, occlusion, and map edges.

## 6. Definition of done for implementation preparation

Preparation is complete when work items 1–4 are implemented and tested, the source hashes match, and no runtime visual selection is guessed. Renderer work remains a separate gate.

TER-007 is not complete merely because the pure geometry layer passes. Functional completion requires renderer-backed output and QA.

## 7. Repository safety and execution record

- The implementation target is the `Map-editor-vendrith` repository and its responsive map-editor application. `World-of-vendrith` is not the target of this work.
- New isolated core modules, focused tests, and this preparation document were added without overwriting existing editor modules or tests.
- The four original TER-007 source PNGs and staging archive were read for identity verification only; they were not modified.
- No file in `World-of-vendrith` was changed. No commit to either repository was made.
- No commit, push, PR, merge, branch switch, reset, deployment, or hosted database operation was authorized or performed.
- Existing worktree changes and untracked directories must be preserved.
