# SQL/RPC Runtime Snapshot Upsert — Source Recovery Addendum

Date: 2026-11-26
Scope: read-only repository-source tracing for `map_editor_upsert_runtime_snapshot_v1`.
No application code, SQL, database, deployment, branch, or integration changes were made.

## Result

The authoritative function body for `public.map_editor_upsert_runtime_snapshot_v1` is still **not recovered** from the repository sources inspected. The available evidence establishes callsites and the paired read path, but not the write RPC's own contract.

## Evidence

1. Client callsite, secondary source snapshot `ffb9d5b987c16264b33e45a1b36d8239604b4300`:
   - `apps/map-editor/editor/map-persistence.ts` defines `saveMapDocumentSnapshot()`.
   - It serializes the supplied `MapDocument` with `serializeMapDocument(document)`, parses that JSON, and calls `map_editor_upsert_runtime_snapshot_v1` with `p_map_id`, `p_snapshot`, and nullable `p_version_id`.
   - This is document-only client input; it does not demonstrate sidecar serialization.

2. SQL callsite, same secondary source snapshot:
   - `supabase/migrations/20260912033000_map_editor_project_snapshot_to_map_cells_v1.sql` calls `public.map_editor_upsert_runtime_snapshot_v1(p_map_id,p_snapshot,p_version_id)` after projection/geometry/navigation reconciliation.
   - The migration contains the call, not the upsert function definition.

3. Paired SQL read path, same secondary source snapshot:
   - `supabase/migrations/20260912183000_map_editor_runtime_snapshot_load_durable_fallback_v2.sql` defines `map_editor_get_runtime_snapshot_v1`.
   - It reads `public.map_editor_runtime_snapshots` and falls back to the latest durable `map_versions.snapshot` when the runtime snapshot is absent or stale.
   - The selected JSONB is returned by the read RPC; this does not establish what the missing upsert validates, authorizes, or writes.

4. Feature branch migration inventory:
   - The recursive tree for `feat/vendrith-ecc-v1` lists 36 files under `supabase/migrations/`.
   - The only map-editor runtime-snapshot-related migration in that inventory is `20261026173435_remote_schema_baseline_reconstructed.sql` plus later map-editor migrations; the reconstructed baseline fetch returned an empty content body (0 bytes), so it supplies no inspectable function definition.
   - The inspected feature-ref migrations include Save Slot and authoritative-revision RPC work, but do not expose the runtime upsert function body.

5. Repository-wide GitHub code search for the exact RPC name, `map_editor_runtime_snapshots`, and `upsert_runtime_snapshot` surfaced the client callsite, the projection callsite, the read-path table reference, and a technical-doc inventory mention; it did not surface a `CREATE FUNCTION` / `CREATE OR REPLACE FUNCTION` body. Code search is not proof that no definition exists in an unindexed ref, remote schema, or externally applied database state.

## Contract status

| Contract question | Status |
|---|---|
| Client payload shape | Known: serialized `MapDocument` JSON |
| RPC argument names | Known: `p_map_id`, `p_snapshot`, `p_version_id` |
| SQL write authorization / grants | Unknown |
| SQL snapshot schema validation | Unknown |
| Runtime table upsert / conflict key | Unknown |
| Version-id ownership / consistency checks | Unknown |
| Sidecar acceptance or rejection | Unknown |
| Trigger / projection side effects | Only call ordering is known; function internals unknown |
| Runtime read fallback | Partially known from the paired read migration |

## Architecture implications

- Do not treat this RPC as a proven sidecar-preserving boundary.
- The client callsite currently submits a `MapDocument`-serialized payload, so even if SQL JSONB storage is permissive, this call path does not prove sidecars are present.
- The paired read function's JSONB return does not prove full-state adoption in the client.
- Option A and Option B remain unselected. Before either is approved, recover the upsert definition from the actual migration/schema source or obtain a read-only schema definition from the exact database environment and establish source/deployment parity.
- No direct database inspection was performed in this pass.

## Next evidence needed

1. Locate the migration or schema artifact that originally creates `map_editor_runtime_snapshots` and `map_editor_upsert_runtime_snapshot_v1`.
2. If absent from tracked history, obtain the function definition and grants from a read-only schema export of the explicitly identified environment; do not infer from the read RPC.
3. Compare that definition with the feature branch and deployed migration history before marking the SQL boundary complete.
