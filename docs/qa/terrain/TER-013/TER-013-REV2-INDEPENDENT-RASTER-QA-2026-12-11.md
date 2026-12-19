# TER-013 rev2 — Independent Raster Compatibility QA

- **Date:** 2026-12-11
- **Scope:** Eight TER-013 compatibility derivatives remapped from TER-012 rev3 to TER-012 rev4; source and runtime parity; reconstructed 5×5 terrain-class continuity.
- **Disposition:** **RASTER / PACKAGE QA PASS — INTERACTIVE EDITOR QA OPEN — OWNER APPROVAL FOR rev2 RECORDED — RELEASE HOLD**

## 1. Exact source identities

| Source | SHA-256 |
|---|---|
| TER-012 rev3 source | 7471a1a031db2c33840087a3b8e056befce825b577624ba312564614c0a7f226 |
| TER-012 rev4 source | d7a8a4787e667ebda51105d377dc683cd87e9ed1a5012ab66bf4d04849755b8a |
| TER-001 grass source | 97682afaae999f282d06047b590d0725accb484c3c9735827a58291a8f573a32 |

## 2. Independent deterministic remap verification

The eight rev2 PNGs were decoded independently using a standard-library PNG reader that validates PNG chunk CRCs and reconstructs RGBA scanlines. All files were verified as 64×64, RGBA, 8-bit/channel, non-interlaced PNGs. The expected output was recomputed at every pixel coordinate: when a v1 TER-013 pixel exactly matched the TER-012 rev3 source pixel and belonged to the seven-color stone palette, substitute the corresponding TER-012 rev4 pixel at that coordinate; otherwise preserve the v1 pixel.

| Direction | Expected stone pixels remapped | Actual changed pixels | Unexpected pixel differences | Grass pixel changes | Non-opaque pixels |
|---|---:|---:|---:|---:|---:|
| north | 1,514 | 1,514 | 0 | 0 | 0 |
| east | 1,524 | 1,524 | 0 | 0 | 0 |
| south | 1,476 | 1,476 | 0 | 0 | 0 |
| west | 1,480 | 1,480 | 0 | 0 | 0 |
| northeast | 660 | 660 | 0 | 0 | 0 |
| southeast | 571 | 571 | 0 | 0 | 0 |
| southwest | 536 | 536 | 0 | 0 | 0 |
| northwest | 609 | 609 | 0 | 0 | 0 |
| **Total** | **8,370** | **8,370** | **0** | **0** | **0** |

Result: all 8/8 outputs match the deterministic remap exactly. No grass-class pixels changed. No unexpected pixels changed. All output alpha values are 255. Each output has 15 unique RGBA colors. The source v1 files and original v1 archive were not modified.

## 3. Runtime and package integrity

- All eight runtime files under assets/terrain/transitions/grass-stone/ are SHA-256 byte-identical to their corresponding rev2 candidate files: **8/8 PASS**.
- Compatibility ZIP SHA-256: 1fdcdbf6bb94817808dd82916d835228bb9a83afa0a3169064f3a83a2987b6a6.
- ZIP contains exactly 8 directional PNGs; zipfile.testzip() returned no CRC error.

## 4. Reconstructed 5×5 terrain-class continuity

Composition (grass perimeter; eight directional transition tiles around the TER-012 rev4 center):

    G   G   G   G   G
    G  SE   S  SW   G
    G   E  ST   W   G
    G  NE   N  NW   G
    G   G   G   G   G

All 40 internal horizontal/vertical borders were sampled at 64 pixel pairs each (2,560 pairs).

- Terrain-class mismatches: **0 / 2,560**.
- Unknown/foreign terrain-class pairs: **0 / 2,560**.
- RGB-identical pairs: **624 / 2,560**.
- RGB-different pairs: **1,936 / 2,560**.

The supported conclusion is zero terrain-class mismatches. This is not a claim of pixel-identical seams. The v1 comparison had a different RGB-identical count because rev2 changes the stone source texture to rev4.

## 5. Status boundaries and remaining gates

- TER-013 v1 owner approval is recorded in docs/asset-production/TER-012-TER-013-OWNER-APPROVAL-ADDENDUM-2026-12-11.md. That approval names TER-012 rev3 and the original TER-013 eight variants; the supplemental owner decision in the approval addendum now explicitly approves TER-012 rev4 and TER-013 rev2.
- TER-012 rev4 and TER-013 rev2 owner approval is recorded in the supplemental decision section of that addendum.
- Rights/provenance remain incomplete. TER-013 depends on TER-001, whose source license remains UNKNOWN; TER-012 evidence also remains incomplete.
- Browser-level editor rendering and interaction (tile selection, painting, zoom/DPR, touch, undo/redo, persistence) remain unverified. The owner previously deferred this testing after reporting non-responsive controls.
- The build/test/HTTP smoke results are recorded separately and do not substitute for browser QA.

**Final classification:** rev2 raster derivation, package integrity, runtime byte parity, and reconstructed terrain-class continuity **PASS**. interactive/editor QA, rights/provenance, and release clearance remain **OPEN / HOLD**. Owner approval for TER-012 rev4 and TER-013 rev2 is now recorded and closed. No source assets, runtime assets, application code, Git state, branches, commits, pushes, or deployments were changed by this audit.
