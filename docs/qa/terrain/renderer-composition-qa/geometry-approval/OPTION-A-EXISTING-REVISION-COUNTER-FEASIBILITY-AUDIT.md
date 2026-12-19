# Option A — Existing Per-Map Revision Counter Feasibility Audit

**Status:** Read-only feasibility audit; Option A remains an unelected alternative.  
**Repository:** `rakarakaa775/World-of-vendrith`  
**Source ref reviewed:** `feat/vendrith-ecc-v1`  
**Audit date:** 2026-11-26

## 1. Scope and method

This audit evaluates whether `private.map_revision_counters` can be extended from MapDocument revision ownership to complete editor-state revision ownership. It reviews the authoritative-revision migrations, atomic Game Save integration, identity load contract, and current client adapters/read paths.

This is a source inspection only. No tests, builds, migrations, SQL execution, database reads/writes, branch changes, commits, pushes, PRs, merges, deployments, or integrations were performed.

## 2. Executive verdict

**Option A is conditionally feasible, but is not safe as a relabel-only or counter-only extension.**

The existing counter is a strong serialization primitive: it is durable, keyed by map scope and entity identity, carries an epoch, survives deletion of history/identity rows, and is locked during authoritative commits. Those properties are reusable.

However, the current revision contract is still MapDocument-centric:
- World and editor identity commit RPCs persist the supplied MapDocument snapshot to their respective version-history tables.
- Existing optimistic concurrency inputs and outputs use integer `expected_version` / `version_number` values.
- Existing direct readers query `map_versions` and parse its snapshot as a MapDocument envelope.
- The atomic Game Save transaction includes a separate slot snapshot and optional Terrain Semantics, but World/Exterior map revisions are reused when their MapDocument snapshots are unchanged.
- Hierarchy Provenance and Cliff Topology are not included in these commit contracts.

Therefore, incrementing the same counter for sidecar changes is possible only after the history payload, mutation RPCs, load/read APIs, recovery, compatibility behavior, and Game Save semantics are migrated as one coherent contract. The counter alone cannot prove or reconstruct complete-state history.

## 3. Source evidence

### 3.1 Counter structure and invariants

In `supabase/migrations/20261030120000_map_editor_authoritative_revision_v2.sql`:
- Lines 12–19 define `private.map_revision_counters` with `scope` limited to `world | editor`, `entity_id`, `revision_epoch`, bigint `revision_number`, and primary key `(scope, entity_id)`.
- Lines 22–23 enable and force RLS and revoke Data API access.
- Lines 26–36 seed the counter from the maximum *surviving* version number. The migration comment explicitly notes deleted historical maxima cannot be reconstructed from surviving history.
- Lines 39–69 add epoch/revision columns to `map_versions` and `editor_map_versions`, backfill them, enforce non-null, positive revision values, and unique identity per map/epoch/revision.
- Lines 73–98 guard against counter deletion, identity/scope changes, epoch changes, and revision rollback. The guard allows monotonic increases and does not itself require an increment of exactly one.

Interpretation: the counter is a durable per-map sequence authority, not a complete-state manifest or content store. Its scope/identity model is suitable for per-map lineages, but it does not create a slot-level identity.

### 3.2 Commit RPCs remain MapDocument-oriented

In the same migration:
- The World `map_editor_commit_merge_v1` definition validates `p_snapshot` as the `vandrith.map-document` envelope, extracts `p_snapshot.document`, validates MapDocument identity/dimensions/layers, locks the World map and counter, compares `p_expected_version`, increments the counter, and inserts `p_snapshot` into `public.map_versions` (approximately lines 250–350).
- The editor identity `map_editor_commit_identity_v1` similarly accepts a generic JSON object at the outer SQL boundary but inserts it into `public.editor_map_versions` and advances the editor counter (approximately lines 350–410). The current client adapter serializes a MapDocument envelope for this RPC.
- Both RPC result contracts expose integer `version_number` / `current_version`, even though the counter column is bigint. The World path explicitly caps the usable value to the signed integer range.

