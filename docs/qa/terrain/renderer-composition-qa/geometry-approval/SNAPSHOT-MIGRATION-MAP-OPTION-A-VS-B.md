# Snapshot Migration Map — Option A vs Option B (v1 → v2 → v3)

**Date:** 2026-11-26  
**Status:** Evidence-based migration design — NO OPTION SELECTED  
**Repository source:** `rakarakaa775/World-of-vendrith`, branch `feat/vendrith-ecc-v1`  
**Method:** Read-only GitHub source inspection plus staging documentation. No application code or database changes.

## 1. Source facts established

| Generation | Actual schema | Actual payload | Important behavior |
|---|---|---|---|
| v1 | `vandrith.map-document`, version 1 | `document` (MapDocument v1) | No terrain semantics. Parser returns legacy/uninitialized state and an empty legacy provenance placeholder. |
| v2 | `vandrith.map-document-v2`, version 2 | `document` + `terrainSemantics` v1 | Terrain semantics is validated. Provenance field is explicitly rejected. |
| v3 | `vandrith.map-document-v3`, version 3 | `document` + `terrainSemantics` v1 + `hierarchyProvenance` v1 | Provenance is validated against map identity, layers, cells, and objects. Unknown top-level keys are rejected. |

Relevant source evidence:
- `map-serialization.ts` — blob `a0af361a26788293cdb8d072dc99dfd122c4f918`; MapDocument's own schema/version is 1.
- `map-snapshot-v2.ts` — blob `1614d0d08ec890aba1d8840b7c59a205a4a0b9da`; snapshot v2/v3 definitions, parser and serializers.
- `terrain-semantics.ts` — blob `a02f298efae2117fae896de38b2d13057a4ec03b`; terrain semantics schema/version 1 and bounds-aware validation.
- `hierarchy-provenance-sidecar.ts` — blob `59dcd0fd0d6501cffd6cd1e0c9b8862015b593ea`; provenance schema/version 1 and referential validation.
- `map-editor-state-v2.ts` — blob `cfef3455665b9a00bb276b464fe4999e62771aa7`; v3 parse is refused by the current editor-state adapters to avoid discarding provenance.
- `game-save.ts` — blob `ccb69689bf43be69179d69b593ce1603650b888e`; independent Game Save v1 shape carries World/Exterior and optional terrain semantics, not generic provenance.

## 2. Critical semantic rules during migration

1. **Never fabricate terrain semantics.** A v1 document migrates as legacy/uninitialized unless an explicit, separately approved initialization operation supplies a valid terrain semantics section.
2. **Never infer provenance ownership.** When v1/v2 has no provenance ledger, the compatibility placeholder has no entries. The provenance resolver treats omitted units as `unknown/protected`, not manual or projected.
3. **Validate ownership references against the exact document.** Provenance cells reference extant layer IDs and in-bounds coordinates; object references must resolve to an object or a valid tombstone.
4. **Do not silently downgrade.** A consumer that cannot preserve all sidecars must reject edit adoption or remain read-only. It must not serialize only the document or known subset.
5. **Separate schema version from data revision.** A schema migration does not mean an edit occurred. A revision token should only advance according to the agreed persistence/concurrency contract.
6. **Keep Game Save envelope migration distinct.** The current Game Save v1 is a separate World/Exterior wrapper. It is not interchangeable with Map Snapshot v1/v2/v3.

## 3. Canonical source-to-target mapping

### Legacy source v1 → canonical combined state

Input:
- MapDocument schema/version 1.
- No terrain semantics.
- No hierarchy provenance payload.

Canonical in-memory result:
- Document: validated MapDocument v1.
- Terrain semantics: `absent/uninitialized` (not an empty section unless the contract explicitly defines empty as semantically initialized).
- Hierarchy provenance: compatibility state `unknown`; if represented as the existing sparse empty v1 ledger, all omitted units continue to resolve as unknown/protected.
- Cliff topology: absent.

Important: do not convert absent terrain semantics to an empty list if that would change the distinction between "not initialized" and "initialized but contains no records".

### Snapshot v2 → canonical combined state

Input:
- MapDocument v1.
- Terrain semantics schema/version 1.
- No hierarchy provenance; v2 rejects that field.

Canonical in-memory result:
- Document: validated MapDocument v1.
- Terrain semantics: validated existing v1 section, preserved exactly in meaning.
- Hierarchy provenance: unknown/protected compatibility state; no ownership claims synthesized.
- Cliff topology: absent.

