# Active Snapshot Read/Write Call-Site Audit

**Audit date:** 2026-11-26  
**Application repository:** `rakarakaa775/World-of-vendrith`  
**Inspected ref:** `feat/vendrith-ecc-v1`  
**Mode:** Read-only source inspection; no application changes, tests, database calls, commits, pushes, merges, or deployments.

## 1. Decision rule: one active owner per workflow

This audit applies the following design rule to future migration work:

1. Keep one canonical implementation and one active entry point for each user workflow (Quick Save, Save Slot, Load Latest, recovery).
2. Prefer extending the existing canonical function and its call chain when its responsibility is still correct.
3. Add a new helper only when it represents a genuinely separate boundary (for example, a shared envelope parser/serializer), and make existing workflow functions delegate to it.
4. Do not leave old and new implementations active in parallel. If a replacement is unavoidable, mark the old path transitional and route callers through one canonical facade.
5. Do not create a second Quick Save merely to support sidecars. Quick Save must remain one user action and one persistence path.

## 2. Call-site inventory

| Workflow / boundary | Active call path found | Current state carried | Audit disposition |
|---|---|---|---|
| Editor Save action | `EditorShell` Save button → `onSave(documentRef.current)` → app `save()` | `MapDocument` | Active; canonical normal-save path. Extend this path rather than creating another Save implementation. |
| Quick Save prop | App passes `onQuickSave` → same `save(document)` callback | `MapDocument` | No invocation of `onQuickSave` was found in the inspected `editor-shell.tsx`; currently appears to be an unused/legacy prop, not a second active workflow. Do not build a duplicate. Verify all other consumers before removing or repurposing it. |
| Normal World save | app `save()` → `ensureConnection()` → `saveWithConflictDetection()` or `bootstrap()` → merge persistence serializer → RPC | Document only | Active. Sidecar-aware state must be threaded through this existing path. |
| Identity save (Region/Playable) | app `save()` → `saveIdentityWithConflictDetection()` → `saveIdentityMapDocument()` → `serializeResolvedMapSnapshot()` | Document only | Active. Same canonical save intent, but a separate persistence adapter for identity RPC. It must adopt the same complete-state contract, not a parallel UI save action. |
| Save Slot | Save Slots panel → app `saveToSlot()` → `serializeGameSaveSnapshot()` + `saveGameSlotAtomically()` | World + optional Exterior documents; optional terrain-semantics metadata | Active and intentionally distinct from normal Save. Game Save is its own envelope and needs its own adapter/migration, but should reuse shared sidecar/envelope primitives where valid. |
| Load Latest for Region/Playable | app `loadLatest()` → `loadIdentityMapDocument()` | Document only | Active identity loader; currently parses a MapDocument rather than a combined snapshot. |
| Load Latest for World | app `loadLatest()` → direct `map_versions` read + `parseMapDocument()`; fallback `loadMapDocumentSnapshot()` | Document only | Active, with two read mechanisms (direct durable read and fallback) inside one workflow. Both must converge on one complete-state parser/adapter. |
| Load Slot | app `loadSlot()` → `loadGameSlotValidated()` → `parseGameSaveSlotSnapshot()` → editor state adoption | Game Save v1 / legacy map document | Active validated path. Do not add a competing legacy client/table-read path. |
| Runtime/durable fallback | `loadMapDocumentSnapshot()` → runtime snapshot parser → newest durable `map_versions` snapshot | Document only | Active shared fallback for World bootstrap/save conflict/Load Latest fallback and Save Slot baseline reads. It is a central migration seam. |
| Crash recovery utility | `createMapDocumentAutosaver()` → runtime snapshot save + local journal `recover/hasRecovery/clearRecovery` | Document only | Utility exists, but no use was found in the active app/editor call sites inspected. Treat as dormant/unwired until a full-repository call-site search proves otherwise. Do not build another recovery service beside it. |
| Snapshot v2/v3 helpers | `serializeMapDocumentV2/V3()`, `parseMapSnapshot()`, `parseMapEditorState()` | Document + terrain semantics; v3 additionally provenance | Opt-in helpers; active editor history and persistence paths still use document-centric adapters. No evidence found that Quick Save or Save Slot routes through these generic v2/v3 helpers. |

