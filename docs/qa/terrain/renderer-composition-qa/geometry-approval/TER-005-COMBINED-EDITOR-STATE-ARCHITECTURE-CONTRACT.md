# TER-005 — Combined Editor State Architecture Contract

**Status:** ARCHITECTURE PROPOSAL — staging only; not implemented  
**Scope:** Map Editor state lifecycle and future TER-005 Model A topology sidecar  
**Authority:** Builds on the owner-approved TER-005 Model A design contract. This document does not approve a snapshot version, schema migration, runtime change, persistence change, or repository integration.

## 1. Purpose and governing decisions

The application currently has multiple state-bearing concerns that must not be silently discarded or independently mutated: the MapDocument, terrain semantics, hierarchy provenance, and the proposed canonical cliff-topology sidecar. This contract defines how those concerns are to travel together through editor lifecycle operations.

The governing rule is **one logical editor state, one atomic lifecycle**. A sidecar is not a renderer cache, an incidental component-local value, or metadata that can be omitted during save, undo, merge, or recovery.

The following already-established constraints remain binding:

- MapDocument v1 remains readable under its existing compatibility rules.
- Snapshot v2 terrain semantics must be preserved.
- Snapshot v3 hierarchy provenance must be preserved; parsing or adoption must never silently drop it.
- TER-005 Model A remains explicit and fail-closed. No boundary role is inferred from pixels, direction, array order, nearest-edge heuristics, renderer coordinates, or IDs.
- The two attachment roles are exactly `upper_attachment` and `lower_attachment`, each resolving to one canonical boundary record scoped to the same owner and feature segment, with distinct canonical records.
- This is a design contract only. Existing application code, database schemas, and deployed environments remain unchanged.

## 2. Logical state model

The application should expose a single conceptual `CombinedEditorState` boundary, regardless of the concrete TypeScript representation selected later.

Required logical members:

| Member | Responsibility | Presence rule |
|---|---|---|
| `document` | Canonical editable MapDocument (existing v1 document semantics) | Required |
| `terrainSemantics` | Existing terrain semantic sidecar | Optional only where legacy snapshots do not contain it |
| `hierarchyProvenance` | Existing hierarchy provenance sidecar | Optional only for legacy formats that predate it; required to be retained when present |
| `cliffTopology` | Future canonical logical cliff topology, including Model A feature and boundary records | Optional for legacy maps; if present, validated as a complete sidecar |
| `envelopeVersion` | Version of the combined state envelope/registry | Required in any newly emitted combined-state representation |
| `sourceFormat` / provenance | Read/adoption origin sufficient for migration and diagnostics | Required internally when needed to preserve compatibility and explain normalization |

This is a logical contract, not a finalized JSON schema. Field names, discriminants, optionality syntax, and serialization shape remain implementation decisions.

### 2.1 Ownership and authority

- MapDocument remains authoritative for the existing grid, layers, cells, objects, and established document metadata.
- Each sidecar has one canonical owner in the combined state. UI components and renderers may consume read-only projections but may not become independent writers.
- `cliffTopology` is map-scoped and canonical. It must not be regenerated from terrain masks or source art.
- Derived renderer geometry, asset placements, and preview caches are disposable projections and are not authoritative topology.
- A sidecar's identity and version must be explicit enough to support validation, migration, history, and conflict-aware merge.

### 2.2 Atomicity invariant

Every accepted state transition either commits the document and all applicable sidecars together, or commits none of them. A transition that cannot preserve or validate a present sidecar must fail with a structured diagnostic; it must not quietly retain the document while dropping the sidecar.

## 3. Read, parse, and adoption compatibility

Parsing and editor adoption are separate boundaries:

1. **Parse** a source snapshot into a typed, version-aware representation without losing any recognized data.
2. **Normalize/adapt** that representation into the combined logical state.
3. **Validate** document and sidecars, including cross-sidecar invariants.
4. **Adopt atomically** into editor state only after all required checks pass.