Interpretation: the sequence owner is reusable, but the current version row represents a MapDocument snapshot. A sidecar mutation that does not enter the same commit boundary cannot be truthfully represented by the resulting revision number.

### 3.3 Game Save is atomic for its present payload, not complete editor state

In `supabase/migrations/20261030120002_map_editor_revision_v2_rpc_integration.sql`:
- Lines 1–34 define the atomic Game Save RPC and validate World and slot envelopes.
- Lines 35–65 validate an optional Terrain Semantics pair, preserving the legacy slot path when that property is absent.
- Lines 90–160 lock World and Exterior identities, then obtain and lock their respective durable counters.
- Lines 162–180 compare expected World and Exterior versions against those counters.
- Lines 185–230 reuse the current map revision when the stored MapDocument snapshot equals the incoming MapDocument snapshot; otherwise the RPC delegates to the per-map commit RPCs.
- The transaction writes the Game Save Slot snapshot separately from the World/Exterior version rows.
- Lines 250–290 return map version identifiers/numbers and projection metadata.
- Lines 293 onward define identity loading from the same counter and corresponding map-version table.

The current equality/reuse test is based on `v_world_current_snapshot = p_world_snapshot` and `v_exterior_current_snapshot = p_exterior_snapshot`. Terrain Semantics is validated and stored in the slot snapshot, but does not participate in those map-snapshot equality checks. Thus a sidecar-only slot change can update slot content while reusing both map revisions.

Interpretation: Option A would need to change the atomic Game Save contract so every included sidecar mutation advances the correct per-map combined-state revision, while retaining atomicity across World, Exterior, and slot writes. World and Exterior must remain separate lineages; a single map counter cannot replace their distinct identities.

### 3.4 Load APIs and client adapters expose legacy revision semantics

In `supabase/migrations/20261030120002_map_editor_revision_v2_rpc_integration.sql`:
- The identity load RPC resolves the latest counter epoch/number and fetches the matching row from `map_versions` or `editor_map_versions`.
- Its return type still exposes integer `version_number` and a single JSON `snapshot` from the map-version row.

In `apps/map-editor/editor/map-identity-persistence.ts`:
- `loadIdentityMapDocument` parses the returned snapshot with `parseMapDocument`.
- `saveIdentityMapDocument` calls `map_editor_commit_identity_v1` with `serializeResolvedMapSnapshot(document)`.

In `apps/map-editor/editor/map-merge-persistence-supabase.ts`:
- The merge adapter serializes a MapDocument and calls `map_editor_commit_merge_v1`.

In `apps/map-editor/editor/map-persistence.ts`:
- Runtime snapshot save serializes only the MapDocument.
- Durable fallback reads `map_versions` directly, selecting `id,map_id,version_number,snapshot,created_at`, ordered by `version_number`, and parses the row as a MapDocument snapshot.

In `apps/map-editor/editor/game-save-slot-atomic-client.ts`:
- The client request contains separate World and Exterior MapDocument snapshots plus a slot snapshot.
- The response requires separate World and Exterior epoch/revision metadata.
- It calls `map_editor_save_game_slot_atomic_v2`.

Interpretation: existing clients are coupled to the old snapshot shape and integer version contract. Replacing the contents of existing version rows with a combined envelope without a compatibility layer would break MapDocument parsers and direct readers.

## 4. Option A migration requirements

If Option A is retained, all of the following are required before the counter can be called a combined editor-state revision owner:

