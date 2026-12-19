# Unknown Sidecar Preservation & Operation Compatibility Audit

**Audit date:** 2026-11-24  
**Status:** SOURCE AUDIT COMPLETE — CANDIDATE C NOT PROVEN SAFE  
**Architecture status:** Option A remains a candidate; strategy C remains unapproved  
**Scope:** Read-only source inspection of editor parsing, state adoption, history, resize, merge, Save/Load, Save Slot, and repository SQL persistence contracts  
**No implementation changes:** Confirmed. This report is staging documentation only.

## 1. Executive finding

Strategy C (preserve unknown sidecars while restricting unsafe operations) is a sound candidate policy, but the inspected application does not currently implement the required opaque-sidecar lifecycle.

The application source inspected is rakarakaa775/World-of-vendrith, branch feat/vendrith-ecc-v1. The current Map-editor-vendrith workspace is a foundation/scaffold repository and does not contain the application runtime. The source audit therefore used read-only GitHub file inspection; no branch checkout or application test execution occurred.

**Disposition: FAIL / NOT PROVEN for unknown-sidecar preservation.** This is not a rejection of Option A or strategy C. It means the current code cannot be used as evidence that C already works.

## 2. Evidence and findings

### 2.1 Snapshot parsing and unknown fields

Inspected:
- apps/map-editor/editor/map-snapshot-v2.ts — blob 1614d0d08ec890aba1d884b0c59a205a4a0b9da
- apps/map-editor/editor/map-snapshot-v2.test.ts — blob 27484d8e4cb95c095f864e0302e646c3b200e3b7

Findings:
- The parser recognizes v1, v2, and v3.
- The v3 parser has an allowlist of envelope keys and rejects unknown keys. This is fail-closed, but it does not preserve unknown optional sidecars opaquely.
- The v2 parser specifically rejects hierarchyProvenance, but does not apply a complete unknown-key allowlist. Other unrecognized envelope members can be accepted and omitted from the returned typed state.
- Existing tests explicitly assert rejection of unknown v3 envelope fields. No equivalent opaque round-trip test establishes preservation of an unknown optional sidecar.
- The v3 serializer emits document, terrain semantics, and hierarchy provenance only; it has no opaque-sidecar carrier.

**Result:** v3 rejects unknown envelope members rather than preserving them; v2 has a potential lossy-acceptance path for other unknown members. Test 1 does not pass the strategy C requirement.

### 2.2 Editor adoption and state boundary

Inspected:
- apps/map-editor/editor/map-editor-state-v2.ts — blob cfef3455665b9a00bb276b464fe4999e62771aa7

Findings:
- adoptMapSnapshotV2 and parseMapEditorState reject v3 because no provenance-aware editor adapter exists.
- The editor state union carries either legacy document-only state or initialized document plus terrain semantics.
- There is no opaque sidecar bag, registry entry, unknown-required/optional distinction, or operation capability state.

**Result:** Parsing and adoption are separate, and v3 adoption correctly fails closed. However, the state model cannot adopt-and-preserve an unknown optional sidecar.

### 2.3 Resize and structural operations

Inspected:
- apps/map-editor/editor/map-editor-state-v2.ts
- apps/map-editor/editor/map-document.ts

Findings:
- applyDocumentChangeV2 validates the next document and preserves or resizes terrain semantics only.
- resizeMapDocument resizes grid cells and filters objects that no longer fit.
- Neither boundary accepts or transforms opaque sidecars, checks unknown-sidecar dependencies, or returns a compatibility decision for the operation.

**Result:** Resize cannot be proven safe for unknown sidecars. Transform behavior was not proven by an opaque-sidecar-aware implementation. Tests 2 and 3 are NOT PASS.

### 2.4 Undo/redo and history

Inspected:
- apps/map-editor/editor/map-editor-state-history-v2.ts — blob 7f8bedfd859b69c68daa933bc4d056924be77af0
- apps/map-editor/editor/map-editor-state-history-v2.test.ts — blob 1ff88bb2aedf527bbccf0e45595fd3609fafb993

Findings:
- History entries contain MapEditorState, whose current members are document and terrain semantics.
- Existing tests prove atomic undo/redo for document plus terrain semantics.
- History validation does not validate or preserve hierarchy provenance or opaque unknown sidecars.
- No revision identity for a full combined envelope is captured by this history type.

**Result:** Existing history tests are useful for the current v2 state, but they do not prove whole-envelope undo/redo. Test 4 is NOT PASS for strategy C.

### 2.5 Merge

Inspected:
- apps/map-editor/editor/map-entity-merge.ts — blob 0e058182e7611f826d903d42c7b42dedcaa49f86
- apps/map-editor/editor/map-identity-persistence.ts — blob 1ff5a8c6c8797077fff2ad625b9a5c3b533ce744
- apps/map-editor/editor/map-merge-persistence-supabase.ts — blob f12f7b7defa53609fcbcc289cac4cdcfe271fd5b

Findings:
- Three-way merge returns a MapDocument and conflicts, not a combined document-plus-sidecars state.
- Identity save loads a document using parseMapDocument, merges documents, and serializes a resolved document snapshot.
- No sidecar-aware conflict granularity, opaque-payload equality rule, or post-merge cross-sidecar validation is present in these inspected adapters.

**Result:** Merge cannot guarantee preservation or referential integrity for unknown sidecars.

### 2.6 Game Save Slot and active Save/Load paths

