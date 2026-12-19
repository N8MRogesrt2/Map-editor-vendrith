# SQL/RPC Source Recovery — Addendum

**Date:** 2026-11-26  
**Application repository:** `rakarakaa775/World-of-vendrith`  
**Primary feature ref:** `feat/vendrith-ecc-v1`  
**Secondary source ref:** commit `ffb9d5b987c16264b33e45a1b36d8239604b4300` (GitHub indexed/default-branch source snapshot)  
**Mode:** Read-only source retrieval. No database access or SQL execution.

## Why this addendum exists

The first boundary report correctly recorded that three RPC definitions were not found in the inspected feature-ref migration set. A second source pass recovered the World commit, Identity commit, and Runtime Load SQL from the repository's indexed/default-branch source snapshot, and found the later V2 authoritative revision migration on the feature ref. These sources are not interchangeable: findings below distinguish exact branch evidence from secondary-ref evidence.

## 1. World Save — `map_editor_commit_merge_v1`

### Feature-ref authoritative revision implementation

File: `supabase/migrations/20261030120000_map_editor_authoritative_revision_v2.sql`

The migration replaces the earlier function with a six-column result including projection status/error. It:
- requires an authenticated caller and nonnegative expected revision;
- requires a JSON object with `vandrith.map-document` schema v1 and a document object;
- checks requested map access, document map ID/type, document version, name, positive width/height/tile size, non-empty layers, and each layer's cell count equals width × height;
- allocates the next revision under a locked durable counter and returns a conflict for stale expected revision;
- stores the submitted `p_snapshot` JSONB unchanged in `map_versions`;
- runs reconciliation after authoritative commit, reporting projection failure separately rather than undoing the durable commit.

**Sidecar consequence:** validation is document-envelope-specific but does not validate a generic sidecar registry or known sidecar cross-invariants. The JSONB snapshot is stored as supplied, but the active client serializer is still document-only. The SQL does not itself prove opaque sidecar round-trip through editor adoption/history/merge.

### Earlier source snapshot

File: `supabase/migrations/20260912023000_map_editor_commit_merge_security_definer_v1.sql`, SHA `fd4c28b5225589c5c97f4cdcf35cad01857a804a`.

This earlier implementation checks authentication, object-typed JSON, ownership, and expected version, then inserts the full JSONB snapshot and calls reconciliation in the same transaction. It has weaker document schema validation than the later V2 revision replacement. Treat V2 feature-ref implementation as the relevant code contract for the inspected feature branch.

## 2. Identity Save — `map_editor_commit_identity_v1`

### Feature-ref authoritative revision implementation

File: `supabase/migrations/20261030120000_map_editor_authoritative_revision_v2.sql`.

The function:
- requires authentication and a nonnegative expected revision;
- requires non-null JSON object snapshot;
- locks the owned `editor_map_identity` row;
- allocates a durable editor revision under a locked counter;
- returns structured conflict for stale expected revision;
- stores `p_snapshot` unchanged in `editor_map_versions`;
- returns committed version metadata.

It does **not** validate a MapDocument envelope, document identity/type, dimensions, layer cells, provenance sidecar, or unknown-sidecar policy. This is broader JSON acceptance than the World commit path, not evidence of a full sidecar contract.

### Earlier source snapshot

File: `supabase/migrations/20260919133000_map_editor_identity_persistence_v1.sql`, SHA `82cd43e4f4852a727b91fb1326d8f8f5289e1922`; ambiguity fix SHA `143d040ff1dbb6a3934d733c587014d5047803d5`.

Both versions require authentication, object JSON, ownership, and expected version; the fix qualifies ambiguous SQL identifiers. The feature-ref V2 migration later replaces this with durable revision-counter allocation.

**Client mismatch:** active `map-identity-persistence.ts` still serializes and parses `MapDocument`, so SQL accepting arbitrary object JSON does not mean the app can safely retain additional sidecars.

## 3. Runtime Snapshot Load — `map_editor_get_runtime_snapshot_v1`