Required compatibility behavior:

| Input | Required behavior |
|---|---|
| MapDocument v1 | Read using existing rules; initialize absent sidecars as absent/legacy, not fabricated data |
| Snapshot v2 | Preserve document and `terrainSemantics` exactly according to its existing contract |
| Snapshot v3 | Preserve document, `terrainSemantics`, and `hierarchyProvenance`; adoption must be provenance-aware |
| Future combined envelope | Parse by explicit envelope version and registered sidecar versions |
| Unknown required sidecar/version | Reject adoption with an unsupported-version diagnostic |
| Unknown optional sidecar | Preserve opaque payload if the format contract permits safe round-tripping; otherwise reject rather than discard silently |
| Malformed or invalid known sidecar | Reject the entire adoption; do not partially adopt |

No adapter may claim success if it has dropped hierarchy provenance, terrain semantics, or a present cliff topology sidecar. Existing v3 rejection in an adapter should remain in place until a provenance-preserving adapter exists; it must not be bypassed with a lossy cast.

## 4. Versioning strategy — decision required, not selected

Two viable approaches require an explicit owner decision before implementation:

**Option A — Versioned combined envelope.** Introduce a new top-level envelope version that contains the MapDocument and a registry of independently versioned sidecars. Advantages: explicit atomic ownership and room for future sidecars. Costs: broad adapter and serializer migration.

**Option B — Extend the existing snapshot lineage.** Introduce the next snapshot version with explicit members for all sidecars. Advantages: follows the current v1/v2/v3 lineage. Costs: sidecar evolution may couple to the top-level snapshot version and every consumer must understand the new version.

Neither option is approved by this document. Do not choose based solely on implementation convenience. Before selection, inventory every reader/writer and prove that existing v1-v3 behavior remains compatible. A mixed or dual-write period, if needed, must have a defined authority and deterministic reconciliation; two competing canonical copies are prohibited.

Sidecar versioning must be independent enough to evolve a sidecar without falsely changing MapDocument semantics. Migrations must be deterministic, testable, and non-destructive. A migration that cannot preserve semantics must fail closed and retain the original source for recovery.

## 5. Validation and adoption gates

Validation must be layered, deterministic, and independent of rendering:

1. Envelope and version validation.
2. MapDocument structural validation.
3. Per-sidecar schema and semantic validation.
4. Cross-sidecar identity/ownership validation.
5. Topology validation for Model A.
6. Capability/readiness diagnostics for operations that require valid topology.

For `cliffTopology`, validation must establish at minimum:

- stable, non-empty `featureSegmentId` identity within the owning map and feature;
- canonical boundary record identity and uniqueness;
- only the two approved `boundaryRole` values;
- exactly one upper and one lower canonical boundary record per resolvable segment where the contract requires both;
- both records scoped to the same `ownerFeatureId` and `featureSegmentId`;
- upper and lower roles point to distinct canonical boundary records;
- elevation eligibility and all required geometry references are valid;
- disconnected cliff runs have distinct segment identities;
- no duplicate, contradictory, malformed, wrong-owner, wrong-segment, or ambiguous role assignment.

Missing or invalid attachments produce null/unresolved attachment results and a blocking diagnostic; they must not trigger a heuristic fallback. Corner and junction ambiguity must be resolved by the upstream topology authoring boundary before a segment is considered valid.

The validator must return structured, stable diagnostics (code, severity, affected entity/sidecar identity, and actionable explanation). It must not mutate or repair canonical topology implicitly.

## 6. Authoring and mutation boundary

A dedicated map-scoped logical topology authoring/normalization boundary is the proposed producer for `cliffTopology`. It is upstream of rendering and asset placement.

It must:

- create and update canonical feature/segment/boundary records from explicit editor operations or an explicitly defined authoring workflow;
- allocate stable identities without deriving them from array position or renderer output;
- normalize corner/junction topology before attachment resolution;
- validate candidate changes before they enter canonical combined state;
- emit a complete state transition or a structured rejection;
- expose read-only projections to renderer and placement consumers.

