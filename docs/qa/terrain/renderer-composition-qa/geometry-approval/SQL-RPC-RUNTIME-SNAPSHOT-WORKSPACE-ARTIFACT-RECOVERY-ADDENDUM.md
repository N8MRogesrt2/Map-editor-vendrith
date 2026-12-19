# Runtime Snapshot Upsert — Workspace Artifact Recovery Addendum

**Date:** 2026-11-26  
**Scope:** Read-only artifact discovery in the connected Codespaces workspace  
**Target:** Historical source for `map_editor_upsert_runtime_snapshot_v1` and the reported reconstructed schema baseline  
**Change control:** No source, SQL, database, deployment, branch, or integration changes

## 1. Search performed

Searched the accessible `/workspaces` tree, including hidden files, for:

- Exact baseline filename: `20261003170000_remote_schema_baseline_reconstructed`
- Exact function identifier: `map_editor_upsert_runtime_snapshot_v1` in text files
- Artifact extensions: `*.sql`, `*.dump`, `*.backup`, `*.tar`, `*.gz`, and `*.zip`

The exact baseline filename returned no match. The function-name content search returned matches only in existing staging audit reports, not in a SQL definition. No SQL, dump, backup, tar, or gzip artifacts were found under the searched workspace root. The only ZIP found was the unrelated terrain asset archive `.terrain-transfer-staging/Asset.zip`.

## 2. Existing audit material discovered

The geometry-approval staging directory contains the earlier source-recovery, sidecar-boundary, lifecycle/history, and Option A-vs-B audit reports. These documents corroborate the current evidence gap and document the client callsite, reconciliation callsite, and paired runtime-load behavior. They do not contain the missing upsert body or runtime table DDL.

## 3. Evidence boundary

This search covers the connected `/workspaces` tree only. It does not establish that no copy exists in another Codespace, a local machine, a separate backup location, a GitHub release/artifact, or an export held by the user. No project database was queried, and the inactive historical Supabase project was not reactivated or accessed.

## 4. Result and next required evidence

**Result: workspace-local recovery not found.** The runtime upsert contract remains unverified.

The next reliable source must be one of:
1. The original SQL baseline/migration file from its historical source;
2. A schema-only export from the exact Supabase project that hosted the Map Editor RPC at the relevant time, including function definitions, table DDL, indexes, policies, triggers, and grants; or
3. A verified backup/archive containing that same schema state.

Do not substitute a different active Supabase project. Do not infer the upsert contract from the reconciliation callsite or the paired read RPC. Do not write a replacement migration until the original contract is recovered and reconciled with the feature branch.

## 5. Status

- Runtime upsert body/signature: **NOT RECOVERED**
- Runtime table DDL/conflict key: **NOT RECOVERED**
- Effective grants/security mode: **NOT RECOVERED**
- Authorization and revision checks: **NOT RECOVERED**
- Sidecar acceptance/preservation behavior: **UNVERIFIED**
- Option A vs Option B: **NO SELECTION**
- Code/database changes: **NONE**
