# Stage 6 — Renderer Foundation Design (Proposal)

Date: 2026-11-27  
Repository: `Map-editor-vendrith`  
Status: **DESIGN PROPOSAL — NOT OWNER-APPROVED / NOT IMPLEMENTED**  
Scope: renderer foundation contracts for the standalone Vendrith Map Editor.  
Execution mode: source audit + documentation only.

## 1. Executive disposition

Stage 5 established that the repository has no frontend application, renderer, sprite loader, topology-to-sprite resolver, placement contract, or renderer-backed visual tests. This document defines a conservative design boundary for a future renderer without pretending those systems already exist.

The proposed pipeline is:

`complete editor state → validated topology projection → allow-listed asset resolution → placement records → deterministic render plan → renderer adapter`

The pipeline is read-only with respect to editor state. It does not become another state owner, persistence service, history timeline, revision clock, or gameplay authority.

**No renderer code, frontend, runtime asset, candidate PNG, map schema, or integration is introduced by this stage.**

## 2. Existing source contracts that control this design

1. `MapEditorRuntime` owns the active complete-state lifecycle. Its `applyState(completeState, metadata)` callback is the future atomic UI-store/renderer boundary. A renderer consumes the complete state published there; it must not write around the runtime.
2. Snapshot v4 distinguishes absent Terrain Semantics from a present sidecar and unknown Hierarchy Provenance from a present sidecar. A renderer must preserve these distinctions and must not fabricate missing data.
3. The Hierarchy Provenance sidecar is sparse. Missing entries resolve to `unknown` / protected, not implicitly manual or projected.
4. Cliff geometry v1 assigns each feature one stable footprint and elevation, while the sidecar owns one map-wide `boundarySegments` collection. Every segment has one owner. Higher feature owns unequal-height edges; equal-height shared edges have one deterministic lexical owner and emit no cliff art.
5. TER-003, TER-004, TER-005, and TER-007 are visual roles projected from the same logical cliff topology. They do not create independent footprints or gameplay geometry.
6. Existing logical geometry and pixel-seam fixtures are not renderer captures and do not establish source-to-destination transforms.

These contracts take precedence over illustrative or superseded nested-boundary examples recorded in older drafts.

## 3. Proposed subsystem boundaries

### 3.1 Asset Registry — identity and eligibility only

The registry is a deterministic allow-list of runtime-eligible asset records. It should contain immutable identity and provenance metadata, not map placement or topology decisions.

Minimum record fields proposed:
- `assetId`: stable unique identifier.
- `role`: semantic visual role (for example `ground.base`, `cliff.face`, `cliff.ridge`, `cliff.foot`, `cliff.corner.outer-left`).
- `sourcePath`: repository-relative path.
- `sha256`: exact source-binary digest.
- `sourceDimensions` and `sourceFormat`.
- `eligibility`: `runtime-allowlisted`, `candidate-only`, or `blocked`.
- `approvalRefs`: links/identifiers to owner, QA, and license/provenance evidence, each tracked independently.

Eligibility rule:
- The only currently registered runtime terrain source found in this repository is `VMA-GRASS-003`, `assets/terrain/grass/grass_base.png`, 64×64 RGBA, SHA-256 `97682afaae999f282d06047b590d0725accb484c3c9735827a58291a8f573a32`, with owner status `APPROVED_WITH_CONDITIONS`. This is not blanket approval for all usage contexts; its stated conditions must be retained.
- TER-001–TER-007 remain in the candidate archive and are **not runtime-allowlisted** by this proposal. Candidate owner approval, visual QA, license/provenance clearance, and runtime acceptance are separate gates.
- In particular, TER-007 owner approval does not imply license clearance or runtime acceptance. TER-003/004/005 also retain open license/provenance and renderer gates.
- Unknown IDs, digest mismatches, missing files, blocked assets, and candidate-only assets must fail closed. No fallback may silently substitute a different sprite.

The registry must not infer license status from a file being present in Git or from a preview sheet.

### 3.2 Topology Projection — pure derived view

Input:
- one validated complete editor state from the runtime boundary;
- the exact map-scoped cliff feature/sidecar data when present;
- the current registry snapshot.

