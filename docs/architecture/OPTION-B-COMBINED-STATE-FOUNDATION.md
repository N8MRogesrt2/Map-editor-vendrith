# Option B — Combined-State Revision Owner

Status: implementation foundation in Map-editor-vendrith; backend adoption remains gated.
Source: `World-of-vendrith`, branch `feat/vendrith-ecc-v1`, Option B audit and revision-v2 work.

## Ownership model

One editor-session owner tracks the complete persisted state boundary: MapDocument, terrain semantics, and versioned hierarchy provenance sidecar. It is deliberately separate from MapDocument's own schema/version and from every sidecar schema version.

There are two independent clocks:

1. `localGeneration`: monotonically increases for every accepted content or provenance transition in the current editor session. It resets only when a new map session is adopted. It is never used as a server revision.
2. `authoritative = { epoch, revision }`: durable backend identity. Revision is monotonic inside an epoch. Epoch changes are not accepted as an ordinary save response; they require explicit re-adoption/recovery.

Every asynchronous save is bound to `(mapId, sessionId, localGeneration, expectedEpoch, expectedRevision)`. A response for an older generation, map, session, or remote base is rejected.

## Canonical operation ownership

There is exactly one `MapEditorPersistenceService` with two entry points: `save()` and `load()`. Operation variants are data:

- save: `quick` or `slot` (slot 1–12)
- load: `latest` or `slot` (slot 1–12)

Do not add parallel `quickSave`, `saveSlot`, `loadLatest`, or `loadSlot` implementations. UI actions must call the canonical service with a mode.

## Save contract

Validate combined state → capture revision token → serialize deterministic snapshot → adapter commit with expected remote revision → reject stale/conflict/epoch regression → authoritative read-back → exact snapshot comparison → report verified success.

A failed validation, commit, or read-back never reports success. A derived projection is not allowed to redefine the authoritative snapshot boundary.

## Load contract

Read requested authoritative snapshot → deserialize → validate complete candidate → atomically replace editor state. Existing editor state remains untouched if any stage fails.

## Safety / integration gates

- No Supabase migration, hosted DB call, deployment, or repository integration is part of this local foundation.
- `hierarchy-provenance-sidecar.mjs` enforces independent sidecar schema versioning, map identity, unique layer-cell/object identities, bounds, tombstone consistency, unknown-field rejection, and sparse unknown/protected defaults.
- A concrete adapter must implement atomic expected-revision commit, owner/map authorization, durable epoch/revision counters, slot provenance, and read-back semantics.
- Recovery and hierarchy projection must consume the same combined-state owner; they must not create competing revision clocks.
- Sidecar schema version remains independent from combined-state revision.
- Legacy v1/v2 snapshots without provenance remain unknown/protected; no ownership is fabricated.
- Removal of an old implementation is permitted only after reference search, compatibility review, data migration plan, and regression coverage prove it is unused and safely replaceable.

## Initial scope exclusions

No renderer, UI framework, Supabase client, SQL migration, automatic hierarchy projection, or production adapter is introduced in this foundation. These require separate implementation slices against the audited source contracts.


## Snapshot v4 implementation slice

`editor/core/map-snapshot-v4.mjs` now implements the Option B snapshot-lineage migration target documented in the staging migration map:

- `vandrith.map-document` v1 → v4: preserves the MapDocument; Terrain Semantics remains absent/uninitialized; provenance remains unknown; combined revision remains unassigned.
- `vandrith.map-document-v2` v2 → v4: preserves validated `vandrith.terrain-semantics` v1; provenance remains unknown.
- `vandrith.map-document-v3` v3 → v4: preserves Terrain Semantics v1 and validates/preserves `vendrith.hierarchy-provenance` v1 against the exact document.
- v4 has explicit `terrainSemanticsState` (`absent`/`present`) and `hierarchyProvenanceState` (`unknown`/`present`) markers. A present payload cannot be omitted; an absent/unknown payload cannot be smuggled into the envelope.
- The MapDocument version remains 1. The two sidecars retain their own independent schema versions. Combined-state revision is a separate `{epoch, revision}` pair and may be `null` only for a legacy/unassigned state.
- The parser rejects unknown top-level fields and unsupported versions. It does not silently downgrade or discard an unrecognized field.
- Terrain Semantics validation checks schema/version, unique in-bounds coordinates, surface/feature/depth/current enums, flags, and unknown fields. Provenance uses the dedicated strict sidecar validator.
- Serialization is deterministic with sorted object keys and rejects non-JSON values, circular values, unsafe keys, and non-finite numbers.

The canonical persistence service now uses Snapshot v4 by default. Save serializes the next combined revision and expects the adapter to atomically commit that exact revision. Load refuses to replace mounted editor state if the snapshot has no combined revision or if the embedded revision differs from the adapter's returned authoritative identity. Legacy content can be parsed for migration/read-only inspection, but controlled server-side combined-revision adoption is not implemented here.

## Current verification

- `node --check` passed for the Snapshot v4 and persistence modules.
- `node --test editor/tests/*.test.mjs`: 37 tests passed, 0 failed.
- `git diff --check` passed.

