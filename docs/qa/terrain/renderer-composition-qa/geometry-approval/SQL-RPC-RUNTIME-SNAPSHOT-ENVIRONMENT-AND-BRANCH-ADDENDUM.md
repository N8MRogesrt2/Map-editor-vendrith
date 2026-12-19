# Runtime Snapshot Upsert — Environment and Branch Recovery Addendum

**Date:** 2026-11-26  
**Status:** Historical pointer recovered; authoritative definition still unavailable  
**Mode:** Read-only GitHub/Supabase project metadata inspection; staging documentation only

## 1. Important historical audit pointer

A prior read-only audit on 2026-10-09 recorded that:

- Supabase project **The world Vendrith**, ref `ojtmfokjcirvjvhnbnos`, was then `ACTIVE_HEALTHY`.
- Its migration history included `map_editor_project_snapshot_to_map_cells_v1` at version `20260912083151`.
- A reconstructed baseline artifact was named `20261003170000_remote_schema_baseline_reconstructed.sql`; that prior audit summary recorded that it contained `map_editor_upsert_runtime_snapshot_v1`, `map_editor_reconcile_after_merge_v1`, and `map_editor_commit_merge_v1`.
- The separate migration corresponding to the runtime upsert was reported as present in Supabase migration history but absent from the repository migration file list.

**Evidence limitation:** the prior audit summary did not preserve the actual upsert function body, argument signature, table DDL, conflict key, grants, trigger definitions, or security/validation details. The named baseline file is not present in the current feature-branch tree or in the branch trees checked below; the GitHub commit-history endpoint for that exact path returned no commits. Therefore this historical pointer is a lead, not a recovered source definition.

## 2. Current Supabase project inventory

A read-only project listing returned:

| Project | Ref | Current status | Relevance |
|---|---|---|---|
| The world Vendrith | `ojtmfokjcirvjvhnbnos` | `INACTIVE` | Historical authoritative project, but database is currently unavailable |
| Vendrith Non-Production E2E | `npvlokuszipgwrdipeoi` | `ACTIVE_HEALTHY` | Separate project; equivalence to World-of-vendrith Map Editor schema has not been established |
| Company-virtual | `qyufraufbpdcmkgrhtty` | `ACTIVE_HEALTHY` | No evidence it is the relevant Map Editor database |

No SQL was run against any project. The inactive project was not restored or activated. The Non-Production E2E project was not queried because its identity as the correct Map Editor schema source is unproven.

## 3. Branch/tree cross-check

The current feature ref is `feat/vendrith-ecc-v1`, commit `8380b90aa1c84b6e68b8f4d2f4f0868dface2e03`.

Its recursive tree contains 85 migration SQL files in total: 37 under `supabase/migrations/` and 48 under `supabase/migrations_archive_20261003/`. The 30 filename-matched Map Editor/snapshot migrations were inventoried.

The following additional branches were checked by recursive tree:

- `backup/ecc-v1-pre-main-sync-2026-10-02`
- `main`
- `feat/map-editor-unified-world-exterior-save`
- `fix/map-editor-identity-load-ambiguity`
- `fix/map-editor-load-version-reporting`

They retain the same September Map Editor migration sequence. The named `20261003170000_remote_schema_baseline_reconstructed.sql` was not found in those branch trees.

## 4. Later feature-branch migration review

Eight targeted later Map Editor migrations were fetched and searched:

- `20261026173456_map_editor_private_save_slots_v1.sql`
- `20261026173504_map_editor_atomic_game_save_slot_v1.sql`
- `20261026173507_map_editor_load_save_slot_validated_v1.sql`
- `20261026173510_map_editor_load_slot_terrain_semantics_v1.sql`
- `20261030064232_map_editor_save_load_least_privilege_v1.sql`
- `20261030120000_map_editor_authoritative_revision_v2.sql`
- `20261030120002_map_editor_revision_v2_rpc_integration.sql`
- `20261030120003_map_editor_load_slot_revision_recovery_v2.sql`

These define or revise save-slot, terrain-validation, identity, merge, and revision-v2 RPCs. None of the fetched files defines `map_editor_upsert_runtime_snapshot_v1` or creates `map_editor_runtime_snapshots`.

This is a targeted result, not a claim that all 30 filename-matched files were fetched and inspected in this pass.

## 5. Updated conclusion

The prior October 9 audit establishes that the function was reported as present in a reconstructed baseline artifact and that the related migration was reported in the historical Supabase migration history. This narrows the likely provenance: the missing write RPC may have entered the database through a remote migration/baseline artifact not represented by the current tracked migration files.

However, the actual function source is still not recovered. The current production-designated project is inactive, and the healthy Non-Production E2E project has not been shown to be schema-equivalent. Do not substitute it silently.

The next valid evidence source is an already-existing exported schema/migration artifact from the October 9 audit, or a user-provided schema export from the correct project. Re-enabling the inactive project, querying a different project, or changing database state is outside this audit pass and requires separate explicit authorization.

## 6. Decision and change-control

- Option A — Versioned Combined Envelope: not selected.
- Option B — Snapshot Lineage: not selected.
- Snapshot storage-boundary matrix: still incomplete.
- No database SQL, migration, table, function, or schema was read or changed in this pass.
- No project was restored, activated, paused, or modified.
- No application source, branch, commit, push, PR, deployment, or integration was changed.
- Only this staging audit document was added.
