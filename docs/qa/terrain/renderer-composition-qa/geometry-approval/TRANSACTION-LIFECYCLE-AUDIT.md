# Transaction Lifecycle Audit

- Audit: 3 — Transaction Lifecycle
- Reviewed source ref: `feat/vendrith-ecc-v1`
- Review method: GitHub read-only source inspection; no runtime tests or database calls
- Status: evidence review complete; Hybrid Revision Model remains a candidate only
- Scope: editor state/history, Quick Save/Save, identity save, runtime snapshot, merge, Game Save Slot, and slot recovery

## Executive conclusion

The current active editor and persistence paths do not share one complete transaction contract for MapDocument + Terrain Semantics + Hierarchy Provenance.

The active EditorShell history owns MapDocument + Terrain Semantics only. The provenance-aware history helper can represent document + semantics + provenance atomically, but the active EditorShell does not use it. Save, Quick Save, identity persistence, merge persistence, runtime snapshot, and Game Save serialization are document-centric or document-plus-Terrain-only. Game Save Slot database writes are atomic across World, Exterior, and slot rows, but the map revision counters identify only the MapDocument snapshots, not the complete slot envelope.

This confirms a transaction-coverage gap for the proposed combined-state revision. It does not prove existing stored data is corrupt.

## 1. Active edit and history lifecycle

### Evidence

- `apps/map-editor/components/editor-shell.tsx`
  - Lines 22–35: props expose `initialEditorState: MapEditorState` and `onEditorStateChange`, but Save and Quick Save callbacks accept only `MapDocument`.
  - Lines 88–89: active state is `MapEditorStateHistory`; current document comes from `history.present.document`.
  - Lines 133–140: history is reset from `initialEditorState` and parent receives `history.present`.
  - Lines 142–149: document edits call `replaceMapEditorDocument` and `commitMapEditorStateHistory`.
  - Lines 190–195 and 233–255: Undo/Redo use `undoMapEditorStateHistory` / `redoMapEditorStateHistory`.
- `apps/map-editor/editor/map-editor-state-history-v2.ts`
  - Lines 5–14: history entries are `MapEditorState`.
  - Lines 16–25: that state is document plus optional Terrain Semantics (legacy null or initialized).
  - Lines 31–51: commit and gesture continuation validate and retain this state; no provenance field exists in the active history type.
- `apps/map-editor/editor/hierarchy-provenance-history.ts`
  - Lines 10–28: separate history entry carries mapId, editorState, and provenance sidecar.
  - Lines 38–54: it validates/detaches both editor state and provenance.
  - Lines 110–153: commit, gesture continuation, Undo, and Redo move this combined entry.
  - Lines 16–21 and 57–62: `localGeneration` is session-local and incremented by this helper.

### Finding

The provenance-aware history helper is a viable isolated primitive, but it is not the active EditorShell history owner. Active Undo/Redo therefore has no evidence of restoring Hierarchy Provenance together with document and Terrain Semantics.

## 2. Save and Quick Save lifecycle

### Evidence

- `apps/map-editor/components/editor-shell.tsx`
  - Lines 29–32: Save and Quick Save callback signatures accept only `MapDocument`.
  - Lines 490–492: Save invokes `onSave(documentRef.current)`; Save / Load and Load Latest are separate actions.
  - The fetched source contains an `onQuickSave` prop, but no invocation of it in the component. Treat it as an unused callback contract in this source, not proof of a live Quick Save action.
- `apps/map-editor/components/vendrith-world-builder-app.tsx`
  - Lines 318–365: the save handler receives a document and persists World through conflict-save or non-World through identity-save.
  - Lines 686–704: EditorShell's `onSave` and `onQuickSave` are both wired to `save(document)`; the callback is not passed editorState or provenance.
- `apps/map-editor/editor/map-conflict-save-controller.ts`
  - Lines 1–18: save/merge controller types are MapDocument-based.
  - Lines 31–55: three-way merge compares base/local/remote documents and serializes the resolved document.
  - Lines 57–86: authoritative post-commit verification parses and compares the document.
