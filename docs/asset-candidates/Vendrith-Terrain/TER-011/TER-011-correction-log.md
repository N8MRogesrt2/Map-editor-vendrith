# TER-011 Documentation Correction & Immutable Source Verification Log

- **Project:** Vendrith Map Editor
- **Asset Series:** `TER-011` — Shallow Water <-> Deep Water Transition
- **Baseline Archive:** `TER-011-shallow-deep-water-transition-deliverables.zip` (`18` files, `267,440` bytes, `SHA-256: 5a8a0cd8c544276061a4a99ae281c6a77dce28db48b3a9e5a8b7d0877294487b`)
- **Corrected Archive:** `TER-011-shallow-deep-water-transition-deliverables-corrected.zip` (`21` files)
- **Correction Date:** `2026-12-10 15:20:06 UTC`
- **Classification:** `CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL`

---

## 1. Changed & Added Documentation (`5` Files)

| Filename | Action | Reason / Scope |
| :--- | :--- | :--- |
| `TER-011-technical-qa-report.md` | **UPDATED** | Replaced unresolved `{shw_sha}` and `{dpw_sha}` placeholders with verified SHA-256 digests (`4695b1f4bc99c45ce292c100ea57bfecfba052a782d7c9717d6dc6261d1f452a` and `df935a763f3e3b9fedd4cc245d2b3f7ba8e49c254eae983b88ffeddf33bd6e09`), added `Verification Result` (`PASS`), and corrected `TER-009B-deep-water.png` byte size to `2,195` bytes (`tqa_sz=3,352`, `SHA-256: f8af653126bd9a2d94b97c4d40587909bf2d2f271ce86c531c64c4898e529cd7`). Section 2 and Section 3 technical metrics remain unchanged. |
| `TER-011-source-verification-report.md` | **ADDED** | Recorded direct binary verification evidence for `TER-009A` and `TER-009B`, located archive paths, actual byte sizes, expected-vs-actual SHA-256 comparison, verification script/output, and sandbox repository scope limitations (`svr_sz=2,833`, `SHA-256: 5cbd5976d733dbf6d7f27c41e0d81f4e7c5a919881769d1474538f2dd953e50f`). |
| `TER-011-correction-log.md` | **ADDED** | Documented exact separation between modified/added documentation files and unchanged native PNG assets, previews, comparison board, and specifications. |
| `TER-011-archive-integrity-report.md` | **ADDED** | Recorded complete `21`-file inventory, byte sizes, SHA-256 digests, `ZIP_STORED` verification, and CRC integrity checks for the corrected archive. |
| `TER-011-SHA256SUMS.txt` | **UPDATED** | Recalculated SHA-256 manifest covering all `20` payload files in the corrected archive (every file except `TER-011-SHA256SUMS.txt` itself). |

---

## 2. Unchanged Native Assets, Previews & Prior Documentation (`16` Files)

All four native `64 x 64` RGBA PNG assets, all eight tiling previews (`3x3` and `5x5`), the comparison board, the water-depth map preview, the geometry/orientation specification, and the visual inspection report remained byte-identical to the baseline archive:

| Filename | Category | Byte Size | SHA-256 Digest | Status |
| :--- | :--- | ---: | :--- | :--- |
| `TER-011-north.png` | Native PNG Asset | `2,595` | `b1987bb7ce4dd2cfaf2243c3f24f4b5cdc06346b45ec744ac9cc1891ed36ea1f` | `UNCHANGED` |
| `TER-011-east.png` | Native PNG Asset | `2,684` | `3022d0f8cdd2bb9ab293f4ab1e184f9f0c1ce489d2ea1e776d4289a0154ad4aa` | `UNCHANGED` |
| `TER-011-south.png` | Native PNG Asset | `2,654` | `d65f0d05ebb489c176fef5595fc0f6210061d5f02ae0a6051f80baed7344bb24` | `UNCHANGED` |
| `TER-011-west.png` | Native PNG Asset | `2,875` | `de31eba9c270b3cd7f08f97b131eb65214ab6f0f9727c1820bcb9d2357dbb9bd` | `UNCHANGED` |
| `previews/TER-011-north-preview-3x3.png` | Preview / Board PNG | `8,544` | `feb7b7ae053d761d6dfaf3829dbbd60b32c0ff48ab586f2a949e83566865a971` | `UNCHANGED` |
| `previews/TER-011-north-preview-5x5.png` | Preview / Board PNG | `15,926` | `a14519edd160eb72503712321727a551ca90b3f0a2d871219f5ad4c64770986c` | `UNCHANGED` |
| `previews/TER-011-east-preview-3x3.png` | Preview / Board PNG | `8,692` | `226d41037e1c65009082ce11e49463fea15137cb2b60d913e7348889ad4e87af` | `UNCHANGED` |
| `previews/TER-011-east-preview-5x5.png` | Preview / Board PNG | `16,096` | `46e354ce53bc21cb20cbc54092810f7e4a96d9ad14c656e223c0bd1a517508b5` | `UNCHANGED` |
| `previews/TER-011-south-preview-3x3.png` | Preview / Board PNG | `8,631` | `7232935b29bb4310440b95d7ef1cfbe4d7761c7a3ee6bc3d42b015c1d780da83` | `UNCHANGED` |
| `previews/TER-011-south-preview-5x5.png` | Preview / Board PNG | `16,097` | `cc7e8d21c155356b29a011dd1e63973a320751af2969b27c97a33092a297900a` | `UNCHANGED` |
| `previews/TER-011-west-preview-3x3.png` | Preview / Board PNG | `9,301` | `58453b627a56caef9c8307306b70b3d5032c9bde121d0594d76fafa4105f01e2` | `UNCHANGED` |
| `previews/TER-011-west-preview-5x5.png` | Preview / Board PNG | `17,152` | `ef7d7dd89514f23894cac3b73d2d8e8670642196d9efbf26064a509be5ccafa3` | `UNCHANGED` |
| `previews/TER-011-comparison-board.png` | Preview / Board PNG | `122,082` | `40efb97f8081a7510c061f98fd8abe1b299dd462a3f45818390906378a680a78` | `UNCHANGED` |
| `previews/TER-011-water-depth-map-preview.png` | Preview / Board PNG | `23,796` | `d0fe6eec25ae690b2c8fe803d098c2700c8b85acc1d433fda28c204c627605ae` | `UNCHANGED` |
| `TER-011-geometry-orientation-spec.md` | Documentation (Unchanged) | `2,478` | `e224747c473a0356f5c8b512f7b09856f1f9b33f5fd830ce79cbe8d092905026` | `UNCHANGED` |
| `TER-011-visual-inspection-report.md` | Documentation (Unchanged) | `1,016` | `7eb96195d5af8d2f0081bb5998f3c4650c8b98feaf5b5f04992990ec540ae092` | `UNCHANGED` |
