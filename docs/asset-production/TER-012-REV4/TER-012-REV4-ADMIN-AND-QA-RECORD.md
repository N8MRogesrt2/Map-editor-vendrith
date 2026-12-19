# TER-012 rev4 — Production Administration and QA Record

- Asset ID: TER-012
- Asset: Stone Base Terrain
- Revision: rev4
- Baseline: immutable rev3
- Review date: 2026-12-11
- Repository: `Map-editor-vendrith`, branch `main`
- Disposition: **CANDIDATE — LOCAL RUNTIME INTEGRATED — INTERACTION/BACKEND QA DEFERRED — OWNER DECISION / RIGHTS REVIEW OPEN**
- Release status: **RELEASE HOLD**

## 1. Revision identity and custody

| Deliverable | Path | SHA-256 |
|---|---|---|
| Source PNG | `docs/asset-candidates/Vendrith-Terrain/TER-012/rev4/TER-012-stone-base-rev4.png` | `d7a8a4787e667ebda51105d377dc683cd87e9ed1a5012ab66bf4d04849755b8a` |
| Candidate ZIP | `docs/asset-candidates/Vendrith-Terrain/TER-012/rev4/TER-012-rev4-candidate-package.zip` | `ac151c90795c928ad4de13ee4e6c35dd44d80f47a9b215838a66f8229f44897f` |
| Runtime copy | `assets/terrain/stone/stone_base.png` | `d7a8a4787e667ebda51105d377dc683cd87e9ed1a5012ab66bf4d04849755b8a` |

The runtime PNG is byte-identical to the rev4 source PNG. The rev3 source, rev3 runtime backup, rev3 approval record, and canonical rev3 custody archive were not edited. The previous rev3 runtime copy was preserved at `/tmp/TER-012-stone_base-rev3-runtime.png` during this local session.

## 2. Independent technical QA

| Gate | Result | Evidence |
|---|---|---|
| ZIP integrity | PASS | `ZipFile.testzip()` returned no corrupt member |
| PNG signature / chunk CRC | PASS | Signature and every PNG chunk CRC independently decoded and checked |
| Source dimensions | PASS | 64×64 |
| Pixel format | PASS | 8-bit RGBA, non-interlaced |
| Alpha | PASS | min=max=255 |
| Palette | PASS | Exactly the seven locked rev3 colors; no foreign/interpolated colors |
| Preview 3×3 | PASS | 192×192; every pixel independently matches a 3×3 nearest-neighbor repeat of source |
| Preview 5×5 | PASS | 320×320; every pixel independently matches a 5×5 nearest-neighbor repeat of source |
| Source checksum | PASS | Matches package and runtime source identity above |

### Independent edge measurements

The boundary comparison below measures the last pixel against the first pixel in the wrapped direction; it is not a claim of pixel-identical edge columns/rows.

| Direction | Wrapped edge mean absolute RGB delta | Wrapped edge maximum | Internal adjacent-pixel mean | Internal 95th percentile |
|---|---:|---:|---:|---:|
| Left ↔ right | 6.854 | 26 | 8.110 | 25 |
| Top ↔ bottom | 7.161 | 40 | 7.639 | 24 |

Both wrapped-edge means are below the corresponding internal means. The top/bottom boundary has one higher maximum-delta outlier (40); it is retained as a review note, not hidden or described as pixel-identical. Visual repetition previews showed no obvious broken tile seam or corner pinching.

## 3. Independent visual review

- Native 1×: recognizable flat top-down stone ground-fill; restrained seven-color grey palette.
- 3×3 and 5×5: no dominant central rosette, bullseye, or isolated corner landmark was observed in the supplied repeats.
- The tile retains a visible fine diagonal mineral grain. It is not classified as a strong macro-directional band, but should be reviewed in the actual editor at intended gameplay zoom.
- A 3×3 TER-012/TER-013 composite was reconstructed after transition compatibility refresh. The central stone mass reads as a continuous natural ground region with grass around its perimeter.
- Browser-level interaction/zoom/DPR validation remains open because no browser automation runtime is installed in this Codespace.

**Visual disposition:** VISUAL REVIEW ONLY; DIRECTIONAL-GRAIN REVIEW NOTE. Interactive browser QA and backend integration remain deferred.

## 4. TER-013 compatibility refresh

TER-013 original variants were authored against TER-012 rev3. They were not silently relabeled as rev4-compatible.

Eight local development compatibility variants were derived into `assets/terrain/transitions/grass-stone/TER-013-rev2-*.png` and archived under:

`docs/asset-candidates/Vendrith-Terrain/TER-013/rev2-ter012-rev4-compatible/`

Method: for each 64×64 variant, only pixels byte-equal to the rev3 source at the same coordinate and belonging to the locked stone palette were replaced with the corresponding rev4 source pixel. Grass pixels and custom contact-rim pixels were preserved. Independent verification confirmed:
- all eight files are 64×64 RGBA;
- all pixels remain within the union of the eight TER-001 grass colors and seven TER-012 stone colors;
- zero unexpected pixel changes outside the deterministic source-pixel remap;
- all eight runtime files are explicitly referenced by `app/src/MapCanvas.tsx`.

This is a development compatibility derivative, not a new owner-approved TER-013 release. Original TER-013 v1 files remain unchanged.

## 5. Runtime integration

- `assets/terrain/stone/stone_base.png` now contains rev4 byte-for-byte.
- `app/src/MapCanvas.tsx` loads all eight TER-013 rev2 compatibility variants.
- Original TER-013 v1 PNGs remain in the runtime folder unchanged.
- `imageSmoothingEnabled = false` remains enabled.
- No schema, resolver, or unrelated editor behavior was changed.

## 6. Provenance, owner decision, and release boundary

- Owner approval recorded for TER-012 rev3 does **not** automatically approve rev4.
- No separate owner approval for TER-012 rev4 or TER-013 compatibility rev2 is asserted here.
- The production report describes a Python 3 NumPy/Pillow procedural generation process and seed selection, but complete creator/operator identity, exact source-generation script, complete reference-input chain, and applicable platform-term evidence are not all established by the available package.
- Vendrith World owner designation is not a substitute for third-party rights clearance.
- TER-001 remains a parent rights dependency for TER-013.
- Status remains **CANDIDATE ONLY — INTERACTIVE USE NOT VERIFIED — RELEASE HOLD**. No commercial clearance is claimed.

## 7. Verification still required

1. Browser visual QA in the actual editor (native zoom, zoomed-out map, high-DPI, paint, undo/redo).
2. Owner's explicit decision on TER-012 rev4 and the TER-013 rev2 compatibility derivative.
3. Close the outstanding provenance and rights evidence before any public/commercial release.

## 8. Preservation and action boundary

No commit, push, PR, merge, deployment, or branch switch was performed. Existing uncommitted work was retained. Rev3 source and approval records were not overwritten.