### Snapshot v3 → canonical combined state

Input:
- MapDocument v1.
- Terrain semantics schema/version 1.
- Hierarchy provenance schema/version 1.

Canonical in-memory result:
- All three validated components preserved.
- Provenance validated against the exact owning document.
- Cliff topology: absent until a separately versioned, approved sidecar is present.

### Future cliff topology addition

Do not retrofit topology data into the provenance ledger or terrain semantics. It is a separate sidecar with its own schema/version, identity, owner scope, dependencies, and validation against the relevant geometry/document state. Its required/optional classification and cross-sidecar invariants must be explicit before adoption.

## 4. Option A migration path — Versioned Combined Envelope

Proposed target shape (illustrative contract, not existing code):

`CombinedEnvelope(schema, envelopeVersion, revision, document, sidecars[])`

The envelope version and revision are distinct:
- `envelopeVersion`: shape/contract version.
- `revision`: state/persistence revision under the concurrency contract.
- Each sidecar carries its own stable ID, schema, schema version, required/optional status, owner scope, dependencies, and payload.

| Source | A target operation | Data preservation rule | Compatibility disposition |
|---|---|---|---|
| Map Snapshot v1 | Wrap validated document; mark terrain absent; create no fabricated sidecars | Preserve document; represent absence explicitly | Editable only under legacy capability rules; provenance-dependent operations blocked |
| Map Snapshot v2 | Wrap document + validated terrain semantics | Preserve terrain payload; provenance remains unknown/absent | Operations requiring provenance blocked |
| Map Snapshot v3 | Wrap document + terrain + validated provenance | Preserve all known payloads and sidecar versions | Normal operation only where all required sidecars and dependencies validate |
| Future snapshot with cliff topology | Wrap cliff topology as an independent registered sidecar | Preserve topology bytes/JSON and declared schema version | If topology is unknown to reader, opaque preservation plus operation restrictions; required unknown topology blocks edit adoption |

A proposed A migration pipeline:
1. Detect source format without mutating it.
2. Parse/validate the source generation with its generation-specific parser.
3. Construct a canonical envelope without inventing missing semantic information.
4. Validate all known sidecars against the document and against declared cross-sidecar dependencies.
5. Retain unknown optional sidecars as opaque payloads, including their exact identity/version and payload.
6. Block edit adoption when a required sidecar is unknown or a known sidecar fails validation.
7. Serialize the complete envelope on every supported persistence path.

A must not simply take the existing v3 parser output and call it an envelope: current editor-state adapters explicitly reject v3, and the active state/history/persistence boundaries do not yet own all sidecars.

## 5. Option B migration path — Snapshot Lineage

Proposed next generation: snapshot v4. This is a design target, not an existing implementation.

| Source | B target operation | Data preservation rule | Compatibility disposition |
|---|---|---|---|
| Map Snapshot v1 | Deterministic v1 → v4 upgrade | Preserve document; mark terrain/provenance/topology absent or unknown | No fabricated semantics; gate operations requiring absent capabilities |
| Map Snapshot v2 | Deterministic v2 → v4 upgrade | Preserve document + terrain v1; provenance/topology absent or unknown | Provenance/topology-dependent operations blocked |
| Map Snapshot v3 | Deterministic v3 → v4 upgrade | Preserve document + terrain v1 + provenance v1; topology absent | Validate provenance against document before upgrade |
| Future v4+ | Parse current generation and migrate through explicit lineage | Preserve every recognized sidecar; reject unsupported required capabilities | Older writer cannot re-save a newer snapshot lossily |

B needs explicit migration functions:
- `migrateV1ToV4`
- `migrateV2ToV4`
- `migrateV3ToV4`

Direct migrations to the current target are preferable to repeatedly chaining v1→v2→v3→v4 if every step is not semantically lossless. If chained migrations are used, every intermediate transformation must be deterministic, tested, and preserve absence/unknown distinctions.

B's main compatibility hazard: the existing v1/v2/v3 parsers are not uniformly strict about unknown envelope keys. v3 has an allowlist; v2 explicitly rejects provenance but does not reject every other unknown key; v1 delegates to the MapDocument parser path. A v4 migration must close this ambiguity and must never allow an old reader/writer to accept a newer snapshot and silently omit fields.

## 6. Side-by-side migration and compatibility matrix

