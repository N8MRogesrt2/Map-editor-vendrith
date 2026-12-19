# VISUAL-QA-REPORT — TER-014: Gravel Base Terrain

- **Asset ID:** `TER-014`
- **Objek Inspeksi:** `TER-014-gravel-base.png` (`64 × 64`), `TER-014-preview.png` (`256 × 256`, zoom `4×`), dan `TER-014-tiling-preview.png` (`192 × 192`, grid `3 × 3`)
- **Target Repository:** `rakarakaa775/Map-editor-vendrith` (`docs/asset-candidates/Vendrith-Terrain/TER-014/`)
- **Tanggal Inspeksi:** 11 Desember 2026

---

## 1. Hasil Evaluasi Visual per Kriteria

| Aspek Visual | Hasil Inspeksi | Status |
| :--- | :--- | :---: |
| **Ketajaman Piksel (*Pixel Crispness*)** | Pada inspeksi `TER-014-preview.png` (`4×` *nearest-neighbor*), setiap piksel memiliki batas tegas tanpa kabur (*blur*), tanpa tepi halus (*anti-aliasing*), dan tanpa transisi gradien. | **PASS** |
| **Konsistensi Tekstur & Pencahayaan** | Seluruh butiran kerikil konsisten menerima cahaya dari arah kiri-atas (`#A3A8B0`, `#9398A0`, `#8F8A83`) dengan sisi teduh di kanan-bawah (`#70757D`) dan bayangan kontak mikro (`#52565E`), selaras dengan standar pencahayaan *top-down* Vendrith World. | **PASS** |
| **Distribusi & Ukuran Butiran** | Butiran tersusun rapat dalam dua lapisan tumpang-tindih dengan diameter berkisar `2` hingga `5` piksel yang tertanam pada matriks grit `#61666E`. Catatan produksi melaporkan sebaran luminansi antar-blok `16 × 16` sebesar `std 1,2123` *(PRODUCTION-REPORTED — INDEPENDENT REPRODUCTION PENDING; NOT REPRODUCED — SOURCE SCRIPT NOT PROVIDED)*. | **PASS** |
| **Keterbacaan Material sebagai Gravel** | Permukaan terbaca jelas sebagai hamparan kerikil batu lepas alami (*natural stone gravel*) yang dapat dilalui karakter (*walkable ground*). Tidak menyerupai cor beton halus (*concrete*), blok jalan (*cobblestone*), maupun lempengan batu besar (*stone slab* `TER-012`). | **PASS** |
| **Hasil Pengulangan Grid `3 × 3` (`192 × 192` px)** | Pada `TER-014-tiling-preview.png`, sambungan horizontal (`x = 64, 128`), vertikal (`y = 64, 128`), serta keempat pertemuan sudut menyatu mulus tanpa potongan butiran yang patah. Catatan produksi melaporkan rasio energi spektral diagonal-vs-aksial sebesar `0,9012` *(PRODUCTION-REPORTED — INDEPENDENT REPRODUCTION PENDING; NOT REPRODUCED — SOURCE SCRIPT NOT PROVIDED)*. | **PASS** |

---

## 2. Temuan Visual & Catatan Observasi

1. **Tidak Ditemukan Artefak Cacat Teknis:** Tidak terdapat outline hitam di sekeliling batu, tidak ada border tepi, tidak ada elemen dekoratif asing, dan tidak ada piksel transparan.
2. **Harmonisasi Ekosistem Terrain Vendrith World:** Dominasi warna abu-abu batu netral-sejuk (`#82878F`, `#70757D`, `#9398A0`) berpadu harmonis dengan palet batu `TER-012`, sementara proporsi aksen mineral hangat (`#8F8A83`, `#7C7770`, total `23,93%`) memberikan pemisahan visual yang jelas antara jalan/hamparan kerikil dengan permukaan batu pejal.
3. **Catatan Skala Sangat Luas (`> 5 × 5` Ubin):** Karena `TER-014` adalah ubin dasar tunggal `64 × 64` piksel, pengulangan berpuluh-puluh kali pada peta terbuka yang sangat luas tetap memiliki pengulangan halus pada interval 64 piksel—hal yang normal untuk *single base tile* tanpa varian acak tambahan.