Secondary source file: `supabase/migrations/20260912183000_map_editor_runtime_snapshot_load_durable_fallback_v2.sql`, SHA `a951e570b823113d5ec5b7ee977ec73085a9dee3`.

The function:
- returns structured authentication/access errors;
- reads the runtime snapshot for an owned map;
- compares the runtime snapshot's durable version number with the newest `map_versions` row;
- if runtime is stale, returns the newest durable JSONB snapshot;
- if runtime is absent, falls back to newest durable snapshot;
- otherwise returns runtime JSONB as stored.

It does not rewrite JSONB or project sidecars; it returns the stored snapshot value. However, the active TypeScript loader subsequently parses it as `MapDocument`, so opaque SQL pass-through alone is not an end-to-end preservation guarantee.

## 4. Runtime Snapshot Upsert — `map_editor_upsert_runtime_snapshot_v1`

The active client calls this RPC with a MapDocument-shaped serialized payload. The reconciliation migration `20260912033000_map_editor_project_snapshot_to_map_cells_v1.sql` invokes it after projecting the ground layer, but the function definition itself was not located in the reviewed feature-ref migration set or in the specific secondary-ref files recovered in this pass.

Therefore its authorization, schema checks, upsert conflict behavior, JSONB preservation, and grants remain **unverified from repository migration source**. Do not infer its body from the callsite.

## 5. Cross-boundary comparison

| Boundary | SQL validation | Stores/returns JSONB | Generic sidecar contract |
|---|---|---|---|
| World commit V2 | Strict MapDocument v1 structure + ownership + revision | Stores submitted snapshot unchanged | No |
| Identity commit V2 | JSON object + identity ownership + revision | Stores submitted snapshot unchanged | No |
| Runtime load V2 | Auth/access + runtime-vs-durable revision authority | Returns selected stored snapshot unchanged | No explicit sidecar semantics |
| Runtime upsert | Definition not recovered | Unknown from SQL source | Unverified |
| Atomic Game Save Slot V2 | Game Save v1, World/Exterior identity, optional terrain semantics, ownership and revisions | Stores slot snapshot; invokes existing commit RPCs for versions | No generic registry; known terrain semantics only |

## 6. Important architectural distinction

There are two different questions:
1. **Opaque JSON persistence:** can a database row store and return extra JSON keys unchanged?
2. **Safe editor-state preservation:** can every active parser, adoption boundary, edit operation, history, merge, recovery, save/load route, and server validation retain and correctly transform those keys?

The recovered SQL suggests some commit paths store the full JSONB argument without stripping unknown keys. That only partially answers question 1. It does not satisfy question 2. In particular, the World commit's strict top-level schema gate, the identity client's document-only serializer/parser, the runtime client parser, and the Game Save v1 contract still prevent claiming complete sidecar lifecycle support.

## 7. Updated conclusion for Option A vs Option B

The SQL evidence does not make either option safe by itself. Both require a single full-state model shared by the client and server.

The most important next design task is to define one versioned complete-state contract, then map that contract onto existing canonical owners. SQL should validate known sidecars and their cross-invariants while preserving permitted unknown optional sidecars opaquely. Unknown required sidecars must fail closed for adoption/editing. The runtime upsert definition must be recovered before any implementation design treats that boundary as understood.

No Option A or B decision is made in this addendum.

## Source provenance and limitations

- Feature-ref exact files: `20261030120000_map_editor_authoritative_revision_v2.sql`, `20261030120002_map_editor_revision_v2_rpc_integration.sql`, and `20261030064232_map_editor_save_load_least_privilege_v1.sql`.
- Secondary-ref exact files: World commit base migration, Identity persistence migrations, and Runtime Load durable fallback migration listed above.
- Secondary-ref source is not asserted to be identical to the feature ref or to the currently deployed database.
- Runtime upsert SQL body remains unverified.
- No SQL execution, hosted DB query, local DB query, test, build, source edit, commit, push, merge, or deployment was performed.
