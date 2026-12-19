# Audit 1 — Revision Ownership

Date: 2026-11-26
Repository: rakarakaa775/World-of-vendrith
Reviewed ref: feat/vendrith-ecc-v1
Reviewed commit: 8380b90aa1c84b6e68b8f4d2f4f0868dface2e03
Workspace: /workspaces/Map-editor-vendrith
Status: read-only source audit; Hybrid remains a candidate, not a final architecture decision

## 1. Scope

Determine the actual owner and meaning of every revision-like value affecting the Map Editor's document and sidecars:
- MapDocument persistence revision;
- Terrain Semantics schema and content lifecycle;
- Hierarchy Provenance source revision and local history generation;
- Cliff Topology version/revision status;
- any combined editor-state revision.

Reviewed source and design:
- apps/map-editor/editor/map-snapshot-v2.ts
- apps/map-editor/editor/map-editor-state-v2.ts
- apps/map-editor/editor/map-editor-state-history-v2.ts
- apps/map-editor/editor/terrain-semantics.ts
- apps/map-editor/editor/hierarchy-provenance-sidecar.ts
- apps/map-editor/editor/hierarchy-provenance-history.ts
- apps/map-editor/editor/map-persistence.ts
- apps/map-editor/editor/map-identity-persistence.ts
- apps/map-editor/editor/game-save.ts
- apps/map-editor/components/editor-shell.tsx
- apps/map-editor/components/vendrith-world-builder-app.tsx
- supabase/migrations/20261030120000_map_editor_authoritative_revision_v2.sql
- supabase/migrations/20261030120001_map_revision_write_guard_v2.sql
- supabase/migrations/20261030120002_map_editor_revision_v2_rpc_integration.sql
- supabase/migrations/20261030120003_map_editor_load_slot_revision_recovery_v2.sql
- supabase/tests/authoritative-revision-v2-assertions.sql
- docs/map-editor/blueprint/MAP_EDITOR_HIERARCHY_SNAPSHOT_V3_CONTRACT_2026-10-30.md
- docs/map-editor/blueprint/MAP_EDITOR_HIERARCHY_PROVENANCE_SIDECAR_DESIGN_2026-10-30.md

No SQL was executed. No tests, builds, browser QA, or database calls were performed.

## 2. First principle: five different clocks/versions must not be conflated

1. Schema version: describes how a payload is shaped and parsed (for example Terrain Semantics v1 or Hierarchy Provenance v1).
2. Authoritative map revision: server-assigned persistence/concurrency lineage for one map identity, currently represented by revision_epoch + revision_number; version_number is its compatibility alias.
3. Source revision in Hierarchy Provenance: records which authoritative source-map revision a projected unit/tombstone relates to. It is not a revision counter for the provenance sidecar itself.
4. Local generation: an in-memory, session-scoped monotonic counter in the separate provenance-aware history helper. It is not globally comparable or authoritative across sessions/devices.
5. Combined editor-state revision: a revision identifying one complete, atomic Document + all supported sidecars state. No such authoritative field/owner was found in the reviewed branch.

## 3. Actual ownership matrix

| Component | Existing schema/version | Current data-revision owner | Evidence-based status |
|---|---|---|---|
| MapDocument | MapDocument schema v1; snapshot envelope v1/v2/v3 | private.map_revision_counters per map identity; world/editor scope | Authoritative for persisted document snapshots only |
| Terrain Semantics | vendrith.terrain-semantics v1 | None independently identified | No sidecar data revision; local editor history groups it with Document, while Game Save v1 can carry it in slot snapshot |
| Hierarchy Provenance | vendrith.hierarchy-provenance v1; snapshot v3 | None independently identified | source.authoritativeRevision / lastAppliedSourceRevision / tombstone.sourceRevision are source-lineage metadata, not provenance-sidecar revision |
| Cliff Topology | Model A semantic design only | None | No persisted sidecar schema, parser, or revision owner in reviewed implementation |
| Combined editor state | No combined-state schema/revision field | None | Not implemented as an authoritative revision owner |

