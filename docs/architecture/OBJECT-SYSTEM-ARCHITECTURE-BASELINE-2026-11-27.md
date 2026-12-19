# Object System Architecture — Evidence Baseline

Date: 2026-11-27
Repository: `Map-editor-vendrith`
Status: **MINIMUM GENERIC OBJECT CONTRACT IMPLEMENTED — PLACEMENT/RENDERING SEMANTICS STILL OPEN**
Scope: object identity, layer containment, persistence boundary, provenance, editing lifecycle, and unresolved placement semantics.

## 1. Executive disposition

The repository already has a structural object collection at `document.layers[].objects[]` and a provenance sidecar that refers to objects by `object.id`. Snapshot v4 preserves the complete JSON document, but it does not define or validate a MapObject schema. The current canvas ignores object payloads.

Therefore, the next safe step is to ratify an object data contract before implementing placement, selection, rendering, or deletion UI. This document does not add an object schema, renderer, or editor behavior.

## 2. Direct repository evidence

| Evidence | What it establishes | What it does not establish |
|---|---|---|
| `app/src/App.tsx` `EditorState` type and runtime validator | UI keeps type-specific object payloads opaque while runtime validation enforces the generic object envelope | Object fields, coordinates, category, rendering or interaction |
| `makeState()` and `addLayer()` | New layers start with `objects: []` | Whether all object types must live in a layer |
| `editor/core/map-snapshot-v4.mjs` + `editor/core/map-object-contract.mjs` | Snapshot v4 validates object collection shape, non-empty `id`/`type`, and map-wide unique IDs | Type-specific fields, bounds, or semantic validity |
| `editor/core/hierarchy-provenance-sidecar.mjs` | Object provenance identity is `{ kind: 'object', objectId }`; object lookup reads `object.id` from layer collections | A complete object record contract, uniqueness enforcement, or coordinate rules |
| `editor/tests/hierarchy-provenance-sidecar.test.mjs` | Provenance fixtures use `{ id: 'house-1' }` as the minimal object; deletion uses tombstone semantics | Whether `{id}` is sufficient for a live editor object |
| `editor/tests/map-editor-runtime.test.mjs` | Layer reorder preserves opaque object payloads and shares the existing history timeline | Object-specific editing commands |
| `app/src/MapCanvas.tsx` | Canvas consumes known terrain cell data and explicitly ignores object payloads | Object draw order, transform, hit-testing or selection |
| `docs/architecture/RENDERER-FOUNDATION-DESIGN-2026-11-27.md` | Renderer is a read-only consumer; draw order and placement must be explicit | Object rendering implementation or final semantic bands |

## 3. Baseline boundaries

### 3.1 Established by current code

1. Objects are currently stored inside a layer's `objects` array.
2. The provenance sidecar identifies an object by `id`, referenced as `objectId`.
3. Snapshot v4 includes objects as part of the JSON `document`; there is no separate object sidecar today.
4. The combined-state runtime is the single history owner. Any future object edit must use `MapEditorRuntime.commit()` or its gesture APIs.
5. Renderer code must remain read-only and must not own history, persistence, or a parallel revision counter.
6. Current layer reorder preserves object payloads because it moves the complete layer record.

### 3.2 Not established — do not silently assume

- Object type/catalog identifier (`type`, `assetId`, `kind`, etc.).
- Object position fields, coordinate space, origin, anchor, footprint, size, or bounds.
- Whether positions refer to cell centers, cell corners, grid vertices, or logical pixels.
- Whether an object may span cells or cross layer boundaries.
- Whether objects inherit terrain-layer visibility, lock state, or draw order.
- Whether layer order is authoritative for object rendering.
- Rotation, mirroring, animation, z-order, depth sorting, occlusion, or clipping.
- Collision, walkability, navigation, interaction radius, or gameplay behavior.
- Whether duplicate object IDs are currently rejected. The provenance code builds a `Set` of IDs but does not itself enforce map-wide uniqueness.
- Whether deleting a layer should cascade-delete, relocate, or block on contained objects and provenance entries.

## 4. Proposed minimum object envelope — for owner review

The following minimum generic envelope is now enforced by Snapshot v4 validation:

```ts
type MapObjectRecord = {
  id: string;             // stable, non-empty map-wide identity
  type: string;           // stable catalog/type key, not a display label
  // type-specific data remains explicitly versioned and validated by its type
};
```

Proposed constraints:

- `id` is required, non-empty, stable across edits, and unique across all layers in one map. The validator enforces non-empty identity and map-wide uniqueness.
- `type` is required and must be a non-empty string. Its namespace and catalog remain open.
- Type-specific fields remain opaque JSON payloads; the generic validator does not guess their semantics.
- Unknown type strings and their JSON payloads are preserved by snapshot round-trip. They are not thereby approved for rendering or editing.
- A layer with no `objects` property is accepted as an empty collection for legacy compatibility. If present, `objects` must be an array.

