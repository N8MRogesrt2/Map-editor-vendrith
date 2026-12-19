# Option B — Separate Combined-State Revision Owner Feasibility Audit

**Status:** Read-only feasibility audit; Option B remains an unelected alternative.  
**Repository:** `rakarakaa775/World-of-vendrith`  
**Source ref reviewed:** `feat/vendrith-ecc-v1`  
**Source branch commit inspected:** `8380b90aa1c84b6e68b8f4d2f4f0868dface2e03`  
**Audit date:** 2026-11-26

## 1. Scope and method

This audit evaluates a separate revision owner for complete editor state while preserving the existing per-map MapDocument revision counters and version-history semantics.

Reviewed sources:
- `supabase/migrations/20261030120000_map_editor_authoritative_revision_v2.sql`
- `supabase/migrations/20261030120001_map_revision_write_guard_v2.sql`
- `supabase/migrations/20261030120002_map_editor_revision_v2_rpc_integration.sql`
- `supabase/migrations/20261030120003_map_editor_load_slot_revision_recovery_v2.sql`
- `supabase/migrations/20261026173456_map_editor_private_save_slots_v1.sql`
- `supabase/migrations/20261026173504_map_editor_atomic_game_save_slot_v1.sql`
- `apps/map-editor/editor/map-persistence.ts`
- `apps/map-editor/editor/game-save-slot-atomic-client.ts`

This is source inspection only. No tests, builds, migrations, SQL execution, database reads/writes, branch changes, commits, pushes, PRs, merges, deployments, or integrations were performed.

## 2. Executive verdict

**Option B is conditionally feasible and semantically cleaner than Option A for separating MapDocument history from complete editor-state history. It introduces a second authoritative revision system and therefore has substantial consistency, transaction, and rollout costs.**

Its central benefit is that the existing `map_revision_counters`, `map_versions`, and `editor_map_versions` can keep their current meaning: revisions of MapDocument snapshots. A new combined-state owner can independently version complete editor state, including Terrain Semantics, Hierarchy Provenance, and future supported sidecars.

Its central risk is dual authority. Every complete-state mutation must coordinate the MapDocument revision owner (when the document changes) and the combined-state revision owner in one transaction. Legacy writers that update only MapDocument must not silently bypass or invalidate the complete-state lineage.

Option B is not a safe add-on table that can be populated opportunistically. It requires a new authoritative API contract and a controlled transition for every writer and reader.

## 3. Existing source evidence

### 3.1 Existing per-map revision owner is explicitly MapDocument history

In `20261030120000_map_editor_authoritative_revision_v2.sql`:
- Lines 12–19 define `private.map_revision_counters`, keyed by `(scope, entity_id)`, with a revision epoch and bigint revision number.
- Lines 39–69 add epoch/revision identity to `map_versions` and `editor_map_versions`.
- The World commit RPC validates the `vandrith.map-document` envelope, extracts `document`, and writes the supplied snapshot into `map_versions`.
- The editor identity commit RPC writes its supplied snapshot into `editor_map_versions`; the current identity client serializes a MapDocument envelope for this call.

This gives Option B a clear boundary to preserve: the existing per-map counter continues to identify MapDocument history and is not redefined as a combined-state revision.

### 3.2 The write guard assumes one counter sequence per version-history insert

In `20261030120001_map_revision_write_guard_v2.sql`:
- The World and editor triggers lock the corresponding existing counter.
- For legacy-style inserts, the trigger allocates the next counter value and writes the epoch/revision into the inserted row.
- If the caller supplies revision metadata, the trigger requires it to match the current counter state and the row's `version_number`.

Interpretation: the existing history table is guarded as one sequence. A separate combined-state owner should not write fake rows into `map_versions` or `editor_map_versions` merely to make sidecar-only changes appear in the document sequence.

### 3.3 Game Save already demonstrates distinct document and envelope lifecycles

In `20261030120002_map_editor_revision_v2_rpc_integration.sql`:
- Lines 1–34 validate the World MapDocument envelope and Game Save envelope.
- Lines 35–65 validate the optional paired Terrain Semantics structure.
- Lines 90–160 lock World and optional Exterior identities and their respective per-map counters.
- Lines 162–180 compare expected World and Exterior document revisions.
- Lines 185–230 reuse a World/Exterior revision when its MapDocument snapshot is unchanged, otherwise commit a new MapDocument version.
- The slot snapshot is then upserted separately within the same transaction.
- The current contract therefore permits the slot envelope to change while a map's MapDocument revision is reused.

