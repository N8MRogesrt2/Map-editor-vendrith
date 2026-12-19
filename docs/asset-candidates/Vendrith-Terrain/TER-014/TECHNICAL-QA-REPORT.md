# TECHNICAL-QA-REPORT — TER-014: Gravel Base Terrain

- **Asset ID:** `TER-014`
- **File Diuji:** `TER-014/TER-014-gravel-base.png` (beserta `TER-014-preview.png`, `TER-014-tiling-preview.png`, dan arsip paket)
- **Target Repository:** `rakarakaa775/Map-editor-vendrith`
- **Lokasi Dokumentasi Target:** `docs/asset-candidates/Vendrith-Terrain/TER-014/`
- **Tanggal Pengujian Awal:** 11 Desember 2026
- **Tanggal Koreksi & Verifikasi Ulang Audit:** 11 Desember 2026
- **Metode Pengujian:** Inspeksi biner & matriks piksel otomatis via Python 3 (`Pillow` + `NumPy` + `hashlib` + `zipfile`)

---

## 1. Ringkasan Hasil Pemeriksaan Teknis Utama

| No | Parameter Pemeriksaan | Kriteria Wajib | Hasil Pengukuran Aktual | Status |
| :---: | :--- | :--- | :--- | :---: |
| 1 | Validitas Header & Format PNG | Magic bytes PNG valid (`89 50 4E 47 0D 0A 1A 0A`) & dapat didekode utuh | Header PNG valid; `PIL.Image.verify()` dan pembacaan piksel penuh berhasil tanpa galat | **PASS** |
| 2 | Dimensi Aset Utama | Tepat `64 × 64` piksel | `(64, 64)` piksel (`4.096` piksel) | **PASS** |
| 3 | Mode Warna (*Color Mode*) | `RGBA` | `RGBA` (8-bit/kanal) | **PASS** |
| 4 | Kanal Alpha & Opasitas | Seluruh piksel `alpha = 255` (`0` piksel transparan) | `min(alpha) = 255`, `max(alpha) = 255`, piksel `alpha < 255` = `0 / 4.096` | **PASS** |
| 5 | Jumlah Warna & Palet Diskrit | Palet terkendali tanpa interpolasi | `8` warna RGBA diskrit tepat sesuai tabel palet `TER-014` | **PASS** |
| 6 | Integritas Piksel (Anti-Aliasing / Blur / Gradien) | Tepi piksel keras; nol anti-aliasing, blur, maupun gradien | `100%` piksel memetakan langsung ke 8 warna palet diskrit; `0` piksel campuran/interpolasi | **PASS** |
| 7 | Kontrol Pasca-Produksi (*No Resize/Resampling*) | Tidak ada *resize* atau *resampling* setelah sintesis `64 × 64` | Diekspor langsung dari buffer asli `64 × 64` ke PNG lossless; hash biner identik | **PASS** |
| 8 | **Horizontal seam** (`x = 63 ↔ x = 0`, tepi kiri dan kanan) | Kontinu tanpa garis batas atau lonjakan kecerahan mendadak | Rasio transisi tepi `67,19%` (vs interior `63,32%`); `Δ RGB rata-rata = 13,96` (vs interior `13,12`) | **PASS** |
| 9 | **Vertical seam** (`y = 63 ↔ y = 0`, tepi atas dan bawah) | Kontinu tanpa garis batas atau lonjakan kecerahan mendadak | Rasio transisi tepi `60,94%` (vs interior `62,20%`); `Δ RGB rata-rata = 13,25` (vs interior `12,68`) | **PASS** |
| 10 | Kontinuitas Keempat Sudut | Pertemuan `(0,0)`, `(63,0)`, `(0,63)`, `(63,63)` mulus saat diulang | Keempat piksel sudut bernilai `(147,152,160,255)`, `(112,117,125,255)`, `(124,119,112,255)`, `(143,138,131,255)` — sambungan alami tanpa artefak silang | **PASS** |
| 11 | Integritas Arsip ZIP Final | ZIP dapat dibuka, `testzip()` bersih, dan seluruh isi dapat diekstrak | `zipfile.testzip() == None`; seluruh `13` file dalam `TER-014/` terekstrak utuh dengan hash identik | **PASS** |

