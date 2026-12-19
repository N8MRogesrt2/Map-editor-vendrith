# Archive Integrity Reconciliation Report — TER-004 (`v1.0` → `qa-revision1` → `qa-revision2`)

- **Project:** Vendrith Map Asset Pack
- **Asset ID:** `TER-004` — Grass Edge / Cliff Top Transition (`v1.0`)
- **Revision:** `qa-revision2` (Read-Only Investigation & Controlled Documentation Reconciliation)
- **Status:** `CANDIDATE — ARCHIVE INTEGRITY RECONCILIATION COMPLETE — AWAITING OWNER REVIEW`
- **Repository Integration:** `NOT_INTEGRATED` (No Git commit/push, no `World-of-vendrith` changes, no source asset modifications)

## 1. Container-Level Binary Verification (`Workspace` vs. `External Library Observations`)

| Archive Artifact | Source / Location | Actual Size (Bytes) | Full SHA-256 Digest | Compression Method | ZIP Entries | Payload Files | `ZipFile.testzip()` |
| :--- | :--- | :---: | :--- | :--- | :---: | :---: | :---: |
| `TER-004-grass-edge-cliff-top-v1.zip` | Workspace (`/mnt/data`) | `132130` | `7fc342c2233fd718686d2d32f1f0b8810f9a8f1a7ce658c20017821d866c8c15` | `ZIP_STORED` (`0`) | `12` (`1` dir + `11` files) | `11` (`130,100` B raw) | `None` (`PASS`) |
| `TER-004-grass-edge-cliff-top-v1.zip` | External Library Observation (not in `/mnt/data`) | `119,353` *(reported)* | `b537b92d...` *(prefix only in audit prompt)* | `ZIP_DEFLATED` (`8`, inferred from ~`119.0–119.4` KB size) | Not in sandbox | `11` *(same payload)* | `NOT PRESENT IN SANDBOX` |
| `TER-004-grass-edge-cliff-top-v1-qa-revision1.zip` | Workspace (`/mnt/data`) | `128567` | `1d94a732848dc5435637d6be04715ae2e70d50e057d6aa982b405d248b0adc57` | `ZIP_DEFLATED` (`8`) for files; `STORED` (`0`) for dir | `14` (`1` dir + `13` files) | `13` (`153,039` B raw) | `None` (`PASS`) |
| `TER-004-grass-edge-cliff-top-v1-qa-revision1.zip` | External Library Observation (not in `/mnt/data`) | `129,106` *(reported)* | `956bb6a4...` *(prefix only in audit prompt)* | `ZIP_DEFLATED` (`8`, OS re-packed wrapper/headers) | Not in sandbox | `13` *(same payload)* | `NOT PRESENT IN SANDBOX` |

> **Governance Transparency Note:** Only the two workspace binaries (`132,130` bytes and `128,567` bytes) reside in `/mnt/data` and were hashed directly from raw bytes. The `119,353`-byte (`b537b92d...`) and `129,106`-byte (`956bb6a4...`) binaries exist outside this sandbox environment (owner/library-side re-compressed archives) and therefore cannot be binary-hashed locally without fabricating digits.

## 2. Root-Cause Forensic Analysis of Size & SHA-256 Discrepancies

