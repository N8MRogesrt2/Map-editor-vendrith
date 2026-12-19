# TER-015 — Mud Base Terrain (Production Candidate)

- **Asset ID:** `TER-015`
- **Asset Name:** `Mud Base Terrain`
- **Asset Pack:** Vendrith Map Asset Pack — Terrain Pack v1.1
- **Target Repository:** `rakarakaa775/Map-editor-vendrith`
- **Terrain Standard:** `docs/standards/terrain-asset-standard.md`
- **Current Status:** **OWNER-APPROVED CANDIDATE (v3) — RELEASE HOLD**

---

## 1. Package Structure

```text
TER-015-Mud-Base/
├── TER-015-mud-base.png                  # Preserved historical v2 source; not the selected revision
├── documentation/
│   ├── production_report.md              # Full production methodology, runtime spec, and audit summary
│   ├── technical_qa_report.md            # Technical checks (resolution, alpha, colors, seams, SHA-256, repro)
│   ├── visual_qa_report.md               # Visual & 3x3 repetition evaluation (CONDITIONAL PASS)
│   ├── asset_metadata.json               # Machine-readable asset manifest
│   ├── color_palette.json                # Exact 8-color palette with HEX, RGBA, pixel counts, and roles
│   ├── README.md                         # Package overview and runtime integration specification
│   └── PROVENANCE.md                     # Origin, tool disclosure, generator recovery, and reproducibility
├── qa-evidence/
│   ├── mud-base-preview.png              # 100% scale (64x64) reference preview
│   ├── mud-base-3x3-test.png             # 3x3 tiled grid (192x192) seamlessness & repetition test
│   ├── mud-base-200-percent.png          # 200% nearest-neighbor magnification (128x128)
│   └── mud-base-400-percent.png          # 400% nearest-neighbor magnification (256x256)
├── source/
│   ├── original_prompt.txt               # Verbatim production prompt specification
│   ├── generate_ter015_mud_base.py       # Recovered deterministic generator script (RNG_SEED = 202604152)
│   └── revision_history.md               # Revision log (v1 -> v2 -> v2.1 documentation revision)
└── SHA256SUMS.txt                        # SHA-256 checksums for all files in this package
```

## 2. Technical & Runtime Specifications (`docs/standards/terrain-asset-standard.md`)
- **Source Asset Resolution:** `64 × 64` pixels
- **Runtime Logical Cell:** `32 × 32` pixels
- **Runtime Mapping:** **One `64 × 64` source tile is rendered onto one `32 × 32` logical cell at `2:1` scale** (`1 source tile [64 × 64 px] → 1 logical cell [32 × 32 px]`).
- **Sampling Method:** `nearest-neighbor`
- **Prohibited Filtering:** Do **not** use `bilinear` or `bicubic` filtering.
- **Format & Color Mode:** `PNG`, `RGBA`, `Alpha = 255` (fully opaque)
- **Projection & Style:** Orthographic top-down HD pixel art
- **Unique Colors:** `8` discrete earthy mud colors
- **Historical v2 PNG SHA-256:** `bd3f44aa38a255f5c46dfce51ae34714eeafb109970a75b5b5db341007ef908e`
- **Current owner-approved v3 PNG SHA-256:** `80881df8ee403a28921c379038ca09181ec9c3919e17d51a4548bc11634ae2f3`

## 3. Tile Usage & Integration Notes
- Designed as a **seamless base terrain tile** (`intended_use: "Seamless terrain tile"`, `semantic_key: "terrain.base.mud"`).
- Render each `64 × 64` source tile into a single `32 × 32` logical map cell (`2:1` pixel density) using strict `nearest-neighbor` sampling with `bilinear` and `bicubic` filtering disabled.
- **Runtime Renderer Status:** `NOT SUPPORTED / NOT INTEGRATED` for mud in the 2026-12-18 renderer inspection. A later 2026-12-19 repository audit found an exact-hash v3 copy at `assets/terrain/mud/mud_base.png`, but no application/renderer reference. File presence is not renderer integration.
- **Integration Gate:** v3 is owner-approved as an asset selection only. Do not mark integrated or runtime-ready until the terrain type/registry and renderer path are implemented and verified.

## 4. QA, Reproducibility & License Summary
- **Technical QA:** `PASS` on format, dimensions, opacity, 8-color palette, edge/corner seamlessness, and byte-for-byte generator reproduction (`source/generate_ter015_mud_base.py`). Direct visual differentiation against `TER-002`, `TER-014`, and `TER-012` was completed on 2026-12-18 and passed; runtime renderer integration remains `NOT TESTED`.
- **Visual QA & 3 × 3 Repetition Evaluation:** **`B. CONDITIONAL PASS — seamless tetapi repetisi cukup terlihat`** (see `documentation/visual_qa_report.md`).
- **License Status:** `UNKNOWN / NOT CLEARED`.
- **Owner decision:** v3 exact-hash approval recorded 2026-12-18; see `../variants/v3/OWNER-APPROVAL-ADDENDUM-2026-12-18.md`.
- **Current gate summary:** seamless/repetition QA `CONDITIONAL PASS`; renderer `NOT SUPPORTED / NOT INTEGRATED`; license/rights `UNKNOWN / NOT CLEARED`; release `HOLD`.
- Current reconciled status: `RELEASE-STATUS.md` and `STATUS-RECONCILIATION-2026-12-19.md`. Historical QA reports are preserved unchanged.