Output:
- immutable, deterministic render primitives referencing logical feature and boundary-segment identities;
- diagnostics for unsupported, missing, ambiguous, or invalid inputs.

Rules:
- Projection is pure: same canonical input yields byte-equivalent normalized output.
- It does not mutate MapDocument, Terrain Semantics, Hierarchy Provenance, history, or revision ownership.
- It reads the map-wide edge collection once. It never reconstructs duplicate per-feature boundary ownership.
- Each projected primitive retains `featureId`, `boundarySegmentId`, owner identity, adjacency/elevation context, and the semantic role it requests.
- Equal-elevation shared edges emit no cliff art, per the geometry contract.
- Unsupported geometry v1 cases (diagonal, curved, fractional, zero-length, multi-cell-long edges, holes/nested loops, and disconnected multi-loop authoring) produce explicit diagnostics or a blocked projection; they must not be approximated silently.
- Missing or unknown sidecars remain unknown. The renderer must not create cliff features or ownership from opaque pixels, tile appearance, or inferred visual adjacency.

Projection is not a gameplay projection. Collision, navigation, passability, and walkability must be provided by separate explicit authorities and are outside this renderer foundation.

### 3.3 Sprite Resolver — semantic mapping, not geometry ownership

The resolver maps projected semantic roles to exact registry records and source variant identities. It does not invent geometry, placement, rotation, or asset eligibility.

Role constraints:
- VMA-GRASS-003: current runtime-allowlisted grass source only, subject to its conditions.
- TER-003: vertical cliff-face role; A–D are non-directional texture variants.
- TER-004: grass-over-cliff ridge / upper-lip role; A–D are texture variants, not compass directions.
- TER-005: one lower cliff-foot visual band for the same `CliffFeature` whose wall uses TER-003; A–D are non-directional variants. It creates no second footprint or walkable surface.
- TER-007: exact authored directional corner roles: A outer-left, B outer-right, C inner-left, D inner-right. Never mirror or rotate these images to synthesize another orientation.

Resolver requirements:
- deterministic selection with explicit input and stable tie-breaking;
- no random variant choice;
- no fixed TER-003 ↔ TER-005 A/B/C/D pairing unless a separately approved rule explicitly requires it;
- no use of a generic neighbor bitmask where directed edge/turn topology is required;
- unresolved or unsupported topology returns a diagnostic, not a guessed asset;
- resolver output contains asset ID, source digest, semantic role, source variant, and unresolved placement token. It does not contain invented destination coordinates or z-index.

The exact TER-007 selection at complex multi-edge junctions remains to be formalized and tested against approved topology fixtures before implementation.

### 3.4 Transform and Placement — explicit contract, currently unresolved

A future placement record should separate:
- source rectangle (pixel coordinates within the source image);
- destination rectangle (map/canvas coordinate space);
- anchor/pivot;
- draw origin and offset;
- clipping/crop policy;
- overhang allowance;
- sampling mode and output scale.

None of these values is approved for TER-003/004/005/007 by the current repository evidence. In particular:
- 64×64 source dimensions do not prove 32×32 destination cells;
- source edge datums are not renderer anchors or destination rectangles;
- preview magnification is not a runtime scale;
- visual adjacency is not proof of numeric draw order;
- do not assume nearest-neighbor, crop, clipping, offset, or shared transforms without an explicit decision and renderer-backed evidence.

Until those fields are decided, the resolver may return semantic matches but the renderer must report placement as blocked. It must not draw candidates using guessed defaults.

### 3.5 Layering and composition

The authored visual relationship from upper surface to lower ground is:

`VMA-GRASS-003 → TER-004 ridge → TER-003 face → TER-005 foot → TER-002 lower dirt`

This is a role/adjacency relationship only. It is **not** an approved back-to-front draw order, numeric z-index, or overlap policy.

A future render plan should carry semantic layer identifiers and stable sort keys, with the actual back-to-front order established by explicit approval and visual evidence. Sorting must be deterministic and independent of object iteration order. Do not infer collision, navigation, or walkability from layer order or alpha pixels.