## 4. MapDocument: existing authoritative revision owner

Migration 20261030120000 creates private.map_revision_counters with:
- scope constrained to 'world' or 'editor';
- entity_id as the map identity;
- revision_epoch UUID;
- monotonic revision_number;
- primary key (scope, entity_id).

The counter deliberately has no FK to map identity tables, so it survives entity deletion. The same migration adds revision_epoch and revision_number to map_versions and editor_map_versions. The counter guard rejects deletion, identity/epoch mutation, and revision rollback.

Write ownership:
- public.map_editor_commit_merge_v1 allocates the World counter and inserts the corresponding map_versions row.
- public.map_editor_commit_identity_v1 allocates the editor-map counter and inserts the corresponding editor_map_versions row.
- migration 20261030120001 adds insert triggers that enforce counter-backed allocation even for other privileged insert paths.
- version_number remains the compatibility alias used by existing optimistic-concurrency clients; revision_epoch + revision_number express durable lineage.

This is a real authoritative revision system, but its payload contract is currently MapDocument-centric. The commit SQL validates the outer MapDocument envelope and document fields, then stores p_snapshot in the version history. It does not establish a complete editor-state sidecar revision contract.

The counters are per map, not one global World + Region + Playable revision. World and editor-map scopes are independent. A Game Save Slot that contains both World and Exterior carries separate World and Exterior epoch/revision pairs.

## 5. Terrain Semantics: schema version exists; data revision does not

terrain-semantics.ts defines schema and version 1, validates the cell payload, and returns the same schema/version. There is no content revision, epoch, or parent revision field in the sidecar.

The active MapEditorStateHistory stores Document + Terrain Semantics together for initialized maps, but its history entries do not carry a persisted revision token. The separate schema version is not a content revision.

Persistence is uneven:
- Normal World/runtime snapshot adapters serialize MapDocument only.
- Identity Save/Load adapters serialize and parse MapDocument only.
- Game Save v1 can include terrainSemantics.world and terrainSemantics.exterior inside the slot envelope.
- Save Slot stores separate World/Exterior map revision provenance, but no independent slot-state revision was identified.

Important proof that map revision is not currently a Terrain Semantics revision:
- In migration 20261030120002, the atomic Save Slot path reuses the existing World map version when the current World document snapshot equals p_world_snapshot (lines 196-200).
- The same transaction then upserts p_slot_snapshot into map_editor_save_slots (lines 236-249).
- Therefore a slot envelope can be updated with different Terrain Semantics while the unchanged World document revision is reused. The map revision number alone cannot identify the complete slot/editor state.

## 6. Hierarchy Provenance: source lineage and local generation are separate

hierarchy-provenance-sidecar.ts defines schema/version 1 and fields including:
- source.mapId + source.authoritativeRevision;
- lastAppliedSourceRevision;
- tombstone.sourceMapId + tombstone.sourceRevision.

These fields identify the source map/revision involved in projection and deletion semantics. They do not version the provenance ledger's own content.

The design contract explicitly separates:
- localGeneration: monotonic, session-only, advanced by accepted commit/gesture/undo/redo; not globally comparable and not to be written into lastAppliedSourceRevision;
- authoritative source revision: a server-assigned revision at the source map's authoritative mutation/save boundary. Existing version_number is only a candidate until its semantics are verified and approved.

hierarchy-provenance-history.ts implements a separate helper with localGeneration, but the active EditorShell imports MapEditorStateHistory from map-editor-state-history-v2.ts. The active history stores Document + Terrain Semantics only. The active MapEditorState type deliberately rejects snapshot v3 rather than dropping provenance. The separate provenance history helper is not the active history owner and does not supply a durable server revision.

The v3 design contract states that no authoritative cross-session source revision is assigned by that opt-in implementation and that existing sidecar revision fields are validated only.

## 7. Cliff Topology: no revision owner exists yet

TER-005 Model A is an approved semantic design, not a persisted implementation. The reviewed source has no canonical cliffTopology sidecar schema/version, no parser/serializer, no active editor-state adoption, and no persistence revision. Its future schema version and content revision semantics remain open.