Inspected:
- apps/map-editor/editor/game-save.ts — blob ccb69689bf43be69179d69b593ce1603650b888e
- apps/map-editor/components/vendrith-world-builder-app.tsx — blob 829c287f008a0de88132969b5aeb5063ef71add8

Findings:
- Game Save v1 contains World, Exterior, and optional terrain semantics. It has no generic sidecar registry or opaque payload carrier.
- The Game Save parser validates the known terrain-semantics sections; the serializer reconstructs the known shape rather than preserving arbitrary unknown sidecar data.
- The active component maintains MapDocument[] and a separate map of MapEditorState.
- The Save Slot path constructs its snapshot through serializeGameSaveSnapshot and submits document snapshots for the authoritative map/exterior save path.
- Load Latest explicitly clears the corresponding editor state and documents that the durable path is v1 unless storage returns a v2 envelope.
- The active save adapters are therefore not proven to round-trip an unknown sidecar.

**Result:** Test 5 fails as a preservation guarantee.

### 2.7 Server ingress and projection

Repository SQL was inspected on the default main branch, not the application feature branch and not against live Supabase:
- 20260912023000_map_editor_commit_merge_security_definer_v1.sql — blob fd4c28b5225589c5c97f4cdcf35cad01857a804a
- 20260912033000_map_editor_project_snapshot_to_map_cells_v1.sql — blob ed3c9e01c13eee9bd5d01fc2331b16d4cf1ccf14
- 20260915220000_map_editor_save_slot_rpc_v1.sql — blob 4e8b8f038d1c61b06bb80f205c9551abf79ed4c2
- 20260919133000_map_editor_identity_persistence_v1.sql — blob 82cd43e4f4852a727b91fb1326d8f8f5289e1922

Findings from those repository definitions:
- Merge commit checks authentication, map ownership, optimistic version, and that the snapshot is a JSON object; it stores the JSON snapshot and invokes reconciliation.
- Save Slot checks authentication/ownership/version linkage and JSON-object shape, then stores the supplied snapshot.
- Identity commit checks authentication/identity ownership/version and JSON-object shape, then stores the supplied snapshot.
- Reconciliation projects ground cells and updates runtime projections; it does not establish a sidecar registry or validate unknown-sidecar dependencies.

**Important distinction:** storing a JSON object can preserve fields that actually reach the RPC, but does not prove that the client parser, state adapter, merge, or serializer sends the complete payload. Server-side schema validation and live RPC definitions remain unverified.

**Result:** Test 6 is NOT PASS. Server-side sidecar validation is not established by the inspected SQL.

## 3. Six-scenario disposition

| # | Scenario | Result | Reason |
|---|---|---|---|
| 1 | Older app opens unknown optional sidecar | FAIL | v3 rejects unknown fields; v2 can accept then omit unknown members |
| 2 | Resize with unknown optional sidecar | NOT PROVEN | No opaque-sidecar transform/dependency contract |
| 3 | Transform with unknown optional sidecar | NOT PROVEN | No operation compatibility gate |
| 4 | Undo/redo after allowed operation | NOT PROVEN | History type does not contain opaque sidecars or full envelope revision |
| 5 | Save/reopen round-trip | FAIL | Current serializers/adapters emit known document/sidecar subsets |
| 6 | Server ingress validation | NOT PASS | SQL evidence validates JSON-object shape/ownership/version, not sidecar schemas or cross-sidecar invariants |

No runtime test was executed. These are source-inspection results, not test-run results.

## 4. What strategy C would require

Before C can be approved, a future implementation would need all of the following:

1. A lossless envelope parser that stores unknown optional sidecars as opaque payloads without normalization.
2. Explicit unknown-required handling that prevents edit adoption.
3. A sidecar registry with stable identity, schema version, required/optional status, owner scope, and declared dependencies.
4. An operation compatibility gate. Unknown operations default to blocked unless the application can prove the payload and its references remain valid.
5. A single immutable combined-state history boundary, including opaque sidecars and envelope revision.
6. Sidecar-aware resize/transform and three-way merge with post-operation validation.
7. Lossless serialization through Quick Save, Save Slot, Load Latest, recovery, and identity persistence.
8. Server ingress validation for known sidecars and explicit compatibility policy for unknown sidecars; legacy endpoints must not silently accept-and-drop data.
9. Regression fixtures proving opaque payload round-trip and proving that rejected operations leave the source envelope unchanged.

## 5. Final audit disposition

**Strategy C: RETAIN AS A CANDIDATE — NOT APPROVED.**  
**Option A: RETAIN AS A CANDIDATE — NOT SELECTED.**  
**Unknown-sidecar lifecycle: NOT SAFE / NOT PROVEN IN CURRENT APPLICATION SOURCE.**

The strongest concrete risk is v2's potential accept-then-drop behavior for unrecognized envelope members. The strongest systemic gap is that active editor state, history, merge, and persistence remain document/terrain-semantics oriented rather than whole-envelope oriented.

## 6. Scope and change-control record

- Read-only source inspection of feat/vendrith-ecc-v1 application TypeScript.
- SQL source inspection used repository main only; not reconciled against feature-branch SQL or live Non-Production.
- No application tests or browser tests were executed.
- No live database, Supabase environment, or deployment was accessed.
- No application source, runtime schema, or database object was changed.
- No commit, push, PR, merge, deploy, branch switch, reset, or integration was performed.
- Existing staging and asset QA files were left untouched; this report is a new staging artifact only.