TER-002 remains a walkable dirt-ground candidate, not a runtime asset in this repository. TER-005 is not ground. TER-003 is wall-face art, not collision. TER-004 top-surface walkability remains a separate unresolved gameplay decision. TER-007 is corner art, not collision.

## 4. Proposed data flow and failure behavior

1. Runtime publishes one complete state through `applyState`.
2. Adapter validates the shape and reads the relevant sidecars without changing them.
3. Topology Projection produces normalized logical primitives and diagnostics.
4. Sprite Resolver consults the immutable registry snapshot and resolves only eligible IDs.
5. Placement validation checks that every required transform field is explicitly approved.
6. Render-plan normalization assigns stable semantic keys and deterministic order only after layer-order approval.
7. Renderer adapter draws the plan; it does not write state back into the runtime.

Fail-closed conditions include:
- absent/unknown sidecar required for a visual feature;
- malformed or unsupported topology;
- duplicate or missing edge ownership;
- unknown feature or asset identity;
- source hash mismatch;
- candidate-only or license-blocked asset;
- unresolved role selection;
- missing transform/placement contract;
- ambiguous layer order.

Diagnostics should be structured and stable (for example `TOPOLOGY_UNSUPPORTED`, `ASSET_NOT_RUNTIME_ELIGIBLE`, `ASSET_HASH_MISMATCH`, `SPRITE_ROLE_UNRESOLVED`, `PLACEMENT_CONTRACT_MISSING`, `DRAW_ORDER_UNAPPROVED`). They are proposed identifiers, not implemented error codes.

## 5. Determinism, performance, and invalidation

- Registry snapshots are immutable for a render pass and keyed by asset ID + digest.
- Topology projection output is normalized by stable feature and boundary-segment IDs, not incidental array order.
- Sprite selection must be deterministic and must not depend on wall-clock time, random values, viewport scale, or prior render history.
- Render caches, if later added, are derived caches only. Their keys must include all relevant source state/revision identity, topology inputs, registry digest, and resolver version.
- A stale render result must never be published over a newer complete state. The UI adapter should bind work to the state generation/revision identity it received and discard stale results.
- Rendering and cache invalidation must not advance combined-state revision or local generation.

## 6. State ownership and integration rules

- `MapEditorRuntime` remains the sole lifecycle coordinator and History owner.
- `applyState(completeState, metadata)` remains the atomic complete-state boundary.
- Renderer and resolver are read-only consumers. They must not call persistence directly, create a second History instance, or own a parallel revision counter.
- A future user edit must return through the existing runtime commit/gesture APIs; the renderer must never mutate the source state.
- Render-plan data is derived and disposable. It is not part of Snapshot v4 unless a future, separately justified product decision explicitly changes the canonical persistence boundary.
- No renderer-to-World-of-vendrith integration is included.

## 7. Implementation gates — required before renderer coding

1. Owner approval of this subsystem boundary and the initial runtime asset allow-list.
2. License/provenance clearance for each proposed candidate asset.
3. Exact renderer platform/framework and coordinate-space selection.
4. Approved source-to-destination scale, anchor/pivot, origin, offsets, crop/clipping, overhang, and sampling policy for each role.
5. Approved semantic draw bands and deterministic tie-break rules.
6. Exact topology-to-TER-007 resolver table, including multi-edge junction behavior.
7. Separate decision on TER-004 walkability and any collision/navigation authority.
8. Renderer-backed golden captures at 1×/2×/4×, with explicit expected output and pixel-diff tolerances.
9. Integration tests proving rendering is read-only and stale render work cannot replace a newer state.
10. Independent runtime acceptance after owner, technical QA, and license/provenance gates are complete.

## 8. Current disposition

**DESIGN PROPOSAL COMPLETE — IMPLEMENTATION BLOCKED BY OPEN DECISIONS.**

This document is a proposed foundation, not an owner-approved architecture. It does not approve TER-001–TER-007 for runtime use, establish placement transforms, establish numeric draw order, or close gameplay rules.

No source code, PNG, runtime asset, staging file, schema, database, or World-of-vendrith repository was modified. No commit, push, PR, merge, branch operation, or deployment was performed.
