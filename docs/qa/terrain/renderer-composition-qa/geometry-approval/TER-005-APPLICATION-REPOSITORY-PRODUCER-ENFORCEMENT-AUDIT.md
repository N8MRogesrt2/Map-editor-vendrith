# TER-005 Application Repository Producer / Enforcement Audit

**Status:** SOURCE AUDIT COMPLETE — INTEGRATION GAPS CONFIRMED  
**Audit date:** 2026-11-24  
**Repository inspected:** `rakarakaa775/World-of-vendrith`  
**Branch inspected:** `feat/vendrith-ecc-v1`  
**Method:** Read-only GitHub source inspection; no clone, branch switch, write, commit, push, PR, merge, deployment, or Supabase access  
**Purpose:** Identify the real application owner for Model A metadata without implementing it

## 1. Executive conclusion

The application repository contains an established MapDocument v1 foundation, an opt-in v2 terrain-semantics envelope, and an opt-in v3 hierarchy-provenance envelope. It does **not** currently contain the approved cliff-feature geometry model or an authoritative cliff-topology producer.

The closest existing topology implementation is terrain-neighbor masking. It computes 8-neighbor masks from tile IDs for terrain asset selection; it is not a logical cliff-boundary model and cannot safely produce `featureSegmentId` or `boundaryRole`.

**Producer/enforcement point is therefore identified architecturally, but not as an existing code function:**
- Producer belongs in a dedicated map-scoped logical topology authoring/normalization service, upstream of render/asset placement.
- Canonical validation belongs at snapshot parse/adoption and at the server persistence ingress, with a pure validator shared by editor readiness diagnostics where practical.
- The renderer and terrain mask resolver must remain consumers, never producers of canonical topology.

This is an architectural recommendation only. It does not authorize implementation or a schema-version choice.

## 2. Existing application model

### 2.1 MapDocument v1

`apps/map-editor/editor/map-document.ts` defines a grid/tile document with identity, map type, dimensions, layers, cells, objects, and map hierarchy metadata. It does not define `CliffFeature`, `footprintCells`, a map-wide `boundarySegments` collection, `featureSegmentId`, or `boundaryRole`.

The serializer `apps/map-editor/editor/map-serialization.ts` validates the v1 envelope and MapDocument fields. It is not a cliff topology validator.

### 2.2 Existing terrain topology is a different concern

`apps/map-editor/editor/terrain-engine.ts` computes terrain identity at grid cells and 8-neighbor masks (`n/e/s/w/ne/se/sw/nw`). `terrain-mask-topology.ts` maps those masks to terrain asset binding availability.

This mechanism:
- operates on neighboring tile IDs;
- resolves visual terrain masks and asset variants;
- does not create stable logical cliff runs;
- does not model high/low feature ownership, map-wide canonical edge records, or attachment roles.

It must not be repurposed as the Model A producer.

### 2.3 Existing map validator

`apps/map-editor/editor/map-validation.ts` checks document identity/dimensions, layer and cell structure, known terrain IDs, object placement, bounds, and map capabilities. It has no cliff topology or attachment-role checks.

The active `EditorShell` source inspected does not import a cliff validator. No cliff-specific readiness gate exists in the inspected source.

## 3. State and snapshot architecture — critical integration gap

The branch contains these explicit snapshot formats:
- v1: `vandrith.map-document`;
- v2: `vandrith.map-document-v2`, carrying `terrainSemantics`;
- v3: `vandrith.map-document-v3`, carrying `terrainSemantics` and `hierarchyProvenance`.

`map-snapshot-v2.ts` can parse v3 and returns the hierarchy provenance sidecar separately from the document/terrain state.

However, `map-editor-state-v2.ts` has two adapters, `adoptMapSnapshotV2` and `parseMapEditorState`, that explicitly reject v3 with the message that a provenance-aware adapter is required, to avoid discarding hierarchy provenance.

The combined `MapEditorState` currently carries only:
- the MapDocument;
- terrain semantics, or null for legacy state.