## 3. Source evidence

All files below were fetched from `feat/vendrith-ecc-v1`; SHA values identify the inspected blobs.

| File | Blob SHA | Relevant evidence |
|---|---|---|
| `apps/map-editor/components/vendrith-world-builder-app.tsx` | `829c287f008a0de88132969b5aeb5063ef71add8` | Imports document serializers, identity persistence, Game Save helpers, atomic Save Slot adapter; defines `save`, `saveToSlot`, `loadLatest`, `loadSlot`; passes both `onSave` and `onQuickSave` to the same `save()`. |
| `apps/map-editor/components/editor-shell.tsx` | `12c788fb2e2e8865ff5f56c4d8d871b9ef2382f8` | Owns editor history and current document ref; visible toolbar Save button invokes `onSave`; no `onQuickSave` invocation found in this file. |
| `apps/map-editor/editor/map-persistence.ts` | `996d8c5f0ad15625cb651f0b7e51af88bc76a0b2` | Runtime snapshot load with durable-version fallback; autosaver/recovery utility persists and journals MapDocument only. |
| `apps/map-editor/editor/map-conflict-save-controller.ts` | `eeda49356d8ef4da5a105078d770dc25af418cff` | Conflict save serializes/resolves a MapDocument and delegates to merge persistence. |
| `apps/map-editor/editor/map-identity-persistence.ts` | `1ff5a8c6c8797077fff2ad625b9a5c3b533ce744` | Identity load parses MapDocument; identity save serializes resolved MapDocument; three-way merge is document-only. |
| `apps/map-editor/editor/map-merge-persistence-supabase.ts` | `f12f7b7defa53609fcbcc289cac4cdcfe271fd5b` | Shared merge RPC adapter exposes document-only `serializeResolvedMapSnapshot()`. |
| `apps/map-editor/editor/game-save.ts` | `ccb69689bf43be69179d69b593ce1603650b888e` | Game Save v1 contains World, optional Exterior and optional terrainSemantics; parser handles current Game Save and legacy single-map slots. |
| `apps/map-editor/editor/game-save-slot-atomic-client.ts` | `4a6aee815ca91e0956beea22c719f3c17ef765b1` | Single-transaction Save Slot RPC adapter; source comment identifies it as the active Save Slot write adapter. |
| `apps/map-editor/editor/game-load-slot-validated-client.ts` | `e5aefe3cae03a5f9ebb5f1876b727ede94cded1c` | Validated Load Slot RPC adapter. |
| `apps/map-editor/editor/map-editor-state-v2.ts` | `cfef3455665b9a00bb276b464fe4999e62771aa7` | Editor-state adapter currently parses/serializes v2-oriented state; v3 provenance support is not shown as adopted by active editor history. |
| `apps/map-editor/editor/map-snapshot-v2.ts` | `1614d0d08ec890aba1d8840b7c59a205a4a0b9da` | Explicit v2/v3 serializers and parser exist, but they are not wired through the active save/load call paths identified above. |
| `apps/map-editor/editor/map-history-v2.ts` | `949eeeda47889f0801130567088f2769c8603a22` | History state contains document + terrain semantics only; comments say it remains separate from current v1 editor history pending deliberate adoption. |

## 4. What should be extended vs. where a new helper is justified

### Extend existing canonical workflow functions

