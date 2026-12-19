# Option A vs Option B — Implementation Cost Comparison

**Date:** 2026-11-26  
**Status:** Comparative architecture analysis — NO OPTION SELECTED  
**Basis:** Prior architecture discussion plus read-only source audit of `rakarakaa775/World-of-vendrith`, branch `feat/vendrith-ecc-v1` (with the SQL caveat recorded in the companion unknown-sidecar audit).  
**Scope:** Relative implementation and maintenance cost; no application code, runtime schema, database, or deployment changes.

## 1. Options being compared

### Option A — Versioned Combined Envelope
A single envelope revision covers the combined editor state. The envelope contains the MapDocument and sidecars, while each sidecar retains an independent schema version. Intended lifecycle:

`Validate → Adopt → Edit → History → Merge → Persist`

This gives the application a stable outer state boundary while allowing sidecars to evolve independently.

### Option B — Snapshot Lineage
Continue the snapshot-version sequence and introduce a new snapshot version when a new sidecar or structural capability is introduced. Sidecar evolution is represented through successive snapshot versions rather than a separately versioned outer envelope plus independent sidecar versions.

This is closer to the repository's current snapshot-oriented architecture and may reduce the initial conceptual and adapter overhead.

### Mandatory invariant for both
The editor must treat `MapDocument`, `terrainSemantics`, `hierarchyProvenance`, and `cliffTopology` as one atomic Combined Editor State across parse, validation, adoption, edit, history, merge, save, and load. A legacy consumer must never read a newer state and later save a partial representation that silently drops sidecars.

## 2. Relative implementation effort

Scale: S = small, M = medium, L = large, XL = extra large. These are comparative engineering estimates, not measured person-days. They assume the inspected application architecture remains the starting point.

| Workstream | Option A | Option B | Reason |
|---|---:|---:|---|
| Outer state/version model | XL | M | A introduces a durable envelope/revision boundary; B extends the existing snapshot lineage |
| Parser and validation | L–XL | L | A needs envelope + sidecar registry validation; B needs version-specific parsers and deterministic upgrades |
| Editor adoption/state owner | XL | L–XL | Both must replace document-centric ownership; A adds generic sidecar handling |
| Sidecar registration and future additions | M initially, S–M per addition | M–L per addition | Independent sidecar versions in A reduce coupling; B adds snapshot-version evolution and compatibility branches |
| Resize/transform operation gates | L | L | Neither versioning strategy alone makes unknown sidecars safe to mutate |
| Atomic undo/redo | L–XL | L–XL | Both need history to capture the complete state, not just document + terrain semantics |
| Three-way merge | XL | XL | Both need sidecar-aware merge/conflict policy and post-merge validation |
| Save/load/recovery adapters | XL | L–XL | A requires envelope propagation end-to-end; B can reuse more snapshot plumbing but still must preserve every sidecar |
| Server ingress and persistence contract | L–XL | L | A adds envelope and registry validation; B adds snapshot-version validation/upgrades |
| Compatibility test matrix | L | XL over time | A separates envelope and sidecar schema dimensions; B's snapshot versions can multiply combinations of old/new readers and writers |
| Long-term schema evolution | M–L | L–XL | A has more upfront structure but decouples sidecar evolution; B is simpler initially but can accumulate version branches |

## 3. Cost profile

### Option A
- **Higher initial cost:** a combined-state owner, envelope parser/serializer, sidecar registry, revision semantics, and propagation through every adapter.
- **Lower marginal cost for new sidecar types:** once the envelope and registry are stable, a new sidecar can add its own schema version and validation rules without necessarily creating another top-level snapshot version.
- **Main risk:** the envelope abstraction becomes generic infrastructure that is more complex than the current product needs. Poorly bounded registry behavior could add unnecessary indirection.

### Option B
- **Lower initial structural cost:** it extends the snapshot lineage already present in the codebase and may fit existing version-specific parsing and migration patterns.
- **Higher marginal evolution cost:** every structural sidecar addition can require another snapshot version, migration path, compatibility branch, and expanded reader/writer matrix.
- **Main risk:** snapshot versions become coupled to the pace of sidecar evolution. Compatibility logic and migration branches can grow as the number of sidecars and supported clients increases.

