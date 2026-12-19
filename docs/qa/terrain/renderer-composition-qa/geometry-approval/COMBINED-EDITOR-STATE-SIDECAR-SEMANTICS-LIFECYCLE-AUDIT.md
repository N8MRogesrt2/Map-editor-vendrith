# Combined Editor State — Sidecar Semantics & Lifecycle Requirements Audit

Date: 2026-11-26
Repository: rakarakaa775/World-of-vendrith
Branch reviewed: feat/vendrith-ecc-v1
Staging workspace: /workspaces/Map-editor-vendrith
Status: requirements inventory completed from inspected source; implementation contract still open
Architecture: Option A and Option B remain candidates; no selection
Change control: read-only source review and staging report only

## 1. Purpose and scope

This audit isolates the semantic requirements of each known or proposed sidecar before selecting a snapshot architecture. It distinguishes:
- source-implemented sidecars and validators;
- approved design semantics that are not persisted/wired;
- inferred lifecycle requirements that need owner decisions.

Inspected sources:
- apps/map-editor/editor/terrain-semantics.ts
- apps/map-editor/editor/hierarchy-provenance-sidecar.ts
- apps/map-editor/editor/map-snapshot-v2.ts
- apps/map-editor/editor/game-save.ts
- TER-005-ATTACHMENT-SEMANTICS-DECISION-PACKET.md
- TER-005-COMBINED-EDITOR-STATE-ARCHITECTURE-CONTRACT.md
- UNKNOWN-SIDECAR-PRESERVATION-OPERATION-COMPATIBILITY-AUDIT.md
- ACTIVE-SNAPSHOT-READ-WRITE-CALLSITE-AUDIT.md
- SNAPSHOT-LIFECYCLE-SECOND-PASS-HISTORY-RECOVERY-MERGE-AUDIT.md
- SNAPSHOT-MIGRATION-MAP-OPTION-A-VS-B.md
- SQL-RPC-SNAPSHOT-SIDECAR-BOUNDARY-AUDIT.md

No application tests, builds, database calls, or runtime operations were performed in this pass.

## 2. Sidecar inventory and semantic ownership

### 2.1 terrainSemantics — implemented v1

Schema/version:
- schema: vandrith.terrain-semantics
- version: 1

Semantic content:
- sparse map-cell records keyed by integer x/y;
- surface: land or water;
- optional feature: shoreline, river, lake, waterfall, ocean_sea, none;
- optional depth: shallow, medium, deep, unknown;
- optional current: calm, moderate, strong, unknown;
- optional flags: shallowWalkable, bridge, crossingPoint.

Owner and dependencies:
- logically map-scoped semantic data;
- coordinates are interpreted against the owning MapDocument width/height;
- each coordinate may occur only once;
- each record requires valid surface and known fields only;
- unknown fields within a terrain record are rejected by the current validator.

Presence/absence:
- v1 MapDocument has no terrain sidecar.
- v2 introduces terrainSemantics.
- Absence is not equivalent to an initialized empty list; v1 must remain legacy/uninitialized unless a separately approved initialization operation supplies semantics.
- An empty cells array is a valid initialized sidecar only when explicitly represented as the v1 terrainSemantics object.

Structural operations:
- current resize helper drops out-of-bounds records on shrink;
- expansion does not invent semantics;
- translation, rotation, crop, layer operations, and topology interaction have no generic sidecar operation registry established by inspected source.

### 2.2 hierarchyProvenance — implemented v1 parser/serializer, active editor adoption incomplete

Schema/version:
- schema: vendrith.hierarchy-provenance
- version: 1

Semantic content:
- mapId;
- sparse entries for either cell (layerId, x, y) or object (objectId);
- ownership: manual, projected, or unknown;
- optional source identity (mapId, authoritativeRevision);
- lastAppliedSourceRevision;
- optional tombstone with sourceMapId, sourceRevision, and reason projected-delete/manual-delete.

Owner and dependencies:
- scoped to exactly one MapDocument ID;
- cell entries depend on extant layer identity, in-bounds coordinates, and cell existence;
- object entries depend on object identity or a valid tombstone;
- duplicate unit identities are rejected;
- max 100,000 entries;
- tombstone reason must agree with ownership.

Important absence semantics:
- sparse omissions resolve as unknown/protected;
- parser does not synthesize ownership claims;
- empty entries do not mean all cells are manual or projected.

Lifecycle implication:
- provenance must travel with the exact document revision it describes;
- document identity, layer/cell/object references, and revision source must remain coherent through merge, history, recovery, and persistence;
- deletion must retain the defined tombstone semantics where applicable rather than silently erase provenance.

