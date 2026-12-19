# TER-014 — Gravel Base Terrain

Paket produksi aset terrain untuk proyek **Vendrith World** (repository tujuan: `rakarakaa775/Map-editor-vendrith`).

## 1. Identitas Aset

- **Asset ID:** `TER-014`
- **Nama Aset:** Gravel Base Terrain
- **Kategori:** Ground Terrain — Base Tile
- **Proyek:** Vendrith World
- **Repository Tujuan:** `rakarakaa775/Map-editor-vendrith`
- **Dimensi Sumber:** `64 × 64` piksel (`4.096` piksel)
- **Format & Mode:** `PNG` (`RGBA`, 8-bit/kanal, `alpha = 255` opaque penuh)
- **Tanggal Produksi:** 11 Desember 2026

## 2. Tujuan Penggunaan

`TER-014-gravel-base.png` berfungsi sebagai ubin dasar (*base fill tile*) permukaan tanah berkerikil alami (*loose stone gravel*) pada tampilan *top-down* 2D di **Vendrith World** dan **Vendrith Map Editor**. Aset ini dirancang agar dapat diulang secara mulus (*seamless tiling*) pada hamparan luas maupun jalur berkerikil tanpa memperlihatkan garis sambungan atau pola kisi berulang.

> **Catatan Ruang Lingkup:** `TER-014` adalah ubin dasar (*base tile*) kerikil murni, **bukan** *transition tile*. Paket ini tidak mencakup ubin transisi `Stone ↔ Gravel` maupun `Dirt ↔ Gravel`.

## 3. Status Produksi

- **Status Awal:** `Production Candidate`
- **Status Saat Ini:** `PRODUCTION CANDIDATE — RELEASE HOLD`
- **Status Persetujuan Pemilik:** `OWNER APPROVED — EXACT PNG SHA-256` (lihat `OWNER-APPROVAL-ADDENDUM-2026-12-11.md`).
- **Status Integrasi Runtime:** `NOT INTEGRATED` *(belum menjadi aset runtime; folder kandidat tidak berarti integrasi)*

Aset ini **tidak boleh** digunakan untuk menimpa `TER-001` sampai `TER-013` dan belum berstatus rilis produksi sebelum seluruh gate verifikasi independen, provenance, dan legal clearance diselesaikan. Persetujuan pemilik untuk hash PNG utama telah diberikan dan dicatat terpisah.

## 4. Isi Paket (`TER-014/`)

| Nama File | Jenis | Keterangan |
| :--- | :--- | :--- |
| `TER-014-gravel-base.png` | Aset Utama (`64 × 64` px) | Tile dasar kerikil *seamless* (`RGBA`, `alpha = 255`, palet 8 warna) |
| `TER-014-preview.png` | Preview Inspeksi (`256 × 256` px) | Perbesaran `4×` *nearest-neighbor* dari `TER-014-gravel-base.png` |
| `TER-014-tiling-preview.png` | Preview Tiling (`192 × 192` px) | Susunan pengulangan `3 × 3` untuk inspeksi sambungan tepi & sudut |
| `README.md` | Dokumentasi | Gambaran umum identitas, tujuan, status, dan struktur paket |
| `PRODUCTION-BRIEF.md` | Dokumentasi | Spesifikasi teknis, batasan visual, dan kriteria penerimaan |
| `ASSET-METADATA.md` | Metadata | Spesifikasi file teknis lengkap untuk aset utama dan preview |
| `PRODUCTION-HISTORY.md` | Riwayat Produksi | Log versi, parameter desain, dan catatan kendala teknis |
| `TECHNICAL-QA-REPORT.md` | Laporan QA Teknis | Hasil audit otomatis dimensi, mode, alpha, warna, *seam*, & SHA-256 |
| `VISUAL-QA-REPORT.md` | Laporan QA Visual | Hasil evaluasi ketajaman piksel, distribusi butiran, & grid `3 × 3` |
| `LICENSE-AND-PROVENANCE-RECORD.md` | Provenance | Catatan asal-usul produksi, perangkat/model, tanggal, & status kepemilikan |
| `OWNER-APPROVAL-ADDENDUM-2026-12-11.md` | Persetujuan Pemilik | Persetujuan terbatas untuk hash PNG utama yang tepat |
| `RELEASE-STATUS.md` | Status Rilis | Pemisahan status Candidate, QA Passed, Owner Approved, & Integrated |
| `SHA256SUMS.txt` | Checksum | SHA-256 untuk seluruh file payload selain dirinya sendiri |
| `MANIFEST.md` | Manifes | Inventaris seluruh payload terkini; lihat juga folder `provenance/` |


## Catatan Bukti Percakapan Pemilik

`OWNER-SUBMITTED-CHAT-EVIDENCE-2026-12-11.md` menyimpan laporan produksi dan audit TER-014 yang diserahkan pemilik melalui percakapan pada 2026-12-11. Dokumen tersebut diklasifikasikan sebagai bukti chat yang diserahkan pemilik, bukan ekspor asli sesi Gemini atau bukti independen untuk klaim yang dinyatakan di dalamnya.


## 5. Provenance evidence folder

Folder `provenance/` menyimpan dua transkrip percakapan yang tersedia, evidence manifest, catatan evidence yang belum tersedia, indeks provenance, dan ZIP percakapan asli yang diserahkan. Klasifikasi dan keterbatasan bukti dijelaskan di `provenance/provenance-index.md` serta `LICENSE-AND-PROVENANCE-RECORD.md`. Bukti chat yang diserahkan pemilik tidak dianggap sebagai ekspor sesi Gemini terautentikasi.
