# Runtime Snapshot Historical Reconstruction — Current Catalog vs Migration Timeline

Date: 2026-11-26
Project: The world Vendrith
Project ref: ojtmfokjcirvjvhnbnos
Repository: rakarakaa775/World-of-vendrith
Branch reviewed: feat/vendrith-ecc-v1
Method: read-only live PostgreSQL catalog inspection, Supabase migration-history listing, GitHub source/document review
Status: current behavior reconstructed; historical SQL bodies partly unavailable
No design option selected.

## 1. Executive result

The live database currently separates three responsibilities:

1. map_editor_commit_merge_v1 — authoritative durable commit and optimistic revision gate.
2. map_editor_reconcile_after_merge_v1 — derived projections plus runtime snapshot refresh after a durable version has been created.
3. map_editor_get_runtime_snapshot_v1 — runtime read with fallback to the latest durable map_versions snapshot when runtime version_id is not the latest.

map_editor_upsert_runtime_snapshot_v1 is a lower-level one-row-per-map cache writer. It does not implement the expected-version concurrency check.

## 2. Current live definitions (authoritative for current behavior)

### 2.1 map_editor_commit_merge_v1(uuid,integer,jsonb,text)

Current body verified from pg_get_functiondef:
- SECURITY DEFINER; search_path public, pg_temp.
- Requires auth.uid().
- Validates outer JSON object, schema 'vandrith.map-document', envelope version 1, and nested document object.
- Checks map access and locks the maps row FOR UPDATE.
- Validates nested document id, mapType, document version, name, positive width/height/tileSize, non-empty layers, and each layer's cell count = width × height.
- Reads max(map_versions.version_number) for the map.
- If p_expected_version differs, returns status conflict without inserting.
- Otherwise inserts next map_versions row with the full p_snapshot envelope, updates maps.updated_at, then calls reconcile_after_merge.
- Projection/reconciliation exceptions are caught and returned as projection_status='failed' while the durable commit remains committed.
- unique_violation returns conflict.

### 2.2 map_editor_reconcile_after_merge_v1(uuid,uuid,jsonb)

Current body verified:
- Requires authentication, map access, non-null version_id, JSON object snapshot, and a map_versions row matching both version_id and map_id.
- Projects ground layer cells into map_cells.
- Removes orphan map_object_geometry rows.
- Synchronizes geometry for map objects.
- Rebuilds navigation projection.
- Calls map_editor_upsert_runtime_snapshot_v1(p_map_id,p_snapshot,p_version_id).

This function receives the same versioned envelope and passes it unchanged to runtime upsert.

### 2.3 map_editor_upsert_runtime_snapshot_v1(uuid,jsonb,uuid)

Current body verified:
- Requires authentication and map access.
- Requires JSON object.
- If version_id supplied, checks that the version belongs to the map.
- Inserts/upserts on map_id.
- Does not compare expected version or latest version_number.

### 2.4 map_editor_get_runtime_snapshot_v1(uuid)

Current body verified:
- Requires authentication and map access.
- Reads latest map_versions row and runtime row.
- Returns runtime only when runtime.version_id equals latest durable version id.
- Otherwise returns latest durable snapshot with code durable-version-fallback.
- If no durable version exists, can return runtime-only snapshot.

## 3. Migration history sequence recorded by Supabase

The live project migration-history listing returned these relevant applied versions:

- 20260911031248 — add_map_editor_runtime_snapshot_v1
- 20260911043701 — harden_map_editor_snapshot_security_v2
- 20260911043751 — harden_map_editor_public_rpc_security
- 20260911082550 — map_editor_runtime_snapshot_version_v1
- 20260911082608 — fix_runtime_snapshot_version_rpc_privilege
- 20260912023000 — map_editor_commit_merge_security_definer_v1 (repository path identified by GitHub search)
- 20260912033000 — map_editor_project_snapshot_to_map_cells_v1 (repository path identified by GitHub search)
- 20260917052620 — guard_runtime_snapshot_against_stale_versions
- 20260917052631 — guard_runtime_snapshot_version_reference
- 20260917053534 — validate_map_editor_commit_snapshot_contract
- 20260917053554 — harden_map_editor_snapshot_version_parsing
- 20260917053843 — separate_authoritative_commit_from_projection_failure
- 20260915135219 — map_editor_runtime_snapshot_load_durable_fallback_v2

Note: this list is a timeline of recorded migration versions, not necessarily chronological output order. The 2026-09-15 migration version sorts before 2026-09-17 migrations even if it appeared later in the listing response.

## 4. What historical repository sources support

### 4.1 Recovery blueprint (last verified baseline 2026-09-30)

The repository document MAP_EDITOR_SAVE_LOAD_RECOVERY_BLUEPRINT.md states:
- map_versions.version_number is authoritative;
- commit_merge locks the map, compares p_expected_version, returns conflict without insertion if stale;
- successful commit inserts the next version and invokes reconciliation;
- runtime stale-snapshot protection is represented by migration 20260917052620;
- existing historical migration should not be rewritten.

This document records historical intended/verified behavior, but it is not the SQL body of the migration.

