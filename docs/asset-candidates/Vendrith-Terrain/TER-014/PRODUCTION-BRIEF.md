# PRODUCTION-BRIEF — TER-014: Gravel Base Terrain

## 1. Spesifikasi Produksi

| Parameter | Ketentuan Wajib |
| :--- | :--- |
| **Asset ID** | `TER-014` |
| **Nama** | Gravel Base Terrain |
| **Kategori** | Ground Terrain — Base Tile |
| **Proyek / Target Repo** | Vendrith World (`rakarakaa775/Map-editor-vendrith`) |
| **Dimensi Sumber** | Tepat `64 × 64` piksel (`4.096` piksel) |
| **Format File** | `PNG` (lossless) |
| **Color Mode** | `RGBA` |
| **Nilai Alpha** | `255` pada seluruh `4.096` piksel (100% opaque, nol transparansi) |
| **Perspektif Kamera** | *Top-down* 2D sejajar bidang tanah (bukan isometrik/perspektif) |
| **Tipe Tiling** | *Seamless toroidal tiling* (kiri↔kanan, atas↔bawah, dan 4 sudut) |
| **Ruang Lingkup** | Base tile kerikil murni (tanpa transisi `Stone ↔ Gravel` atau `Dirt ↔ Gravel`) |

## 2. Batasan Visual & Artistik

1. **Identitas Material Gravel Alami:**
   - Tersusun atas kumpulan butiran kerikil kecil hingga sedang (`diameter ~ 2–5` piksel) yang tertanam rapat pada matriks grit/pasir batu halus.
   - Warna dominan **abu-abu batu** (*stone grey*) dengan variasi mineral hangat (*feldspar/kuarsa*) yang terkendali agar tampak geologis alami.
   - Dilarang menyerupai cor beton (*concrete*), jalan batu blok (*cobblestone*), maupun lempengan batu besar (*stone slab* seperti `TER-012`).
   - Dilarang menggunakan butiran terlalu besar yang mengubah karakter tekstur menjadi tumpukan batu besar (*boulders*).
2. **Standar Teknik Pixel Art Vendrith World:**
   - Tepi piksel keras (*hard pixel edges*) dengan pencahayaan arah kiri-atas yang konsisten.
   - **Dilarang keras:** anti-aliasing, blur, gradien halus, noise fotografis, atau efek render 3D.
   - **Dilarang keras:** outline hitam di sekeliling batu, bayangan luar (*drop shadow*), bingkai (*border*), teks, watermark, atau objek dekoratif (rumput, tulang, ranting, dsb.).
3. **Kontrol Anti-Repetisi:**
   - Distribusi butiran harus merata secara makro namun acak secara mikro sehingga tidak memunculkan garis diagonal, pola roset, gugus melingkar, atau *landmark* mencolok saat diulang minimal `3 × 3`.

## 3. Kriteria Penerimaan (*Acceptance Criteria*)

Kandidat `TER-014` hanya dapat diajukan ke tahap peninjauan pemilik proyek apabila memenuhi seluruh syarat berikut:

- [x] `TER-014-gravel-base.png` tervalidasi berformat PNG asli dengan ukuran tepat `64 × 64` piksel.
- [x] Mode warna `RGBA` dengan `alpha = 255` di seluruh piksel (0 piksel transparan).
- [x] Menggunakan palet piksel diskrit (`8` warna) tanpa anti-aliasing, blur, maupun gradien.
- [x] Tidak ada *resize* atau *resampling* pasca-produksi pada file sumber `64 × 64`.
- [x] Sambungan kiri↔kanan, atas↔bawah, dan keempat sudut terbukti mulus pada grid `3 × 3` (`TER-014-tiling-preview.png`).
- [x] Seluruh 11 dokumen administrasi/QA, `MANIFEST.md`, dan `SHA256SUMS.txt` lengkap serta terverifikasi.
- [x] Tidak menimpa atau mengubah aset `TER-001` hingga `TER-013`.
- [x] **Persetujuan pemilik untuk revisi PNG utama** telah diberikan dan dicatat dalam `OWNER-APPROVAL-ADDENDUM-2026-12-11.md`; persetujuan ini tidak menutup gate provenance/legal clearance atau mengubah status `PRODUCTION CANDIDATE — RELEASE HOLD`.
