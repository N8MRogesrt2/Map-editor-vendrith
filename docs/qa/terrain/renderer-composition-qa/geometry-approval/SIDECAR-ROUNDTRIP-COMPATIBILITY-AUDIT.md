# Sidecar State Representation & Round-trip Compatibility Audit

- Audit: 4 — Sidecar State Representation & Round-trip Compatibility
- Reviewed source ref: `feat/vendrith-ecc-v1`
- Method: read-only inspection of source codecs, validators, state adapters, and recovery serializers
- Status: evidence review complete; Hybrid Revision Model remains a candidate only
- No tests, builds, runtime operations, database calls, or code changes performed

## Executive conclusion

The codebase distinguishes several important sidecar states, but that distinction is not preserved consistently across all persistence envelopes.

The v1/v2/v3 map snapshot codec has explicit legacy and initialized forms. In particular, legacy v1 yields Terrain Semantics `null`, while v2 requires a valid Terrain Semantics object and permits an initialized empty `cells: []`. V3 requires both Terrain Semantics and Hierarchy Provenance and rejects unknown envelope fields.

However:
- Game Save v1 has an optional Terrain Semantics envelope. Absence means no editor-state restoration metadata; if present, it requires both World and Exterior keys, each nullable. A non-null empty `cells: []` is valid and distinct from null.
- Game Save v1 does not include Hierarchy Provenance in its type or serializer. Its parsers do not reject arbitrary unknown top-level fields. An added `hierarchyProvenance` or other future top-level sidecar can therefore be ignored and dropped by parse/serialize round-trip.
- Runtime Snapshot and Crash Recovery Journal parse/serialize MapDocument only; they do not represent sidecars.
- Hierarchy Provenance's own parser is strict and rejects unknown fields at envelope, entry, unit, source, and tombstone levels. Sparse absence of a record is intentionally resolved as ownership `unknown`, not as manual/projected ownership.
- Terrain Semantics parser rejects unknown fields inside each cell, but does not explicitly reject unknown keys at the Terrain Semantics section root. It reconstructs a normalized object containing only schema, version, and cells, so unknown root properties are dropped.
- MapDocument parser spreads the document and nested layer/template/group records, retaining unknown properties in those objects, subject to the parser's normalization and validation.

The key compatibility risk is therefore not simply “unknown fields are always dropped” or “unknown fields are always preserved.” Behavior differs by layer and envelope. A future combined-state manifest must make these policies explicit and consistent.

## 1. Terrain Semantics: absent, null, empty, populated

### Evidence

- `apps/map-editor/editor/map-editor-state-v2.ts`, lines 11–13 and 61–76:
  - Legacy editor state is represented by `terrainSemantics: null`.
  - Initialized state carries a `TerrainSemanticsSection`.
  - Parsing v1 yields legacy/null; parsing v2 yields initialized state.
- `apps/map-editor/editor/terrain-semantics.ts`, lines 26–59:
  - A section must be an object with the exact schema and version.
  - `cells` must be an array; an empty array is accepted.
  - Duplicate coordinates, out-of-bounds cells, invalid values, and unknown cell fields are rejected.
  - The parser returns a normalized object containing schema, version, and cells.
- `apps/map-editor/editor/map-snapshot-v2.ts`, lines 79–92 and 95–114:
  - V2 serialization always writes Terrain Semantics.
  - V3 serialization also always writes Terrain Semantics and Provenance.

### Finding

The following states are semantically different:

| Representation | Meaning | Accepted where |
|---|---|---|
| Terrain Semantics field absent in v1 snapshot | Legacy/uninitialized | v1 |
| `terrainSemantics: null` in editor state | Legacy/uninitialized | In-memory state |
| Valid section with `cells: []` | Initialized, currently no explicit semantic records | v2/v3 |
| Valid section with records | Initialized and populated | v2/v3 |
| Missing Terrain Semantics in v2/v3 envelope | Invalid/incomplete | Rejected |

The v2/v3 parser does not fabricate an initialized empty section for a missing required field; validation fails. That is a useful fail-closed property.

## 2. Hierarchy Provenance: absent, empty, sparse, populated

### Evidence

- `apps/map-editor/editor/map-snapshot-v2.ts`, lines 35–57 and 117–172:
  - V1 and v2 map snapshots are mapped to an explicit empty legacy Provenance sidecar.
  - V3 requires the Provenance field and parses it.
  - A v2 or v1 envelope containing a Provenance field is rejected rather than silently downgraded.
