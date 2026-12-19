# Revision Changelog — TER-004 v1.0 (`qa-revision1` & `qa-revision2`)

- **Project:** Vendrith Map Asset Pack
- **Asset ID:** `TER-004` — Grass Edge / Cliff Top Transition (`v1.0`)
- **Current Revision:** `qa-revision2` (`Archive Integrity Reconciliation`)
- **Status:** `CANDIDATE — ARCHIVE INTEGRITY RECONCILIATION COMPLETE — AWAITING OWNER REVIEW`
- **Repository Integration:** `NOT_INTEGRATED` (No Git commit/push, no `World-of-vendrith` modification, no source asset replacement)

## 1. Archive Lineage & Binary Reconciliation (`qa-revision2`)

| Archive Stage | Filename | Workspace Size | Workspace Full SHA-256 | External Reported Observation | Disposition |
| :--- | :--- | :---: | :--- | :--- | :--- |
| Initial Candidate (`v1.0`) | `TER-004-grass-edge-cliff-top-v1.zip` | `132130` B | `7fc342c2233fd718686d2d32f1f0b8810f9a8f1a7ce658c20017821d866c8c15` | `119,353` B (`b537b92d...`) — DEFLATE-recompressed external copy | Preserved untouched in `/mnt/data` |
| Documentation Revision 1 (`qa-revision1`) | `TER-004-grass-edge-cliff-top-v1-qa-revision1.zip` | `128567` B | `1d94a732848dc5435637d6be04715ae2e70d50e057d6aa982b405d248b0adc57` | `129,106` B (`956bb6a4...`) — OS-repacked external copy | Preserved untouched in `/mnt/data` |
| Archive Reconciliation (`qa-revision2`) | `TER-004-grass-edge-cliff-top-v1-qa-revision2.zip` | See final report | See final report | Active controlled revision output | Created without overwriting prior archives |

## 2. Summary of Changes in `qa-revision2`
1. **Added `archive_integrity_reconciliation.md`:** Full binary forensic comparison between `/mnt/data/TER-004-grass-edge-cliff-top-v1.zip` (`132,130` bytes, `ZIP_STORED`) and `/mnt/data/TER-004-grass-edge-cliff-top-v1-qa-revision1.zip` (`128,567` bytes, `ZIP_DEFLATED`), documenting compression methods, entry order, timestamps, UNIX permissions, extra fields, payload checksums, and root causes of the external `119,353`-byte and `129,106`-byte container differences.
2. **Updated `metadata.json`:** Recorded full SHA-256 digests and actual byte sizes for both workspace archives (`132,130` B and `128,567` B), documented the external library container observations (`119,353` B / `b537b92d...` and `129,106` B / `956bb6a4...`) transparently without fabricating unavailable digests, and updated status to `CANDIDATE — ARCHIVE INTEGRITY RECONCILIATION COMPLETE — AWAITING OWNER REVIEW`.
3. **Updated `revision_changelog.md` & `SHA256SUMS`:** Recorded complete before/after hashes across `qa-revision1` → `qa-revision2` and recalculated `SHA256SUMS` over all 13 payload files.
4. **Preserved All 7 PNGs & Prior QA Reports:** All 7 PNGs (`TER-004-A..D.png`, `previews/preview_3x3.png`, `previews/preview_5x5.png`, `previews/variant_comparison.png`) remain 100% byte-for-byte identical to `v1.0`. Technical QA reports from `qa-revision1` (`seam_diagnostic.md`, `visual_qa_report.md`, `pixel_provenance_audit.md`) are preserved intact.