## 4. Important finding: neither option solves opaque preservation automatically

The prior source audit found that current code is document/known-sidecar oriented:
- v3 rejects unknown envelope keys;
- v2 has a potential accept-then-drop path for unrecognized members;
- editor state, history, merge, and save/load do not carry a generic opaque-sidecar collection end-to-end.

Therefore:
1. Choosing A does not itself make unknown optional sidecars safe. It still needs lossless opaque storage, operation compatibility gates, and end-to-end round-trip guarantees.
2. Choosing B does not itself make unknown optional sidecars safe. A newer snapshot version still needs an explicit old-reader policy: reject editing, preserve the full raw snapshot opaquely, or prevent re-save through a lossy representation.
3. The unknown-sidecar policy (preserve opaque + block unproven operations; unknown required sidecars prevent edit adoption) is orthogonal to A versus B. It must be specified and tested under either architecture.

## 5. Compatibility and migration implications

| Concern | Option A | Option B |
|---|---|---|
| Add `cliffTopology` while keeping terrain semantics stable | Add sidecar schema/version under the envelope | Introduce a new snapshot version or explicitly extend a versioned snapshot schema |
| Change only one sidecar schema | Sidecar schema version can advance independently | May require another snapshot version or carefully defined compatibility exception |
| Old client encounters unknown optional sidecar | Requires opaque preservation + operation restrictions, or read-only/reject policy | Requires the same preservation/restriction policy; snapshot version alone is insufficient |
| Old client encounters unknown required sidecar | Must block edit adoption | Must block edit adoption |
| Deterministic upgrade | Envelope version and each sidecar migration are explicit | Snapshot-to-snapshot migration chain must be deterministic |
| Avoid silent data loss | Full-envelope/opaque round-trip invariant | Full-snapshot/opaque round-trip invariant |

## 6. What the existing source makes cheaper — and what it does not

The inspected code already has snapshot versions and version-aware parsing, so Option B has a genuine starting-point advantage for the outer version model.

However, the source does not currently provide the harder capabilities that dominate the overall cost:
- one combined editor-state owner;
- full-state history;
- sidecar-aware merge;
- sidecar-aware structural operations;
- lossless Save Slot, Quick Save, Load Latest, recovery, and identity-persistence paths;
- server-side sidecar schema and cross-sidecar validation.

Those workstreams remain substantial under either option. Option B reduces the cost of introducing the outer abstraction; it does not remove the need to redesign the state lifecycle.

## 7. Provisional cost conclusion (not an architecture decision)

- **Lowest initial implementation cost:** Option B, by reusing the existing snapshot-lineage concept.
- **Potentially lower long-term marginal cost as sidecars multiply:** Option A, provided the sidecar registry and envelope boundary remain small, explicit, and well-tested.
- **Largest shared cost regardless of choice:** making the complete Combined Editor State atomic across adoption, operations, history, merge, and every persistence path.
- **No evidence supports claiming either option is currently safe to implement without first closing the opaque-sidecar preservation gap.**

This comparison does not select A or B. It also does not approve the unknown-sidecar strategy C; C remains a candidate policy requiring explicit contract and regression proof.

## 8. Recommended next analysis gates

Before selecting either architecture:
1. Define the minimum sidecar registry contract: stable ID, schema version, required/optional, owner scope, dependencies, and operation compatibility.
2. Specify exact behavior for old readers and writers, including prevention of accept-then-drop and lossy re-save.
3. Compare concrete migration paths for the existing v1/v2/v3 snapshots into each option, including deterministic rollback/read compatibility.
4. Estimate implementation by actual modules and call sites in the feature branch, then validate estimates with a dependency map.
5. Keep the work in staging until the user explicitly approves an architecture and implementation scope.

## 9. Change-control record

- Analysis only; no application source or runtime schema changed.
- No database or hosted environment accessed.
- No tests, build, browser QA, or deployment run as part of this comparison.
- No commit, push, PR, merge, branch switch, reset, or integration performed.
- Existing staging and asset QA work preserved.
