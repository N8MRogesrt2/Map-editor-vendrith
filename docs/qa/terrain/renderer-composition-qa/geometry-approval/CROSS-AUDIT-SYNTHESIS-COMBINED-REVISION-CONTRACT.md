# Audit 6 — Cross-Audit Synthesis & Combined Revision Contract

**Date:** 2026-11-26  
**Repository:** `rakarakaa775/World-of-vendrith`  
**Reviewed ref:** `feat/vendrith-ecc-v1`  
**Workspace:** `/workspaces/Map-editor-vendrith`  
**Status:** Read-only synthesis; candidate contract only; no final architecture selection.

## 1. Purpose

Synthesize the evidence from Audits 1–5 into a minimum set of requirements for identifying, mutating, saving, restoring, merging, and recovering a complete editor state.

This document does not select a final revision architecture, define a production schema, approve a migration, or authorize implementation. The Hybrid Revision Model remains a candidate only.

## 2. Source audit set

| Audit | Report | Principal result |
|---|---|---|
| 1 | `REVISION-OWNERSHIP-AUDIT.md` | Durable authoritative revision exists for MapDocument per map identity; no sidecar or combined-state owner found |
| 2 | `REVISION-COMPATIBILITY-AUDIT.md` | Schema versions, map lineage, provenance source revisions, local generation, and slot content are distinct clocks |
| 3 | `TRANSACTION-LIFECYCLE-AUDIT.md` | Active history/save/runtime/recovery paths do not consistently carry every sidecar |
| 4 | `SIDECAR-ROUNDTRIP-COMPATIBILITY-AUDIT.md` | Absent/null/empty distinctions and unknown-field behavior are inconsistent; Game Save can normalize away unknown top-level fields |
| 5 | `ATOMICITY-CONCURRENCY-FAILURE-RECOVERY-AUDIT.md` | Current DB transactions protect included World/Exterior documents and slot writes, but not the full proposed editor state |

All five source audits were read-only. Their test-source inspections are not equivalent to executing those tests.

## 3. Evidence baseline — what exists today

### 3.1 Durable map revision

- The database has per-map authoritative lineage using `revision_epoch + revision_number`.
- World and editor-map identities use separate scopes.
- Existing merge/identity commit RPCs perform expected-version checks and serialize writes through row/counter locks.
- The existing payload and active callers remain MapDocument-centric.

### 3.2 Sidecars

- Terrain Semantics has schema versioning but no independent authoritative content revision.
- Hierarchy Provenance has source-lineage integer fields and a separate session-local `localGeneration`; neither is the sidecar's durable content revision.
- Provenance source revision integers do not include the source revision epoch.
- Cliff Topology Model A is a semantic design, not a persisted sidecar implementation or revision owner.

### 3.3 Lifecycle gaps

- Active EditorShell history includes MapDocument + Terrain Semantics, not Provenance.
- Runtime Snapshot and Crash Recovery Journal are MapDocument-only.
- Game Save v1 includes World, optional Exterior, and optional paired Terrain Semantics, but not Provenance or Cliff Topology.
- Merge commits MapDocument; a full sidecar-aware merge transaction is not established.
- Save Slot can change while World/Exterior document revisions are reused; the slot has no separate monotonic content revision in the inspected contract.
- Projection reconciliation can fail after durable document commit; this is a separate derived-state consistency boundary.

### 3.4 Representation and round-trip risks

- Explicit initialized-empty sidecars must not be collapsed into absent or null.
- Some legacy snapshot adapters synthesize legacy empty/null state; this is not equivalent to a newly initialized empty sidecar.
- Game Save parser accepts unknown top-level properties but returns a normalized object containing only known properties. A future sidecar field can therefore be dropped on parse/serialize round-trip.
- Runtime/journal formats do not carry sidecar states at all.

## 4. Minimum conceptual vocabulary

The following terms must remain separate in any future contract.

| Term | Meaning | Must not be confused with |
|---|---|---|
| Schema version | How one payload type is interpreted | Content revision |
| Content identity | Identifies the exact immutable sidecar/document content | Map revision counter unless explicitly defined that way |
| Map lineage | Durable identity for one map: scope + map ID + epoch + revision number | Slot identity or another map's lineage |
| Combined editor-state revision | Identifies one complete consistent state for one editor map | A schema version, local generation, or one sidecar's revision |
| Source lineage | Identifies the exact source map revision used by a provenance record | Provenance ledger's own revision |
| Local generation | Session-local history sequencing | Durable server revision |
| Slot content revision/identity | Identifies one exact Game Save envelope for a slot | World/Exterior map revision pair |
| Projection status | Outcome of derived projection work | Durable commit success/failure |

## 5. Candidate combined-state contract — requirements, not implementation

### C1 — Explicit ownership and scope

A combined-state identity must have one clearly defined authoritative owner and a documented scope.

- At minimum, World and each editor map identity must remain independently addressable.
- A World combined revision must not implicitly stand in for a Playable/Exterior combined revision.
- A Game Save Slot that aggregates World and Exterior must identify both map lineages and its own exact envelope content.
- Revision identity must include the epoch wherever a durable map revision number is referenced.

