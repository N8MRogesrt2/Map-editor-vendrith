# TER-016 — Forest Floor Base Terrain

**Vendrith Map Asset Pack — Terrain Pack v1.1**  
**Target Repository:** `rakarakaa775/Map-editor-vendrith`  
**Classification:** `PRODUCTION CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL`

## Overview

`TER-016-forest-floor.png` is a standalone `64 × 64` pixel, `RGBA` (fully opaque, `Alpha = 255`), seamless toroidal HD pixel-art base terrain tile depicting an established forest floor covered in decomposing leaf litter, broken organic leaf fragments, and compacted dark humus.

## Package Contents

- `TER-016-forest-floor.png` — Native `64 × 64` RGBA source terrain tile (`SHA-256: c6994db294fd928a84c01814d80875516b68bd36eb0b5707b18aae9d880dacfd`)
- `SHA256SUMS.txt` — SHA-256 integrity manifest covering all package deliverables
- `documentation/` — Production brief, production report, technical QA report, visual QA report, JSON metadata/palette specs, provenance, license record, owner approval record, and release status
- `qa-evidence/` — Native `100%` preview (`64 × 64`), `200%` (`128 × 128`), `400%` (`256 × 256`), `3 × 3` tiled grid (`192 × 192`), and `5 × 5` tiled grid (`320 × 320`) verification renders
- `source/` — Verbatim production prompt, iteration history, and deterministic Python synthesis script (`generation_source_or_script.py`)

## Key Specifications

| Parameter | Value |
| :--- | :--- |
| **Asset ID** | `TER-016` |
| **Asset Name** | Forest Floor Base Terrain |
| **Category** | Ground Terrain — Base Tile |
| **Native Resolution** | `64 × 64` pixels |
| **Runtime Logical Scale** | `32 × 32` pixels (where consuming renderer uses 2:1 scaling) |
| **Format / Color Mode** | PNG / RGBA (`Alpha = 255`, 100% opaque) |
| **Palette Count** | `8` discrete colors |
| **Tiling Mode** | Seamless toroidal |
| **Production Date** | `2026-12-16` |
| **License Status** | `UNKNOWN` (pending Vendrith World legal/rights review) |