The existing tile-grid terrain mask engine is not this producer. It may continue selecting terrain assets from grid adjacency but must not mint logical cliff features, segment IDs, or boundary-role annotations. The renderer must never become a source of canonical topology.

## 7. History, undo, and redo

History entries must capture a coherent combined-state revision, or a semantically equivalent atomic patch that includes every affected sidecar.

- Document and sidecar changes from one user action form one history transaction.
- Undo and redo restore all affected members to the same logical revision.
- History serialization must preserve sidecar versions and identities.
- A history entry that cannot be decoded or validated must not partially apply.
- Coalescing may combine compatible edits but must not split a topology mutation from its corresponding document/sidecar changes.
- Renderer caches are recomputed from restored canonical state; they are not restored as authoritative data.

## 8. Resize, transform, and structural editing

Resize, crop, translate, rotate, layer deletion, object deletion, and other structural edits require explicit sidecar semantics before implementation.

For every operation, define:

- which topology records remain in bounds;
- whether boundary geometry is transformed, clipped, or invalidated;
- how stable feature and segment identities are retained or replaced;
- how references to removed document entities are handled;
- whether the operation is rejected when it would create an ambiguous or incomplete topology;
- how the operation is represented atomically in history.

Default safety rule: if an operation cannot preserve a valid canonical topology under a specified deterministic rule, reject it or mark the affected topology explicitly unresolved with a blocking diagnostic. Never silently clip, re-anchor, re-segment, or infer replacement boundaries.

## 9. Conflict-aware merge

Merge must operate on combined state, not MapDocument alone.

- Inputs and output include the document and every present sidecar, including hierarchy provenance and cliff topology.
- Use stable entity identities and explicit field-level or entity-level conflict detection.
- Independent edits may merge only when their invariants remain valid after composition.
- Concurrent edits to the same feature segment, canonical boundary, role assignment, or identity must produce a conflict unless a deterministic domain rule is explicitly approved.
- A merge must not select one sidecar version while retaining document geometry from an incompatible revision.
- Validate the fully merged candidate before adoption.
- On conflict or failed validation, preserve both source revisions and return diagnostics; do not partially commit.
- Existing MapDocument-only merge may remain for legacy document-only contexts, but it must not be used as a substitute for a combined-state merge when sidecars are present.

## 10. Save, load, recovery, and server ingress

All persistence paths must share the same logical contract.

| Path | Required behavior |
|---|---|
| Quick Save | Persist one coherent combined-state revision; no document-only save when sidecars are present |
| Game Save Slot | Serialize World/Exterior state with all applicable sidecars and explicit versions |
| Load Latest / Load Slot | Parse, normalize, validate, then adopt atomically |
| Conflict detection | Compare coherent revisions and include sidecar changes in conflict identity |
| Recovery / autosave | Retain enough envelope and sidecar version information to restore the exact logical state |
| Server persistence ingress | Validate envelope, document, sidecars, and cross-sidecar invariants before accepting authoritative state |
| Server projection/reconciliation | Treat canonical topology as source data; do not reconstruct it from projected tile cells or renderer state |

Server validation is not replaced by client validation. Client validation improves feedback; server ingress remains authoritative for persisted state. Existing persistence endpoints and database procedures must not be considered sidecar-safe until their payload contracts, validation, and round-trip behavior have been inspected and tested.

If a legacy server path cannot preserve a new sidecar, writes containing that sidecar must be blocked rather than accepted with silent data loss. No database migration or live environment operation is authorized by this proposal.

## 11. Readiness and diagnostics

Editor readiness should distinguish at least:

- document valid;
- each known sidecar valid;
- cross-sidecar consistency valid;
- topology complete for the operation being requested;
- persistence path capable of round-tripping the current envelope.

