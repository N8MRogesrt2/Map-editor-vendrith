# Vendrith Map Editor

Dedicated workspace for the Vendrith Map Editor and approved project-produced assets.

## Implementation foundation

The editor runtime foundation is being introduced independently of `World-of-vendrith`:

- `core/combined-state-revision.mjs` — Option B revision owner for the complete editor state. Local generation and authoritative `(epoch, revision)` are separate clocks.
- `core/combined-state-history.mjs` — one complete-state History/Undo/Redo timeline. Document and every present/future sidecar are captured in the same entry; gestures coalesce to one transaction. Undo/Redo restore content but only advance the same session-local generation.
- `core/combined-state-recovery.mjs` — one local recovery journal for the complete Snapshot v4 state. It distinguishes clean checkpoints, dirty local work, stale remote bases, and epoch changes; recovery is blocked rather than overwriting divergent authoritative state.
- `core/map-editor-runtime.mjs` — framework-neutral lifecycle coordinator. It routes editing, gestures, Undo/Redo, canonical Save/Load, and Recovery through the same active History owner and publishes complete states to an injected UI adapter.
- `core/map-snapshot-v4.mjs` — canonical Snapshot v4 serializer/parser and direct v1/v2/v3 migration functions. MapDocument remains version 1; terrain and provenance retain independent schema versions.
- `core/persistence-service.mjs` — the single canonical Save/Load service. Quick Save and Save Slot, and Load Latest and Load Slot, are modes rather than duplicate implementations. Snapshot v4 is the default codec.
- `core/hierarchy-provenance-sidecar.mjs` — strict sparse sidecar validation, identity checks, tombstone checks, and unknown/protected defaults.
- `tests/` — executable regression tests using Node's built-in test runner.

Snapshot v4 preserves the semantic distinction between absent/uninitialized Terrain Semantics and an explicitly initialized empty `cells` array. Legacy v1/v2 snapshots do not acquire fabricated terrain or ownership data. v3 provenance is validated against its exact MapDocument before migration. A legacy snapshot has no invented combined-state revision and is not adopted as an editable authoritative state by the canonical Load path until a controlled revision adoption exists.

Every Save snapshot carries the next combined-state revision `(epoch, revision + 1)`. The adapter must commit that exact revision atomically with the full snapshot and return the same identity. Load checks the revision embedded in the snapshot against the adapter's authoritative metadata before replacing mounted state. A stale asynchronous save response cannot update a newer editor generation or a different map session.

Persistence remains adapter-driven. No Supabase migration, hosted database operation, deployment, or concrete remote adapter is included. Existing MapDocument version-history counters and legacy readers must retain their existing meaning; the Option B combined-state revision is a separate lineage. Runtime UI wiring, merge, structural editing semantics, and renderer integration remain subsequent work and must all consume the same combined-state owner. History and Recovery are implemented as core services but are not yet wired to visible editor controls or a concrete browser-storage adapter.


## Combined History usage

Create one history instance for the active map/session and use its owner for every canonical Save call:

```js
const history = await MapEditorCombinedStateHistory.create({
  initialState: completeEditorState,
  revisionOwner,
  validateState,
});

const result = await history.commit(nextCompleteState, { transition: 'command' });
const undoResult = await history.undo();
const redoResult = await history.redo();

const saved = await persistence.save({
  mode: 'quick',
  state: history.currentState,
  revisionOwner: history.revisionOwner,
});
if (saved.accepted && saved.verified) history.acceptPersistenceRevision(saved.owner);
```

For pointer/paint gestures, call `beginGesture(id)`, `updateGesture(id, state)` for staged frames, then `commitGesture(id)` once; use `cancelGesture(id)` to discard the staged transaction. The caller applies each returned state to the mounted editor. `exportHistory()` and `restore()` preserve/validate the complete timeline for the same map and session, but deliberately do not persist `localGeneration` or authoritative server revision as history clocks.