The renderer must not become its revision or topology owner.

## 8. Combined revision: not found

No combinedRevision, editorStateRevision, sidecar revision vector, or equivalent authoritative token was found in the reviewed snapshot/state/persistence contracts.

The existing database revision system is:
- per map identity;
- separated into World and editor scopes;
- used by document version history and optimistic concurrency;
- durable across history pruning/deletion.

It is not currently a combined revision for Document + Terrain Semantics + Hierarchy Provenance + Cliff Topology.

Save Slot stores World and Exterior revision pairs, not one revision for the entire Game Save envelope. Its snapshot is a separate stored envelope. No monotonic slot content revision was identified; updated_at is a timestamp, not a substitute for a revision contract.

## 9. Correction to the previous SQL boundary audit

The earlier staging report SQL-RPC-SNAPSHOT-SIDECAR-BOUNDARY-AUDIT.md states that definitions for map_editor_commit_merge_v1 and map_editor_commit_identity_v1 were not present in the inspected feature-ref migrations.

That statement is incorrect for reviewed commit 8380b90aa1c84b6e68b8f4d2f4f0868dface2e03:
- map_editor_commit_merge_v1 is defined in 20261030120000_map_editor_authoritative_revision_v2.sql, lines 251-346.
- map_editor_commit_identity_v1 is defined in the same migration, lines 349-411.

The missing-definition conclusion must therefore be narrowed and the previous report treated as superseded on those two specific RPCs. This correction does not establish that the Runtime Snapshot RPC definitions are present; that is outside the revision-ownership conclusion and remains a separate source-location question.

## 10. Hybrid candidate implications — no design decision yet

1. Keep each sidecar's schema version independent. Schema v1 does not imply data revision 1.
2. Do not relabel the current map revision counter as a combined-state revision without proving that every accepted sidecar mutation advances it and that the authoritative history payload stores the same complete state.
3. Do not use localGeneration as a persisted or cross-session data revision.
4. Keep Hierarchy Provenance sourceRevision distinct from the provenance sidecar's own data revision.
5. A future combined revision must have an explicit owner and map scope. World/Exterior Save Slot aggregation may need to reference more than one per-map combined revision; do not assume one scalar can replace both.
6. If the existing per-map counter is later reused as the combined-state revision, its write transaction and stored version payload must cover every sidecar mutation atomically. This is a candidate possibility, not a recommendation or approval.
7. Sidecar data that did not change may reuse immutable content, but the combined manifest/revision must still identify the exact sidecar content and schema versions.

## 11. Audit result

- MapDocument authoritative revision owner: FOUND (per-map durable DB counter).
- Terrain Semantics data revision owner: NOT FOUND.
- Hierarchy Provenance data revision owner: NOT FOUND; source revision and localGeneration are different clocks.
- Cliff Topology data revision owner: NOT IMPLEMENTED.
- Combined editor-state revision owner: NOT FOUND.
- Current authoritative revision system already covers all sidecars: FALSE.
- Hybrid candidate: still viable for further audit, not proven or selected as final architecture.

## 12. Next audit gate

Proceed to Audit 2 — Revision Compatibility:
- map/document revision epoch and number versus sidecar schema versions;
- provenance source revision compatibility against source map lineage;
- localGeneration versus authoritative revision and delayed async results;
- World + Exterior revision pairs within Save Slot;
- same-document/different-sidecar saves and recovery behavior;
- history/merge/undo branches and whether any revision can be safely reused.

Keep this read-only. Do not change code, SQL, migrations, RPC payloads, database state, branch, commits, pushes, PRs, merges, deployments, or integration without separate explicit authorization.

## 13. Verification and scope

- Exact feature branch ref inspected via GitHub at commit 8380b90aa1c84b6e68b8f4d2f4f0868dface2e03.
- Local Codespaces worktree was on main with existing untracked staging/assets directories; no branch switch was performed.
- No tracked source files or migrations were modified.
- Only this new staging audit report is written by this task.
- No tests/builds/SQL execution/database calls were run.