A map may remain viewable in a legacy or unresolved state while topology-dependent editing/export operations are blocked. Diagnostics must identify the blocking scope and must not present an unresolved topology as valid merely because terrain tiles render.

## 12. Required test matrix

Tests must cover the state lifecycle end-to-end, not only a pure resolver.

### Parsing and compatibility
- v1 document-only read and round-trip;
- v2 terrain semantics preservation;
- v3 hierarchy provenance preservation through parse, adoption, serialization, and re-read;
- combined-envelope version acceptance/rejection;
- unknown optional and required sidecar behavior;
- malformed sidecar rejects whole adoption;
- no lossy fallback or partial adoption.

### Model A topology
- valid upper/lower pair;
- missing, duplicate, contradictory, malformed roles;
- wrong owner and wrong segment;
- same canonical boundary referenced by both roles;
- elevation-ineligible boundary;
- disconnected segments with distinct identities;
- ambiguous corner/junction input rejected upstream;
- no pixel, mask, order, coordinate, or ID heuristic fallback.

### State lifecycle
- edit, undo, redo, and history reload;
- resize/crop/translate and every approved structural transform;
- conflict-free three-way merge;
- same-segment concurrent conflict;
- sidecar/document cross-revision conflict;
- failed merge leaves both inputs unchanged.

### Persistence
- Quick Save round-trip;
- Game Save Slot round-trip for World and Exterior;
- Load Latest and explicit slot load;
- recovery/autosave round-trip;
- optimistic concurrency conflict with sidecar-only change;
- server ingress accepts valid state and rejects invalid or unsupported state;
- legacy path refuses writes that would drop a present sidecar.

### Regression and quality gates
- existing v1-v3 fixtures remain stable;
- existing terrain semantics and hierarchy provenance tests remain green;
- typecheck, unit tests, integration tests, browser tests, and persistence contract tests;
- deterministic serialization and stable diagnostics;
- no mutation of canonical state during validation.

## 13. Implementation sequence (proposed)

1. Inventory every state reader, writer, adapter, serializer, history path, merge path, and persistence ingress on the exact target branch.
2. Decide Option A or Option B and document the compatibility/migration plan.
3. Define the concrete combined-state and sidecar registry types.
4. Implement lossless v1-v3 parsing/adoption and prove hierarchy provenance preservation.
5. Implement sidecar-aware validation and atomic state transitions.
6. Implement the canonical topology authoring boundary and Model A validator.
7. Integrate history, structural transforms, and conflict-aware merge.
8. Integrate Game Save, Quick Save, Load Latest, recovery, and server ingress.
9. Run the full test matrix and migration rehearsal on isolated local fixtures.
10. Request explicit approval before any integration, deployment, or hosted-environment work.

A failure at any stage blocks downstream adoption. Do not implement later lifecycle integrations against a provisional state envelope.

## 14. Open owner decisions

The following decisions remain open and require explicit approval:

1. Combined envelope Option A versus snapshot-lineage Option B.
2. Exact sidecar registry representation and sidecar versioning policy.
3. Whether unknown optional sidecars are round-tripped opaquely or block adoption.
4. Exact transform semantics for topology under resize/crop/translate and related structural edits.
5. Merge conflict granularity and any permitted automatic merge rules.
6. Persistence migration and compatibility window, including how legacy clients are prevented from dropping sidecars.
7. Which topology operations remain available in a view-only/unresolved legacy map.

No default is silently selected for these decisions.

## 15. Non-goals and change-control boundary

This contract does not:

- implement any application code or schema;
- select a snapshot version;
- alter MapDocument v1-v3;
- create or persist cliff topology;
- change terrain masks, renderer, asset placement, or source assets;
- modify Supabase, migrations, hosted Non-Production or Production;
- commit, push, open/update a PR, merge, deploy, or integrate into another repository.

**Approval requested:** review the open decisions in Section 14. After the owner selects the required options, the next artifact should be a concrete schema-and-migration proposal with compatibility fixtures. Implementation remains a separate approval gate.