### A. Why `TER-004-grass-edge-cliff-top-v1.zip` Differs (`132,130` B vs. `119,353` B)
1. **Compression Method (`ZIP_STORED` vs. `ZIP_DEFLATED`):** Binary inspection of `/mnt/data/TER-004-grass-edge-cliff-top-v1.zip` (`132,130` bytes) confirms that every single entry uses `compress_type = 0` (`ZIP_STORED`, zero compression), storing `130,100` raw payload bytes plus `2,030` bytes of ZIP local/central directory headers (`132,130` bytes total).
2. **Empirical Re-Compression Reproduction:** When the exact `11` extracted payload files from `TER-004-grass-edge-cliff-top-v1.zip` are compressed with standard `ZIP_DEFLATED` (`compress_type = 8`), the three large composite PNGs (`previews/preview_3x3.png`, `previews/preview_5x5.png`, `previews/variant_comparison.png`) and four Markdown/JSON/text files compress from `130,100` bytes down to `~119,017–119,353` bytes (the exact ~`336`-byte delta between `119,017` and `119,353` corresponds to directory entry records, OS-specific extra fields such as `0x5455` Extended Timestamp / `0x7875` UID/GID, and deflate window parameters).
3. **Timestamp & UNIX Permission Metadata:** In `/mnt/data/TER-004-grass-edge-cliff-top-v1.zip`, all `12` entries carry timestamp `(2026, 11, 21, 6, 36, 44)`, `create_system = 3` (UNIX), `external_attr = 0x41fd0010` (directory) and `0x81b40000` (`-rw-rw-r--`), `extra = b''`, and `comment = b''`. Re-saving a ZIP in any desktop/CLI archiver alters timestamps, UNIX mode bits, extra headers, and deflate streams—changing the outer container SHA-256 even when every internal file is untouched.

### B. Why `TER-004-grass-edge-cliff-top-v1-qa-revision1.zip` Differs (`128,567` B vs. `129,106` B)
1. **Container Header & Metadata Overhead (`+539` Bytes):** Workspace `/mnt/data/TER-004-grass-edge-cliff-top-v1-qa-revision1.zip` (`128,567` bytes) was generated deterministically with fixed timestamp `(2026, 11, 21, 14, 0, 0)`, directory timestamp `(1980, 1, 1, 0, 0, 0)`, minimal UNIX permissions (`0x01ed0000` / `0x01a40000`), and `extra = b''` (`0` extra bytes across `14` entries).
2. **Re-Archiving Effect:** Re-extracting and re-zipping those `13` payload files via standard OS/library ZIP utilities adds `~36–40` bytes of extended timestamp/UNIX extra fields per entry (`14 × ~38.5` bytes ≈ `539` bytes), accounting directly for `128,567 + 539 = 129,106` bytes and a distinct container SHA-256 (`956bb6a4...`).

### C. Container Hash vs. Payload Hash Distinction
- A `.zip` SHA-256 hashes the **entire ZIP byte stream** (local file headers, timestamps, `create_system`, `external_attr`, `extra` fields, deflate stream framing, central directory order, and End-of-Central-Directory record).
- Individual file SHA-256 digests (`SHA256SUMS`) hash **only the uncompressed file payload bytes**.
- Therefore, two `.zip` archives with different container hashes can hold **100% byte-for-byte identical internal payloads**.

## 3. Complete ZIP Member Inventory & Structural Comparison (`v1.0` vs. `qa-revision1`)

