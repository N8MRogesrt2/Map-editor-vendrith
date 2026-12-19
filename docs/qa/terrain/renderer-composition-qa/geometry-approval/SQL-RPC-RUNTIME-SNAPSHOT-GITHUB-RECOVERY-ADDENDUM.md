# Runtime Snapshot Upsert — GitHub Recovery Addendum

**Date:** 2026-11-26  
**Repository:** `rakarakaa775/World-of-vendrith`  
**Mode:** Read-only GitHub source/history search

## 1. Searches performed

- Repository code search for exact identifier `map_editor_upsert_runtime_snapshot_v1`.
- Repository code search for exact filename stem `20261003170000_remote_schema_baseline_reconstructed`.
- Repository commit search for both terms.
- Repository issue/PR search for both terms.
- Enumerated repository branches (13 returned).
- Checked workflow runs associated with feature commit `8380b90aa1c84b6e68b8f4d2f4f0868dface2e03` and secondary source snapshot `ffb9d5b987c16264b33e45a1b36d8239604b4300`.

## 2. Results

The exact function identifier is indexed in three existing source locations on the secondary source snapshot:

1. `apps/map-editor/editor/map-persistence.ts` — client RPC call; sends `serializeMapDocument(document)`.
2. `docs/map-editor/blueprint/MAP_EDITOR_TECHNICAL.md` — RPC inventory.
3. `supabase/migrations/20260912033000_map_editor_project_snapshot_to_map_cells_v1.sql` — reconciliation callsite.

No indexed SQL definition was returned. No commit-search result links the exact identifier to a defining migration. No repository issue/PR result identifies the missing baseline. The exact reconstructed-baseline filename is not indexed by repository code search or commit search.

The branch listing returned 13 branches; the already reviewed branch set did not reveal the missing definition. Workflow-run lookup returned no PR-triggered runs for either supplied commit SHA, so no workflow artifacts could be recovered through those run records.

## 3. Interpretation

This pass strengthens the conclusion that the current GitHub-indexed repository evidence exposes only the client callsite, documentation inventory, and reconciliation callsite. It does not prove that the function never existed in a historical remote schema, an unindexed commit, a deleted branch, or a backup outside this repository.

Do not mistake the function callsite for its implementation. Do not derive its signature, table shape, grants, security mode, or sidecar semantics from the client invocation.

## 4. Recovery status

- Original function definition: **NOT FOUND**
- Named reconstructed baseline in repository index: **NOT FOUND**
- Commit/issue/PR pointer to defining migration: **NOT FOUND**
- Workflow artifact recovery from checked commit runs: **NOT AVAILABLE**
- Live schema recovery: **NOT ATTEMPTED** (correct host project not established)
- Option A vs Option B: **NO SELECTION**
- Code/database changes: **NONE**

## 5. Next evidence requirement

The next source must be the original SQL file, a verified historical repository object/backup, or a schema-only export from the exact Map Editor host project. A schema export must include function definitions and privileges as well as runtime table DDL, indexes, policies, and triggers. No different active project may be substituted.
