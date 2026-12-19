# Layer Management UI Slice — 2026-11-27

Repository: `Map-editor-vendrith`
Status: **LOCAL IMPLEMENTATION SLICE — NOT A FINAL LAYER SCHEMA**

## Implemented

- The Layers panel lists layers in document order; later layers render above earlier layers.
- Add Layer appends an empty layer and selects it.
- Delete removes the selected layer through `MapEditorRuntime.commit()`; the final remaining layer cannot be deleted.
- Move Up / Move Down reorder the exact row layer in the canonical layer array through one `MapEditorRuntime.commit()`; boundaries disable the corresponding direction.
- Selection changes the active terrain-paint target.
- Painting updates or inserts the cell at the selected grid coordinate in the selected layer.
- Hide filters the selected layer out of the renderer.
- Lock prevents painting on the selected layer.
- Structural layer additions, deletions, and reordering use the existing combined-state history. Existing toolbar Undo/Redo therefore restores those structural edits through the same runtime owner.
- A focused runtime regression test proves reorder is one atomic history entry, Undo restores the exact prior order, Redo reapplies it, local generation remains monotonic, and opaque per-layer object payloads are preserved.

## Deliberate boundaries

- This slice uses only the already-present layer shape `{ id, cells, objects }`; it does not define a new serialized layer schema.
- `objects` remains opaque and is preserved when a layer is retained.
- Layer display names are presentation labels derived from order; no persistent name field is introduced.
- Selected, hidden, and locked layer IDs are transient UI state in this slice. They are not serialized, saved, or part of Undo/Redo. A future approved layer contract must decide whether visibility and lock state are document data, editor-session preferences, or both.
- No reorder control, object schema, object placement, or TER-007 renderer is introduced.
- The editor still uses the existing single runtime/history owner. No second history service or revision counter is added.

## Verification

- `npm run build`: passed.
- `npm run test:core`: 93/93 passed, including the new layer-order Undo/Redo regression.
- `git diff --check`: passed.
- No commit, push, deployment, or World-of-vendrith integration was performed.