## 3. File-by-File Comparison (`qa-revision1` → `qa-revision2`)
| File | Action | `qa-revision1` Size | `qa-revision2` Size | `qa-revision1` SHA-256 | `qa-revision2` SHA-256 |
| :--- | :---: | :---: | :---: | :--- | :--- |
| `TER-004-A.png` | `UNCHANGED (PRESERVED)` | `3599` | `3599` | `a6288244d0682263ff267b016b3dab691a36450074ba7d324e4673f542910436` | `a6288244d0682263ff267b016b3dab691a36450074ba7d324e4673f542910436` |
| `TER-004-B.png` | `UNCHANGED (PRESERVED)` | `3721` | `3721` | `7874f4a2583763410778740858d0d6d39082fd56a196c7dff2857df8b4896604` | `7874f4a2583763410778740858d0d6d39082fd56a196c7dff2857df8b4896604` |
| `TER-004-C.png` | `UNCHANGED (PRESERVED)` | `3672` | `3672` | `3f9e89c647955dd879afcd79fcba9b00f058d35b65920f2bb5621aa9982a0beb` | `3f9e89c647955dd879afcd79fcba9b00f058d35b65920f2bb5621aa9982a0beb` |
| `TER-004-D.png` | `UNCHANGED (PRESERVED)` | `3812` | `3812` | `d7aed42325edb34b5df0ae8bc3fd1b5a18e8c18cf3d198e8df9178473a80493d` | `d7aed42325edb34b5df0ae8bc3fd1b5a18e8c18cf3d198e8df9178473a80493d` |
| `previews/preview_3x3.png` | `UNCHANGED (PRESERVED)` | `17286` | `17286` | `e54ff17ddc425966d7a23c6313418be403702da61684abfe11fcfae9f50e7cec` | `e54ff17ddc425966d7a23c6313418be403702da61684abfe11fcfae9f50e7cec` |
| `previews/preview_5x5.png` | `UNCHANGED (PRESERVED)` | `33333` | `33333` | `f8f1d890b8407f97155faad0ab569c88fe897d2fa5cc454b85a06b8dcfcc0d17` | `f8f1d890b8407f97155faad0ab569c88fe897d2fa5cc454b85a06b8dcfcc0d17` |
| `previews/variant_comparison.png` | `UNCHANGED (PRESERVED)` | `48976` | `48976` | `dcc8cceca9a052edc2a364504ea4b281d06432f6eadb1bd009afcc90b9a5aea5` | `dcc8cceca9a052edc2a364504ea4b281d06432f6eadb1bd009afcc90b9a5aea5` |
| `seam_diagnostic.md` | `UNCHANGED FROM REV1` | `6907` | `6907` | `2f4d9bcb464fd20fbad3fbb272c63605c46ca8437e07cc8fab83859fd45ffd28` | `2f4d9bcb464fd20fbad3fbb272c63605c46ca8437e07cc8fab83859fd45ffd28` |
| `visual_qa_report.md` | `UNCHANGED FROM REV1` | `4726` | `4726` | `49b2150eb590510f85643c11151e85b7b5d458b2d8ba2047a1e71477e9bbd1ac` | `49b2150eb590510f85643c11151e85b7b5d458b2d8ba2047a1e71477e9bbd1ac` |
| `pixel_provenance_audit.md` | `UNCHANGED FROM REV1` | `8135` | `8135` | `780c777e4de3aa4ab1d537c4455a6ad5d661de0ba52752f0c6a8dd6fdc79f572` | `780c777e4de3aa4ab1d537c4455a6ad5d661de0ba52752f0c6a8dd6fdc79f572` |
| `archive_integrity_reconciliation.md` | `ADDED IN REV2` | — | `11778` | `N/A (New Reconciliation Report)` | `c32bc1b191d75d72aa5707ec9e30feb04747cd766fbc99e1b3d6a2fe92626b30` |
| `metadata.json` | `UPDATED IN REV2` | `10305` | `13292` | `3c2144fb3ff4849a8c679dd0dfaf43920f3f6560864ab6b6a17f2e7fe44278f2` | `4f107175ce6261486366e16cc9065d2c37b02ca466dcdd1548dd6a95e968ea51` |
| `revision_changelog.md` | `UPDATED IN REV2` | `7563` | — | `49b6dee13333924819a5b2cfa77106b77ddb5418f0e002b8cffafcf4ccee303f` | `SELF-REFERENTIAL (see SHA256SUMS)` |
| `SHA256SUMS` | `UPDATED IN REV2` | `1004` | — | `7a036c0a7c3029fdbfcf52436b0056d30d05387ecb588fa699b3dabf1008fd59` | `FINALIZED LAST (see SHA256SUMS)` |