### 4.2 Roadmap progress document

docs/MAP_EDITOR_ROADMAP_PROGRESS.md records:
- optimistic merge persistence RPC and adapter complete;
- authoritative runtime version_number exposed by get_runtime_snapshot;
- reconciliation after successful merge commit;
- stale-save controller and retry UX;
- runtime stale-version refresh/retry and browser E2E remained pending at that document's recorded checkpoint;
- verification note says expected-version commit behavior is authoritative.

This is repository documentation, not evidence that every manual/browser verification item was later closed.

### 4.3 Migration source retrieval outcome

The exact historical SQL files for 20260917052620, 20260917052631, 20260917053534, 20260917053554 and 20260917053843 were not retrievable from the reviewed branch paths. GitHub code search found references to 20260917052620 in the blueprint/foundation audit but did not surface the original migration SQL body. The earlier baseline file search also did not recover the historical reconstructed baseline.

The commit-merge and reconciliation migration path names surfaced by GitHub search, but their current branch file paths returned 404 during this pass. The live database definitions were therefore used as current-state evidence.

## 5. Reconstructed semantic progression (confidence-labelled)

### Stage A — runtime snapshot storage introduced
Evidence: migration history 20260911031248 add_map_editor_runtime_snapshot_v1; current table and upsert function exist.
Current interpretation: one runtime snapshot row per map, with JSONB payload.

### Stage B — runtime snapshot version linkage/hardening
Evidence: migrations 20260911082550 and 20260911082608; current table has version_id FK to map_versions and upsert validates that supplied version belongs to the map.
Historical exact change details are not recovered from original SQL body.

### Stage C — durable optimistic commit + projection reconciliation
Evidence: migration history for commit/reconciliation migrations, current live functions, and repository docs.
Current interpretation: map_versions is durable source; commit_merge uses expected version under map row lock; successful durable insert then attempts projection/runtime reconciliation.

### Stage D — stale runtime protection and payload validation
Evidence: migration history 20260917052620, 20260917052631, 20260917053534, 20260917053554; current live commit/upsert/read definitions.
Current interpretation: commit validates the canonical versioned envelope; upsert validates object/auth/map/version-reference; get-runtime protects readers by falling back to latest durable version when runtime version is not current.
Cannot attribute every current check to a particular historical migration without the original migration bodies.

### Stage E — authoritative commit separated from projection failure
Evidence: migration history 20260917053843 and current live commit body.
Current interpretation: commit insertion is durable first; reconciliation exceptions are caught and reported as projection failure rather than converting the durable commit into a failed commit.

## 6. Important current-state observations / cautions

- Runtime snapshot is a one-row-per-map cache, not a full append-only lineage table.
- map_editor_runtime_snapshots.version_id is a reference to a durable map_versions row.
- map_versions stores the full versioned MapDocument envelope.
- Runtime upsert's conflict key is map_id.
- Runtime read compares runtime.version_id to latest durable version id and falls back when mismatched.
- Commit's revision gate is p_expected_version compared to max(version_number), while runtime upsert has no expected-version argument.
- The reconciliation function can fail after durable commit; this is surfaced separately as projection_status='failed'.
- Current catalog had no user-defined triggers on map_editor_runtime_snapshots or map_versions.
- No exact current functions named guard_runtime_snapshot_against_stale_versions, guard_runtime_snapshot_version_reference, or validate_map_editor_commit_snapshot_contract were found. Their historical effects may have been incorporated into later CREATE OR REPLACE function bodies or otherwise superseded; do not infer absence of historical effect.

## 7. Option A / Option B implications — not a decision

Option A — Versioned Combined Envelope:
- Matches the current canonical snapshot payload shape: schema + envelope version + nested document.
- The same envelope is stored in map_versions.snapshot and runtime_snapshots.snapshot in the inspected paths.
- It does not require adding a separate sidecar field to the runtime table merely to represent the currently observed document envelope.

Option B — Snapshot Lineage:
- Current map_versions already provides durable append-only version history per map.
- runtime_snapshots is only a latest-state cache with a version_id pointer, not another durable lineage stream.
- Any proposed extra lineage mechanism must explain what information it adds beyond map_versions and runtime.version_id.

No selection is made. Need the actual semantic requirements for the proposed sidecar and lifecycle before comparing cost/benefit.

## 8. Remaining recovery work

1. Obtain original SQL bodies for the five missing September 17 migrations from an archived migration bundle, local Supabase migration cache, database export, or another historical source.
2. If original bodies cannot be recovered, mark migration-by-migration attribution as unavailable and rely on current catalog definitions for behavior.
3. Retrieve original commit/reconcile migration files from a valid Git ref/path if possible.
4. Compare the actual sidecar requirements against the existing envelope and version_id pointer.
5. Only then complete Option A vs Option B review.

## 9. Safety / change-control record

Only read-only catalog SELECTs, migration-history listing, and repository/document fetches were used.
No user/map snapshot rows were read.
No DDL/DML, migration, database data mutation, project setting change, deployment, commit, push, PR, merge, branch switch/reset, or integration was performed.
