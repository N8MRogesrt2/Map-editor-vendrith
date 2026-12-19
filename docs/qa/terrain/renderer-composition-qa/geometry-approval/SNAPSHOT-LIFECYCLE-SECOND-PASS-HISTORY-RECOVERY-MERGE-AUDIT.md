# Snapshot Lifecycle Second-Pass Audit: History, Recovery, Merge, and Sidecar Adoption

**Audit date:** 2026-11-26  
**Application repository:** `rakarakaa775/World-of-vendrith`  
**Inspected ref:** `feat/vendrith-ecc-v1`  
**Mode:** Read-only source inspection. No application source changed; no tests/builds, SQL execution, hosted DB calls, commits, pushes, merges, or deployments.

## 1. Executive result

The second pass confirms a more important issue than merely missing a snapshot parser: the repository contains several deliberately separate generations of state/history/recovery helpers, but the active World Builder path does not yet adopt one complete state owner for document + terrain semantics + hierarchy provenance + future/unknown sidecars.

The current live editor history is **document + terrain semantics**. A separate hierarchy-provenance history can atomically store **document + terrain semantics + one provenance sidecar**, but it is not imported by the active `EditorShell` or `VendrithWorldBuilderApp` call paths inspected. The v2 crash-recovery journal is likewise opt-in and separate from the v1 MapDocument recovery utility.

This means we should not add a second active Quick Save, Save Slot, Load Latest, recovery, or history workflow. The correct direction is to converge the existing workflows on one complete-state contract and keep format codecs/sidecar validators as shared helpers.

## 2. History ownership

### Active editor history

`apps/map-editor/components/editor-shell.tsx` imports:
- `createMapEditorStateHistory`
- `commitMapEditorStateHistory`
- `continueMapEditorStateGestureHistory`
- `undoMapEditorStateHistory`
- `redoMapEditorStateHistory`
- `resetMapEditorStateHistory`

It stores one `MapEditorStateHistory` and commits document edits through `replaceMapEditorDocument()`.

`apps/map-editor/editor/map-editor-state-history-v2.ts` defines entries as `MapEditorState` and validates:
- document identity and document serialization;
- legacy state must keep `terrainSemantics: null`;
- initialized state must validate terrain semantics against document dimensions.

It does **not** carry hierarchy provenance or a generic sidecar collection.

### Separate provenance-aware history

`apps/map-editor/editor/hierarchy-provenance-history.ts` defines entries containing:
- map ID;
- `MapEditorState` (document + optional initialized terrain semantics);
- one validated `HierarchyProvenanceSidecarV1`.

It implements create/reset/commit/gesture/undo/redo, and its comments explicitly describe atomic restoration of document + terrain semantics + provenance.

However, the active `EditorShell` imports the general MapEditorStateHistory API, not `hierarchy-provenance-history.ts`. The active app imports `MapEditorState` but does not import the provenance-history API. Treat provenance history as a separate capability/experimental module until a feature-ref-wide caller check proves otherwise.

**Disposition:** extend the active editor history owner to the eventual complete-state type. Do not bolt a second independent provenance history timeline onto the editor.

## 3. Recovery ownership and duplicate-generation risk

The repository contains at least three recovery-related designs:

| Module | State carried | Status from inspected source |
|---|---|---|
| `map-crash-recovery.ts` + `map-persistence.ts:createMapDocumentAutosaver` | MapDocument only | Existing v1 journal/autosaver utility; no active app/editor import found in inspected roots. |
| `map-save-controller.ts` + `map-editor-lifecycle.ts` + `map-recovery.ts` | MapDocument only | Older controller/lifecycle/store workflow; not imported by active World Builder component inspected. |
| `map-crash-recovery-v2.ts` | MapDocument + terrain semantics | Opt-in v2 journal, intentionally separate until live editor state and recovery UX migrate together. No active app/editor import found in inspected roots. |

Important: this is not evidence that all three run simultaneously. It is evidence of multiple generations of recovery APIs in the codebase. They must not all become active parallel recovery paths.

The v2 journal calls `serializeMapDocumentV2()` and `parseMapSnapshot()`; it cannot preserve hierarchy provenance or arbitrary unknown sidecars. The older v1 controller/autosaver writes only `MapDocument`.

**Disposition:** choose one recovery owner when recovery is brought into the live editor. Upgrade that owner to complete state. Retire or delegate old utilities only after a full caller audit; do not create a fourth recovery service.

