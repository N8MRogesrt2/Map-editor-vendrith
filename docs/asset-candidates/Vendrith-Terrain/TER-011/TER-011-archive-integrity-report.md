# TER-011 Archive Integrity Report

- **Project:** Vendrith Map Editor
- **Asset Series:** `TER-011` — Shallow Water <-> Deep Water Transition
- **Archive Filename:** `TER-011-shallow-deep-water-transition-deliverables-corrected.zip`
- **Compression Method:** `ZIP_STORED` (all `21` entries)
- **Total Packaged Entries:** `21` (`20` payload files listed in `TER-011-SHA256SUMS.txt` + `TER-011-SHA256SUMS.txt` itself)
- **Verification Timestamp:** `2026-12-10 15:20:06 UTC`
- **Classification:** `CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL`

---

## 1. Verified Payload Inventory (`19` Content Files + Self + Manifest)

| Filename | Compression | Size (Bytes) | SHA-256 Digest |
| :--- | :--- | ---: | :--- |
| `previews/TER-011-comparison-board.png` | `ZIP_STORED` | `122,082` | `40efb97f8081a7510c061f98fd8abe1b299dd462a3f45818390906378a680a78` |
| `TER-011-correction-log.md` | `ZIP_STORED` | `5,060` | `9a54a29c4309aa3b56f25e05bae7555bda331056c15461ec5dcecbf9282101b1` |
| `previews/TER-011-east-preview-3x3.png` | `ZIP_STORED` | `8,692` | `226d41037e1c65009082ce11e49463fea15137cb2b60d913e7348889ad4e87af` |
| `previews/TER-011-east-preview-5x5.png` | `ZIP_STORED` | `16,096` | `46e354ce53bc21cb20cbc54092810f7e4a96d9ad14c656e223c0bd1a517508b5` |
| `TER-011-east.png` | `ZIP_STORED` | `2,684` | `3022d0f8cdd2bb9ab293f4ab1e184f9f0c1ce489d2ea1e776d4289a0154ad4aa` |
| `TER-011-geometry-orientation-spec.md` | `ZIP_STORED` | `2,478` | `e224747c473a0356f5c8b512f7b09856f1f9b33f5fd830ce79cbe8d092905026` |
| `previews/TER-011-north-preview-3x3.png` | `ZIP_STORED` | `8,544` | `feb7b7ae053d761d6dfaf3829dbbd60b32c0ff48ab586f2a949e83566865a971` |
| `previews/TER-011-north-preview-5x5.png` | `ZIP_STORED` | `15,926` | `a14519edd160eb72503712321727a551ca90b3f0a2d871219f5ad4c64770986c` |
| `TER-011-north.png` | `ZIP_STORED` | `2,595` | `b1987bb7ce4dd2cfaf2243c3f24f4b5cdc06346b45ec744ac9cc1891ed36ea1f` |
| `TER-011-source-verification-report.md` | `ZIP_STORED` | `2,833` | `5cbd5976d733dbf6d7f27c41e0d81f4e7c5a919881769d1474538f2dd953e50f` |
| `previews/TER-011-south-preview-3x3.png` | `ZIP_STORED` | `8,631` | `7232935b29bb4310440b95d7ef1cfbe4d7761c7a3ee6bc3d42b015c1d780da83` |
| `previews/TER-011-south-preview-5x5.png` | `ZIP_STORED` | `16,097` | `cc7e8d21c155356b29a011dd1e63973a320751af2969b27c97a33092a297900a` |
| `TER-011-south.png` | `ZIP_STORED` | `2,654` | `d65f0d05ebb489c176fef5595fc0f6210061d5f02ae0a6051f80baed7344bb24` |
| `TER-011-technical-qa-report.md` | `ZIP_STORED` | `3,352` | `f8af653126bd9a2d94b97c4d40587909bf2d2f271ce86c531c64c4898e529cd7` |
| `TER-011-visual-inspection-report.md` | `ZIP_STORED` | `1,016` | `7eb96195d5af8d2f0081bb5998f3c4650c8b98feaf5b5f04992990ec540ae092` |
| `previews/TER-011-water-depth-map-preview.png` | `ZIP_STORED` | `23,796` | `d0fe6eec25ae690b2c8fe803d098c2700c8b85acc1d433fda28c204c627605ae` |
| `previews/TER-011-west-preview-3x3.png` | `ZIP_STORED` | `9,301` | `58453b627a56caef9c8307306b70b3d5032c9bde121d0594d76fafa4105f01e2` |
| `previews/TER-011-west-preview-5x5.png` | `ZIP_STORED` | `17,152` | `ef7d7dd89514f23894cac3b73d2d8e8670642196d9efbf26064a509be5ccafa3` |
| `TER-011-west.png` | `ZIP_STORED` | `2,875` | `de31eba9c270b3cd7f08f97b131eb65214ab6f0f9727c1820bcb9d2357dbb9bd` |

---

## 2. Native Asset Immutability Verification

| Native Asset | Expected SHA-256 | Actual Post-Correction SHA-256 | Match |
| :--- | :--- | :--- | :--- |
| `TER-011-north.png` | `b1987bb7ce4dd2cfaf2243c3f24f4b5cdc06346b45ec744ac9cc1891ed36ea1f` | `b1987bb7ce4dd2cfaf2243c3f24f4b5cdc06346b45ec744ac9cc1891ed36ea1f` | **PASS** |
| `TER-011-east.png` | `3022d0f8cdd2bb9ab293f4ab1e184f9f0c1ce489d2ea1e776d4289a0154ad4aa` | `3022d0f8cdd2bb9ab293f4ab1e184f9f0c1ce489d2ea1e776d4289a0154ad4aa` | **PASS** |
| `TER-011-south.png` | `d65f0d05ebb489c176fef5595fc0f6210061d5f02ae0a6051f80baed7344bb24` | `d65f0d05ebb489c176fef5595fc0f6210061d5f02ae0a6051f80baed7344bb24` | **PASS** |
| `TER-011-west.png` | `de31eba9c270b3cd7f08f97b131eb65214ab6f0f9727c1820bcb9d2357dbb9bd` | `de31eba9c270b3cd7f08f97b131eb65214ab6f0f9727c1820bcb9d2357dbb9bd` | **PASS** |

---

## 3. Archive & Manifest Checks

1. **Manifest Coverage:** `TER-011-SHA256SUMS.txt` covers all `20` payload files (every archive entry except `TER-011-SHA256SUMS.txt` itself) — **PASS**.
2. **Compression Check:** Every entry stored with `ZIP_STORED` (`compress_type == 0`) — **PASS**.
3. **CRC-32 / Archive Integrity:** `zipfile.ZipFile.testzip()` returned `None` (`0` corrupt entries) — **PASS**.