- `apps/map-editor/editor/map-identity-persistence.ts`
  - Lines 1–5: identity persistence imports MapDocument and document serializer.
  - Lines 12–20: identity load parses a MapDocument; identity save serializes a resolved MapDocument snapshot.
  - Lines 22–45: conflict detection merges MapDocuments only.

### Finding

Neither Save nor the Quick Save callback route carries the full editor state. The World conflict merge and non-World identity save are MapDocument-only. No transaction evidence shows Terrain Semantics or Hierarchy Provenance included in these save commits.

## 3. Runtime Snapshot and crash recovery

### Evidence

- `apps/map-editor/editor/map-persistence.ts`
  - Lines 45–52: persisted runtime payload is parsed as a MapDocument, with legacy raw-document fallback.
  - Lines 54–58: `saveMapDocumentSnapshot` serializes only `serializeMapDocument(document)` and calls `map_editor_upsert_runtime_snapshot_v1`.
  - Lines 66–90 onward: runtime and durable fallback reads parse a MapDocument.
  - The autosaver's pending item and journal writes are document-only (same file, autosaver implementation below the load function).
- Search of the reviewed branch's source references found the runtime upsert call in `map-persistence.ts`; the active app component imports the runtime loader but no evidence was found that it wires the autosaver as a complete editor-state writer.

### Finding

Runtime Snapshot and the Crash Recovery Journal are document-only. Even if the RPC succeeds, it does not establish persistence of Terrain Semantics or Hierarchy Provenance.

## 4. Game Save Slot lifecycle

### Evidence

- `apps/map-editor/editor/game-save.ts`
  - Lines 6–13: Game Save v1 contains World, Exterior, and optional paired Terrain Semantics; no Hierarchy Provenance field is defined.
  - Lines 15–32: serializer derives World/Exterior semantics from the matching MapEditorState and omits the semantics envelope when both are null.
  - Lines 50–85: parser validates schema/version and World/Exterior identity.
  - Lines 87–120: if Terrain Semantics exists, it validates both keys and reconstructs legacy/initialized editor states.
- `apps/map-editor/components/vendrith-world-builder-app.tsx`
  - Lines 432–441: `stateFor` requires the in-memory state document to match the selected document, then calls `serializeGameSaveSnapshot`.
  - Lines 442–453: client sends World snapshot, Exterior snapshot, and complete slot snapshot to one atomic RPC.
  - Lines 465–484: UI treats the RPC result as committed before separately refreshing slot metadata.
- `supabase/migrations/20261030120002_map_editor_revision_v2_rpc_integration.sql`
  - Lines 57–90: SQL validates Game Save v1 and optional Terrain Semantics pair.
  - Lines 194–234: World/Exterior map revision commits are reused when their MapDocument snapshots are unchanged, or committed separately within the transaction when changed.
  - Lines 236–249: slot row is inserted/upserted with the supplied slot snapshot.
  - Lines 194–255: the PL/pgSQL exception block provides atomic rollback across version/slot writes.
- `supabase/migrations/20261030120003_map_editor_load_slot_revision_recovery_v2.sql`
  - Lines 104–130 and subsequent validation: recovery validates World/Exterior identity and shape, plus optional Terrain Semantics.
  - Lines 190 onward: no Hierarchy Provenance validation or lineage field is present in this recovery contract.

### Finding: atomicity versus revision coverage

The database operation is atomic for its included World, Exterior, and slot writes. However, the revision counters remain MapDocument-scoped. When the World and Exterior documents are unchanged but Terrain Semantics changes, the RPC can reuse the existing map version IDs while writing a changed Game Save slot snapshot. Thus the slot content can change without a new World/Exterior map revision. The slot row has an updated timestamp, but no separate monotonic slot content revision was found in this contract.

Game Save v1 also omits Hierarchy Provenance. Its atomicity must not be interpreted as atomic coverage of all editor sidecars.

## 5. Snapshot format and fail-closed boundaries

### Evidence