It has no hierarchy-provenance member and no cliff-feature topology member.

This means a future cliff sidecar cannot simply be attached to MapDocument v1 or passed through the current state adapter. The adapter/state union and snapshot envelope must first be reconciled so all already-existing sidecars survive adoption and editing atomically.

## 4. History, merge, save, and load boundaries

### Editor history

`map-editor-state-history-v2.ts` stores document + terrain semantics together in each history entry. This is the correct pattern to extend conceptually: topology sidecars must be part of the same atomic state/history entry, not a detached mutable renderer cache.

### Three-way merge

`map-entity-merge.ts` accepts and returns `MapDocument`. It merges known document metadata, layers, cells, and objects. It does not merge `MapEditorState`, hierarchy provenance, or a cliff sidecar.

A sidecar-bearing editor state therefore needs explicit merge/conflict semantics before normal conflict-safe Save can preserve it.

### Quick Save

The inspected World Builder Save path passes a `MapDocument` to `saveIdentityWithConflictDetection` or `saveWithConflictDetection`. Those paths serialize and merge MapDocument, not the combined editor state.

### Game Save Slot

`game-save.ts` defines `vandrith.game-save` v1 with World and Exterior MapDocuments and an optional `terrainSemantics` object. It does not serialize hierarchy provenance or cliff topology. The `stateFor` helper in the app supplies current editor state only to this Game Save serializer.

### Persistence ingress

The inspected SQL for `map_editor_commit_merge_v1` checks authentication, ownership, optimistic version, and that `p_snapshot` is a JSON object. It does not validate MapDocument structure or sidecar topology.

The reconciliation SQL consumes the ground layer's cell array, projects `map_cells`, synchronizes existing object geometry, rebuilds navigation, and writes the runtime snapshot. It does not create cliff feature geometry or validate Model A annotations.

Therefore client-side parsing alone would not be a sufficient enforcement boundary once cliff topology is persisted.

## 5. Recommended ownership boundaries

| Responsibility | Correct future owner | Existing status |
|---|---|---|
| Stable `featureSegmentId` assignment | Map-scoped logical topology authoring/normalization service | Not present |
| Explicit `boundaryRole` annotation | Same canonical topology producer, after upstream junction disambiguation | Not present |
| Model A structural/elevation checks | Pure canonical cliff-topology validator | Staging resolver only |
| Snapshot ingress validation | Version-aware snapshot parser/adopter | v1/v2/v3 exist; no cliff contract |
| Editor readiness diagnostics | Map validation/readiness integration | Generic map validator only |
| Atomic undo/redo | Combined editor-state history | v2 history carries document + terrain semantics only |
| Conflict merge | Sidecar-aware three-way merge | MapDocument-only merge |
| Durable persistence enforcement | Authenticated server commit/validation boundary | SQL checks JSON object, owner, version; no cliff schema validation |
| Rendering/asset selection | Read-only consumer of validated canonical topology | Existing terrain masks are tile-neighbor asset selection |

## 6. Model A rules that must remain invariant

- `CliffFeature` is the sole logical geometry owner.
- `boundarySegments` is map-wide and each canonical unit edge occurs once.
- Each logical cliff run has one stable `featureSegmentId`; disconnected runs have distinct IDs.
- Exactly one `upper_attachment` and one `lower_attachment` resolve within the same owner and segment scope, on distinct canonical records.
- Junction ambiguity is resolved upstream; no one-to-many attachment inference.
- Missing, duplicated, contradictory, malformed, wrong-owner, wrong-segment, or elevation-ineligible annotations fail closed with both attachments null.
- Never infer from source pixels, edge direction, array order, nearest-edge heuristics, renderer coordinates, or lexicographic IDs.

## 7. Required sequence before implementation

