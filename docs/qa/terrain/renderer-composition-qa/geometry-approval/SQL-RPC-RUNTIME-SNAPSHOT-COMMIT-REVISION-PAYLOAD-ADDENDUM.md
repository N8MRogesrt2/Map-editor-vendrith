# Runtime Snapshot Contract — Commit/Revision and Payload Shape Addendum

Date: 2026-11-26
Project: The world Vendrith
Project ref: ojtmfokjcirvjvhnbnos
Target repo: rakarakaa775/World-of-vendrith
Branch reviewed: feat/vendrith-ecc-v1
Method: live database catalog reads plus read-only GitHub source review
Status: additional contract evidence recovered; no design option selected

## 1. Correction to prior wording: payload shape

The earlier live-source report said the known client callsite sends a serialized MapDocument object and not a sidecar envelope. That wording was imprecise.

The exact repository serializer in apps/map-editor/editor/map-serialization.ts defines:
`serializeMapDocument(document)` => JSON.stringify({ schema: 'vandrith.map-document', version: 1, document })

The exact map-persistence.ts callsite parses that serializer output and sends it as p_snapshot to map_editor_upsert_runtime_snapshot_v1.

Therefore the direct runtime autosave path sends the canonical versioned MapDocument envelope:
- schema
- envelope version
- nested document

The merge/reconciliation path also passes p_snapshot to the same upsert function. The live commit_merge function validates the same envelope schema/version and reads p_snapshot->'document'. The live reconcile function passes that envelope through to the runtime upsert unchanged.

This establishes that both inspected write paths use the canonical envelope. It does not establish that any separate sidecar is present. The runtime table has only one snapshot JSONB column and no dedicated sidecar column.

## 2. Live authoritative commit / revision gate

Found live function:
`public.map_editor_commit_merge_v1(uuid,integer,jsonb,text)`

Properties:
- SECURITY DEFINER
- owner postgres
- search_path public, pg_temp
- explicit auth.uid() IS NOT NULL requirement
- validates outer snapshot object, schema 'vandrith.map-document', envelope version 1
- requires nested document object
- obtains maps row with FOR UPDATE after map access check
- validates nested document id equals p_map_id
- validates nested document mapType equals maps.map_type
- validates document version 1, name, positive width/height/tileSize, non-empty layers, and per-layer cell array length = width × height
- reads current max(map_versions.version_number)
- compares p_expected_version to current version
- returns status='conflict' without inserting when expected version is stale
- inserts next map_versions version when expected version matches
- updates maps.updated_at
- invokes reconcile_after_merge
- captures projection failure separately and returns committed with projection_status='failed' if reconciliation raises an exception
- unique_violation is converted to conflict

The row lock plus expected-version comparison is the observed authoritative revision gate in this live commit path. It is separate from the runtime snapshot upsert.

ACL observed for commit_merge includes PUBLIC and anon EXECUTE as well as postgres/authenticated/service_role. The function body rejects a null auth.uid() before doing work. This report records the ACL; it does not recommend or apply privilege changes.

## 3. Live reconciliation path

Found:
`public.map_editor_reconcile_after_merge_v1(uuid,uuid,jsonb)`

It:
- requires authenticated user and map access;
- requires non-null p_version_id;
- requires that p_version_id belongs to p_map_id;
- projects ground cells to map_cells;
- removes orphan geometry rows and synchronizes object geometry;
- rebuilds navigation;
- calls map_editor_upsert_runtime_snapshot_v1(p_map_id,p_snapshot,p_version_id).

Thus the runtime row is updated only after the durable version insert in this commit flow. If reconciliation fails, commit_merge catches the error in its projection-failure block and keeps the authoritative commit result.

## 4. Runtime upsert is not itself the stale-version gate

The live upsert function:
- validates authentication and map access;
- validates p_snapshot is a JSON object;
- validates a supplied p_version_id belongs to the same map;
- upserts on map_id.

It does not compare p_version_id to the current latest version number, does not receive p_expected_version, and does not independently reject a stale version reference when that reference still belongs to the map.

The read function map_editor_get_runtime_snapshot_v1 compares runtime.version_id to the latest durable map_versions.id and falls back to the latest durable snapshot when they differ.

Therefore:
- stale commit protection is present in map_editor_commit_merge_v1;
- runtime read fallback protects readers from a runtime row that is not tied to the latest durable version;
- the standalone runtime upsert should not be described as enforcing optimistic concurrency itself.

## 5. Current catalog vs historical migration names

Live Supabase migration history lists these as applied:
- 20260917052620 guard_runtime_snapshot_against_stale_versions
- 20260917052631 guard_runtime_snapshot_version_reference
- 20260917053534 validate_map_editor_commit_snapshot_contract
- 20260917053554 harden_map_editor_snapshot_version_parsing
- 20260917053843 separate_authoritative_commit_from_projection_failure

However, current live catalog checks found:
- no functions with the exact names guard_runtime_snapshot_against_stale_versions, guard_runtime_snapshot_version_reference, or validate_map_editor_commit_snapshot_contract;
- no user-defined triggers on map_editor_runtime_snapshots or map_versions;
- no matching trigger definitions on those two tables.

This does not prove the historical migrations had no effect. Their effects may have been applied as CREATE OR REPLACE function definitions, later superseded, or expressed through other catalog objects. The current live function bodies are authoritative for current behavior. Original SQL bodies for those three historical migrations were not found in the reviewed feature branch paths or GitHub code-search results.

Repository documentation MAP_EDITOR_SAVE_LOAD_RECOVERY_BLUEPRINT.md states that stale-runtime protection is represented by migration 20260917052620 and advises not to rewrite the historical migration. That is useful historical intent, but it is not a substitute for the unavailable migration SQL body.

## 6. Relevant schema facts

map_versions has:
- unique constraint (map_id, version_number);
- positive version_number check;
- FK map_id -> maps(id) ON DELETE CASCADE;
- FK created_by -> auth.users(id) ON DELETE SET NULL.

The catalog shows two unique indexes on (map_id, version_number): the constraint-backed index and a second index named map_versions_map_id_version_number_uidx. This is a schema observation only; no cleanup is proposed.

map_editor_runtime_snapshots has:
- unique index on map_id, the conflict target used by runtime upsert;
- FK version_id -> map_versions(id) ON DELETE SET NULL;
- FK map_id -> maps(id) ON DELETE CASCADE;
- object-only JSONB check.

## 7. Design implications — no selection

- Option A (Versioned Combined Envelope) is consistent with the current payload shape in the two inspected write paths: one versioned envelope is stored in snapshot JSONB.
- Option B (Snapshot Lineage) may still be relevant if it proposes a distinct lineage record/relationship, but the current runtime table already has a version_id FK to map_versions and a one-row-per-map cache model.
- No option is selected by this addendum. We still need to compare the semantics, lifecycle, compatibility, and any sidecar requirements before making a decision.

## 8. Safety

All database operations were read-only catalog queries and migration-history listing. No user/map snapshot rows were read. No SQL writes, DDL, migrations, data mutation, deployments, commits, pushes, branch changes, or integration occurred.
