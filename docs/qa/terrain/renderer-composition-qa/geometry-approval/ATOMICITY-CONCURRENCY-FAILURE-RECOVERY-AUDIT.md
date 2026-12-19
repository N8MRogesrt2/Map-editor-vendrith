# Atomicity, Concurrency & Failure Recovery Audit

**Audit:** 5 — Atomicity, Concurrency & Failure Recovery  
**Repository source reviewed:** `rakarakaa775/World-of-vendrith`  
**Source ref:** `feat/vendrith-ecc-v1`  
**Workspace used for report:** `/workspaces/Map-editor-vendrith`  
**Status:** Read-only source audit; no runtime/database tests executed.

## 1. Scope and method

Inspected the target-branch implementations and test sources for:
- World and editor identity revision commits.
- Conflict-aware map save orchestration.
- Atomic Game Save Slot RPC and client adapter.
- Save Slot validation/recovery RPC.
- SQL assertions and concurrency scripts.
- Runtime snapshot persistence client and previously established durable-fallback migration.

This audit distinguishes (a) database transaction atomicity, (b) concurrency serialization, and (c) whether every relevant sidecar participates in the transaction. Passing source-level inspection is not reported as a test execution result.

## 2. Evidence reviewed

- `apps/map-editor/editor/map-conflict-save-controller.ts`
- `apps/map-editor/editor/map-identity-persistence.ts`
- `apps/map-editor/editor/map-persistence.ts`
- `apps/map-editor/editor/game-save-slot-atomic-client.ts`
- `supabase/migrations/20261030120000_map_editor_authoritative_revision_v2.sql`
- `supabase/migrations/20261030120002_map_editor_revision_v2_rpc_integration.sql`
- `supabase/migrations/20261030120003_map_editor_load_slot_revision_recovery_v2.sql`
- `supabase/tests/atomic-save-slot-assertions.sql`
- `supabase/tests/atomic-save-slot-full-schema-assertions.sql`
- `supabase/tests/atomic-save-slot-concurrency.sh`
- `supabase/tests/atomic-save-slot-full-schema-concurrency.sh`
- `supabase/tests/authoritative-revision-v2-assertions.sql`
- `supabase/tests/atomic-save-slot-full-schema-support.sql`

## 3. Findings

### F5-01 — Single-map optimistic concurrency is enforced at the database boundary

**Evidence**
- `map_editor_commit_merge_v1` locks the canonical World map row, then locks its `private.map_revision_counters` row with `FOR UPDATE`.
- It compares `p_expected_version` with the current durable counter before allocating the next revision. A mismatch returns `status = conflict`.
- `map_editor_commit_identity_v1` follows the equivalent pattern for editor identities: identity row lock, revision-counter row lock, expected-version comparison, then allocation.
- The client conflict controller reads the remote snapshot and performs a three-way merge before attempting the commit. The database expected-version check remains the final race-condition guard if another writer commits after that read.

**Assessment**
The read/merge/commit client sequence is not itself atomic, but the authoritative commit RPC prevents a stale writer from silently advancing a revision over a newer one. The client may still need to surface/reconcile a subsequent conflict; this is not an automatic retry guarantee.

### F5-02 — Combined World + Exterior Save Slot uses deterministic lock order and dual-baseline validation

**Evidence**
- `map_editor_save_game_slot_atomic_v1` locks the World map row first, then the Exterior identity row; the SQL comment explicitly documents this canonical order.
- It then locks the World revision counter and, when present, the Exterior revision counter with `FOR UPDATE`.
- Both expected versions are compared before the first version or slot write. A stale World or Exterior baseline returns `VERSION_CONFLICT`.
- The nested commit RPCs re-check their expected baselines while operating under the already-held transaction locks.
- The V2 wrapper calls the V1 atomic operation and then verifies persisted epoch/revision provenance before returning it. A missing metadata condition raises an exception rather than returning a misleading success.
- Client adapter `saveGameSlotAtomically` makes one RPC call, has no split-write or legacy fallback, and validates the response identity and revision metadata.

**Assessment**
The reviewed SQL provides a coherent serialization path for the included World, Exterior, and Save Slot write. Canonical lock ordering reduces lock-order inversion risk for competing Save Slot calls. This is stronger than relying on client-side version checks alone.

### F5-03 — Save Slot transaction has rollback coverage for partial-write failures

**Evidence**
- The SQL wraps World commit, Exterior commit, and Save Slot upsert in a PL/pgSQL exception block. Its comment documents the block as a subtransaction.
- Conflict exceptions are translated to `VERSION_CONFLICT`; other failures are translated to `ATOMIC_SAVE_FAILED`.
- SQL assertion sources inject failures after World version insertion, after Exterior version insertion, and after Save Slot upsert. Assertions require the earlier writes and slot mutation to be absent/reverted.
- The assertions also cover a stale Exterior baseline and require that World history and the slot remain unchanged.
- The V2 wrapper's missing-provenance exception occurs after the V1 call but still within the same outer SQL statement transaction, so the exception aborts the wrapped operation rather than committing a partial result.

**Assessment**
The source contains meaningful failure-injection coverage for the combined write boundary. This audit did not execute those assertions; actual CI/runtime pass status is not claimed here.

### F5-04 — Concurrent Save Slot requests have a source-level regression test

