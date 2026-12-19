# Audit 2 — Revision Compatibility

Date: 2026-11-26
Repository: rakarakaa775/World-of-vendrith
Reviewed ref: feat/vendrith-ecc-v1
Reviewed source baseline: commit recorded in Audit 1, 8380b90aa1c84b6e68b8f4d2f4f0868dface2e03
Status: read-only compatibility audit; Hybrid remains a candidate only

## 1. Scope

Check whether current revision-like values can be safely compared, combined, reused, or restored across:
- MapDocument schema and authoritative revision_epoch/revision_number;
- Terrain Semantics schema and content;
- Hierarchy Provenance source revision and localGeneration;
- World + Exterior Game Save;
- history, merge, and recovery.

No code, SQL, database, branch, or runtime state was changed. No tests/builds/SQL execution were performed.

## 2. Compatibility matrix

| Pair / flow | Current compatibility evidence | Result |
|---|---|---|
| MapDocument schema version vs authoritative revision | Schema version describes payload shape; epoch+number describe persisted lineage | Distinct and compatible concepts; must remain separate |
| Terrain Semantics schema vs map revision | Terrain Semantics v1 has no content revision; Save Slot can change its payload while reusing unchanged map document revision | Not sufficient to identify same complete state |
| Provenance source revision vs source map lineage | Sidecar stores source mapId + integer revision only; parser validates nonnegative safe integer, not epoch | Ambiguous across revision epochs |
| Provenance localGeneration vs authoritative revision | Session-scoped generation increments on commit/undo/redo; no epoch or server lineage | Not comparable; session-local only |
| World + Exterior Game Save | Slot records separate World and Exterior revision provenance | Correctly separate map lineages, but no single slot-content revision |
| Save Slot recovery vs sidecars | Recovery validates World/Exterior docs and validates Terrain Semantics shape; no Terrain Semantics content revision or provenance linkage | Partial validation, not full sidecar lineage proof |
| Undo/Redo active path | Active history stores Document + Terrain Semantics; separate provenance helper stores all three but is not active owner | Provenance not part of active Undo/Redo |
| Merge | Existing authoritative merge commits MapDocument snapshot; no demonstrated provenance-aware merge contract | Sidecar merge compatibility not established |
| Snapshot v3 | Explicit envelope carries provenance; active v2-only adapters reject v3 | Safe fail-closed boundary, but no complete active persistence/recovery path |

## 3. Schema version and authoritative revision are separate clocks

MapDocument schema version and snapshot envelope version determine parsing/serialization compatibility. The database's revision_epoch + revision_number identify a persisted lineage for a map identity. version_number is a compatibility alias.

A schema migration may change payload representation without a user edit. Conversely, user data can change without a schema change. Neither value should be inferred from the other.

Finding: the existing model already distinguishes these concepts at the document/database boundary. Hybrid must preserve that distinction for every sidecar.

## 4. Terrain Semantics compatibility gap

terrain-semantics.ts exposes schema/version v1 and validation, but no sidecar content revision, epoch, or parent combined revision.

The atomic Game Save RPC validates the optional terrainSemantics pair and validates it against World/Exterior documents. It then separately compares the current World and Exterior map snapshots:
- if the World document snapshot is unchanged, it reuses the existing World version ID and revision;
- if the Exterior document snapshot is unchanged, it reuses the existing Exterior version ID and revision;
- it still upserts the full Game Save slot snapshot, including terrainSemantics, in the same atomic save transaction.

Consequently, a new Save Slot state may contain changed Terrain Semantics while both referenced document revisions are reused. This is intentional document revision reuse, but proves those document revisions do not identify the full slot state.

Recovery validates Terrain Semantics structure and dimensions against the stored documents. It does not verify a Terrain Semantics data revision, immutable content ID, or combined revision. Therefore recovery can establish shape/identity compatibility, not exact sidecar lineage from revision metadata.

## 5. Hierarchy Provenance source revision is epoch-ambiguous

The provenance schema stores:
- source.mapId + source.authoritativeRevision;
- lastAppliedSourceRevision;
- tombstone.sourceMapId + tombstone.sourceRevision.

The parser accepts a non-negative safe integer for these revision values. It does not carry or validate revision_epoch.

The database authoritative revision system uses revision_epoch + revision_number. Revision numbers are only unique within an epoch. Therefore a provenance entry that records source map ID + number, but no epoch, cannot unambiguously distinguish e.g. source revision 12 in one epoch from source revision 12 in a later epoch.

This does not prove a live corruption bug: the current v3 contract says no authoritative cross-session source revision is assigned by the opt-in implementation and the fields are validation-only. It does prove that any future binding to the database's authoritative revision must define epoch semantics before treating these integer fields as durable source lineage.

Recommendation for audit only: preserve source map identity and lineage epoch as distinct concepts; do not reinterpret the current integer field as the complete DB revision token without a versioned contract.

## 6. localGeneration is not a durable revision

The provenance history helper:
- scopes history by sessionId;
- starts localGeneration at 0;
- increments on accepted commits, Undo, and Redo;
- rejects cross-session operations;
- stores Document + Terrain Semantics + Provenance in each history entry.

This is a coherent local monotonic generation, but it is not durable, server-issued, or comparable across sessions/devices. It must not be used as a Save concurrency token, source revision, or Recovery identity.

