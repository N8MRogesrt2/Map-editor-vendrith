# PRODUCTION-HISTORY — TER-014: Gravel Base Terrain

## 1. Ringkasan Versi

| Versi / Tahap | Tanggal | Status | Ringkasan Aktivitas & Perubahan |
| :--- | :--- | :--- | :--- |
| `v1.0-cand1` (Seed `409`) | 2026-12-11 | `PRODUCTION CANDIDATE — RELEASE HOLD` | Produksi perdana paket lengkap `TER-014` (`64 × 64` px), preview `4×`, preview *tiling* `3 × 3`, QA teknis & visual otomatis, serta 10 dokumen administrasi. |

## 2. Detail Arsitektur Produksi (`v1.0-cand1`)

1. **Perancangan Palet & Pemisahan Material (`TER-014` vs `TER-012`):**
   - Menetapkan palet 8 warna abu-abu batu (*cool-neutral stone greys*) dengan dua aksen mineral hangat terkendali (`#8F8A83` dan `#7C7770`) agar permukaan terbaca jelas sebagai kerikil lepas alami (*loose gravel*), bukan beton homogen (*concrete*) dan bukan lempengan batu besar (`TER-012`).
2. **Sintesis Toroidal Multi-Lapis (`mod 64`):**
   - **Lapisan Dasar (*Interstitial Grit Bed*):** Medan grit periodik frekuensi menengah-tinggi (`cycles = 10..31`, resonansi diagonal `45°/135°` diredam) untuk mengisi celah mikro `1–2` piksel antar-kerikil dengan `#61666E`, `#70757D`, dan `#7C7770`.
   - **Lapisan Kerikil Tertanam (*Embedded Base Pebbles*):** Penempatan *rejection sampling* toroidal dengan radius `1.65–2.45` piksel (`diameter ~ 3–5` px), rasio aspek bervariasi (`1.06–1.52`), sudut non-diagonal, dan harmonik bentuk `m = 3`.
   - **Lapisan Kerikil Permukaan (*Loose Top Pebbles*):** Penempatan *rejection sampling* toroidal lapisan kedua dengan radius `1.15–2.05` piksel (`diameter ~ 2–4` px) yang bertumpuk alami di atas lapisan dasar, dilengkapi pencahayaan kiri-atas (`azimuth ≈ 318°`) dan bayangan kontak mikro `#52565E` pada sisi kanan-bawah tanpa garis tepi (*outline*).
3. **Seleksi Kandidat Multi-Seed (`401..480`):**
   - Mengevaluasi 80 kandidat benih (*seed*) secara kuantitatif terhadap autokorelasi 2D sekunder, rasio isotropi spektral FFT diagonal-vs-aksial, korelasi simetri cermin/rotasi, paritas transisi tepi-vs-interior, serta keseragaman luminansi antar-blok `16 × 16`. Seed `409` terpilih dengan skor komposit terbaik (`0.7947`).

## 3. Catatan Kendala & Mitigasi

- **Risiko Tampak Seperti Beton (*Concrete*) atau Slab Batu Besar:**
  - *Mitigasi:* Menjaga radius butiran pada rentang ketat `1.15–2.45` piksel (`2–5` piksel diameter) dalam dua lapisan bertumpuk dengan pemisahan nilai nada tiap butiran, sehingga tiap kerikil terbaca individual tanpa membesar menjadi *cobblestone* atau *slab*.
- **Risiko Pola Berulang pada Grid `3 × 3`:**
  - *Mitigasi:* Menolak sudut orientasi mendekati `45°`/`135°`, membatasi keseragaman blok `16 × 16` (`std luminansi = 1.2123`), dan memverifikasi autokorelasi sekunder maksimum `0.0602` pada `lag > 3.5` piksel.
- **Keterbatasan Inheren Tile Tunggal `64 × 64`:**
  - Karena `TER-014` merupakan satu ubin dasar `64 × 64` piksel (tanpa varian alternatif `TER-014B`/`TER-014C`), pengulangan pada area sangat luas (`≥ 6 × 6` ubin) tetap memiliki periodisitas matematis dasar pada panjang gelombang 64 piksel meskipun sambungan dan gugus menonjol telah dihilangkan.