Current source gap:
- v3 snapshot codec can parse/serialize this sidecar;
- active MapEditorState adoption deliberately rejects v3;
- a separate provenance-aware history helper exists, but active EditorShell uses the document + terrain history owner;
- active normal/identity/runtime save/load adapters are document-centric;
- Game Save v1 does not carry provenance.

### 2.3 cliffTopology — approved semantic design, not persisted or wired

Status:
- TER-005 Model A — Explicit Boundary-Role Annotation has owner approval as a design-only semantic contract.
- Persisted schema migration, parser/serializer changes, producer wiring, planner/editor/runtime wiring, and renderer integration are not approved by that packet.

Logical ownership:
- one logical CliffFeature owns its geometry;
- topology is map-scoped canonical data;
- map-wide canonical boundarySegments contain each canonical unit edge once;
- renderer geometry, asset placements, preview caches, and source pixels are not authoritative topology.

Required identities and relationships:
- stable featureSegmentId per logical cliff run/segment;
- canonical boundary record id;
- ownerFeatureId;
- featureSegmentId;
- explicit boundaryRole: upper_attachment or lower_attachment;
- lowSideElevation integer strictly below owner elevation;
- exactly one upper and one lower record for each resolvable segment where both are required;
- upper/lower must be distinct canonical boundary records;
- both records must share ownerFeatureId and featureSegmentId;
- disconnected cliff runs use distinct stable segment IDs.

Fail-closed rules:
- missing, duplicate, contradictory, malformed, wrong-owner, wrong-segment, or elevation-ineligible annotations fail closed;
- both attachment outputs remain null on ambiguity;
- no inference from pixels, edge direction, array order, nearest-edge heuristics, renderer coordinates, or lexicographic IDs;
- corner/junction ambiguity must be resolved upstream;
- one-to-many attachment references are not supported by the approved contract.

Dependencies:
- canonical CliffFeature owner and its segment identities;
- canonical boundary graph and elevation eligibility;
- relevant map geometry/document state;
- upstream topology producer/enforcement point remains unresolved.

Lifecycle implication:
- topology cannot be reconstructed from terrainSemantics, tile masks, or renderer output;
- if persisted later, it needs its own explicit schema/version, identity, owner scope, dependencies, and document/geometry validation;
- transforms and merges must preserve or explicitly invalidate topology according to deterministic approved rules.

## 3. Cross-sidecar invariants

The following are required by the inspected validators/contracts or are direct lifecycle consequences; unresolved rules are marked below.

1. Every sidecar must be associated with one exact owning map/document identity.
2. terrainSemantics coordinates must remain within the owning document dimensions and unique.
3. hierarchyProvenance mapId and references must validate against the exact document, not merely a map with a similar shape.
4. cliffTopology ownerFeatureId, featureSegmentId, canonical boundary references, and elevation constraints must validate as a whole.
5. A document change and any sidecar changes required by that operation form one atomic state transition.
6. Sidecars must not be silently dropped when parsing, adopting, editing, undoing, merging, saving, loading, or recovering.
7. Absent, empty, unknown, invalid, and unsupported-required are distinct states; migration must not collapse them.
8. Derived renderer projections are disposable and must not become canonical sidecar owners.
9. Schema version is distinct from authoritative data revision / persistence concurrency token.
10. A sidecar must not claim references to a document revision incompatible with the revision being committed.

Open cross-sidecar questions:
- whether cliffTopology references terrainSemantics or only document geometry (must be explicitly decided; do not assume dependency);
- whether hierarchy provenance and cliff topology need direct references to each other (no such dependency is established in current evidence);
- which sidecars are required for which editing/export capabilities;
- exact maximum payload size/depth and per-sidecar resource limits beyond the existing provenance entry ceiling.

## 4. Lifecycle requirement matrix