- **Quick Save / Save:** retain one app-level `save()` path. If Quick Save is intended as a UI alias, it should call the same save function. First verify whether `onQuickSave` is intentionally dormant; do not create a new Quick Save handler.
- **World and identity saves:** retain their existing persistence-specific adapters, but pass a complete state object into them. The World merge RPC and identity RPC can remain distinct transport adapters while sharing a canonical state serializer/validator.
- **Load Latest:** retain one `loadLatest()` user workflow. Its direct durable read and fallback should return the same parsed complete-state type, rather than independently dropping sidecars.
- **Save Slot:** retain `saveToSlot()` and `saveGameSlotAtomically()` as the single atomic slot write path. Upgrade the Game Save envelope deliberately; do not add a second Save Slot writer.
- **Load Slot:** retain `loadSlot()` and the validated server loader. Upgrade its parser/adoption path rather than restoring a legacy fallback.

### New shared helpers that are justified

A new helper is justified only as a shared lower-level contract used by existing workflows, for example:

- one canonical `parseAuthoringSnapshot()` / `serializeAuthoringSnapshot()` pair (names illustrative, not approved API);
- one sidecar registry and compatibility validator;
- one complete-state clone/resize/transform operation contract;
- one complete-state history entry type that includes all known and opaque-preserved sidecars;
- one merge result that carries document, known sidecars, opaque optional sidecars, and conflicts.

These helpers must be called by the existing canonical workflow functions. They must not become parallel user-facing save/load paths.

## 5. Architecture implications for Option A vs Option B

Both options require the same call-site convergence. The main implementation cost is not just adding an envelope parser; it is carrying complete state across all lifecycle boundaries.

- **Option A (versioned combined envelope):** likely benefits from one shared envelope codec/sidecar registry used by normal Save, identity persistence, runtime/durable fallback, Save Slot, Load Latest and Load Slot. Game Save remains a separate outer envelope but can reuse inner complete-state serialization.
- **Option B (snapshot lineage v4):** can reuse the same existing workflow functions and adapters, but each reader/writer must explicitly migrate or emit v4. The v2/v3 opt-in helpers should not remain a second active authoring route after adoption.
- **Neither option removes the need to migrate history, merge, resize/transform, recovery, or server ingress.** Current helpers are document/known-sidecar oriented and are not yet one complete-state owner.

## 6. Risks and unresolved checks

1. `onQuickSave` is passed from the app but no use was found in `editor-shell.tsx`; its intended UI contract needs confirmation from full repository search before deletion or reuse.
2. The inspected active editor has a document-centric history and initializes state from `serializeMapDocument(initialDocument)`; sidecar state can be lost at editor adoption unless the full-state adapter is used.
3. Normal Save and identity Save persist MapDocument-only payloads today.
4. Load Latest's direct World durable read parses MapDocument directly; fallback also resolves to MapDocument.
5. Game Save v1 is a separate envelope and currently carries terrain semantics, not a general sidecar collection or opaque unknown-sidecar carrier.
6. Crash recovery is implemented as a utility but was not found wired into the inspected active app/editor components. Full repository search is still needed before declaring it unused.
7. The GitHub code-search tool searches the default branch, not this feature ref. This report therefore uses explicit feature-ref file fetches and inspected imports/call sites; it is not a repository-wide proof that no other caller exists.
8. No SQL/server ingress implementation was re-audited in this call-site pass. The earlier migration audit found no proven sidecar registry/cross-sidecar contract at that boundary.

## 7. Recommended next step (not an implementation approval)

Before selecting Option A or B, perform a bounded second pass over the feature branch for:
- every import/caller of `onQuickSave`, `createMapDocumentAutosaver`, `parseMapSnapshot`, `serializeMapDocumentV2/V3`;
- all editor entry/adoption points that create `MapEditorState`;
- history, merge, resize/transform and recovery call sites;
- SQL/RPC payload schemas for the existing normal-save, identity-save, runtime snapshot and Game Save paths.

Then produce one consolidated migration plan with one canonical owner per workflow. No code should be changed until the architecture option and migration contract are explicitly approved.