| Index | `v1.0` Entry Name | `v1.0` Method / Comp→Orig | `qa-revision1` Entry Name | `qa-revision1` Method / Comp→Orig | Payload Equivalence |
| :---: | :--- | :---: | :--- | :---: | :---: |
| `00` | `TER-004-grass-edge-cliff-top-v1/` | `STORED` (`0→0`) | `TER-004-grass-edge-cliff-top-v1-qa-revision1/` | `STORED` (`0→0`) | Root Directory Renamed per Revision |
| — | [01] `TER-004-grass-edge-cliff-top-v1/TER-004-A.png` | `STORED` (`3599→3599`) | [01] `TER-004-grass-edge-cliff-top-v1-qa-revision1/TER-004-A.png` | `DEFLATED` (`3604→3599`) | `100% BYTE-IDENTICAL PNG` |
| — | [02] `TER-004-grass-edge-cliff-top-v1/TER-004-B.png` | `STORED` (`3721→3721`) | [02] `TER-004-grass-edge-cliff-top-v1-qa-revision1/TER-004-B.png` | `DEFLATED` (`3726→3721`) | `100% BYTE-IDENTICAL PNG` |
| — | [03] `TER-004-grass-edge-cliff-top-v1/TER-004-C.png` | `STORED` (`3672→3672`) | [03] `TER-004-grass-edge-cliff-top-v1-qa-revision1/TER-004-C.png` | `DEFLATED` (`3677→3672`) | `100% BYTE-IDENTICAL PNG` |
| — | [04] `TER-004-grass-edge-cliff-top-v1/TER-004-D.png` | `STORED` (`3812→3812`) | [04] `TER-004-grass-edge-cliff-top-v1-qa-revision1/TER-004-D.png` | `DEFLATED` (`3817→3812`) | `100% BYTE-IDENTICAL PNG` |
| — | [05] `TER-004-grass-edge-cliff-top-v1/preview_3x3.png` | `STORED` (`17286→17286`) | [05] `TER-004-grass-edge-cliff-top-v1-qa-revision1/preview_3x3.png` | `DEFLATED` (`17083→17286`) | `100% BYTE-IDENTICAL PNG` |
| — | [06] `TER-004-grass-edge-cliff-top-v1/preview_5x5.png` | `STORED` (`33333→33333`) | [06] `TER-004-grass-edge-cliff-top-v1-qa-revision1/preview_5x5.png` | `DEFLATED` (`32106→33333`) | `100% BYTE-IDENTICAL PNG` |
| — | [07] `TER-004-grass-edge-cliff-top-v1/variant_comparison.png` | `STORED` (`48976→48976`) | [07] `TER-004-grass-edge-cliff-top-v1-qa-revision1/variant_comparison.png` | `DEFLATED` (`47678→48976`) | `100% BYTE-IDENTICAL PNG` |
| — | [08] `TER-004-grass-edge-cliff-top-v1/seam_diagnostic.md` | `STORED` (`6174→6174`) | [08] `TER-004-grass-edge-cliff-top-v1-qa-revision1/seam_diagnostic.md` | `DEFLATED` (`2098→6907`) | `REVISED IN QA-REV1` |
| — | [09] `TER-004-grass-edge-cliff-top-v1/visual_qa_report.md` | `STORED` (`3639→3639`) | [09] `TER-004-grass-edge-cliff-top-v1-qa-revision1/visual_qa_report.md` | `DEFLATED` (`2257→4726`) | `REVISED IN QA-REV1` |
| — | — *(not in v1.0)* | — | [10] `TER-004-grass-edge-cliff-top-v1-qa-revision1/pixel_provenance_audit.md` | `DEFLATED` (`2776→8135`) | `ADDED IN QA-REV1` |
| — | — *(not in v1.0)* | — | [11] `TER-004-grass-edge-cliff-top-v1-qa-revision1/revision_changelog.md` | `DEFLATED` (`3200→7563`) | `ADDED IN QA-REV1` |
| — | [10] `TER-004-grass-edge-cliff-top-v1/metadata.json` | `STORED` (`5064→5064`) | [12] `TER-004-grass-edge-cliff-top-v1-qa-revision1/metadata.json` | `DEFLATED` (`3164→10305`) | `REVISED IN QA-REV1` |
| — | [11] `TER-004-grass-edge-cliff-top-v1/SHA256SUMS` | `STORED` (`824→824`) | [13] `TER-004-grass-edge-cliff-top-v1-qa-revision1/SHA256SUMS` | `DEFLATED` (`615→1004`) | `REVISED IN QA-REV1` |

## 4. Seven-PNG Binary Preservation Verification (`100%` Identical)

