# Runtime Snapshot Upsert — Historical Migration Search Addendum

**Date:** 2026-11-26  
**Status:** Source recovery remains incomplete — no architecture selected  
**Scope:** Read-only GitHub history/tree inspection plus staging documentation  
**Target application repository:** `rakarakaa775/World-of-vendrith`  
**Target ref:** `feat/vendrith-ecc-v1`, commit `8380b90aa1c84b6e68b8f4d2f4f0868dface2e03`

## 1. Workspace identity check

- The connected Codespaces workspace is `/workspaces/Map-editor-vendrith`, repository remote `rakarakaa775/Map-editor-vendrith`, local branch `main`, HEAD `73bbbaa496a1bb5b50dfb4addd2c18bcdd83499c`.
- That workspace is the terrain/staging repository, not the application repository being audited.
- The application repository was therefore inspected through read-only GitHub tree/file endpoints. No checkout, branch switch, clone, or remote mutation was attempted.
- The existing staging audit artifacts remain in the Map-editor-vendrith workspace.

## 2. Historical migration tree

- The target feature-branch recursive tree contains 85 SQL files across `supabase/migrations/` and `supabase/migrations_archive_20261003/`.
- The archived September Map Editor migration sequence includes the owner-default, merge-save, save-slot, initial-version bootstrap, projection/reconciliation, and runtime-load-fallback migrations.
- The target feature branch has a reconstructed baseline file `supabase/migrations/20261026173435_remote_schema_baseline_reconstructed.sql`; its tracked content is 0 bytes and provides no SQL definition.
- The callsite migration `20260912033000_map_editor_project_snapshot_to_map_cells_v1.sql` is present in the archived migration tree. It defines `map_editor_reconcile_after_merge_v1` and calls `map_editor_upsert_runtime_snapshot_v1`; it does not define the upsert RPC.

## 3. Parent-commit inspection

The callsite migration was introduced by commit `cfbe11d8d2d8e348a328ff09d63270cc443c6513` (2026-09-12). Its parent is `c32481902e7a65742dc79fa1fa09bec8bde478d0`.

The parent's complete recursive tree contains only seven SQL files under `supabase/`. All seven were inspected for runtime-snapshot references and function definitions:

- `20260908_inventory_mutation_gateways.sql`
- `20260911100000_map_editor_weather_catalog_read_rls_v1.sql`
- `20260911181500_close_map_editor_reconcile_public_execute_v1.sql`
- `20260912021643_map_editor_owner_default_v1.sql`
- `20260912023000_map_editor_commit_merge_security_definer_v1.sql`
- `20260912024500_map_editor_save_slots_v1.sql`
- `20260912030000_map_editor_bootstrap_initial_versions_v1.sql`

None defines `map_editor_upsert_runtime_snapshot_v1`. The merge migration defines a different RPC, and the grants migration only closes public execution for the reconciliation RPC.

## 4. Paired read RPC

The tracked migration `20260912183000_map_editor_runtime_snapshot_load_durable_fallback_v2.sql` defines `map_editor_get_runtime_snapshot_v1`. Its implementation reads `public.map_editor_runtime_snapshots` and falls back to the latest durable `map_versions.snapshot` when the runtime row is missing or stale.

The read migration establishes the table name and read-selection behavior only. It does not establish the write RPC's authorization, validation, conflict key, trigger behavior, or sidecar semantics.

## 5. Search interpretation

- Repository code search on the default/main ref returned the known client callsite, the projection callsite migration, and a technical-document mention for the exact upsert RPC name.
- Search for `map_editor_runtime_snapshots` returned the read-fallback migration and technical documentation; no table-creation definition was surfaced.
- A code-search query explicitly constrained to the feature ref returned zero results. This ref-filtered code-search result is treated as an indexing/search limitation, not proof that the branch contains no references.
- The recursive feature-branch tree and historical parent tree are stronger evidence for the migration inventory than code-search indexing, but they still cannot establish the live database catalog.

## 6. Updated contract status

| Contract item | Evidence status |
|---|---|
| Client payload | Known: serialized MapDocument from `serializeMapDocument(document)` |
| RPC arguments | Known: `p_map_id`, `p_snapshot`, `p_version_id` |
| Projection call ordering | Known: invoked after projection/reconciliation work |
| Read table name | Known from read RPC: `public.map_editor_runtime_snapshots` |
| Read fallback | Known: durable latest version when runtime snapshot is absent/stale |
| Upsert function body | Not recovered |
| Table DDL / unique or conflict key | Not recovered |
| Upsert grants and effective privileges | Not recovered |
| Authentication and map-ownership checks | Not recovered |
| Snapshot validation / revision checks | Not recovered |
| Trigger and projection side effects inside upsert | Not recovered |
| Sidecar acceptance/preservation | Not established |

## 7. Conclusion and next evidence gate

The checked repository history does not contain an inspectable definition of the runtime upsert RPC. The earliest inspected parent commit predates the projection callsite and contains no such definition; the reconstructed baseline later in the feature branch is empty. This supports the conclusion that the function definition is absent from the tracked migration history inspected, but does **not** prove that the function is absent from a deployed database or was never applied manually.

The remaining authoritative source is a schema export from the exact database environment whose migration history is being compared. It must include the function body (for example, `pg_get_functiondef`), function owner/security mode, grants/ACL, the runtime table DDL and indexes/constraints, and relevant triggers/policies. No database environment was queried in this pass. A schema export supplied for review can be compared read-only; otherwise the environment and authorization for any database inspection must be explicitly established first.

Option A — Versioned Combined Envelope — and Option B — Snapshot Lineage — remain unselected. The snapshot storage-boundary matrix remains incomplete until this write boundary is proven.

## 8. Change-control record

- Read-only inspection of GitHub repository trees, commits, and files.
- No database or Supabase environment access.
- No application source, SQL, schema, or runtime changes.
- No commit, push, pull request, merge, deployment, branch switch, reset, or integration.
- Staging documentation only.