- `apps/map-editor/editor/hierarchy-provenance-sidecar.ts`, lines 105–180:
  - The sidecar requires exact schema/version/mapId and an entries array.
  - Unknown sidecar keys and unknown nested entry/unit/source/tombstone keys are rejected.
  - An empty entries array is valid.
  - Sparse missing records are not synthesized in storage.
- Same file, lines 185–193:
  - Resolving a unit with no stored record returns an in-memory default with ownership `unknown`, null source, null last-applied revision, and null tombstone.

### Finding

An absent Provenance field in a legacy v1/v2 snapshot is converted to an explicit empty v1 sidecar for compatibility. In v3, the field is mandatory. An empty entries array is a valid explicit sidecar. Sparse omission of an individual unit is interpreted as unknown/protected when resolved.

These states are related but not identical:
- Legacy envelope without Provenance is a compatibility path.
- Explicit empty Provenance is a persisted sidecar with no explicit entries.
- Sparse Provenance is a persisted sidecar where omitted units resolve to unknown.
- A missing v3 Provenance field is invalid.

The parser does not preserve arbitrary unknown Provenance fields; it rejects them. This avoids silently accepting a future Provenance extension under the current v1 schema.

## 3. Map snapshot envelope: strict version boundary

### Evidence

- `apps/map-editor/editor/map-snapshot-v2.ts`, lines 122–173:
  - V3 checks the exact version and rejects unknown envelope keys.
  - V3 requires valid document, Terrain Semantics, and Provenance.
  - V2 checks exact version and rejects a Provenance property.
  - V1 also rejects a Provenance property before parsing the legacy document.
- `apps/map-editor/editor/map-editor-state-v2.ts`, lines 15–22 and 65–76:
  - The non-Provenance-aware editor adapter rejects v3 explicitly to prevent dropping Provenance.

### Finding

The map snapshot codec has a deliberate fail-closed boundary. It does not silently downgrade v3 data into a v1/v2 adapter. This is the strongest compatibility behavior found in the reviewed lifecycle.

## 4. Game Save v1: optional envelope and unknown-field gap

### Evidence

- `apps/map-editor/editor/game-save.ts`, lines 6–32:
  - Game Save v1 type includes World, nullable Exterior, and optional Terrain Semantics pair.
  - The serializer emits Terrain Semantics only if World or Exterior has initialized semantics.
  - When emitted, both World and Exterior keys are written; the other side can be explicit null.
  - Provenance is not part of the type or serializer.
- Same file, lines 58–119:
  - Slot parser validates schema/version and requires World and Exterior.
  - It checks Terrain Semantics keys and validates nullable sections.
  - It does not enforce an allow-list of top-level Game Save keys.
- Same file, lines 128–158:
  - `parseGameSaveSnapshot` similarly validates required fields and Terrain Semantics but does not reject arbitrary unknown top-level keys.
  - It reconstructs a normalized Game Save object from recognized fields only.
- Same file, lines 160 onward:
  - The normalized parser return contains schema, version, World, Exterior, and optional Terrain Semantics only.

### Finding

Game Save v1 accepts unknown top-level properties but does not carry them forward into its normalized parsed result. A future sidecar property such as `hierarchyProvenance` could therefore be silently ignored by this parser and disappear if the normalized result is subsequently serialized.

This is a concrete round-trip compatibility risk. It does not prove that current production slot data contains such a field or has already lost data.

### Terrain Semantics states in Game Save

| Game Save representation | Interpretation |
|---|---|
| `terrainSemantics` absent | No sidecar restoration envelope supplied |
| Envelope present, `world: null` | World state explicitly legacy/uninitialized |
| Envelope present, `world: { cells: [] }` | World state initialized with empty semantics |
| Envelope present, `exterior: null` | Exterior semantics explicitly legacy/uninitialized |
| Envelope present, non-null Exterior semantics with no Exterior map | Rejected |
| Envelope present but missing World or Exterior key | Rejected |

Note: when the envelope is absent, the slot parser returns no `worldState` / `exteriorState` metadata. This is not identical to an envelope that explicitly sets both sides to null.

## 5. Runtime Snapshot and Crash Recovery Journal

### Evidence

- `apps/map-editor/editor/map-persistence.ts`, lines 50–64 and 72–80:
  - Runtime snapshot parsing returns MapDocument.
  - Runtime save serializes MapDocument only.
- Same file, lines 164–183:
  - Autosaver pending state contains a document and version ID.
  - Journal writes and recovery reads are document-only.
- `apps/map-editor/editor/map-crash-recovery.ts`, lines 1–45:
  - Journal entry contains mapId, savedAt, and a serialized MapDocument.
  - Recovery verifies the requested map identity and parses the embedded document.