1. Approve the architecture boundary: topology authoring/normalization is the sole producer; a pure validator is the canonical gate.
2. Design a version-aware combined editor state that preserves v3 hierarchy provenance plus all existing semantics before introducing another sidecar.
3. Specify sidecar-aware resize, history, conflict merge, Game Save Slot, Quick Save, Load Latest, recovery, and server persistence behavior.
4. Define the snapshot version/migration strategy only after the state/persistence lifecycle is mapped end to end.
5. Add negative/positive contract tests for Model A at parser, editor-state, merge, and persistence ingress boundaries.
6. Only then consider implementation in the application repository, under a separate explicit owner authorization.

## 8. Source evidence inspected

All paths below were fetched from `feat/vendrith-ecc-v1` in read-only mode.

| Source | Blob SHA | Evidence |
|---|---|---|
| `apps/map-editor/editor/map-document.ts` | `b60a9c711aa1dcf8326e187e1fc5eefc8bc2d1e4` | MapDocument v1 shape; no cliff geometry fields |
| `apps/map-editor/editor/map-serialization.ts` | `a0af361a26788293cdb8d072dc99dfd122c4f918` | v1 parser/serializer boundary |
| `apps/map-editor/editor/terrain-engine.ts` | `8947243cbec329a7e2b8e8d6f7c914c5f2db91e4` | 8-neighbor terrain masks |
| `apps/map-editor/editor/terrain-mask-topology.ts` | `b9f5f87f1f46ccf2989e5014ae28192421bacf30` | mask-to-binding topology catalog |
| `apps/map-editor/editor/map-validation.ts` | `355e1624683953ffc583a8a403840c8485fb1cbb` | generic map/object/terrain validation |
| `apps/map-editor/editor/map-snapshot-v2.ts` | `1614d0d08ec890aba1d8840b7c59a205a4a0b9da` | v1/v2/v3 snapshot parsing and v3 provenance |
| `apps/map-editor/editor/map-editor-state-v2.ts` | `cfef3455665b9a00bb276b464fe4999e62771aa7` | v3 rejection in state adapters; state union fields |
| `apps/map-editor/editor/map-editor-state-history-v2.ts` | `7f8bedfd859b69c68daa933bc4d056924be77af0` | atomic document + terrain semantics history |
| `apps/map-editor/editor/map-entity-merge.ts` | `0e058182e7611f826d903d42c7b42dedcaa49f86` | MapDocument-only merge |
| `apps/map-editor/editor/game-save.ts` | `ccb69689bf43be69179d69b593ce1603650b888e` | Game Save v1 carries optional terrain semantics only |
| `apps/map-editor/editor/map-identity-persistence.ts` | `1ff5a8c6c8797077fff2ad625b9a5c3b533ce744` | identity Save/Load accepts MapDocument |
| `apps/map-editor/components/vendrith-world-builder-app.tsx` | `829c287f008a0de88132969b5aeb5063ef71add8` | Save and Game Save Slot call paths |
| `supabase/migrations/20260912023000_map_editor_commit_merge_security_definer_v1.sql` | inspected from `main` | server commit checks JSON object, ownership, and version |
| `supabase/migrations/20260912033000_map_editor_project_snapshot_to_map_cells_v1.sql` | inspected from `main` | projection reads ground cells and rebuilds existing projections |

**Verification limitation:** This was a source-only audit. No application tests were executed, no branch was checked out locally, and no live Supabase schema/function state was queried. SQL migration evidence was fetched from the repository's `main` branch; application TypeScript evidence was fetched from `feat/vendrith-ecc-v1`. Reconcile SQL against the target branch and live Non-Production definitions before any future implementation.

## 9. Final disposition

**ARCHITECTURAL OWNER IDENTIFIED; IMPLEMENTATION GATES OPEN.**

The producer should be a new, explicit logical topology authoring/normalization boundary, not the terrain mask engine, Pixi renderer, serializer, or persistence RPC. The pure validator should gate canonical adoption and server persistence. But before creating either, the existing v3 hierarchy-provenance state gap and sidecar lifecycle must be resolved.

No application repository files, database objects, source assets, runtime behavior, or deployment state were changed by this audit.
