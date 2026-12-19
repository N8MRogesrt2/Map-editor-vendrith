# SQL/RPC Snapshot Sidecar Boundary Audit

**Date:** 2026-11-26  
**Application repository:** `rakarakaa775/World-of-vendrith`  
**Inspected ref:** `feat/vendrith-ecc-v1`  
**Mode:** Read-only source inspection. No SQL execution, database access, code edits, migrations, commits, pushes, or deployments.

## Executive result

The active persistence surface is not yet a complete-state persistence contract. The Game Save Slot RPC validates and atomically writes a v1 envelope with World, optional Exterior, and optional `terrainSemantics`. It has no generic sidecar registry and does not validate/preserve `hierarchyProvenance` as a first-class sidecar. The active client parsers and editor-state adoption likewise only reconstruct document + terrain semantics.

This is a concrete lifecycle gap, not evidence that stored records are currently corrupted. It means a future snapshot envelope that adds sidecars cannot be considered safe until all client and SQL boundaries agree on the same complete-state contract.

## Branch evidence

The migration directory on `feat/vendrith-ecc-v1` contains:
- `20261026173504_map_editor_atomic_game_save_slot_v1.sql`
- `20261026173507_map_editor_load_save_slot_validated_v1.sql`
- `20261026173510_map_editor_load_slot_terrain_semantics_v1.sql`
- `20261030064232_map_editor_save_load_least_privilege_v1.sql`
- `20261030120000_map_editor_authoritative_revision_v2.sql`
- `20261030120001_map_revision_write_guard_v2.sql`
- `20261030120002_map_editor_revision_v2_rpc_integration.sql`
- `20261030120003_map_editor_load_slot_revision_recovery_v2.sql`

The branch also contains a large reconstructed baseline migration, but inspection found no definitions there for `map_editor_commit_merge_v1`, `map_editor_commit_identity_v1`, `map_editor_upsert_runtime_snapshot_v1`, or `map_editor_get_runtime_snapshot_v1`. The least-privilege migration explicitly preflights the first two RPC signatures as existing dependencies. Therefore this audit does not claim to have reviewed the complete function bodies for normal World Save, Identity Save, or Runtime Snapshot on this branch. Their client callsites are known; their defining SQL source was not present in the inspected migration set.

## Boundary matrix

| Boundary | Active client / RPC | Payload and checks visible in source | Sidecar outcome |
|---|---|---|---|
| Normal World Save | App save path → `map_editor_commit_merge_v1` through merge persistence | Client serializes a `MapDocument` snapshot; SQL definition not present in inspected feature-ref migrations. Least-privilege migration requires authenticated execution and revokes direct history-table writes. | Document-centric. No evidence of generic sidecar persistence at this boundary. SQL body remains an evidence gap. |
| Identity Save | `saveIdentityMapDocument` → `map_editor_commit_identity_v1` | Sends `serializeResolvedMapSnapshot(document)`; identity Load RPC returns snapshot and client parses it as `MapDocument`. SQL function definition not present in inspected feature-ref migrations. | Document-only in active client. Provenance and opaque sidecars are not reconstructed. SQL body remains an evidence gap. |
| Runtime Snapshot | `saveMapDocumentSnapshot` / `loadMapDocumentSnapshot` → `map_editor_upsert_runtime_snapshot_v1` / `map_editor_get_runtime_snapshot_v1` | Serializes `MapDocument`; runtime result parsed as a document; durable fallback reads latest `map_versions.snapshot` and parses document. Defining SQL was not found in inspected feature-ref migrations. | Document-only active client. Runtime cache and fallback are not full-state sidecar owners. |
| Atomic Game Save Slot | `saveToSlot` → `serializeGameSaveSnapshot` → `map_editor_save_game_slot_atomic_v1` | One RPC receives World snapshot, optional Exterior snapshot, slot number/label, and combined slot snapshot. SQL validates auth, slot range, document envelope/schema, World/Exterior identity, matching document payloads, optional Terrain Semantics, ownership/hierarchy, expected revisions, and writes version rows + slot within one transaction. | Explicitly supports `terrainSemantics.world` and `terrainSemantics.exterior`; rejects extra keys inside the terrain semantics object. No generic sidecar registry or provenance validation. |
| Validated Load Slot | `loadGameSlotValidated` → `map_editor_load_save_slot_validated_v2` | Server validates owner-scoped slot, canonical World version, Exterior identity/version, and (in V2 recovery path) terrain semantics. Returns the stored snapshot. | Terrain semantics only. No provenance or unknown-sidecar validation contract. |
| Identity Load | `loadIdentityMapDocument` → `map_editor_load_identity_snapshot_v1` | Client extracts `snapshot` and calls `parseMapDocument`. V2 SQL reads durable revision counter and returns stored snapshot. | Active client adopts document only. |
 
## Detailed findings

### 1. Atomic Save Slot is a strong transaction boundary, but a narrow data contract

Migration `20261026173504_map_editor_atomic_game_save_slot_v1.sql` defines `map_editor_save_game_slot_atomic_v1`. It validates the World snapshot as `vandrith.map-document` v1, the slot snapshot as `vandrith.game-save` v1, and requires the slot's World payload to equal the World document payload. It similarly checks optional Exterior identity and payload.

Terrain metadata is accepted only when the `terrainSemantics` object has exactly the `world` and `exterior` keys and both are present. Each non-null section is validated against its document dimensions and cell shape. The V2 revision integration migration retains this validation and uses durable revision counters.

The SQL function wraps authoritative version writes and slot upsert in one transaction/subtransaction. It checks authenticated user, World access, Exterior ownership and Region parent, expected revisions, and owner-scoped slot upsert. This is a good atomic foundation to extend rather than replace.