This is strong evidence for a separate slot-content identity, but it does not itself implement a combined-state revision owner.

### 3.4 Save Slot recovery retains map lineage, not a slot revision

In `20261030120000_map_editor_authoritative_revision_v2.sql`, Save Slot provenance columns retain World and Exterior epoch/revision metadata even if version-row foreign keys are pruned.

In `20261030120003_map_editor_load_slot_revision_recovery_v2.sql`:
- The validated loader returns World and Exterior revision epoch/number metadata.
- Recovery validates the Game Save envelope, World/Exterior identities, dimensions, optional Terrain Semantics, and available version references.
- The recovery response includes `recovered_from_pruned_history` and the current World expected version.
- No independent monotonic Save Slot content revision is exposed.

Interpretation: Option B's per-map combined-state revisions would improve the lineage of each map's complete editor state, but they still would not identify the exact Save Slot envelope. A separate slot content identity remains necessary.

### 3.5 Current client readers are MapDocument-oriented

In `apps/map-editor/editor/map-persistence.ts`:
- Runtime snapshot writes serialize only a MapDocument.
- Durable fallback directly selects `id,map_id,version_number,snapshot,created_at` from `map_versions`.
- The fallback parses the returned snapshot as a MapDocument envelope (with a legacy raw-document fallback).

In `apps/map-editor/editor/game-save-slot-atomic-client.ts`:
- The request contains World and Exterior MapDocument snapshots and a separate slot snapshot.
- The success response exposes separate World and Exterior epoch/revision metadata.
- The client calls `map_editor_save_game_slot_atomic_v2`.

Interpretation: keeping the existing MapDocument read contract intact is a major compatibility advantage of Option B. New combined-state readers must nevertheless be introduced; existing readers cannot be expected to infer sidecar state from old MapDocument rows.

## 4. Candidate Option B model

The following is a design model for evaluation, not an implementation decision:

1. Preserve `map_revision_counters` and the two existing version-history tables as the MapDocument revision lineage.
2. Introduce a distinct combined-state revision owner, keyed by map scope and entity identity, with its own epoch and monotonic revision number.
3. Store an immutable combined-state history entry for every accepted complete-state revision. The entry contains either:
   - the complete versioned manifest; or
   - immutable references to the exact MapDocument version and immutable sidecar payloads, plus a manifest that records their schema versions and content identities.
4. The manifest must identify map identity, document lineage, every supported sidecar, schema versions, and exact state distinctions: absent, explicit null, initialized empty, populated, unsupported, and unknown.
5. A sidecar-only change advances the combined-state revision while reusing the unchanged MapDocument revision.
6. A MapDocument change advances the MapDocument revision and the combined-state revision in one transaction.
7. Undo/Redo and Merge produce a new combined-state revision for the accepted resulting state; they do not rewind or reuse the combined revision number.
8. World and Exterior have separate combined-state lineages. A Game Save Slot envelope has a separate content identity/revision of its own.

The combined-state owner should be the authority for the complete state identity. The existing MapDocument counter remains authoritative only for the document component. Neither clock should be presented as a substitute for the other.

## 5. Required atomic transaction contract

Option B is viable only if every complete-state mutation follows a single trusted transaction boundary:

1. Validate map identity, access, expected MapDocument epoch/revision, and expected combined-state epoch/revision.
2. Acquire locks in one documented canonical order. Every write path must use the same order to avoid deadlocks.
3. If MapDocument changed, commit its immutable version and advance its existing counter.
4. Persist or reference every sidecar payload immutably, including schema version and exact content identity.
5. Advance the combined-state counter exactly once for the accepted resulting complete state.
6. Insert the combined-state history manifest and link it to the exact MapDocument lineage and sidecar payloads.
7. Commit all writes atomically. Any failure must roll back both revision allocations and all history entries.
8. Return both revision identities (epoch + number) and the complete-state manifest identity.
9. If the expected combined revision is stale, reject the mutation even if the MapDocument revision is unchanged. This is essential for detecting concurrent sidecar-only edits.

A separate combined-state counter without this transaction boundary would create a second race surface rather than solve the current one.

## 6. Compatibility and migration requirements