**Evidence**
- `atomic-save-slot-concurrency.sh` opens a transaction for the first request, invokes Save Slot, and holds the transaction open with `pg_sleep`. A second request submits the same expected World and Exterior baselines.
- The script expects the first request to succeed and the second to return `VERSION_CONFLICT`.
- It then asserts exactly one new World version, exactly one new Exterior version, and a slot snapshot matching the winning request.
- `atomic-save-slot-full-schema-concurrency.sh` repeats the pattern against the reconstructed full schema, also asserting the parent Region `FOR SHARE` lock blocks a concurrent parent-row update and that each durable counter advances exactly once.

**Assessment**
The test source exercises a realistic overlapping-transaction schedule, rather than only sequential stale-version calls. The scripts were inspected but not executed in this audit.

### F5-05 — Projection failure is intentionally not equivalent to core save failure

**Evidence**
- `map_editor_commit_merge_v1` inserts the durable version and advances the counter, then invokes projection reconciliation in a nested exception handler.
- A reconciliation exception is caught and returned as `projection_status = failed` with an error string; the durable commit still returns `committed`.
- The atomic Save Slot RPC carries this projection result through its success response. The client adapter treats projection metadata as optional, but preserves it when present.

**Assessment**
The durable MapDocument history and Save Slot can commit while derived projection work fails. This is a distinct consistency boundary, not a partial failure of the World/Exterior/slot transaction. Consumers must not interpret RPC `ok = true` as proof that every derived projection is current. A later reconciliation/rebuild path is needed for projection repair; no new such path is asserted by this audit.

### F5-06 — Runtime snapshot is a cache path, not the durable multi-sidecar transaction

**Evidence**
- `map-persistence.ts` serializes a MapDocument-only runtime snapshot and calls `map_editor_upsert_runtime_snapshot_v1`; its autosaver keeps one pending document and writes a local crash journal.
- The load path uses `map_editor_get_runtime_snapshot_v1`, then falls back to the newest `map_versions` row if the runtime row is absent or its payload cannot be parsed.
- The previously inspected durable-fallback migration and project audit evidence establish a stale-runtime guard in the deployed/currently applied design: runtime cache is compared with newest durable version and a stale cache is not treated as authoritative.

**Assessment**
This path improves recovery of the MapDocument cache but does not make runtime snapshots a transaction over Terrain Semantics, Hierarchy Provenance, or a combined editor-state envelope. The autosaver itself has no combined-sidecar commit token in the inspected client contract.

### F5-07 — Atomicity coverage is limited to fields included in the Save Slot v1 envelope

**Evidence**
- The Save Slot RPC validates and commits World MapDocument, optional Exterior MapDocument, and the optional paired Terrain Semantics payload.
- It allocates/reuses World and Exterior map revisions and writes the slot row in one transaction.
- The v1 Game Save contract does not include Hierarchy Provenance or Cliff Topology. The active single-map commit and runtime snapshot clients are also MapDocument-centric.
- Prior Audit 3/4 evidence established that active history, recovery, and serialization paths do not yet consistently carry the full set of sidecars.

**Assessment**
SQL atomicity is real for the rows and payloads inside this RPC, but it is not atomicity for the entire proposed combined editor state. A successful Save Slot transaction cannot be used as evidence that all editor sidecars were committed, versioned, recoverable, or Undo/Redo-consistent.

### F5-08 — Save Slot content itself has no independent monotonic slot revision

**Evidence**
- The Save Slot row is upserted with snapshot and `updated_at`; World and Exterior provenance are retained as their separate map epoch/revision pairs.
- The V2 response exposes those map lineages, but no separate monotonic revision for the slot envelope itself was found in the inspected RPC/client contract.
- An unchanged World/Exterior snapshot can reuse map revision references while the slot envelope changes (previously confirmed in Audit 2/3 for Terrain Semantics changes).

**Assessment**
The map revision pair does not uniquely identify every version of the slot envelope. This remains a direct constraint on any future combined revision design: slot-level content identity or a manifest revision must be separately specified.

## 4. Consolidated conclusion

| Area | Audit result |
|---|---|
| Single-map stale-write protection | Present at authoritative RPC boundary |
| World + Exterior stale-write protection | Present; both baselines checked under locks |
| Save Slot write atomicity | Present for included World, Exterior, and slot writes |
| Concurrent Save Slot coverage | Dedicated source-level concurrency scripts exist |
| Partial-write rollback coverage | Failure-injection assertions exist |
| Projection/reconciliation atomicity | Separate; projection failure can coexist with durable commit success |
| Runtime snapshot | Cache/fallback path, not combined-sidecar transaction |
| Full sidecar transaction coverage | Not established |
| Save Slot envelope revision | No independent monotonic slot revision found |

**Audit 5 conclusion:** The existing database design has credible optimistic-concurrency and transaction-rollback mechanisms for its current MapDocument-based World/Exterior Save Slot contract. It does not establish atomicity for the full proposed editor state because Provenance and Cliff Topology are not included in the active transaction contract, runtime cache remains document-only, and the Save Slot envelope has no independent monotonic content revision. The Hybrid Revision Model remains a candidate only; this audit does not approve it as final architecture.

## 5. Verification and change boundary

- Source ref inspected: `feat/vendrith-ecc-v1`.
- No SQL assertions, concurrency scripts, builds, or database calls were executed.
- No source code, migration, database, branch, commit, push, PR, merge, deployment, or integration was changed.
- Report is a new staging artifact only.
- Existing staging contents were preserved; the report path was checked not to exist before creation.

