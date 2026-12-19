# TER-010 Technical QA Report — Sand <-> Shallow Water Transition

- **Project:** Vendrith Map Editor
- **Asset Series:** `TER-010` (`TER-010-north.png`, `TER-010-east.png`, `TER-010-south.png`, `TER-010-west.png`)
- **Classification:** `CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL`

---

## 1. Immutable Source Verification

| Source ID | Source File | Dimensions & Mode | Size (Bytes) | Verified SHA-256 Digest |
| :--- | :--- | :--- | ---: | :--- |
| `TER-008` | `TER-008-sand-base.png` | `64 x 64` RGBA (8-bit) | `2,873` | `6780feaf34998acd5e039811955fe60cdfa380977f508c8ef4ad9190de44a9f3` |
| `TER-009A` | `TER-009A-shallow-water.png` | `64 x 64` RGBA (8-bit) | `2,403` | `4695b1f4bc99c45ce292c100ea57bfecfba052a782d7c9717d6dc6261d1f452a` |

---

## 2. Approved 16-Color Indexed Palette (Zero Foreign or Deep Water Tones)

- **`TER-008` Sand Palette (`8` tones):** `SND0` `#9C7F5B` `(156,127,91)`, `SND1` `#AC8F69` `(172,143,105)`, `SND2` `#BB9F77` `(187,159,119)`, `SND3` `#C9AE85` `(201,174,133)`, `SND4` `#D6BD93` `(214,189,147)`, `SND5` `#E0CAA2` `(224,202,162)`, `SND6` `#E9D6B0` `(233,214,176)`, `SND7` `#F1E0BD` `(241,224,189)`.
- **`TER-009A` Shallow Water Palette (`8` tones):** `SHW0` `#3492B2` `(52,146,178)`, `SHW1` `#3FA1C0` `(63,161,192)`, `SHW2` `#4BB0CD` `(75,176,205)`, `SHW3` `#58BED9` `(88,190,217)`, `SHW4` `#66CBE4` `(102,203,228)`, `SHW5` `#76D7ED` `(118,215,237)`, `SHW6` `#88E1F4` `(136,225,244)`, `SHW7` `#9CEAFA` `(156,234,250)`.
- **Palette Disjointness & Contamination Audit:** `|{PAL_SAND} & {PAL_SHW}| = 0`; `|{PAL_TER010} \ ({PAL_SAND} | {PAL_SHW})| = 0`; `|{PAL_TER010} & {PAL_DEEP_WATER}| = 0`.

---

## 3. Per-Variant Quantitative & Boundary QA Audit

| Metric | `TER-010-north.png` | `TER-010-east.png` | `TER-010-south.png` | `TER-010-west.png` |
| :--- | :--- | :--- | :--- | :--- |
| **Dimensions & Mode** | `64 x 64` RGBA (8-bit) | `64 x 64` RGBA (8-bit) | `64 x 64` RGBA (8-bit) | `64 x 64` RGBA (8-bit) |
| **Alpha Range (`4,096` px)** | `255..255` (`100%` opaque) | `255..255` (`100%` opaque) | `255..255` (`100%` opaque) | `255..255` (`100%` opaque) |
| **Active Indexed Colors** | `16 / 16` (`0` foreign) | `16 / 16` (`0` foreign) | `16 / 16` (`0` foreign) | `16 / 16` (`0` foreign) |
| **Deep Water Leakage** | `0` pixels | `0` pixels | `0` pixels | `0` pixels |
| **Sand / Water Pixel Split** | `2,082` (`50.83%`) / `2,014` (`49.17%`) | `2,082` (`50.83%`) / `2,014` (`49.17%`) | `2,078` (`50.73%`) / `2,018` (`49.27%`) | `2,080` (`50.78%`) / `2,016` (`49.22%`) |
| **Shoreline `s(u)` Range & Wrap** | `[28, 35]`, `s(0)=34, s(63)=33` | `[27, 36]`, `s(0)=36, s(63)=36` | `[28, 35]`, `s(0)=29, s(63)=29` | `[27, 35]`, `s(0)=28, s(63)=27` |
| **Mean Tile RGB** | `(148.91, 184.65, 176.85)` | `(149.30, 185.08, 177.20)` | `(148.98, 185.24, 177.51)` | `(149.01, 185.15, 177.44)` |
| **Mean Rec.709 Luminance** | `176.49 / 255` (`69.21%`) | `176.90 / 255` (`69.37%`) | `176.97 / 255` (`69.40%`) | `176.91 / 255` (`69.38%`) |
| **Water-Edge Neighbor dRGB** | `5.56250` (exact `TER-009A` N/S baseline) | `7.39583` (exact `TER-009A` E/W baseline) | `5.56250` (exact `TER-009A` N/S baseline) | `7.39583` (exact `TER-009A` E/W baseline) |
| **Sand-Edge Neighbor dRGB** | `8.28125` (exact `TER-008` N/S baseline) | `5.25000` (exact `TER-008` E/W baseline) | `8.28125` (exact `TER-008` N/S baseline) | `5.25000` (exact `TER-008` E/W baseline) |
| **Lateral Coastal dRGB** | `9.10417` (`1`-px wrap step) | `6.42188` (`0`-px wrap step) | `4.93229` (`0`-px wrap step) | `9.46354` (`1`-px wrap step) |
| **Technical QA Status** | **PASS (Candidate)** | **PASS (Candidate)** | **PASS (Candidate)** | **PASS (Candidate)** |