**Open design question:** whether the existing per-map counter can be extended to own combined state or whether a distinct state-revision owner is required. Audit evidence does not settle this.

### C2 — Complete state manifest

The candidate state envelope must enumerate every state-bearing component it claims to revision.

At minimum, the manifest must be able to describe:
- Map identity and map type/scope.
- MapDocument schema version and exact document content identity.
- Terrain Semantics state and exact content identity when present.
- Hierarchy Provenance state and exact content identity when present.
- Cliff Topology state and exact content identity once implemented.
- Schema/version metadata for each sidecar independently.
- Explicit extension/unknown-sidecar representation or a strict rejection rule.

The manifest must not silently omit a component that was part of the accepted editor state.

### C3 — Preserve state distinctions

For every optional sidecar, the contract must distinguish the states that its owning format supports:

1. Absent: no sidecar envelope supplied by this payload/version.
2. Explicit null/legacy: sidecar intentionally uninitialized or explicitly unavailable.
3. Initialized empty: valid sidecar envelope exists, with zero entries/cells.
4. Populated: valid sidecar envelope with content.
5. Unsupported schema: present but cannot be safely interpreted by this consumer.
6. Unknown extension: present content not understood by this version.

These are not interchangeable. A parser must either preserve an unknown state opaquely or reject it explicitly. It must not accept it and then silently discard it during normalization.

### C4 — Change detection and revision advancement

A combined-state revision must identify the entire accepted state, not only MapDocument.

- If any included component changes, the complete state identity must change.
- If only a sidecar changes while MapDocument is byte-for-byte/content-equivalent, the combined state must still be distinguishable from its predecessor.
- If a component is unchanged and immutable content reuse is supported, the new manifest must still reference the exact same content identity and schema version.
- No-op saves may reuse a combined revision only if the complete manifest/content is proven identical under the future contract.
- Timestamps and `localGeneration` must not substitute for a durable revision.

The exact equality/canonicalization mechanism (content digest, immutable record ID, or another approach) remains undecided.

### C5 — Provenance source lineage

When Hierarchy Provenance binds to an authoritative source revision, it must identify the complete source lineage:
- source map identity;
- source revision epoch;
- source revision number.

The provenance sidecar's own content identity must remain distinct from the source lineage recorded inside its entries. `localGeneration` remains session-local.

### C6 — Atomic mutation boundary

Every operation that claims to commit a complete editor state must validate and commit the manifest and all included component content atomically.

The expected baseline must represent the complete state, not just the MapDocument version. A concurrent mutation to any included sidecar must make an older complete-state baseline stale.

The transaction boundary must include:
- expected combined-state baseline validation;
- all changed sidecar/document writes or immutable content references;
- the new complete manifest/revision;
- history/version references;
- slot envelope updates where applicable.

Existing World/Exterior map locks and revision counters are useful existing mechanisms, but the current document-only contract does not prove full-state atomicity.

### C7 — Undo/Redo and branching history

Undo/Redo must restore the exact complete state manifest, not reconstruct state from whichever sidecars happen to be active in the current session.

- Each history entry must preserve component presence/null/empty/populated states.
- Undo/Redo must move to a complete prior state identity.
- Branching after Undo must not accidentally reuse a later state's identity.
- History must not silently drop unsupported sidecars.
- Session-local history generation can order local actions, but cannot replace durable state identity.

### C8 — Merge semantics

Merge must declare which components it understands and how it resolves each one.

- A document-only merge must not claim to merge or commit the complete editor state.
- Sidecar merge conflicts must be surfaced explicitly; no silent last-writer-wins behavior is implied.
- The merge commit must compare the complete expected baseline and commit the merged complete state atomically.
- Unknown sidecars must be preserved opaquely or cause a fail-closed conflict/rejection.

### C9 — Save Slot aggregation

A Game Save Slot must have an independent identity for its exact envelope content.

Its manifest must retain:
- World map identity + epoch + combined revision reference;
- optional Exterior identity + epoch + combined revision reference;
- exact sidecar state for each included map;
- exact slot envelope identity/revision.

A slot change must be distinguishable even when World and Exterior map states are unchanged and their map revision references are reused. `updated_at` is metadata, not a revision.

### C10 — Runtime snapshot and recovery tiers

Each recovery format must state exactly what it can recover.

Two valid conceptual tiers are possible, pending design decision:
- Document-only cache/journal: explicitly identified as partial recovery and never represented as complete editor-state recovery.
- Complete-state recovery: stores or references the full manifest and every sidecar content identity required to reconstruct the state.

A mixed or ambiguous format must not claim complete recovery when it only has MapDocument. Stale-cache protection remains necessary but does not solve missing-sidecar coverage.

### C11 — Projection and derived data

Durable state commit and projection reconciliation must remain separately observable.

- A committed state with failed projection must be reported as committed-but-projection-pending/failed, not as fully synchronized.
- Projection failure must not roll back a valid durable commit unless a future contract explicitly makes projection part of the transaction.
- Recovery/reconciliation must be idempotent and keyed to the exact committed state lineage so an old projection cannot overwrite a newer one.