| Concern | Option A | Option B |
|---|---|---|
| v1 document only | Wrap into envelope; missing sidecars explicit | Migrate to v4; missing sidecars explicit |
| v2 terrain sidecar | Register/preserve terrain v1 | Carry terrain v1 in v4 |
| v3 provenance sidecar | Register/preserve provenance v1 | Carry provenance v1 in v4 |
| Add cliff topology | Add independently versioned sidecar | Advance snapshot lineage (e.g. v5) or define carefully governed extension policy |
| Change terrain schema only | Advance terrain sidecar version; envelope may remain same | Likely new snapshot generation or explicit migration policy |
| Unknown optional sidecar | Opaque preserve; block unsafe operations | Opaque preserve whole snapshot/sidecar; block unsafe operations |
| Unknown required sidecar | Reject edit adoption | Reject edit adoption |
| Old writer sees newer state | Must be prevented from partial re-save | Must be prevented from partial re-save |
| Rollback after migration | Retain original source bytes and migration provenance; do not downgrade edited state blindly | Same; old snapshot writer cannot safely serialize newer generation |
| Long-term migration branch count | Lower top-level version churn, more registry semantics | More snapshot-generation compatibility branches |

## 7. Persistence-path implications common to both

The source audit found the following current boundaries are not yet whole-state safe:
- Editor state/adoption: v3 explicitly refused by the current adapter.
- History: entries contain document + terrain semantics only.
- Merge/identity persistence: document-centric parse/merge/serialize path.
- Game Save v1: World/Exterior plus optional terrain semantics; no generic provenance/topology carrier.
- Server SQL inspected previously was repository `main`, not the feature branch or live environment. It checked JSON-object shape and ownership/version conditions in the inspected definitions, but did not establish sidecar registry validation.

Therefore, for either option, a migration is incomplete until the complete state reaches and returns from:
- local open/adoption;
- edit operations and resize/transform;
- undo/redo and recovery;
- merge/conflict resolution;
- Quick Save and Save Slot;
- Load Latest and identity persistence;
- server ingress, durable storage, and reload.

Do not treat a JSONB column's ability to store arbitrary JSON as proof that the client round-trips it.

## 8. Rollback and downgrade policy

A safe policy for either option:
- Keep original source snapshot bytes immutable as the migration input/audit record.
- Store migration provenance separately: source schema/version, target schema/version, migration function ID, and validation result.
- Never downgrade a state after edits if the older format cannot represent every sidecar.
- On unsupported required sidecar: reject edit adoption; offer export/read-only inspection only if supported.
- On unknown optional sidecar: preserve opaquely and block any operation whose dependency safety cannot be proven.
- A failed migration must leave the original snapshot unchanged.
- A rejected operation must leave the entire combined state unchanged (not only the document).

## 9. Comparative conclusion — no selection

**Option A:** cleaner independent sidecar evolution after a higher initial envelope/registry cost. Its migration is a wrapper conversion from v1/v2/v3 into one canonical envelope, but the state owner and opaque preservation machinery are substantial new foundations.

**Option B:** cheaper initial fit with the existing snapshot version model. Its migration path is easier to explain as v1/v2/v3 → v4, but it risks increasing top-level version churn and compatibility branches as sidecars evolve independently.

**Shared blocker:** neither option can be approved until the combined-state lifecycle is atomic and the old-reader/old-writer lossy re-save path is closed.

No architecture option is selected by this report. Strategy C remains a candidate, not approved.

## 10. Next evidence gates

1. Trace all actual read/write call sites for snapshot parsing/serialization, Game Save, Quick Save, Save Slot, Load Latest, recovery, and identity persistence on the feature branch.
2. Confirm whether any active path writes v2/v3 snapshots or whether these are opt-in/transitional adapters.
3. Inspect the feature-branch SQL migrations for snapshot ingress and reload; do not infer live database behavior.
4. Define exact canonical state types and absent-vs-empty semantics before implementation.
5. Create migration fixtures for v1, v2, v3, malformed sidecars, unknown optional sidecars, unknown required sidecars, and lossy old-writer attempts.
6. Only after the above, estimate code changes by file/call-site and decide A versus B.

## 11. Change-control

- Read-only inspection of application source on `feat/vendrith-ecc-v1`.
- No application source changes, tests, build, browser QA, SQL execution, or live database access.
- No commit, push, PR, merge, deploy, branch switch, reset, or integration.
- This report is staging documentation only.
