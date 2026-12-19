# TECHNICAL_SPECIFICATION.md — TER-012

- **Asset ID:** `TER-012`
- **Asset Name:** Stone Base Terrain
- **Project:** Vendrith Terrain
- **Target Filename:** `TER-012-stone-base.png`
- **Current Revision:** `rev3`
- **Classification:** `CANDIDATE — PENDING INDEPENDENT QA AND OWNER APPROVAL`

---

## 1. Required Technical Specifications

1. **Dimensions:** Exactly `64 × 64` pixels (`4,096` total pixels).
2. **File Format:** Valid PNG (`image/png`) with standard 8-byte PNG file signature.
3. **Color Mode:** `RGBA` (8-bit per channel, 32-bit truecolor with alpha).
4. **Alpha Channel:** Fully opaque (`alpha = 255` for every pixel; `0` transparent or semi-transparent pixels).
5. **Rendering Style:** Crisp top-down 2D pixel art at native `64 × 64` resolution.
6. **Prohibited Image Operations:** No resizing, no resampling, no anti-aliasing, no blur, no smooth gradients, no lossy compression, no palette-index conversion altering RGBA representation, no post-generation smoothing, and no artificial sharpening.
7. **Color Restraint:** Preferred retention of the established 7-color neutral/cool grey palette with subtle warm mineral-grey accents; zero off-palette or interpolated pixels.
8. **Seamless Tiling:** Periodic boundary conditions (`period = 64` in both `X` and `Y`) across Left ↔ Right edges, Top ↔ Bottom edges, and all four corners, without horizontal/vertical banding, visible borders, or frames.
9. **Semantic & Geometric Exclusions:** Top-down flat ground fill only; no perspective, isometric projection, height cues, bevels, cast shadows, cliffs, walls, boulders, ore, gravel, cobblestone, cracked earth, transitions, text, grid lines, or watermarks.

---

## 2. Actual Measured Properties (`rev3`)

| Specification Item | Required Value | Actual Measured Value (`rev3`) | Measurement Method |
| :--- | :--- | :--- | :--- |
| **Filename** | `TER-012-stone-base.png` | `TER-012-stone-base.png` | Filesystem verification |
| **PNG Signature** | `89 50 4E 47 0D 0A 1A 0A` | `89 50 4E 47 0D 0A 1A 0A` | Binary header inspection |
| **IHDR Header** | `64×64`, 8-bit RGBA (`color_type=6`) | `64×64`, `bit_depth=8`, `color_type=6`, `interlace=0` | `struct.unpack` on PNG `IHDR` chunk |
| **Pixel Dimensions** | `64 × 64` | `64 × 64` (`4,096` pixels) | `PIL.Image.size` / NumPy shape `(64, 64, 4)` |
| **Color Mode** | `RGBA` | `RGBA` | `PIL.Image.mode` |
| **Alpha Minimum / Maximum** | `255` / `255` | `255` / `255` (`4,096 / 4,096` opaque) | NumPy channel 3 min/max scan |
| **Discrete Colors** | `7` discrete colors (preferred) | `7` unique RGBA colors (`0` off-palette pixels) | `np.unique` over all `4,096` pixels |
| **4-Connected Components** | Crisp grouped pixel-art clusters | `78` periodic-wrap components (`min = 2` px, `0` isolated `1×1`); `96` planar components (`2` edge-split `1×1` fragments) | 4-connectivity flood fill (toroidal and planar) |
| **Luma Range & Mean** | Controlled low-to-moderate contrast | Min `103.42`, Max `149.42`, Mean `126.05`, Std `10.59` | Rec.601 luminance calculation |
| **Row / Column Luma Span** | No horizontal/vertical banding | Row span `7.78` (`std = 1.69`), Col span `8.26` (`std = 1.66`) | Per-row and per-column mean luminance |
| **Quadrant Luma Balance** | Even macro tonal distribution | `32×32` quadrant mean span `0.89` Rec.601 units | Mean luminance across 4 quadrants |
| **Boundary Wrap Delta** | Seamless edge wrap (`period = 64`) | Top↔Bottom mean channel delta `3.203` (internal `2.885`, max `14.00`); Left↔Right mean channel delta `4.260` (internal `2.794`, max `16.00`) | Mean per-channel RGB absolute difference |
| **File Size** | Exact binary PNG | `1470` bytes | `os.path.getsize` |
| **SHA-256 Digest** | Verifiable checksum | `7471a1a031db2c33840087a3b8e056befce825b577624ba312564614c0a7f226` | `hashlib.sha256` on raw file bytes |

### Exact 7-Color Palette Breakdown (`rev3`)

| Index | Hex RGB | RGBA Tuple | Pixel Count | Coverage | Torus 4-Conn Regions | Semantic Role |
| :---: | :--- | :--- | ---: | ---: | ---: | :--- |
| `0` | `#7A7E85` | `(122, 126, 133, 255)` | `1,837` | `44.85%` | `10` (`2–1,799` px) | Neutral mid-grey stone body |
| `1` | `#868B93` | `(134, 139, 147, 255)` | `956` | `23.34%` | `16` (`6–196` px) | Cool light-mid grey stone stratum |
| `2` | `#6E737B` | `(110, 115, 123, 255)` | `907` | `22.14%` | `19` (`4–168` px) | Cool mid-dark grey stone stratum |
| `4` | `#636870` | `(99, 104, 112, 255)` | `184` | `4.49%` | `10` (`6–38` px) | Deep slate stone pocket |
| `3` | `#91969E` | `(145, 150, 158, 255)` | `169` | `4.13%` | `11` (`4–45` px) | Light mineral grey cluster |
| `5` | `#847F79` | `(132, 127, 121, 255)` | `22` | `0.54%` | `6` (`3–4` px) | Warm mineral accent |
| `6` | `#75706B` | `(117, 112, 107, 255)` | `21` | `0.51%` | `6` (`3–4` px) | Warm mineral mid accent |

---

## 3. Unverified Properties

1. **In-Engine Pixi / Map Editor Renderer Behavior:** `TER-012-stone-base.png` (`rev3`) has not yet been loaded or rendered inside the `Map-editor-vendrith` runtime viewport.
2. **Adjacency Compatibility with Neighboring Vendrith Terrain Tiles:** Visual compatibility alongside approved `TER-001` through `TER-011` assets in composite map layouts has not yet been tested.
3. **Independent Reviewer Re-Verification:** All measurements in Section 2 were produced during source generation and require independent verification by a separate QA pass.