---

## 2. Status Statistik QA Lanjutan (*Advanced QA Statistics*)

Statistik lanjutan berikut berasal dari laporan produksi awal (`v1.0-cand1`, Seed `409`). Karena skrip asli yang digunakan saat produksi tidak disertakan di dalam paket yang diaudit, angka historis tetap dipertahankan tanpa klaim reproduksi independen:

| No | Metrik Statistik Lanjutan | Nilai Tercatat (`Production-Reported`) | Status Reproduksibilitas | Keterangan Audit |
| :---: | :--- | :---: | :--- | :--- |
| 1 | Autokorelasi sekunder maksimum (`lag > 3,5` px) | `0,0602` | `PRODUCTION-REPORTED — INDEPENDENT REPRODUCTION PENDING` | `NOT REPRODUCED — SOURCE SCRIPT NOT PROVIDED` |
| 2 | Rasio energi spektral diagonal-vs-aksial | `0,9012` | `PRODUCTION-REPORTED — INDEPENDENT REPRODUCTION PENDING` | `NOT REPRODUCED — SOURCE SCRIPT NOT PROVIDED` |
| 3 | Korelasi horizontal flip (`r_hflip`) | `-0,0053` | `PRODUCTION-REPORTED — INDEPENDENT REPRODUCTION PENDING` | `NOT REPRODUCED — SOURCE SCRIPT NOT PROVIDED` |
| 4 | Korelasi vertical flip (`r_vflip`) | `-0,0151` | `PRODUCTION-REPORTED — INDEPENDENT REPRODUCTION PENDING` | `NOT REPRODUCED — SOURCE SCRIPT NOT PROVIDED` |
| 5 | Korelasi rotasi 180° (`r_rot180`) | `-0,0078` | `PRODUCTION-REPORTED — INDEPENDENT REPRODUCTION PENDING` | `NOT REPRODUCED — SOURCE SCRIPT NOT PROVIDED` |
| 6 | Sebaran luminansi antar-blok `16 × 16` | `std 1,2123` | `PRODUCTION-REPORTED — INDEPENDENT REPRODUCTION PENDING` | `NOT REPRODUCED — SOURCE SCRIPT NOT PROVIDED` |

---

## 3. Pemeriksaan File Preview

| File | Dimensi | Mode | Alpha Min/Max | Jumlah Warna | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| `TER-014-preview.png` | `256 × 256` px | `RGBA` | `255 / 255` | `8` warna | **PASS** |
| `TER-014-tiling-preview.png` | `192 × 192` px | `RGBA` | `255 / 255` | `8` warna | **PASS** |

---

## 4. Verifikasi Checksum SHA-256 Artefak PNG

- **`TER-014/TER-014-gravel-base.png`:**
  `0d9b6a059c348f2fda9da419f548f3ced9594a20eb07d86b720ac6e2b951800d`
- **`TER-014/TER-014-preview.png`:**
  `48586bc5815da1c89a4bcc8494f3a58fcff19cd435383ea7d1978f382acb6be8`
- **`TER-014/TER-014-tiling-preview.png`:**
  `990b7b2b42e99d3a41d5a54bc107806c92ff089da9b98c1ae4066d9910b9ca87`

> **Catatan Tata Kelola QA:** Pemeriksaan PNG utama, kedua preview, sambungan *horizontal seam* (`x = 63 ↔ x = 0`), *vertical seam* (`y = 63 ↔ y = 0`), dan integritas arsip telah diverifikasi ulang secara independen. Statistik lanjutan berstatus `PRODUCTION-REPORTED — INDEPENDENT REPRODUCTION PENDING` (`NOT REPRODUCED — SOURCE SCRIPT NOT PROVIDED`). Persetujuan akhir tetap berada pada pemilik proyek **Vendrith World**.