This is a requirement for a future design review; the current audit does not verify a complete repair workflow.

### C12 — Fail-closed compatibility and forward evolution

Every consumer must declare the versions/state components it supports.

- Unsupported required sidecar schema must reject restore/merge/save rather than normalize it away.
- Unknown optional extensions must follow one documented preserve-or-reject policy.
- Any schema evolution that changes state interpretation must define how content identity and combined revision compatibility are maintained.
- Legacy conversion must be explicit and recorded as a compatibility conversion, not confused with an originally initialized empty sidecar.

## 6. Operation coverage matrix required before implementation

| Operation | Complete manifest required | Expected full-state baseline | Atomic state commit required | Exact state recoverable |
|---|---:|---:|---:|---:|
| Editor accepted mutation | Yes | Yes | Yes at durable commit boundary | Yes |
| Undo / Redo | Yes | Yes for persisted branch operations | Yes when persisted | Yes |
| Normal Save / Quick Save | Yes | Yes | Yes | Yes |
| World + Exterior Game Save | Yes, per map plus slot envelope | Yes, both map baselines and slot baseline | Yes | Yes |
| Merge | Yes for all supported components | Yes | Yes | Yes |
| Runtime Snapshot | If labelled complete; otherwise explicit partial tier | Required for complete tier | Required for complete tier | Must match declared tier |
| Crash Recovery Journal | If labelled complete; otherwise explicit partial tier | Required for complete tier | Required for complete tier | Must match declared tier |
| Projection reconciliation | References committed manifest | Exact committed revision | Separate derived transaction or explicit integrated design | Must not misrepresent projection freshness |

## 7. Candidate model alternatives still open

The audit evidence supports requirements, but does not choose between these architecture families:

### Option A — Extend per-map authoritative revision ownership
The existing per-map epoch/counter becomes the revision owner for the complete map state, but only after all sidecar changes, full manifest storage, and every mutation path are brought under the same atomic boundary.

Risk to resolve: current callers and history are document-centric; retrofitting semantics must not falsely advance or reuse old document-only revisions as if they were full-state revisions.

### Option B — Separate combined-state revision owner
A new per-map combined-state lineage identifies the full manifest while existing MapDocument revision lineage remains separately available.

Risk to resolve: dual revision owners introduce synchronization, stale-baseline, and migration complexity. The contract must define which is authoritative for each operation.

### Option C — Manifest/content identity with per-map lineage references
A canonical manifest identity references immutable component content and the existing per-map source/document lineages.

Risk to resolve: a content identity alone does not provide concurrency sequencing unless an authoritative owner allocates/compares it atomically. It must also preserve map scope and slot lineage.

No option is selected. These are comparison categories for a later focused audit, not approved designs.

## 8. Unresolved decision register

| ID | Decision still required | Why evidence is insufficient |
|---|---|---|
| D6-01 | Reuse existing per-map revision counter or create separate combined owner | Current counter protects MapDocument, not all sidecars |
| D6-02 | Canonical content identity mechanism | No sidecar content identity currently established |
| D6-03 | Exact manifest encoding and canonicalization | Unknown-field handling differs across current codecs |
| D6-04 | Slot revision owner and baseline protocol | Slot envelope changes independently of map revision pair |
| D6-05 | Legacy absent/null conversion policy | Current adapters synthesize different legacy states |
| D6-06 | Unknown sidecar preservation vs fail-closed rejection | Current parser policies are inconsistent |
| D6-07 | Full-state Undo/Redo owner and branch semantics | Active history excludes Provenance |
| D6-08 | Full-state merge conflict semantics | Current merge commit is document-centric |
| D6-09 | Runtime/journal complete vs partial recovery tier | Current runtime/journal are document-only |
| D6-10 | Projection repair/idempotency contract | Projection failure is separated from durable commit |
| D6-11 | Provenance source epoch schema evolution | Current source revision fields contain integer only |
| D6-12 | Cliff Topology state lifecycle and schema | Model A is semantic design, not persisted sidecar |

## 9. Synthesis conclusion

The five audits establish a clear minimum requirement: a future combined revision must identify a complete, explicit, recoverable state and must be allocated/compared atomically across every mutation path that claims to save that state.

The current implementation does not meet that complete-state contract. It has credible database concurrency and rollback mechanisms for its current MapDocument-based World/Exterior Save Slot transaction, but those mechanisms do not automatically cover Provenance, Cliff Topology, document-only runtime recovery, active history, or independent Save Slot envelope changes.

**Disposition:** Audit 6 synthesis complete as a candidate requirements document. Hybrid Revision Model remains under consideration. No Option A/B/C is selected. No final architecture decision, schema contract, migration plan, or implementation authorization is created by this report.

## 10. Verification and change boundary

- Five prior audit reports were read from the existing staging directory.
- No tests, builds, SQL scripts, database operations, or runtime checks were executed.
- No source code, migration, RPC, database, branch, commit, push, PR, merge, deployment, or integration was changed.
- Only this new staging report is written by this task.
- Existing staging files and untracked assets are preserved.