## 4. Merge ownership

### Current active persistence merge

The active app imports `saveWithConflictDetection()` from `map-conflict-save-controller.ts` and identity persistence helpers.

The merge controller calls `mergeMapDocumentsThreeWay(base, local, remote)`, then serializes the resolved document through `serializeResolvedMapSnapshot()`. Identity persistence also calls document-only three-way merge and the same document serializer.

### Combined v2 merge helper

`map-terrain-v2-merge.ts` contains `mergeMapAndTerrainV2ThreeWay()`. It merges:
- MapDocument;
- terrain semantics.

It rejects different map identities and dimensions, and returns conflict previews rather than silently adopting conflicted output. It does not include hierarchy provenance or unknown opaque sidecars, and the active app's inspected imports do not use it.

**Disposition:** extend the existing merge controller/adapter chain to consume a complete state and use one canonical merge engine. Do not add a parallel conflict-save workflow. The v2 merge helper is useful prior work but is not yet the final complete-state merge contract.

## 5. Resize and transformation boundary

The active `EditorShell` applies document operations through its `commit(nextDocument)` callback. That callback calls `replaceMapEditorDocument(current.present, next)`, which delegates to `applyDocumentChangeV2()`.

`applyDocumentChangeV2()` preserves legacy-vs-initialized semantics status. For initialized state, dimension changes call `resizeTerrainSemantics()`; shrink clips semantic records and expansion does not invent records.

This is a useful established behavior, but it handles only terrain semantics. The separate provenance-history module does not establish a generic resize/transform contract for all sidecars. The inspected editor shell also performs object transforms, selection paste, paint, erase, and other document edits through document-level operations; no generic sidecar operation registry is connected to the commit boundary.

**Disposition:** do not add individual ad hoc sidecar patches inside each tool handler. Introduce one shared complete-state operation boundary and make the existing `commit()` path use it. Each sidecar must declare whether an operation preserves, remaps, invalidates, or blocks the edit. Unknown required sidecars must block unsupported operations; unknown optional sidecars must be preserved opaquely and block operations that cannot prove safe preservation.

## 6. Save Slot state detail

The active app imports `serializeGameSaveSnapshot()` and `parseGameSaveSlotSnapshot()`. Its `saveToSlot()` obtains editor states from the app's `editorStates` map and passes those states to the Game Save serializer.

Current `game-save.ts` writes **Game Save v1**:
- World document;
- optional Exterior document;
- optional terrain semantics object with World and Exterior sections.

The parser reconstructs `MapEditorState` for those terrain-semantics sections. It does not serialize or parse hierarchy provenance or a generic sidecar collection.

There is a separate `game-save-state-v2.ts` helper with a v2 Game Save state shape, but the active app imports `game-save.ts`, not the v2 state helper. The active Save Slot writer remains `saveGameSlotAtomically()`; the active validated reader remains `loadGameSlotValidated()`.

**Disposition:** keep one Save Slot write and one Load Slot read path. Evolve the existing Game Save format/adapter and validated RPC contract deliberately. Reuse the shared complete-state codec for the maps inside Game Save, while retaining the distinct Game Save outer envelope for World + Exterior + slot metadata.

## 7. Snapshot v2/v3 adoption gap

`map-snapshot-v2.ts` provides:
- v1 document-only parsing;
- v2 document + terrain semantics parsing/serialization;
- v3 document + terrain semantics + hierarchy provenance parsing/serialization.

But `map-editor-state-v2.ts` deliberately rejects v3 in `adoptMapSnapshotV2()` and `parseMapEditorState()`, explaining that no provenance-aware editor adapter is present and refusing to discard provenance.

The active editor's `MapEditorState` type carries only legacy document or initialized document + terrain semantics. It has no hierarchy provenance field or opaque sidecar bag. Thus v3 can be parsed at the low-level snapshot boundary but cannot be adopted by the active editor state type.

**Disposition:** do not loosen the v3 rejection until the editor state, history, operations, merge, recovery, Save, Load Latest, Save Slot, and server persistence paths can all retain the sidecar. Accepting v3 earlier would create an accept-then-drop data-loss route.

## 8. One-owner implementation map