Undo/Redo correctly restores historical content while localGeneration continues increasing. This illustrates why content state and local operation generation are different concepts.

## 7. Active history versus provenance-aware helper

The active MapEditorStateHistory type stores only past/present/future MapEditorState. Its state includes Document + Terrain Semantics, but no Hierarchy Provenance. It has no localGeneration or persisted revision metadata.

The separate HierarchyProvenanceHistory helper stores Document + Terrain Semantics + Provenance and increments localGeneration. However, Audit 1 established that the active EditorShell imports the v2 MapEditorStateHistory module, not this provenance-aware helper.

Therefore the atomic three-part history behavior exists as a separate helper, but it is not proof that the active editor's Undo/Redo owns or restores the provenance sidecar.

Cliff Topology is not part of either history model because its persisted sidecar contract is not implemented.

## 8. World + Exterior Game Save compatibility

Game Save v1 contains:
- World MapDocument;
- optional Exterior MapDocument;
- optional Terrain Semantics pair (World and Exterior).

The database stores separate World and Exterior revision epoch/number pairs. This is appropriate because the maps have distinct authoritative identities and revision lineages.

The Save Slot envelope itself has no monotonic slot revision/content revision in the reviewed contract. updated_at is a timestamp, not a revision token.

Implication: a future combined state identity for a Save Slot cannot blindly replace the two per-map lineage references with one scalar. It must identify the slot envelope and preserve the referenced World and Exterior map lineages independently.

## 9. Recovery compatibility

The V2 recovery path:
- requires stored World revision epoch/number;
- validates World snapshot identity and structure;
- validates Exterior identity and separate revision metadata;
- checks Exterior version references against its stored document;
- validates Terrain Semantics payload shape and map dimensions;
- returns the stored Game Save snapshot and revision provenance.

The World canonical version reference is handled by the V1 validated loader before fallback; recovery fallback is specifically for pruned history and relies on owner-scoped snapshot plus durable revision provenance.

No equivalent persisted provenance-sidecar or Cliff Topology recovery contract was found. The v3 contract explicitly says the existing v2 crash-recovery journal rejects v3 and the runtime navigation adapter rejects v3 until a separately approved provenance-aware contract exists.

Result: current recovery is deliberately fail-closed for unsupported v3 flows, but does not provide complete sidecar recovery.

## 10. Merge compatibility

map_editor_commit_merge_v1 validates and commits the MapDocument snapshot envelope and allocates the authoritative World revision. The reviewed contract does not establish that Hierarchy Provenance and Cliff Topology are included in the merge payload, validated against the merged document, or committed atomically with it.

A merge may therefore only be considered Document-authoritative in the current implementation. It must not be described as a combined sidecar merge.

## 11. Hybrid candidate implications

The evidence supports the need for a higher-level combined-state identity, but does not yet prove its exact implementation.

Candidate constraints:
1. Keep each sidecar schema version independent of data revision.
2. Preserve map revision_epoch + revision_number for each map's document lineage unless a separately approved migration expands its payload contract.
3. If Provenance records a durable source revision, it must resolve epoch ambiguity; integer revision alone is insufficient across epochs.
4. Keep localGeneration session-local and monotonic; never persist it as authoritative revision.
5. Keep World and Exterior map lineages separately addressable inside Game Save.
6. Give the Game Save/slot envelope its own content identity or combined revision if the system needs to distinguish same-doc/different-sidecar slot states.
7. Any combined manifest must preserve absent versus explicit empty/null, schema version, map identity, and exact sidecar content identity.
8. History, Merge, Save, Runtime Snapshot, and Recovery must all operate on the same complete state contract before the existing map revision counter can be considered a combined-state owner.
9. Unknown/unrecognized sidecar content must not be silently discarded by writers or v2-only consumers.

## 12. Audit result

- Schema version vs data revision distinction: CLEAR.
- Terrain Semantics exact content lineage: NOT ESTABLISHED.
- Provenance source lineage across revision epochs: AMBIGUOUS / NOT SUFFICIENTLY REPRESENTED.
- localGeneration as durable revision: NOT COMPATIBLE; session-local only.
- World + Exterior lineages: SEPARATELY PRESERVED; no slot-level monotonic revision found.
- Recovery of Terrain Semantics: structural validation only; no sidecar lineage verification.
- Active Undo/Redo of Provenance: NOT ESTABLISHED; helper exists but is not active owner.
- Provenance-aware Merge/Runtime Snapshot/Recovery: NOT ESTABLISHED; v3 consumers fail closed.
- Hybrid candidate: remains viable, but exact revision contract and owner remain unresolved.

## 13. Next audit gate

Audit 3 — Transaction Lifecycle:
- trace one edit across active editor state, history, autosave/quick save, Identity Save, Runtime Snapshot, Game Save, Merge, and Recovery;
- establish which paths serialize each sidecar and which reject/omit it;
- test conceptually/document from source whether absent, null, empty, and unknown sidecars remain distinguishable;
- map the transaction boundaries and determine whether a single complete state can be committed atomically;
- specifically trace same-document/different-sidecar slot updates and provenance v3 rejection boundaries.

Read-only only. No code, migration, RPC, database, branch, commit, push, PR, merge, deployment, or integration changes without separate explicit authorization.