## Remaining gates

This slice is not a complete application integration. The audited `World-of-vendrith` source checkout is not present in the current Codespaces workspace; implementation used the preserved audit contracts in `.terrain-transfer-staging/` as the source evidence. No remote adapter or server transaction exists in this repository slice. History/Undo/Redo, recovery journals, merge, structural editing semantics, UI/renderer adoption, and full E2E round-trip remain unimplemented. No remote DB, migrations, commit, push, merge, or deployment was performed.


## Combined History / Undo / Redo implementation slice

`editor/core/combined-state-history.mjs` now provides one `MapEditorCombinedStateHistory` owner rather than a separate provenance timeline:

- Each entry is a complete editor state object. MapDocument, Terrain Semantics, Hierarchy Provenance, and additional validated sidecar fields travel together.
- `commit()` handles command and provenance transitions. No-op state changes do not create history entries or increment generation.
- `beginGesture()` / `updateGesture()` / `commitGesture()` stage multiple frames and commit exactly one atomic entry. `cancelGesture()` discards the staged state without advancing generation.
- `undo()` and `redo()` validate the entire target state before changing the cursor. They restore content but monotonically increment the same Option B session-local `localGeneration`; they never rewind or fabricate authoritative `(epoch, revision)`.
- Branching after Undo truncates the redo tail. History has a bounded entry count. Invalid candidates, cross-map state, malformed provenance identity, circular/non-JSON values, sparse arrays, and non-finite numbers fail closed.
- `exportHistory()` and `restore()` round-trip the complete timeline and validate every entry before returning a restored history. The serialized timeline is map/session scoped and deliberately omits localGeneration and authoritative revision clocks.
- `acceptPersistenceRevision()` allows the same history-owned revision owner to accept exactly the verified next authoritative revision returned by the one canonical persistence service. It rejects map/session/generation/epoch mismatches and revision skips.

This is a core history service, not yet connected to the visible editor UI or an active renderer event pipeline. The UI caller must apply the returned state from commit/gesture/undo/redo atomically. No second History owner, Save/Load API, or revision counter is introduced.

### Additional verification

- History tests cover atomic sidecar restore, provenance-only transitions, Undo/Redo monotonicity, gesture coalescing/cancellation, invalid-state rollback, map/session identity, branch truncation, bounded history, no-op commits, export/restore, and Save revision handoff.
- Canonical persistence integration test proves Save uses the same history owner and that verified server revision acceptance does not reset localGeneration.


## Combined-State Recovery implementation slice

`editor/core/combined-state-recovery.mjs` adds one local journal owner over the same Snapshot v4 and Option B revision boundary:

- `checkpoint()` validates the full editor state, serializes Snapshot v4 with the current authoritative base revision, writes one map-scoped journal through an injected atomic adapter, and requires exact read-back verification. `lastPersistedGeneration` distinguishes clean from dirty local state without pretending local generation is a durable server revision.
- `inspect()` validates the journal envelope, map/session identity, Snapshot v4 codec, sidecar identities, and revision lineage before classifying it.
- `recover()` restores only when the authoritative epoch and revision still exactly match the journal base. A changed epoch is blocked; a different revision in the same epoch is stale/read-only. Neither case can overwrite newer remote state. The mounted editor is changed only after all checks and state validation succeed.
- `discard()` removes the one journal for a map. No second recovery API, persistence path, or revision counter is introduced.
- The adapter contract is local and injected (`write`, `read`, `delete`); no browser storage implementation, Supabase operation, or hosted database change is part of this slice.

Recovery is core-only and is not yet connected to the visible editor UI. A concrete adapter and UI lifecycle wiring remain integration work.


## Unified Map Editor runtime lifecycle implementation slice

`editor/core/map-editor-runtime.mjs` now coordinates the existing services through one framework-neutral runtime owner:

- Creates and retains one `MapEditorCombinedStateHistory` instance for the active map/session. Commit, gesture preview/commit/cancel, Undo, and Redo publish complete state objects to the injected UI state adapter.
- Routes Quick Save and Save Slot through the one `MapEditorPersistenceService.save()` method. It advances the same History-owned revision owner only after atomic commit and authoritative read-back are verified.
- Routes Load Latest and Load Slot through the one `MapEditorPersistenceService.load()` method. It adopts a fresh session identity and exact authoritative revision only after the loaded Snapshot v4 and candidate state pass validation. A stale in-flight Load cannot replace a state changed while it was loading.
- Routes Checkpoint, Inspect, Recover, and Discard through the one recovery journal. Recovery adopts the complete state into a fresh History timeline without rewinding the session-local generation or authoritative revision.
- Prevents persistence/recovery operations during an active gesture and prevents editing during Load/Recovery adoption.

The runtime's `applyState(completeState, metadata)` callback is the atomic UI-store/renderer boundary. It is intentionally framework-neutral. The repository currently contains no frontend framework, application entry point, renderer, or responsive UI components; therefore toolbar controls, canvas gestures, keyboard shortcuts, panels, and mobile/desktop layout remain unimplemented. This slice is the tested lifecycle integration seam, not a claim that the visible editor application is finished.