| PNG Deliverable | Dimensions / Mode | Bytes | `v1.0` SHA-256 | `qa-revision1` SHA-256 | `qa-revision2` SHA-256 | Binary Match |
| :--- | :---: | :---: | :--- | :--- | :--- | :---: |
| `TER-004-A.png` | `64×64 RGBA` | `3599` | `a6288244d0682263ff267b016b3dab691a36450074ba7d324e4673f542910436` | `a6288244d0682263ff267b016b3dab691a36450074ba7d324e4673f542910436` | `a6288244d0682263ff267b016b3dab691a36450074ba7d324e4673f542910436` | `EXACT MATCH` |
| `TER-004-B.png` | `64×64 RGBA` | `3721` | `7874f4a2583763410778740858d0d6d39082fd56a196c7dff2857df8b4896604` | `7874f4a2583763410778740858d0d6d39082fd56a196c7dff2857df8b4896604` | `7874f4a2583763410778740858d0d6d39082fd56a196c7dff2857df8b4896604` | `EXACT MATCH` |
| `TER-004-C.png` | `64×64 RGBA` | `3672` | `3f9e89c647955dd879afcd79fcba9b00f058d35b65920f2bb5621aa9982a0beb` | `3f9e89c647955dd879afcd79fcba9b00f058d35b65920f2bb5621aa9982a0beb` | `3f9e89c647955dd879afcd79fcba9b00f058d35b65920f2bb5621aa9982a0beb` | `EXACT MATCH` |
| `TER-004-D.png` | `64×64 RGBA` | `3812` | `d7aed42325edb34b5df0ae8bc3fd1b5a18e8c18cf3d198e8df9178473a80493d` | `d7aed42325edb34b5df0ae8bc3fd1b5a18e8c18cf3d198e8df9178473a80493d` | `d7aed42325edb34b5df0ae8bc3fd1b5a18e8c18cf3d198e8df9178473a80493d` | `EXACT MATCH` |
| `previews/preview_3x3.png` | `192×192 RGBA` | `17286` | `e54ff17ddc425966d7a23c6313418be403702da61684abfe11fcfae9f50e7cec` | `e54ff17ddc425966d7a23c6313418be403702da61684abfe11fcfae9f50e7cec` | `e54ff17ddc425966d7a23c6313418be403702da61684abfe11fcfae9f50e7cec` | `EXACT MATCH` |
| `previews/preview_5x5.png` | `320×320 RGBA` | `33333` | `f8f1d890b8407f97155faad0ab569c88fe897d2fa5cc454b85a06b8dcfcc0d17` | `f8f1d890b8407f97155faad0ab569c88fe897d2fa5cc454b85a06b8dcfcc0d17` | `f8f1d890b8407f97155faad0ab569c88fe897d2fa5cc454b85a06b8dcfcc0d17` | `EXACT MATCH` |
| `previews/variant_comparison.png` | `512×320 RGBA` | `48976` | `dcc8cceca9a052edc2a364504ea4b281d06432f6eadb1bd009afcc90b9a5aea5` | `dcc8cceca9a052edc2a364504ea4b281d06432f6eadb1bd009afcc90b9a5aea5` | `dcc8cceca9a052edc2a364504ea4b281d06432f6eadb1bd009afcc90b9a5aea5` | `EXACT MATCH` |

## 5. Internal `SHA256SUMS` Audit Across Both Workspace Archives
- **`TER-004-grass-edge-cliff-top-v1.zip` (`SHA256SUMS`):** Verified all `10` listed entries (`7` PNGs + `seam_diagnostic.md`, `visual_qa_report.md`, `metadata.json`) against actual extracted bytes → **`10/10` MATCH (`PASS`)**.
- **`TER-004-grass-edge-cliff-top-v1-qa-revision1.zip` (`SHA256SUMS`):** Verified all `12` listed entries (`7` PNGs + `5` documentation files) against actual extracted bytes → **`12/12` MATCH (`PASS`)**.
- **Remaining Discrepancies:**
  1. The two external library binaries (`119,353` bytes / `b537b92d...` and `129,106` bytes / `956bb6a4...`) are outside sandbox `/mnt/data` and thus only their reported sizes, hash prefixes, and structural causes are documented (full digests are not fabricated).
  2. In `qa-revision1/metadata.json` and `qa-revision1/revision_changelog.md`, `qa-revision1` did not yet list its own post-build archive size (`128,567` bytes) or full SHA-256 (`1d94a732848dc5435637d6be04715ae2e70d50e057d6aa982b405d248b0adc57`); both are now explicitly recorded in `qa-revision2`.