| Boundary | terrainSemantics | hierarchyProvenance | cliffTopology |
|---|---|---|---|
| Parse | Validate schema/version, coordinates, unique cells | Validate schema/version, mapId, unit references, revisions/tombstones | Future validator required; Model A semantics fail closed |
| Adopt | Preserve initialized vs legacy absence | Must retain when present; current active state rejects v3 | Only after separate persisted schema and producer exist |
| Edit | Preserve or explicitly update affected cells | Update ownership/source/tombstones consistently | Update canonical feature/segment/boundary records only through approved authoring owner |
| Resize/crop/translate | Current shrink clips out-of-bounds; expansion invents none; other transforms unresolved | No generic transform contract proven | Explicit transform semantics unresolved; block unsafe operation |
| Undo/redo | Current active history supports document + terrain | Separate history helper exists but is not active owner | Must join same atomic history; no renderer cache history |
| Merge | Current combined merge helper covers document + terrain only | Requires provenance-aware identity/revision conflict handling | Requires feature/segment/boundary conflict handling and post-merge validation |
| Normal/identity Save | Active adapters are document-centric | Not proven round-trip | Not wired |
| Runtime snapshot | Current active client sends document envelope; not full combined state | Not proven round-trip | Not wired |
| Save Slot | Game Save v1 carries documents + optional terrain only | Not carried | Not carried |
| Load Latest/Slot | Terrain restored only through applicable paths | Not adopted by active editor | Not carried |
| Recovery | Existing utilities are document-only or document + terrain | Not proven in active recovery owner | Not wired |
| Server ingress | Save Slot SQL has explicit terrain semantics validation | Generic provenance validation not established | No registry/validator established |
| Projection/rendering | Semantic inputs may inform downstream behavior but remain canonical sidecar data | Provenance informs ownership/reconciliation semantics | Canonical topology is source data; renderer is consumer only |

## 5. Unknown-sidecar policy — separate decision, not silently chosen

The existing source audit found:
- v3 parser rejects unknown envelope keys (fail closed, not opaque preservation);
- v2 parser rejects hierarchyProvenance specifically but does not reject every unknown envelope key, creating a potential accept-then-drop path;
- active editor state has no opaque sidecar bag or required/optional capability model;
- history, merge, structural operations, Game Save, normal save, identity save, runtime snapshot, and recovery do not prove full opaque round-trip;
- current SQL evidence does not establish a generic sidecar registry or cross-sidecar validator.

A candidate policy discussed in prior audit is:
- preserve unknown optional sidecars opaquely and block operations whose compatibility cannot be proven;
- unknown required sidecars block edit adoption;
- unsupported or malformed known sidecars block atomic adoption;
- no writer may serialize a partial representation of a state it accepted.

This remains a candidate policy, not an owner-approved final decision. It needs concrete rules for read-only inspection/export, unknown sidecar size/depth limits, and server handling.

## 6. Existing single-owner workflow constraints

The implementation must extend existing canonical workflow owners rather than create duplicates:
- Save / Quick Save alias: one existing app save() path; onQuickSave was passed but no invocation was found in inspected EditorShell.
- Save Slot: existing saveToSlot() → saveGameSlotAtomically().
- Load Latest: existing loadLatest(); direct durable read and runtime fallback must converge on one complete-state parser/adoption.
- Load Slot: existing loadSlot() → loadGameSlotValidated().
- History: active EditorShell MapEditorStateHistory owner; fold provenance/opaque state into this owner, not a parallel timeline.
- Merge: existing conflict-save controller and identity adapter; one complete-state merge engine.
- Edit/resize: existing EditorShell commit() boundary; sidecar-aware operation policy belongs here, not duplicated in each tool.
- Recovery: select and upgrade one existing recovery owner; do not add another recovery service.
- Codec: one canonical parser/serializer facade; v2/v3 helpers must not remain parallel live authoring paths after migration.

## 7. Requirements that can be treated as grounded vs decisions still needed

Grounded in source:
- terrain semantics v1 shape, strict validation, and current resize behavior;
- hierarchy provenance v1 shape, sparse unknown/protected semantics, and document-reference validation;
- TER-005 Model A boundary-role semantics and fail-closed attachment rules;
- current active lifecycle gaps and one-owner workflow constraints.

Still requires owner decision:
- Option A vs Option B;
- concrete combined-state schema and sidecar registry representation;
- unknown optional sidecar policy (opaque preservation vs read-only/reject behavior);
- required/optional classification for each future sidecar and capability gating;
- transform semantics for provenance/topology;
- cross-sidecar dependencies;
- merge conflict granularity;
- migration/rollback compatibility window;
- server policy for unknown sidecars and legacy clients.

## 8. Audit disposition

Sidecar semantic inventory: COMPLETE for the three identified concerns.
Complete-state lifecycle safety: NOT PROVEN in current active application source.
Unknown-sidecar preservation strategy: CANDIDATE ONLY, NOT APPROVED.
Option A: NOT SELECTED.
Option B: NOT SELECTED.
Implementation or schema migration: NOT AUTHORIZED.

## 9. Safety and scope

- Read-only exact source fetches from feat/vendrith-ecc-v1 and existing staging audit files.
- No database or Supabase project queried in this pass.
- No source code, migration, asset, or application file modified.
- Only this staging report was created.
- No tests/builds/browser QA performed.
- No commit, push, PR, merge, deploy, branch switch, reset, or integration.
