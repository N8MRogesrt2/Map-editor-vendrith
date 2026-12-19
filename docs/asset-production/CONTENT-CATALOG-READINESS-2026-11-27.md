# Vendrith Content Catalog Readiness

> **Historical snapshot notice (2026-12-10):** This document records the repository/catalog state inspected on 2026-11-27. The owner has since approved TER-001–TER-011; see TER-001-TER-011-OWNER-APPROVAL-ADDENDUM-2026-12-10.md. That decision does not establish renderer integration, runtime QA, or license clearance. Current license name/status is recorded in docs/licensing/VENDRITH-WORLD-LICENSE-IDENTITY.md and docs/licensing/asset-register/TER-001-TER-011-VENDRITH-WORLD-REGISTER.md. The runtime/catalog observations below remain historical evidence and should be revalidated before implementation.
>
Date: 2026-11-27
Repository: `Map-editor-vendrith`
Status: **CONTENT PRODUCTION NOT COMPLETE — DO NOT POPULATE REGISTRIES WITH PLACEHOLDERS**

## 1. Purpose

This record separates editor code placeholders, source artwork already present in the repository, candidate artwork awaiting decisions, and content that has not been produced. It is the prerequisite for a truthful terrain/object catalog. A tool palette entry or a colored rectangle is not proof that a production asset exists.

## 2. Terrain status from repository evidence

| Terrain / family | Current evidence | Actual status | Catalog disposition |
|---|---|---|---|
| Grass | `assets/terrain/grass/grass_base.png`, VMA-GRASS-003 | Source PNG exists in runtime assets; owner status `APPROVED_WITH_CONDITIONS`; renderer currently uses a flat color instead of this PNG | Known source asset; renderer binding is a separate task |
| Water | `MapCanvas.tsx` contains a blue color and `App.tsx` offers a Water brush | No water source PNG or production asset record found in the inspected runtime asset/register paths | Placeholder only; do not mark asset-backed |
| Dirt ground | TER-002 `dirt_base_v2.png` exists in candidate archive | Candidate only; inventory says independent QA and owner approval pending; not in runtime `assets/terrain/` | Preserve candidate status; no runtime registration yet |
| Dirt cliff / ridge / foot / corners | TER-003, TER-004, TER-005, TER-007 candidate packages | Specialized transition/cliff assets with placement contracts and QA/approval gates; not ordinary ground fills and not runtime-integrated | Keep separate roles; do not expose as generic paint tiles |
| Snow | TER-006 A–D candidate package | Owner-approved per addendum, but license status unknown and runtime not tested/integrated | Candidate approval is not runtime readiness |
| Sand | TER-008 candidate package at `docs/asset-candidates/terrain/Vendrith-Terrain-TER-008/`; source PNG `TER-008-sand-base.png` | Candidate artwork produced; owner approval and license/provenance clearance pending; not runtime-integrated | Record as candidate only; do not expose as production palette option or assert gameplay semantics |
| Stone ground | `MapCanvas.tsx` has a gray color and a Stone brush entry | No corresponding source PNG or asset-register entry found in inspected runtime asset paths | Placeholder only; not a completed stone asset |

The existing `CanvasTile` union (`grass`, `water`, `dirt`, `stone`) and color map are editor prototype values. They must not be treated as the approved content catalog. In particular, `water` and `stone` are currently flat-color placeholders, while the existing dirt candidate is not yet a runtime asset.

## 3. Object status

- The document model has `layers[].objects[]` and a minimum generic `{ id, type }` envelope.
- No approved object type catalog or type-specific object schemas were found in the inspected source/docs.
- No production object asset pack is currently recorded in the asset register.
- The editor canvas does not render object payloads and the UI has no object placement/editing workflow.
- Therefore the object type registry must remain empty until actual object definitions and their source assets are produced and approved. Unknown object types remain opaque data; that does not make them placeable or renderable.

## 4. Rules for the next content work

1. Do not create fake catalog entries merely to fill out a palette or registry.
2. For existing candidate terrain, resolve its documented QA, owner, provenance/license, and runtime-integration gates before treating it as production content.
3. For genuinely missing families (currently Stone ground), create a production brief and a source asset first. For TER-008 Sand, complete the separate owner-approval and provenance gates. Assign an asset ID, preserve source bytes, record metadata/checksum, run visual and seam QA, and record owner approval separately.
4. Keep terrain ground fills distinct from cliff faces, ridges, feet, corners, decals, and props. Their rendering/placement roles are not interchangeable.
5. Begin object catalog entries only after a concrete object asset and its type-specific data/placement contract exist. Do not invent coordinates, anchors, footprint, rotation, collision, or draw-order semantics as part of an asset inventory.
6. A registry entry may be added only from an approved content definition; a palette option may be exposed only when its usable source asset and renderer path are ready.

## 5. Recommended production sequence

1. **Close existing candidate decisions**: review TER-002 and the already owner-approved TER-006/TER-007 records without conflating approval with license clearance or runtime QA. Keep TER-003/004/005 in their specialist cliff/transition lane.
2. **Complete missing ground families**: review and decide TER-008 Sand; produce Stone ground artwork; separately decide whether Water needs a true tiled source asset rather than the current prototype color.
3. **Connect terrain assets to the renderer**: implement an asset-backed terrain resolver only after source identity, logical scale, and renderer requirements are confirmed. Preserve current source PNG bytes.
4. **Define the first object family**: select a concrete object category and source artwork, then approve its data/placement contract before adding it to the object registry or editor UI.
5. **Expand the catalog incrementally**: add only content that has passed its relevant evidence and approval gates.

## 6. Current decision

**Defer Object Type Registry population and expanded Terrain Registry population.** The editor currently has prototype brush identifiers, not a complete asset-backed terrain/object catalog. Continue with asset production and candidate disposition first; do not claim Sand, Stone, Water, or object families are complete based on placeholder UI values.