- `apps/map-editor/editor/map-snapshot-v2.ts`
  - Lines 69–73: legacy envelopes reject a `hierarchyProvenance` property.
  - Lines 75–92: v2 serializer writes document + Terrain Semantics only.
  - Lines 95–115: explicit v3 serializer validates and writes document + Terrain Semantics + Hierarchy Provenance.
  - Lines 117–145: v3 parser accepts only the defined v3 envelope keys and validates both sidecars.
  - Lines 147–162: v2 rejects provenance rather than silently dropping it.
  - Lines 165–172: v1 legacy parsing also rejects provenance and supplies an empty legacy sidecar.
- `apps/map-editor/editor/map-editor-state-v2.ts`
  - `adoptMapSnapshotV2` and `parseMapEditorState` reject v3 because the adapter is not provenance-aware.

### Finding

The v3 snapshot codec deliberately preserves provenance and fails closed when a legacy adapter would discard it. But the active persistence adapters and Game Save v1 do not route through the v3 serializer. This is a real integration boundary: v3 semantics exist in a codec/helper, but the active save lifecycle is not yet v3-capable.

## 6. Lifecycle coverage matrix

| Lifecycle path | MapDocument | Terrain Semantics | Hierarchy Provenance | Transaction / revision status |
|---|---|---|---|---|
| Active EditorShell history | Yes | Yes | No | In-memory combined document+semantics history |
| Provenance-aware history helper | Yes | Yes | Yes | In-memory helper; separate from active EditorShell |
| Save / Quick Save callback | Yes | No | No | Document-based persistence |
| World conflict merge | Yes | No | No | MapDocument revision commit |
| Identity Save | Yes | No | No | MapDocument revision commit |
| Runtime Snapshot / journal | Yes | No | No | Document-only cache/recovery |
| Game Save Slot v1 | Yes, World + Exterior | Optional pair | No | Atomic DB write; no independent slot content revision |
| Load Slot v2 recovery | Yes, World + Exterior | Optional pair validated | No | Validates map lineages and terrain shape; no provenance lineage |

## 7. Implications for the Hybrid Revision candidate

Hybrid remains viable only if a future design explicitly separates:
1. MapDocument authoritative map revision (existing per-map epoch + number).
2. Sidecar schema versions (format compatibility).
3. Sidecar content identity/revision (actual content changes).
4. Game Save slot content identity/revision (because slot envelope can change while map documents do not).
5. Session-local `localGeneration` (never a durable revision).

A future combined-state manifest would need to be created and committed at the same transaction boundary as all state it claims to identify. It must also define whether legacy/absent, explicit null, and initialized-empty sidecars are distinct states, and must not drop unknown sidecars. This audit does not choose the manifest representation or approve implementation.

## 8. Audit disposition

- Transaction lifecycle review: **complete for the inspected active paths**.
- Full combined-state transaction coverage: **not established**.
- Game Save DB atomicity: **established for the fields and rows included in the current RPC**.
- Hierarchy Provenance in active save/recovery lifecycle: **not established**.
- Hybrid Revision Model: **candidate only; not final architecture**.
- Runtime/code/database changes: **none**.
- Tests/builds/database operations: **not run**.

## Source ref

Reviewed GitHub branch: `feat/vendrith-ecc-v1`.

Primary files:
- `apps/map-editor/components/editor-shell.tsx`
- `apps/map-editor/components/vendrith-world-builder-app.tsx`
- `apps/map-editor/editor/map-editor-state-history-v2.ts`
- `apps/map-editor/editor/hierarchy-provenance-history.ts`
- `apps/map-editor/editor/map-persistence.ts`
- `apps/map-editor/editor/map-conflict-save-controller.ts`
- `apps/map-editor/editor/map-identity-persistence.ts`
- `apps/map-editor/editor/game-save.ts`
- `apps/map-editor/editor/map-snapshot-v2.ts`
- `supabase/migrations/20261030120002_map_editor_revision_v2_rpc_integration.sql`
- `supabase/migrations/20261030120003_map_editor_load_slot_revision_recovery_v2.sql`
