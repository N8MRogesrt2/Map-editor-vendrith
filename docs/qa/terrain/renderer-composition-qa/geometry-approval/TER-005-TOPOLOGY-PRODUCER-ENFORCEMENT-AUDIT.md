# TER-005 Topology Producer and Enforcement-Point Audit

**Audit status:** COMPLETE — REPOSITORY SCAFFOLD LIMITATION CONFIRMED  
**Date:** 2026-11-24  
**Scope:** Read-only source/repository audit following owner approval of Model A  
**Disposition:** DESIGN/AUDIT ONLY — no schema, runtime, editor, planner, renderer, or persistence changes

## 1. Executive finding

The current `Map-editor-vendrith` repository does not contain an implemented topology producer, persisted map-data schema, editor state adapter, or production validator to which `featureSegmentId` and `boundaryRole` can presently be assigned.

This is not evidence that such code does not exist in a separate application repository. It is a finding limited to this repository and its checked-in structure.

## 2. Repository evidence

- `editor/README.md` explicitly reserves the editor directory for future implementation and states that no framework, renderer, UI, or editor features are introduced.
- `map-data/README.md` explicitly reserves the directory for future map data, schemas, and authored content; no map format or schema is defined.
- `tools/validation/README.md` reserves the directory for future deterministic validation scripts; no validation scripts or automated checks are introduced there.
- The source inventory outside staging and documentation contains no application `.ts/.tsx` implementation and no production topology module.
- Searches for `boundarySegments`, `featureSegmentId`, `boundaryRole`, and `CliffFeature` found geometry references in design documentation and isolated fixture harnesses, not an active producer or editor/persistence pipeline.
- The existing cliff geometry harness under `docs/asset-candidates/.../fixtures/` is a standalone verification artifact. It does not establish an authoritative production producer.

## 3. Contract reconciliation

The earlier conceptual sketch in `WORLD-OF-VENDRITH-CLIFF-FEATURE-RECONCILIATION.md` shows per-feature `boundarySegments`. Later owner-approved text in that same document supersedes that sketch: the normative collection is map-wide, each canonical geometric edge is stored once, and records carry `ownerFeatureId` plus optional `adjacentFeatureId`.

Model A adds explicit `featureSegmentId` and `boundaryRole` semantics to canonical records. These are currently approved design metadata only. The existing repository has no persisted contract version or migration mechanism to accept them.

## 4. Producer / enforcement decision readiness

| Concern | Audit result | Safe disposition |
|---|---|---|
| Authoritative producer of `featureSegmentId` | Not present in this repository | Do not assign or fabricate a producer here |
| Authoritative producer of `boundaryRole` | Not present in this repository | Do not infer roles from coordinates, direction, order, or renderer output |
| Topology validation point | No production validator/pipeline exists here | Keep validation in the staging resolver and contract tests only |
| Persisted schema / sidecar version | No map-data schema exists here | Do not persist the new fields or select a version |
| Editor load/adoption and save enforcement | No editor/state/persistence implementation exists here | Requires a separate application-repository audit |

A future architecture should keep responsibilities separate:
1. A map-scoped topology authoring/normalization stage establishes stable logical segment identities and explicit boundary-role annotations as part of canonical topology production.
2. A pure canonical-topology validator checks identity, ownership, role uniqueness, segment scope, distinct upper/lower records, and elevation eligibility before any consumer adopts the topology.
3. The same canonical contract must be enforced at persisted-data ingress (including server-side validation when persistence is implemented); renderer resolution must remain fail-closed and must not become the source of topology truth.

These are architectural recommendations, not findings about existing code and not implementation authorization.

## 5. Unchanged invariants

- `CliffFeature` remains the sole logical geometry owner.
- `CliffFeaturesSidecar.boundarySegments` remains map-wide; each canonical unit edge occurs once.
- Model A still requires one uniquely resolved upper and one uniquely resolved lower attachment per feature segment, on distinct canonical records.
- Corner/junction ambiguity must be resolved upstream; the attachment resolver does not implement one-to-many mapping.
- Missing, duplicate, contradictory, malformed, wrong-owner, wrong-segment, or elevation-ineligible annotations fail closed with both attachments null.
- No source-pixel, edge-direction, array-order, nearest-edge, renderer-coordinate, or lexicographic-ID inference is permitted.

## 6. Gate and next required evidence

**Producer/enforcement point: NOT ASSIGNABLE FROM THIS REPOSITORY.**

Before implementation, audit the actual application repository that owns map authoring, canonical topology, editor-state adoption, and persistence. That audit must identify:
- the map-scoped topology creation/normalization entry point;
- how logical cliff runs are segmented and how stable IDs survive edits;
- the canonical topology validator and its invocation boundaries;
- snapshot/state versioning and migration ownership;
- client and server persistence validation paths.

Until those code locations are identified and reconciled with Model A, keep the approved contract and staging resolver isolated. No production changes are justified by this audit.
