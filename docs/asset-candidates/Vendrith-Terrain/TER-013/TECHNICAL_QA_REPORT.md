# TECHNICAL_QA_REPORT.md — TER-013

- **Asset Series ID:** `TER-013` — Grass ↔ Stone Transition
- **QA Scope:** Producer Automated Technical Verification (`2026-12-11`)
- **Independent QA Status:** `PENDING INDEPENDENT TECHNICAL QA`

---

## 1. Automated Verification Matrix

| Check ID | Verification Rule | Measured Result | Status |
| :--- | :--- | :--- | :--- |
| `TQA-01` | Exact `64 × 64` px dimensions on all 8 tiles | All 8 PNGs verified `64 × 64` px | **PASS (Producer)** |
| `TQA-02` | `PNG` `RGBA` 8-bit/channel format & `100%` opacity (`Alpha = 255`) | `4,096 / 4,096` pixels opaque (`min = 255`, `max = 255`) across all 8 tiles | **PASS (Producer)** |
| `TQA-03` | Strict palette membership (`8` `TER-001` colors + `7` `TER-012` colors) | `0` foreign or interpolated RGB colors across all `32,768` pixels | **PASS (Producer)** |
| `TQA-04` | Immutable source SHA-256 integrity (`TER-001` & `TER-012`) | `TER-001` (`97682afaae999f28...`) and `TER-012` (`7471a1a031db2c33...`) verified bit-exact | **PASS (Producer)** |
| `TQA-05` | Cardinal lateral tiling continuity (`north`, `south`, `east`, `west`) | `0` terrain-class edge mismatches across `x = 63 | x = 0` and `y = 63 | y = 0` | **PASS (Producer)** |
| `TQA-06` | `5 × 5` World-Map Autotile Composite (`TER-001` + 8 `TER-013` + `TER-012`) | `0` terrain-class boundary mismatches across all `40` internal tile borders | **PASS (Producer)** |
| `TQA-07` | SHA-256 checksum manifest completeness | All 8 tiles + contact sheet recorded in `SHA256SUMS.txt` | **PASS (Producer)** |

---

## 2. Per-Tile Coverage & Integrity Summary

| Tile Filename | Stone Coverage (`TER-012`) | Grass Coverage (`TER-001`) | Unique Colors | Size (Bytes) |
| :--- | ---: | ---: | ---: | ---: |
| `TER-013-north.png` | `49.32%` | `50.68%` | `15` | `3892` |
| `TER-013-east.png` | `49.24%` | `50.76%` | `15` | `4084` |
| `TER-013-south.png` | `49.27%` | `50.73%` | `15` | `3908` |
| `TER-013-west.png` | `49.24%` | `50.76%` | `15` | `4201` |
| `TER-013-northeast.png` | `21.22%` | `78.78%` | `15` | `4774` |
| `TER-013-southeast.png` | `18.63%` | `81.37%` | `15` | `4801` |
| `TER-013-southwest.png` | `18.09%` | `81.91%` | `14` | `4934` |
| `TER-013-northwest.png` | `20.70%` | `79.30%` | `15` | `4920` |


## Independent QA status update — 2026-12-11

The producer self-check status above is historical. A separate tool-based independent technical re-verification is now recorded at `docs/qa/terrain/TER-013/TER-013-INDEPENDENT-QA-2026-12-11.md`. Current independent technical disposition: **PASS WITH SOURCE-RIM QUALIFICATION**. Independent visual sign-off and rights/provenance release gates remain open.
