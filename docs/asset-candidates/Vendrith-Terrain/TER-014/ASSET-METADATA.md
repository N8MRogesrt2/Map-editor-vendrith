# ASSET-METADATA — TER-014: Gravel Base Terrain

## 1. Metadata Aset Utama

| Atribut | Nilai Terverifikasi |
| :--- | :--- |
| **Asset ID** | `TER-014` |
| **Nama File Utama** | `TER-014-gravel-base.png` |
| **Kategori** | Ground Terrain — Base Tile |
| **Dimensi** | `64 × 64` piksel |
| **Total Piksel** | `4.096` piksel |
| **Format** | `PNG` (signature `89 50 4E 47 0D 0A 1A 0A`) |
| **Color Mode** | `RGBA` (8-bit per kanal, 32-bit truecolor + alpha) |
| **Alpha Channel** | `255` (100% opaque pada seluruh `4.096` piksel; `min = 255`, `max = 255`) |
| **Jumlah Warna Unik** | `8` warna RGBA diskrit |
| **Ukuran File** | `5,236` bytes |
| **SHA-256** | `0d9b6a059c348f2fda9da419f548f3ced9594a20eb07d86b720ac6e2b951800d` |
| **Status** | `PRODUCTION CANDIDATE — RELEASE HOLD` |

## 2. Metadata File Preview (Non-Produksi / Inspeksi QA)

| Atribut | `TER-014-preview.png` | `TER-014-tiling-preview.png` |
| :--- | :--- | :--- |
| **Fungsi** | Preview inspeksi piksel (`4×` zoom) | Preview pengulangan *seamless* (`3 × 3` grid) |
| **Dimensi** | `256 × 256` piksel | `192 × 192` piksel |
| **Metode Skalasi / Tiling** | `NEAREST` (tanpa interpolasi) | Pengulangan matriks `3 × 3` eksak |
| **Format** | `PNG` | `PNG` |
| **Color Mode** | `RGBA` | `RGBA` |
| **Alpha Channel** | `255` (seluruh piksel opaque) | `255` (seluruh piksel opaque) |
| **Jumlah Warna Unik** | `8` warna RGBA diskrit | `8` warna RGBA diskrit |
| **Ukuran File** | `6,632` bytes | `18,091` bytes |
| **SHA-256** | `48586bc5815da1c89a4bcc8494f3a58fcff19cd435383ea7d1978f382acb6be8` | `990b7b2b42e99d3a41d5a54bc107806c92ff089da9b98c1ae4066d9910b9ca87` |

## 3. Spesifikasi Palet Warna (`8` Warna Diskrit)

| No | Nama Token Warna | Kode Hex | Nilai RGBA | Jumlah Piksel (`64×64`) | Persentase | Peran Visual |
| :---: | :--- | :--- | :--- | :---: | :---: | :--- |
| 1 | `bright_quartz_highlight` | `#A3A8B0` | `(163, 168, 176, 255)` | `25` | `0.61%` | Sorotan puncak butiran kuarsa terang (kiri-atas) |
| 2 | `light_cool_pebble` | `#9398A0` | `(147, 152, 160, 255)` | `456` | `11.13%` | Permukaan terang butiran kerikil abu-abu sejuk |
| 3 | `light_warm_mineral` | `#8F8A83` | `(143, 138, 131, 255)` | `242` | `5.91%` | Butiran mineral hangat terang (feldspar/kuarsa) |
| 4 | `mid_cool_stone` | `#82878F` | `(130, 135, 143, 255)` | `797` | `19.46%` | Badan utama kerikil abu-abu batu netral-sejuk |
| 5 | `mid_warm_pebble` | `#7C7770` | `(124, 119, 112, 255)` | `738` | `18.02%` | Badan butiran mineral hangat sedang |
| 6 | `shaded_pebble_grit` | `#70757D` | `(112, 117, 125, 255)` | `1.130` | `27.59%` | Sisi teduh butiran & matriks pasir-kerikil kasar |
| 7 | `deep_interstitial_grit` | `#61666E` | `(97, 102, 110, 255)` | `610` | `14.89%` | Matriks grit halus di celah antar-butiran |
| 8 | `micro_crevice_shadow` | `#52565E` | `(82, 86, 94, 255)` | `98` | `2.39%` | Bayangan kontak mikro di bawah tumpukan butiran |
