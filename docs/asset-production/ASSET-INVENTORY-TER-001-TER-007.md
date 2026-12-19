# Vendrith Terrain Asset Inventory — TER-001 to TER-008 (TER-008 supplemental candidate)

> **Historical snapshot notice (2026-12-10):** This inventory reflects its 2026-11-27 state and is retained for audit history. Current owner decisions for TER-001–TER-011 are recorded in TER-001-TER-011-OWNER-APPROVAL-ADDENDUM-2026-12-10.md; the current Vendrith World license designation and per-TER status are recorded in docs/licensing/asset-register/TER-001-TER-011-VENDRITH-WORLD-REGISTER.md. Use those newer records for current owner/license-name status. QA and runtime facts in this historical snapshot are not automatically changed.
>
**Repository:** `Map-editor-vendrith`  
**Record date:** 2026-11-27  
**Archives:** `docs/asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/` and `docs/asset-candidates/terrain/Vendrith-Terrain-TER-008/`  
**Governance:** candidate custody only; runtime integration is not authorized by this inventory.

## Status rules

- **Owner-approved** means the project owner approved the stated asset scope. It does not mean license-cleared, runtime-tested, or integrated.
- **Package QA** refers to evidence bundled with the source package. It is not equivalent to independent renderer QA.
- **Pending review** must remain pending until a separate owner decision is recorded.
- The consolidated manifest preserves historical packaging-time states. The later owner addendum is authoritative for TER-006 and TER-007.

## Inventory

| ID | Asset role | Selected source | Package QA evidence | Current owner status | License / runtime |
|---|---|---|---|---|---|
| TER-001 | Walkable grass base; canonical source identity VMA-GRASS-003 | `TER-001/grass_base.png` | Conditional pass; 64×64 RGBA, 8 colors; large-area periodicity remains a caveat | Archive manifest says QA_PENDING / owner sign-off pending. Separately, the existing runtime register records VMA-GRASS-003 as APPROVED_WITH_CONDITIONS. Do not conflate these records. | License unknown; runtime copy exists only as the separately registered grass base; candidate archive is not an integration action |
| TER-002 | Walkable dirt ground | `TER-002/dirt_base_v2.png` | Package reports visual and seam PASS; 64×64 RGBA, 8 colors | Pending independent QA and owner approval | License unknown; candidate only |
| TER-003 | Vertical, non-walkable dirt cliff face; variants A–D are texture variations | `TER-003/dirt_cliff_face_[A-D]_v4.png` | Technical/visual PASS in package; 0.00 self-wrap seam delta | Pending project-owner review | License unknown; candidate only |
| TER-004 | Grass-over-cliff-top ridge transition; variants A–D are horizontal ridge variations | `TER-004/TER-004-[A-D].png` | Visual arrangement approved with caveats; avoid identical adjacent variants on long ridges (X-X) | Awaiting owner review | License unknown; candidate only |
| TER-005 | Dirt cliff-foot transition; variants A–D are non-directional visual variations | `TER-005/TER-005-[A-D].png` | Package reports PASS; 64×64 RGBA; lower edge joins TER-002 upper edge exactly in the documented source check | Pending owner review | License unknown; candidate only |
| TER-006 | Snow ground family: A/B Normal, C/D Compact | `TER-006/TER-006-[A-D].png` | Self-wrap PASS; Normal/Compact frequency transition caveats documented | **OWNER APPROVED** by separate addendum dated 2026-11-23 | License unknown; runtime not tested |
| TER-007 | Directional cliff corners: A outer-left, B outer-right, C inner-left, D inner-right | `TER-007/TER-007-[A-D].png` | Package reports technical/visual PASS; variants are not mirror substitutes | **OWNER APPROVED** by separate addendum dated 2026-11-23 | License unknown; runtime not tested |
| TER-008 | Sand base ground surface; homogeneous, non-edge tile | `Vendrith-Terrain-TER-008/TER-008/TER-008-sand-base.png` | Independent checks recorded: 64×64 RGBA, opaque, 8-color palette; horizontal mean/max delta 5.25/29; vertical mean/max delta 8.28125/42; repeated previews generated from unchanged source | **CANDIDATE — PENDING OWNER APPROVAL** | License/provenance unknown; candidate archive only; not runtime-tested or integrated |

## Cross-package constraints

1. Native production tiles are 64×64 PNG, RGBA, fully opaque in the inspected packages. Preserve exact source bytes.
2. The 64×64 source may be rendered at a 32×32 logical cell only where the consuming renderer contract explicitly establishes that scale. Do not infer placement scale from the asset dimensions.
3. TER-003, TER-004, TER-005, and TER-007 have cliff/transition roles. They are not interchangeable ground fills.
4. TER-003/004/005/007 require an explicit overlay placement contract before runtime binding: feature ownership, role, orientation where applicable, source region, draw origin/offset, z-order, clipping/overhang, and fallback.
5. TER-006 Normal and Compact are distinct texture-frequency groups. Do not mix them casually in narrow paths.
6. TER-007 A–D are explicitly directional and must use the authored source variant. Do not mirror or rotate a source tile to synthesize a missing direction.
7. No asset in this archive is license-cleared by the available records. Resolve provenance/license evidence before shipping.
8. Do not modify or replace source PNGs in place. A revision requires a new version, provenance, checksums, and QA record.

## Evidence locations

- Consolidated package manifest: `../asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/CONSOLIDATED_MANIFEST.md`
- Separate owner approval addendum: `../asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/OWNER-APPROVAL-ADDENDUM.md`
- Final archive audit: `../asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/FINAL-ARCHIVE-AUDIT.md`
- Variant/orientation audit: `../asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/VARIANT-ORIENTATION-AUDIT.md`
- Cliff geometry verification: `../asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007/CLIFF-GEOMETRY-TECHNICAL-VERIFICATION.md`
- Technical baseline: `../standards/terrain-asset-standard.md`

## Final disposition

**Archive custody:** TER-001–TER-007 archive present in the working tree; TER-008 is stored in a separate candidate directory. TER-008 source PNG SHA-256 is independently preserved and verified.  
**Runtime integration:** not performed for the candidate archive.  
**License clearance:** unknown for all eight packages.  
**Editor/render QA:** not established by package previews or offline pixel checks.