| User-facing workflow / lifecycle boundary | Keep as canonical owner | Required evolution |
|---|---|---|
| Save / Quick Save alias | Existing app `save()` and current Save entry point | Pass complete state; keep one persistence call chain. Confirm whether unused `onQuickSave` prop should be wired as alias or removed only after caller search. |
| Save Slot | `saveToSlot()` → `saveGameSlotAtomically()` | Upgrade existing Game Save envelope and map-state payload; no second writer. |
| Load Latest | Existing `loadLatest()` | Direct read and fallback converge on one complete-state parser/adoption function. |
| Load Slot | `loadSlot()` → `loadGameSlotValidated()` | Existing validated parser returns complete state; no legacy parallel client reader. |
| Editor history | Existing `EditorShell` `MapEditorStateHistory` | Expand its entry type to complete state; fold provenance history capability into this owner rather than running two timelines. |
| Conflict merge | Existing conflict-save controller + identity adapter | One complete-state merge engine shared by World and identity transports. |
| Resize/transform/edit | Existing `EditorShell.commit()` boundary | One sidecar-aware operation contract used by existing document tools. |
| Recovery | Select one existing recovery owner | Upgrade it to complete state; other generation helpers become delegating/retired after usage proof. |
| Snapshot codec | Existing `map-snapshot-v2.ts` lineage or future shared envelope codec | One canonical parser/serializer API; v2/v3 low-level helpers must not remain parallel live authoring paths. |

## 9. Additional source evidence (feature branch)

| File | Blob SHA | Evidence |
|---|---|---|
| `apps/map-editor/components/editor-shell.tsx` | `12c788fb2e2e8865ff5f56c4d8d871b9ef2382f8` | Active editor imports and uses MapEditorStateHistory; all document edits enter its `commit()` boundary. |
| `apps/map-editor/editor/map-editor-state-history-v2.ts` | `7f8bedfd859b69c68daa933bc4d056924be77af0` | History stores MapEditorState; validation covers document and terrain semantics. |
| `apps/map-editor/editor/map-editor-state-v2.ts` | `cfef3455665b9a00bb276b464fe4999e62771aa7` | Active state union excludes provenance; parser explicitly rejects v3. |
| `apps/map-editor/editor/hierarchy-provenance-history.ts` | `c46352c7b6444ba51eba4455dfd7f79e7bdec314` | Separate history supports document + terrain semantics + provenance, including undo/redo. |
| `apps/map-editor/editor/map-crash-recovery-v2.ts` | `7046eefbfdb18f77099d9d2b5b3b94e2def199c4` | Opt-in v2 recovery journal; explicitly kept separate until live editor/recovery UX migration. |
| `apps/map-editor/editor/map-save-controller.ts` | `3d9628b579fd867322ecef2473c67dd9b02ff594` | Older MapDocument-only save/recovery controller. |
| `apps/map-editor/editor/map-editor-lifecycle.ts` | `25ae2daeb1827999ed47fac1111240f015733410` | Older lifecycle wraps save controller and optional MapDocument autosaver. |
| `apps/map-editor/editor/map-terrain-v2-merge.ts` | `e149d580bc41038997905860c9e9c71abdc75a55` | Combined document + terrain-semantics merge only; rejects dimension mismatch. |
| `apps/map-editor/editor/game-save.ts` | `ccb69689bf43be69179d69b593ce1603650b888e` | Active Game Save v1 serializer/parser carries docs + optional terrain semantics only. |
| `apps/map-editor/editor/game-save-state-v2.ts` | `835eced17a7fcbccc0f149c28eed3cebe09a107a` | Separate v2 Game Save state helper; not imported by active app inspected. |
| `apps/map-editor/components/vendrith-world-builder-app.tsx` | `829c287f008a0de88132969b5aeb5063ef71add8` | Active app imports Game Save v1, validated slot adapters, document-centric persistence, and state map. |

## 10. Confidence boundaries and next action

- This is a feature-ref inspection of active app/editor roots and relevant helper files, not a compiler-backed or repository-wide proof of every possible import.
- GitHub code search is indexed against the default branch, not this feature ref. Directory listings and explicit file fetches were used for feature-ref evidence; do not treat absence of an uninspected caller as proof of no caller.
- SQL/RPC server ingress was not executed or modified in this pass. Its schema and validation still require a separate read-only audit.
- No architecture option has been selected. No implementation is approved by this report.

**Recommended next step:** inspect the exact SQL/RPC JSON payload boundaries for normal World save, identity save, runtime snapshot, and atomic Game Save slot, then produce one final Option A vs Option B migration plan using the one-owner map above. Only after that should the architecture choice be presented for approval.