1. **Full-state history representation.** Each new per-map history row must store or immutably reference a complete, versioned state manifest: MapDocument plus every supported sidecar, schema versions, map identity, and explicit absent/null/empty/populated/unsupported distinctions.
2. **Legacy row semantics.** Existing MapDocument-only history rows must remain explicitly legacy/partial. Do not backfill missing Provenance or Topology as known-empty, and do not claim old revisions identify sidecar state that was never stored.
3. **One mutation boundary.** Every accepted mutation to a map's complete state must atomically write its complete manifest and advance that map's existing counter exactly once. No sidecar-only write may bypass this boundary.
4. **History invariants.** A committed counter advance must have a corresponding immutable complete-state history entry. Failure after counter allocation must roll back the allocation and history write together.
5. **Versioned read/write APIs.** Introduce a version-aware contract for combined-state load/commit, with explicit format/version metadata. Keep old MapDocument consumers on an adapter or legacy endpoint until they can safely consume the new format.
6. **Optimistic concurrency migration.** Preserve epoch + revision identity end-to-end. Existing integer `expected_version` is not enough across epochs and is only a compatibility alias; the new contract must define how stale epochs are rejected.
7. **Undo/Redo and Merge.** Both must operate on complete state and use the same per-map counter transaction. A MapDocument-only merge must not silently preserve or discard stale sidecars.
8. **Game Save.** World and Exterior each retain their own map lineage and complete-state revision. Slot envelope changes also need their own slot content identity/revision; per-map counters alone do not identify the complete slot envelope.
9. **Runtime Snapshot and Crash Recovery.** Either persist a declared complete-state tier or explicitly mark these as partial MapDocument recovery. They must not be presented as complete-state revision sources.
10. **Provenance lineage.** Any durable source revision stored in Hierarchy Provenance must include the source epoch, not only an integer revision number.
11. **Unknown fields and forward compatibility.** Readers must preserve or fail closed on unsupported sidecar content. No normalization path may silently drop a newly introduced sidecar.
12. **Rollout and direct readers.** Inventory all direct `map_versions` readers, RPC callers, recovery clients, and old app versions. Use dual-read/versioned contracts or a controlled cutover; do not silently change the meaning of `version_number`.

## 5. Compatibility assessment

| Surface | Current contract | Option A impact |
|---|---|---|
| `map_revision_counters` | Durable per-map epoch + bigint sequence | Reusable, but transaction semantics must expand |
| `map_versions` / `editor_map_versions` | MapDocument-oriented snapshot rows | Needs full-state payload/reference and legacy markers |
| `version_number` | Integer compatibility alias | Keep as alias only; epoch must travel with it |
| World/identity Save RPCs | MapDocument commit | Must accept and atomically commit complete state |
| Identity/durable Load | Returns one map snapshot | Must return versioned complete manifest |
| Direct `map_versions` readers | Parse MapDocument snapshot | Require adapter or version-aware migration |
| Game Save | Atomic World + Exterior + slot snapshot; optional Terrain | Must include all sidecars and separate slot identity |
| Runtime/Crash Journal | MapDocument-only | Keep explicitly partial or migrate separately |
| Provenance | Source revision number without durable epoch in current contract | Must be upgraded before authoritative lineage use |

**Dual compatibility is possible in principle**, for example by retaining legacy MapDocument read adapters while new clients use a new combined-state envelope. It is not proven by the current code and requires an explicit rollout design. A single version row cannot safely alternate between two incompatible payload shapes unless every reader branches on a durable format marker.

## 6. Risks and unresolved questions

- The source reviewed does not establish that all current and future sidecar mutation paths can be routed through the existing per-map commit RPCs without violating ownership boundaries.
- Existing MapDocument history cannot be retroactively upgraded to complete-state history where sidecar values were not persisted.
- The existing counter trigger enforces monotonicity, not an exactly-one-step rule. Exact advancement belongs in the trusted transaction API and its tests.
- The bigint counter is surfaced through integer RPC fields and explicit exhaustion checks. A future contract should decide whether to retain this compatibility ceiling or widen the API.
- Save Slot identity remains independent from World/Exterior map revision identity.
- No live database state was queried; this audit makes no claim about deployed migration status or actual row contents.

## 7. Feasibility decision

**Classification: Conditionally feasible; substantial migration required; not approved for implementation.**

Reuse the existing counter as the per-map serialization sequence only if the complete-state manifest becomes the immutable history payload and every state-changing path participates in the same atomic boundary. Preserve old rows as legacy MapDocument revisions, preserve separate World/Exterior lineages, and add a separate slot content identity.

**Not acceptable:** simply rename the current `version_number` as a combined revision, increment the counter from a sidecar-only path while leaving `map_versions.snapshot` document-only, or treat missing legacy sidecars as empty.

Option A remains open for comparison with Options B and C. No architecture option is selected by this report.