1. **Preserve old meaning.** Do not alter the meaning of `map_versions.version_number`, `editor_map_versions.version_number`, or their epoch/revision metadata.
2. **Legacy history classification.** Existing MapDocument-only rows must be marked/read as document-only history. Missing sidecars must not be invented as empty or treated as known values.
3. **New versioned APIs.** Add explicit combined-state read/commit contracts. Keep legacy MapDocument adapters separate and prevent them from claiming complete-state freshness.
4. **Writer inventory and fencing.** Every existing path that can mutate MapDocument or sidecars must either participate in the combined transaction or be blocked from writing once a map enters the complete-state contract. This includes identity save, merge, Game Save, recovery/restore, and any direct privileged writer.
5. **Reader migration.** Existing MapDocument readers may continue to read document history. Any feature that needs complete state must use the combined-state loader and validate its manifest.
6. **Concurrency tokens.** Combined-state callers must send epoch + revision, not only an integer. A stale combined revision must conflict even when the document counter is unchanged.
7. **History retention.** Combined-state manifests and sidecar payloads must remain recoverable for as long as any slot, Undo/Redo entry, recovery record, or provenance reference depends on them. Pruning must preserve lineage or explicitly mark the state unrecoverable.
8. **Game Save transaction.** World and Exterior combined-state revisions plus slot content identity must be coordinated with the same atomic save transaction. A slot must point to exact immutable combined-state versions, not merely the latest map revisions.
9. **Runtime and crash recovery.** Either store complete-state manifests or explicitly label runtime snapshots and journals as partial MapDocument recovery. A partial cache must never override a newer combined-state history entry.
10. **Provenance.** Durable source lineage must include the source map identity, epoch, and revision number. The new combined-state revision should not be confused with the source MapDocument revision.
11. **Forward compatibility.** Unknown sidecar content must be preserved or rejected fail-closed. A manifest cannot silently omit an unsupported sidecar while still claiming complete state.
12. **Backfill policy.** Do not manufacture combined-state history for legacy document rows unless the exact sidecar state can be recovered from an authoritative source. Otherwise retain a documented legacy/unknown boundary and begin combined-state lineage at a controlled cutover.

## 7. Option B advantages and costs

| Dimension | Potential advantage | Cost / risk |
|---|---|---|
| Semantic clarity | MapDocument revision keeps its original meaning | Two authoritative clocks per map |
| Sidecar-only changes | Combined revision can advance without fake document writes | All sidecar writes need the new transaction API |
| Legacy readers | Existing MapDocument readers can remain compatible | New complete-state readers and rollout fencing required |
| History | Complete-state history can be immutable and explicit | Extra tables, payload storage, retention and pruning rules |
| Concurrency | Sidecar-only conflicts become detectable | Every complete-state writer must carry combined revision baseline |
| Game Save | Slot can reference exact combined-state versions | Slot still needs its own content identity and atomic coordination |
| Migration | Existing MapDocument history need not be reinterpreted | Legacy rows cannot be silently backfilled as complete |

## 8. Failure modes that must be prevented

- MapDocument commit succeeds but combined-state history insertion fails, leaving an untracked document change.
- Combined-state revision advances but its referenced document/sidecar payload is absent or mutable.
- A legacy MapDocument writer bypasses the combined-state owner after cutover.
- Two writers both read the same combined-state revision and one overwrites a sidecar-only change.
- A Game Save Slot is updated but its referenced combined-state identities do not match its embedded World/Exterior payloads.
- History pruning removes a sidecar payload still required by a slot or recovery record.
- A new sidecar schema is normalized away while the combined manifest still claims complete state.
- Revision epochs are omitted from cross-session references, allowing a reused integer to appear to identify an older lineage.

## 9. Feasibility decision

**Classification: Conditionally feasible; stronger semantic separation than Option A; high transaction and rollout complexity; not approved for implementation.**

Option B is attractive if the design priority is to preserve the established MapDocument revision contract while introducing a true complete-state identity. It naturally supports sidecar-only state changes without fabricating MapDocument changes.

Its cost is a deliberate dual-revision model. The project must maintain a strict invariant: every accepted complete-state change has exactly one combined-state revision, and if the MapDocument component changes, its document revision and combined-state revision are committed atomically. No legacy writer may silently change one lineage without the other being handled according to an explicit compatibility policy.

The Game Save Slot still needs a separate slot-content identity because it is an envelope that can change independently of either map's current document revision or combined-state revision.

**Not acceptable:** adding a combined counter that is updated asynchronously; allowing legacy writers to bypass it; deriving complete-state revisions from timestamps; or treating a missing legacy sidecar as an empty sidecar.

Option B remains open for comparison with Options A and C. No architecture option is selected by this report.