No `x`, `y`, `width`, `height`, `rotation`, `anchor`, or `layerId` fields are proposed as finalized fields in this baseline. Layer containment already supplies a structural parent; adding a second `layerId` would duplicate ownership unless a cross-layer object model is explicitly chosen.

## 5. Layer relationship — proposed interpretation

Current storage makes each object a child of exactly one layer collection. For the first implementation, the least ambiguous model is to retain that containment and avoid a second persisted `layerId` field.

This does not yet mean:
- the layer is a gameplay grouping;
- terrain and objects must share visibility/lock behavior;
- object render order follows terrain cell order;
- moving an object between layers is equivalent to changing its draw depth.

Those semantics require an explicit owner decision. In particular, the existing terrain layer order is bottom-to-top for the current cell renderer; that is not sufficient evidence to define object depth or occlusion.

## 6. Provenance and deletion implications

The existing provenance ledger supports `{ kind: 'object', objectId }` and tombstones for deleted objects. A future object deletion command must therefore update the document and the provenance sidecar atomically in the same combined-state history entry whenever a present provenance ledger references that object.

Open policy questions:
1. Does manual deletion create a `manual-delete` tombstone for a manually owned object?
2. What happens when ownership is `unknown` or `projected`?
3. Does deleting a layer containing objects create per-object tombstones, block deletion, or require a separate explicit cascade operation?
4. How are stale provenance entries handled when a layer or object is removed outside the object subsystem?

Until answered, do not implement destructive object or layer operations that claim provenance-safe behavior. Existing layer deletion behavior predates this object contract and must be revisited before object provenance is wired into the UI.

## 7. Editing lifecycle proposal

Once the object schema and interaction semantics are approved:

- Add object: create a valid typed record and append it to the selected layer through one `runtime.commit()`.
- Move/transform: stage pointer movement as one runtime gesture; commit once at gesture end; cancel restores the initial complete state.
- Select: keep selection as transient UI state unless persistent selection is explicitly required. Selection alone must not advance map revision.
- Delete: use one atomic runtime commit for document removal and any required provenance tombstone.
- Undo/Redo: rely exclusively on the existing `MapEditorRuntime` history; do not create object-specific history.
- Render: derive a disposable render plan from complete state. The renderer must not mutate objects or persist derived placement values.

## 8. Required decisions before implementation

| Gate | Decision required | Current status |
|---|---|---|
| O-01 | Stable map-wide object `id` identity and uniqueness | Implemented in Snapshot v4 validator |
| O-02 | Non-empty `type` key; catalog and type-specific schema strategy | Minimum key implemented; catalog/version strategy open |
| O-03 | Objects are contained by the layer collection; no duplicate `layerId` field | Current storage retained; cross-layer semantics open |
| O-04 | Define logical coordinate space and position/anchor semantics | Open |
| O-05 | Define object footprint, multi-cell behavior, and map-boundary policy | Open |
| O-06 | Define visibility/lock/selection behavior relative to layers | Open |
| O-07 | Define object draw order, overlap, hit-testing, and selection priority | Open |
| O-08 | Define provenance behavior for add/move/delete and layer deletion | Open |
| O-09 | Define unknown-type compatibility and migration policy | Open |
| O-10 | Define object-specific validation and regression fixtures | Open |

## 9. Implementation sequence after approval

1. Minimum identity, type-key, layer-containment, and unknown-type preservation behavior is implemented; the broader catalog/version policy remains open.
2. Define a versioned object type registry and strict validators without adding renderer assumptions.
3. Extend the generic validator only when a type-specific schema is approved.
4. Define coordinate/footprint contract (O-04/O-05), then implement add/select/move commands through the existing runtime.
5. Reconcile provenance atomicity (O-08) before destructive object or layer operations.
6. Only then design object rendering and hit-testing (O-06/O-07), with renderer-backed golden tests.

## 10. Current disposition

**MINIMUM OBJECT CONTRACT IMPLEMENTED — OBJECT PLACEMENT AND RENDERING REMAIN BLOCKED ON SEMANTIC DECISIONS.**

Added `editor/core/map-object-contract.mjs` and integrated it into both Snapshot v4 document validation and the app runtime state validator. Regression coverage verifies required identity/type, map-wide uniqueness, collection shape, unknown-type payload preservation, and legacy layers without `objects`. No coordinate, footprint, placement, rendering, collision, or draw-order fields were introduced. No commit, push, PR, merge, branch operation, deployment, or World-of-vendrith integration was performed.