### Finding

Runtime Snapshot and Crash Recovery Journal do not model sidecar absent/null/empty states. They simply do not carry Terrain Semantics or Hierarchy Provenance. Recovery through these paths cannot claim complete editor-state restoration.

## 6. MapDocument unknown-field behavior

### Evidence

- `apps/map-editor/editor/map-serialization.ts`, lines 160–177 and 180–225:
  - Parser constructs normalized document using object spread from raw document.
  - Layer templates and groups are also copied using object spread.
  - Normalized layers spread original layer properties before normalizing opacity/groupId.
  - The final document spreads normalizedDocument before overriding normalized canonical fields.

### Finding

Unlike Terrain Semantics and Provenance parsers, MapDocument parser does not use a strict allow-list for all document/layer/group/template keys. Unknown properties may be retained by object spread through parsing and serialization. This is a preservation behavior, not a versioned compatibility guarantee: unknown fields are not necessarily semantically validated or understood by current code.

## 7. Round-trip matrix

| State / field | Parse behavior | Serialize / round-trip behavior |
|---|---|---|
| Legacy v1 map snapshot without semantics | Converts to legacy/null | Legacy document serialization does not add Terrain Semantics |
| v2/v3 missing required semantics | Rejected | No round-trip |
| Initialized semantics with empty cells | Accepted | Preserved as explicit empty section |
| Semantics cell unknown property | Rejected | Not preserved |
| Semantics section unknown root property | Accepted by current validator, then normalized away | Unknown root property dropped |
| Legacy v1/v2 without Provenance | Converted to empty legacy sidecar | Re-serializing as v3 would require explicit provenance-aware path |
| v3 missing Provenance | Rejected | No round-trip |
| Provenance empty entries | Accepted | Preserved |
| Provenance sparse missing unit | Resolves as unknown/protected | No synthesized entry unless caller explicitly writes one |
| Provenance unknown property at any validated level | Rejected | Not preserved |
| Game Save absent Terrain Semantics envelope | Accepted | Remains absent in normalized result |
| Game Save explicit null semantics pair | Accepted | Null states preserved when envelope is retained |
| Game Save empty semantics cells | Accepted | Preserved |
| Game Save unknown top-level property | Not rejected | Dropped from normalized parsed result |
| Runtime/Journal sidecars | Not represented | Not preserved |
| MapDocument unknown properties | Often retained by spread | May survive, but not guaranteed semantically |

## 8. Implications for Hybrid Revision candidate

A future combined-state manifest should not infer state from truthiness or array length. It needs explicit representation for:
- Sidecar absent / legacy compatibility.
- Sidecar explicitly null, where the owning envelope supports it.
- Sidecar initialized but empty.
- Sidecar populated.
- Unsupported schema version.
- Unknown extension fields or unknown sidecar types.

The design must also decide one consistent unknown-field policy:
1. Reject unknown fields for a strict schema version; or
2. Preserve them in an opaque extension/unknown-sidecar container and include them in the state identity.

It must not accept unknown fields and then silently normalize them away when they are part of the state being revisioned.

Game Save needs particular attention: its slot content identity must cover the exact envelope and both map lineages, not only World/Exterior MapDocument revisions. Runtime Snapshot and Crash Recovery must either explicitly remain document-only recovery tiers or be upgraded to persist the complete state they claim to recover.

## 9. Audit disposition

- Sidecar state representation review: **complete for inspected codecs and recovery paths**.
- Terrain Semantics absent/null/empty distinction: **partially explicit and preserved by v2/v3 and Game Save when envelope is present**.
- Hierarchy Provenance empty/sparse distinction: **explicit in its parser and resolver**.
- Unknown-field policy: **inconsistent across codecs; Game Save top-level unknown-field drop is a confirmed risk**.
- Complete sidecar round-trip across all active persistence paths: **not established**.
- Hybrid Revision Model: **candidate only; no final architecture decision**.
- Code/SQL/database changes: **none**.
- Tests/builds: **not run**.

## Source files

- `apps/map-editor/editor/map-editor-state-v2.ts`
- `apps/map-editor/editor/map-snapshot-v2.ts`
- `apps/map-editor/editor/terrain-semantics.ts`
- `apps/map-editor/editor/hierarchy-provenance-sidecar.ts`
- `apps/map-editor/editor/game-save.ts`
- `apps/map-editor/editor/map-persistence.ts`
- `apps/map-editor/editor/map-crash-recovery.ts`
- `apps/map-editor/editor/map-serialization.ts`
- `apps/map-editor/editor/map-editor-state-history-v2.ts`
