# Live Database Source Recovery — Runtime Snapshot Upsert

Date: 2026-11-26
Project: The world Vendrith
Project ref: ojtmfokjcirvjvhnbnos
Method: read-only catalog inspection and migration-history listing
Status: source recovered; contract review remains open
Change control: no DDL, DML, migration, deployment, or project configuration changes performed

## 1. Project readiness

Supabase project status was verified as ACTIVE_HEALTHY before database inspection.
PostgreSQL: 17.11.0.003
Region: ap-northeast-1

## 2. Authoritative live function

Found:
`public.map_editor_upsert_runtime_snapshot_v1(uuid,jsonb,uuid)`

Signature:
`(p_map_id uuid, p_snapshot jsonb, p_version_id uuid DEFAULT NULL)`
Returns jsonb.

Owner: postgres
SECURITY DEFINER: true
Function config: search_path=public, pg_temp
Volatility: VOLATILE

Observed ACL:
`{=X/postgres,postgres=X/postgres,authenticated=X/postgres,service_role=X/postgres}`
The empty grantee entry denotes PUBLIC EXECUTE. The body explicitly rejects calls where auth.uid() is null, so anonymous requests return AUTH_REQUIRED.

Live body, summarized exactly:
1. If auth.uid() is null, return AUTH_REQUIRED.
2. If public.map_editor_can_access_v1(p_map_id) is false, return MAP_ACCESS_DENIED.
3. If jsonb_typeof(p_snapshot) is not object, return INVALID_SNAPSHOT.
4. If p_version_id is non-null and there is no map_versions row with both id=p_version_id and map_id=p_map_id, return VERSION_ACCESS_DENIED.
5. Insert (map_id, version_id, snapshot, created_by) into map_editor_runtime_snapshots.
6. ON CONFLICT(map_id), update version_id, snapshot, updated_at=now().
7. Return ok=true plus id, map_id, version_id, updated_at.

Important: the function body itself does not compare a revision number or require p_version_id to equal the latest durable version. It validates only that a supplied version belongs to the same map.

## 3. Authorization helper

Found:
`public.map_editor_can_access_v1(uuid)`

Owner: postgres
SECURITY DEFINER: true
ACL observed: postgres, service_role; no PUBLIC or authenticated EXECUTE grant.

Its body permits access when either:
- maps.created_by = auth.uid(), or
- map_type = 'world' and world_id = '3695d0b0-788e-42fa-9345-cc3197d0c94d'.

The upsert function calls this helper internally while executing as its definer.

## 4. Runtime table structure

Table: public.map_editor_runtime_snapshots
Owner: postgres
RLS enabled: true
FORCE ROW LEVEL SECURITY: false

Columns:
- id uuid NOT NULL DEFAULT gen_random_uuid()
- map_id uuid NOT NULL
- version_id uuid NULL
- snapshot jsonb NOT NULL
- created_by uuid NOT NULL DEFAULT auth.uid()
- created_at timestamptz NOT NULL DEFAULT now()
- updated_at timestamptz NOT NULL DEFAULT now()

Indexes:
- PRIMARY KEY (id)
- UNIQUE INDEX map_editor_runtime_snapshots_map_id_uidx ON (map_id)

Constraints:
- map_id REFERENCES maps(id) ON DELETE CASCADE
- version_id REFERENCES map_versions(id) ON DELETE SET NULL
- CHECK (jsonb_typeof(snapshot) = 'object')

No user-defined triggers were found on map_editor_runtime_snapshots.

## 5. RLS policies

Four policies were found, each declared for role PUBLIC:
- SELECT: map must exist and maps.created_by = auth.uid()
- INSERT: created_by = auth.uid() and map ownership check
- UPDATE: map ownership check in USING and created_by/auth ownership in WITH CHECK
- DELETE: map ownership check

These are table policies; the SECURITY DEFINER upsert executes with definer privileges. The function's explicit auth and map-access checks therefore matter independently of table RLS.

## 6. Read-path relationship

Found:
`public.map_editor_get_runtime_snapshot_v1(uuid)`
SECURITY DEFINER; ACL observed for postgres, authenticated, service_role.

Its logic:
- Requires auth.uid() and map access.
- Reads latest map_versions row and runtime snapshot row.
- Returns runtime snapshot when runtime.version_id equals latest durable version id.
- If a latest durable version exists but runtime version differs, returns latest durable map_versions.snapshot with code durable-version-fallback.
- If no durable version exists, returns runtime row with code runtime-only.
- If neither exists, returns NO_SNAPSHOT.

This means the read path already protects against serving a runtime snapshot tied to a non-latest durable version. This is not the same as rejecting stale writes in the upsert function.

Also inspected map_editor_save_document_snapshot_v1(uuid,jsonb,text): it creates a durable map_versions row and validates document schema/version before inserting.

## 7. Migration history evidence

Live migration history contains:
- 20260911031248 — add_map_editor_runtime_snapshot_v1
- 20260911043701 — harden_map_editor_snapshot_security_v2
- 20260911043751 — harden_map_editor_public_rpc_security
- 20260911082550 — map_editor_runtime_snapshot_version_v1
- 20260911082608 — fix_runtime_snapshot_version_rpc_privilege
- 20260917052620 — guard_runtime_snapshot_against_stale_versions
- 20260917052631 — guard_runtime_snapshot_version_reference
- 20260917053534 — validate_map_editor_commit_snapshot_contract
- 20260917053554 — harden_map_editor_snapshot_version_parsing
- 20260915135219 — map_editor_runtime_snapshot_load_durable_fallback_v2

The migration names are recorded by the live project. This inspection did not retrieve the original migration file bodies.

## 8. Sidecar / envelope implications

The live runtime table has no dedicated sidecar column. The upsert stores the supplied p_snapshot JSONB as-is in the snapshot column. Therefore:
- The database write contract can store an envelope only if the caller actually sends that envelope as p_snapshot.
- The known client callsite previously inspected sends JSON.parse(serializeMapDocument(document)) as p_snapshot, i.e. a serialized MapDocument object, not an explicit sidecar envelope.
- No claim is made that no sidecar data exists elsewhere in the system; this table/function pair has no separate sidecar field.

## 9. Open audit items

1. Retrieve and inspect the bodies of the historical migrations listed above, especially the three 2026-09-17 guard/validation migrations, to explain how they affected the live function and any other related RPCs.
2. Inspect map_editor_commit_merge_v1 and reconciliation call paths for revision semantics and writes to runtime snapshots.
3. Compare the exact live write/read contracts with Option A and Option B. Neither option is selected by this report.
4. Reconcile the live database source with repository migration files. Do not generate a replacement migration from assumptions.

## 10. Safety boundary

All database operations in this audit were catalog SELECTs and migration-history listing. No application rows, user snapshot payloads, or map content were read. No SQL writes, schema changes, migrations, deploys, commits, pushes, or branch operations were performed.