## Combined-State Recovery usage

The recovery service uses one injected local journal adapter (`write`, `read`, `delete`). The adapter must replace each map journal atomically. No browser storage backend or hosted database adapter is selected in this foundation.

```js
const recovery = new MapEditorCombinedStateRecovery({ adapter: localJournalAdapter, validateState });

await recovery.checkpoint({
  state: history.currentState,
  revisionOwner: history.revisionOwner,
  lastPersistedGeneration,
});

const inspected = await recovery.inspect({
  mapId, sessionId, currentRevision: history.revisionOwner.authoritative,
});

const restored = await recovery.recover({
  mapId, sessionId, revisionOwner: history.revisionOwner,
  replaceState: applyCompleteEditorStateAtomically,
});
```

A clean checkpoint has `localGeneration === lastPersistedGeneration`; dirty recovery has a newer local generation but the same authoritative `(epoch, revision)` base. A changed epoch is blocked, and any remote revision divergence is marked stale/read-only. Recovery validates the complete Snapshot v4 payload and identity before invoking `replaceState`; failed validation never changes mounted state. `discard()` deletes the single journal for the map. The journal stores no independent authoritative revision counter: its source revision must exactly match the revision embedded in Snapshot v4.


## Unified editor runtime lifecycle

`MapEditorRuntime` is the single integration seam for a future UI. It creates and owns one History timeline, one canonical Persistence service, and one Recovery service. UI components should call the runtime rather than constructing these services independently.

```js
const runtime = await MapEditorRuntime.create({
  initialState,
  revisionOwner,
  persistenceAdapter,
  recoveryAdapter,
  validateState,
  applyState: (completeState, metadata) => editorStore.replaceAtomically(completeState, metadata),
  sessionIdFactory: createSessionId,
});

await runtime.commit(nextCompleteState);
await runtime.undo();
await runtime.redo();
await runtime.save({ mode: 'quick' });
await runtime.checkpoint();
await runtime.inspectRecovery();
await runtime.recover();
await runtime.load({ mode: 'latest' });
```

The runtime blocks Save/Load/Checkpoint/Recovery during an unfinished gesture, blocks editing while Load or Recovery is adopting a state, rejects stale asynchronous Load replacement, and only advances the shared authoritative owner after verified Save read-back. `applyState` is the renderer/store boundary and must replace the complete document-plus-sidecars state atomically.

**Current UI status (2026-12-10):** this repository now includes a React/Vite application under `app/`, with `app/src/App.tsx`, `app/src/MapCanvas.tsx`, `app/src/main.tsx`, and `app/src/styles.css`. This is an active editor UI foundation, not a claim that every planned control or workflow is complete. The framework-neutral services in `editor/core/` remain separate from UI components; visible controls must route through the shared runtime/history owner rather than creating duplicate state or persistence owners. Verify actual UI behavior independently before marking toolbar, canvas editing, panels, keyboard shortcuts, or responsive/mobile workflows complete.

## Terrain texture preview integration

- `core/grass-stone-transition-resolver.mjs` selects the TER-013 directional transition for supported grass cells adjacent to stone.
- `app/src/MapCanvas.tsx` loads runtime terrain PNGs and draws them with nearest-neighbor rendering. Unsupported multi-direction adjacency patterns deliberately fall back to the base grass tile.
- TER-015 Mud Base v3 is available as a base terrain brush at `assets/terrain/mud/mud_base.png`; its runtime copy is byte-identical to the owner-approved source. It has no transition resolver and remains a local development integration under RELEASE HOLD.
- Resolver regression coverage: `tests/grass-stone-transition-resolver.test.mjs`.
- TER-012/TER-013 runtime copies are development-only and remain RELEASE HOLD pending independent visual QA and rights/provenance clearance; see `docs/qa/terrain/TER-012-TER-013-RUNTIME-INTEGRATION-2026-12-11.md`.
