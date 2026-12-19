# TER-013 — Independent Candidate Audit Report

**Asset:** TER-013 — Grass ↔ Stone Transition  
**Package inspected:** `TER-013-grass-stone-transition-candidate.zip`  
**Audit scope:** package integrity, manifest, PNG properties, palette membership, source-reference verification where available, documented edge-class connectivity, and visual contact-sheet inspection.  
**Audit classification:** independent audit of the supplied candidate package; not owner approval or runtime integration QA.

## 1. Package integrity

| Check | Result | Evidence |
|---|---|---|
| ZIP opens | PASS | Python ZIP reader opened the archive |
| ZIP CRC test | PASS | `testzip()` returned `None` |
| Entry count | PASS | 17 entries |
| Archive size | PASS | 229,120 bytes |
| SHA-256 | RECORDED | `0a5d4fb6177fa48658aced459bb387d24f45cd0bb11404cabec9c41f7f97f2f2` |

## 2. Manifest verification

The manifest contains 16 entries: 8 transition PNGs, the contact sheet, and 7 administrative documents. All 16 listed SHA-256 values match the corresponding uncompressed file bytes. PASS.

## 3. PNG binary verification

All eight transition PNGs were decoded independently.

- Dimensions: exactly 64 × 64 for all 8.
- Mode: RGBA for all 8.
- Alpha: minimum 255 and maximum 255 for every tile.
- Unique colors: 15 for seven tiles; 14 for `TER-013-southwest.png`.
- No malformed PNG was encountered.

PASS for the declared dimensions, RGBA mode, and full opacity.

## 4. Palette membership

The eight tile images were checked against the 8 listed TER-001 grass colors and 7 listed TER-012 stone colors in `TECHNICAL_SPECIFICATION.md`.

- Foreign RGB colors detected: 0.
- Total palette membership: all tile pixels belong to the declared 15-color union.
- `TER-013-southwest.png` uses 14 of the 15 allowed colors; this is consistent with the per-tile inventory in `ASSET_METADATA.md` and is not itself a defect.

PASS for palette membership. This check verifies membership against the documented palette, not the provenance of the unavailable TER-001 source file.

## 5. Source-reference verification

### TER-012

The TER-012 rev3 PNG was extracted from the previously supplied `TER-012-rev3-candidate-package.zip` and independently hashed.

- SHA-256: `7471a1a031db2c33840087a3b8e056befce825b577624ba312564614c0a7f226`
- Size: 1,470 bytes

PASS: matches the TER-012 source digest recorded in TER-013 documentation.

### TER-001

The original `TER-001.zip` / `grass_base.png` source file was not present among the files available for this audit run. Its recorded digest (`97682afaae999f282d06047b590d0725accb484c3c9735827a58291a8f573a32`) therefore could not be independently recomputed, and bit-exact source preservation cannot be certified in this audit.

PENDING: obtain the original TER-001 archive or PNG and verify its digest and the actual source-to-output pixel derivation.

## 6. Edge connectivity checks

The eight edge pairings explicitly described in `TECHNICAL_SPECIFICATION.md` were reconstructed and tested using the documented grass-versus-stone class mask.

| Pairing | Terrain-class mismatches |
|---|---:|
| NE North ↔ East South | 0 / 64 |
| NE East ↔ North West | 0 / 64 |
| SE South ↔ East North | 0 / 64 |
| SE East ↔ South West | 0 / 64 |
| SW South ↔ West North | 0 / 64 |
| SW West ↔ South East | 0 / 64 |
| NW North ↔ West South | 0 / 64 |
| NW West ↔ North East | 0 / 64 |

PASS: all eight documented pairings have zero terrain-class mismatches.

**Important qualification:** these are terrain-class comparisons, not exact RGB pixel equality. The paired edges contain differing texture RGB values. Therefore, the result does not establish pixel-identical seams. The original producer report correctly labels these as terrain-class mismatches; any summary saying simply “zero pixel mismatches” would be inaccurate.

The producer's complete 5 × 5 composition and its claimed 40-border result were not independently reconstructed from a separately supplied tile-layout/matrix specification and source assets in this audit. That specific composite claim remains PENDING independent reproduction.

## 7. Visual inspection

The supplied contact sheet was inspected at native presentation scale.

Observations:
- Cardinal variants clearly place stone on the named side and grass on the opposite side.
- Corner variants place stone in the named corner and grass over the remaining majority region.
- The grass and stone palettes remain visually distinguishable.
- The transition boundaries are irregular and pixel-cluster based.
- The contact sheet does not show obvious alpha artifacts or interpolated colors.
- The eight variants are visually distinct and consistent as a family.

PASS for preliminary visual coherence. This is not a substitute for in-engine testing or a full-resolution side-by-side comparison with the original TER-001 and TER-012 sources.

## 8. Documentation and governance review

- Candidate status is consistently retained.
- Independent QA and owner approval are marked pending.
- Legal/provenance clearance is marked pending.
- Intended `Vendrith World` license family is not represented as a completed legal grant.
- No repository integration is claimed.

No approval-state inflation detected.

## 9. Outstanding gates

1. Verify original TER-001 binary and digest; compare source pixels against the candidate derivation.
2. Independently reproduce the complete 5 × 5 composite and its 40 internal border checks using the exact documented tile arrangement.
3. Test actual rendering and autotile selection in the target map editor/runtime.
4. Complete legal/provenance clearance for TER-001 and TER-012 and formalize the intended license terms.
5. Obtain explicit owner approval.

## 10. Final audit disposition

**Disposition: TECHNICAL PACKAGE CHECKS PASS WITH OPEN VERIFICATION GAPS — KEEP AS CANDIDATE.**

The package is structurally sound, all manifest hashes match, all eight PNGs meet the declared binary format/opacity requirements, all pixels use the documented palette, and all eight documented corner-edge terrain-class pairings pass. However, TER-001 source verification and full 5 × 5 reproduction remain pending. Exact RGB seam equality is not established. Runtime QA, legal clearance, and owner approval are also pending.

Do not rename this result as approved, do not create a canonical approved archive, and do not integrate or commit the candidate based solely on this report.