**Limitation:** the envelope itself is pinned to `vandrith.game-save` v1. There is no generic sidecar collection, sidecar version registry, unknown optional preservation rule, or `hierarchyProvenance` validator. The SQL does not demonstrate a policy for unknown required sidecars.

### 2. Load Slot validates terrain semantics, not the complete editor state

The base validated Load Slot migration checks the slot against canonical World version and validates the optional Exterior identity/version. The follow-up `20261026173510_map_editor_load_slot_terrain_semantics_v1.sql` adds server-side terrain semantics validation. The V2 recovery migration `20261030120003_map_editor_load_slot_revision_recovery_v2.sql` invokes the V1 validator first, then can recover a slot from pruned history when revision provenance is present; it validates document structure, Exterior identity/parent, and terrain semantics.

This is robust for the currently known v1 slot shape, but does not preserve or validate provenance sidecars as first-class data.

### 3. Revision lineage is separate from snapshot state

`20261030120000_map_editor_authoritative_revision_v2.sql` introduces durable revision counters and revision epochs, with tombstones that survive deletion of maps/history. It adds World/Exterior revision provenance columns to Save Slots. `20261030120002_map_editor_revision_v2_rpc_integration.sql` updates Save Slot and identity Load to use those counters.

This lineage is valuable and should remain conceptually separate from a snapshot envelope version and from a state revision. The presence of revision epoch/number columns does not imply the snapshot payload contains every editor sidecar.

### 4. Active client adapters remain document-centric outside Save Slot

Inspected client files:
- `map-identity-persistence.ts`: Identity Save serializes a resolved MapDocument; Identity Load parses a MapDocument.
- `map-persistence.ts`: Runtime Snapshot Save serializes a MapDocument; Load and durable fallback parse a MapDocument.
- `game-save.ts`: `GameSaveSnapshot` v1 contains World, Exterior, and optional terrain semantics. The parser returns editor states with document + terrain semantics only.
- `game-save-slot-atomic-client.ts`: adapter invokes the single atomic Save Slot RPC; no legacy multi-RPC fallback.
- `game-load-slot-validated-client.ts`: adapter invokes validated Load Slot V2 and checks response identity/slot number.

These adapters are not currently a shared full-state transport layer. Extending only the SQL envelope would be insufficient: the app would still drop sidecars at parsing/adoption or at normal/identity/runtime save boundaries.

### 5. Normal World Save / Identity Save / Runtime Snapshot SQL evidence is incomplete

The active app and TypeScript callsites establish the RPC names and document-shaped payloads. However, the feature-ref migration directory does not contain the defining SQL bodies for the three RPC families listed above. The least-privilege migration preflights the World and Identity commit signatures, indicating they are assumed to exist in the pre-existing schema. The reconstructed baseline does not include these functions.

Accordingly:
- Do not infer that the SQL functions reject, preserve, or drop unknown sidecars from their absence here.
- Do not call this a complete SQL audit of those three RPC implementations.
- The migration plan must include locating the authoritative source for those RPC definitions (or documenting their externally managed provenance) before changing their payload contract.

## Implications for Option A vs Option B

Neither option is approved by this audit.

### Option A — Versioned Combined Envelope

Would make the existing Save Slot shape more general by versioning the outer envelope and introducing a sidecar collection with independently versioned entries. It fits the current atomic slot transaction well, but it still requires upgrading every client parser/adoption path and every persistence boundary. SQL validation must define:
- known sidecar schemas/versions and cross-document invariants;
- optional unknown sidecar preservation as opaque JSON;
- required unknown sidecar fail-closed behavior;
- size/depth limits and JSON object constraints;
- sidecar behavior on resize, delete, merge, history, recovery, and slot load.

### Option B — Snapshot Lineage

Would evolve the existing snapshot generation to carry sidecars while retaining the established lineage approach. It may require less conceptual surface in the current codec, but still cannot be a codec-only change: Save Slot SQL, Load Slot validation/recovery, identity save/load, runtime cache/fallback, history, merge, and adoption must all retain the same complete state. A new generation number alone does not solve unknown-sidecar preservation.

### Shared non-negotiable requirement

Whichever option is selected, extend the existing canonical lifecycle owners:
- one editor state/adoption boundary;
- one Undo/Redo owner;
- one merge/conflict-save chain;
- one recovery owner;
- one normal/identity save path per existing workflow;
- one atomic Save Slot writer and one validated Load Slot reader.

Do not introduce parallel Save, Quick Save, Undo/Redo, recovery, or slot workflows.

## Recommended next audit gate

Before selecting A or B, resolve the missing SQL source for:
1. `map_editor_commit_merge_v1`
2. `map_editor_commit_identity_v1`
3. `map_editor_upsert_runtime_snapshot_v1`
4. `map_editor_get_runtime_snapshot_v1`

Then create a complete boundary contract matrix covering payload, schema/version validation, authorization, unknown sidecars, atomicity, revision lineage, and round-trip guarantees. This is still read-only review; any implementation or migration requires a separate explicit approval.

## Verification / scope limits

- Feature branch migration directory was fetched and filtered for Map Editor, identity, runtime, and revision migrations.
- Relevant Save Slot, Load Slot, terrain semantics, revision, and least-privilege migrations were fetched by exact path on `feat/vendrith-ecc-v1`.
- Relevant TypeScript persistence adapters and active app callsites were fetched by exact path on the same ref.
- No SQL was executed; no hosted or local database was queried.
- No source code or migration was changed.
- This report does not claim tests, builds, runtime E2E, or deployed database verification.
