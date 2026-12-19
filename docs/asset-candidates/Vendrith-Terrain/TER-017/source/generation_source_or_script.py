#!/usr/bin/env python3
"""
TER-017 rev6: Dry Grass Base Terrain — Reduced Soil-Pocket Cadence and Directional Bias
Pack: Vendrith Map Asset Pack — Terrain Pack v1.1
Target Repository: rakarakaa775/Map-editor-vendrith
Semantic Key: terrain.base.dry_grass
Revision: rev6 (reduced soil-pocket cadence; rotational motif variation)

Outputs:
  - TER-017-dry-grass.png (64x64 lossless RGBA PNG, alpha=255, 8 discrete colors)
  - qa-evidence/dry-grass-preview.png (64x64 exact native preview copy)
  - qa-evidence/dry-grass-200-percent.png (128x128 nearest-neighbor)
  - qa-evidence/dry-grass-400-percent.png (256x256 nearest-neighbor)
  - qa-evidence/dry-grass-3x3-test.png (192x192 seamless toroidal 3x3 grid)
  - qa-evidence/dry-grass-5x5-test.png (320x320 seamless toroidal 5x5 grid)

Dependencies:
  - Python >= 3.10 (executed on 3.10.16)
  - numpy (executed on 1.26.3)
  - Pillow (executed on 10.2.0)

Usage:
  python3 generation_source_or_script.py --out-dir ..
"""

import argparse
import hashlib
import math
import os
import random
from collections import deque
import numpy as np
from PIL import Image

# ==============================================================================
# PRODUCTION PARAMETERS (EXACT & DETERMINISTIC)
# ==============================================================================
ASSET_ID = "TER-017"
SIZE = 64
RANDOM_SEED = 20261363
SOIL_THRESHOLD = 0.20
THATCH_BORDER_WIDTH = 0.11
OLIVE_BIAS = 0.30
BLADE_STROKE_ATTEMPTS = 1150
MAX_SOIL_COMPONENT_PX = 8
CREVICE_TARGET = 12
TUFT_TARGET = 48
TUFT_MIN_DIST2 = 32
TUFT_ATTEMPTS = 5000
STRAW_TARGET = 72
STRAW_MIN_DIST2 = 15
STRAW_ATTEMPTS = 4500
STRAW_TIP_PROB = 0.40
WARP_SCALE_SOIL = 0.42
WARP_SCALE_TONE = 0.45

# Strictly 8 discrete opaque RGBA colors (alpha = 255)
PALETTE = [
    ("soil_shadow",    "#4C3C2A", ( 76,  60,  42, 255)),  # 0: root occlusion & micro soil fissures
    ("dark_dry_soil",  "#6A563C", (106,  86,  60, 255)),  # 1: compact exposed dry soil
    ("thatch_soil",    "#806947", (128, 105,  71, 255)),  # 2: weathered brown thatch & soil margin
    ("muted_olive",    "#7C7748", (124, 119,  72, 255)),  # 3: dormant muted olive turf
    ("olive_straw",    "#938751", (147, 135,  81, 255)),  # 4: olive-ochre weathered grass
    ("muted_ochre",    "#A89458", (168, 148,  88, 255)),  # 5: muted ochre primary dry grass mat
    ("dry_straw",      "#BDA96B", (189, 169, 107, 255)),  # 6: crisp dry straw fragments & stalks
    ("bleached_straw", "#D0C18C", (208, 193, 140, 255)),  # 7: restrained pale sun-bleached tips
]
PALETTE_RGBA = np.array([entry[2] for entry in PALETTE], dtype=np.uint8)

# Slender top-down HD pixel-art dry grass tufts (all blades 4- or 8-connected; no large props)
TUFTS_WARM = [
    [[6, None, 6, None, None], [5, 6, 5, 6, 7], [None, 2, 0, 2, None]],
    [[5, 6, 7, 6, None], [2, 4, 5, 5, 6]],
    [[None, 6, 7, None], [5, 6, 5, 6], [None, 2, 0, None]],
    [[6, 6, 7, 5], [2, 4, 5, None]],
    [[6, 5, 7], [None, 2, None]],
]

TUFTS_OLIVE = [
    [[None, 5, 6, None], [3, 4, 5, 4], [None, 2, 0, None]],
    [[4, 5, 6, 5], [3, 3, 2, None]],
    [[4, 5, 4], [None, 3, 2]],
]

BLADE_PATTERNS = [
    [(0, 0), (1, 0), (2, 0)],
    [(0, 0), (1, 0), (2, 0), (3, 0)],
    [(0, 0), (1, 0), (2, 1)],
    [(0, 0), (1, 0), (2, -1)],
    [(0, 0), (1, 1), (2, 1)],
    [(0, 0), (1, -1), (2, -1)],
    [(0, 0), (1, 0), (1, 1)],
    [(0, 0), (0, 1), (1, 1)],
    [(0, 0), (1, 0)],
    [(0, 0), (1, 1)],
]

STRAW_PATTERNS = [
    [(0, 0), (1, 0), (2, 0), (3, 0)],
    [(0, 0), (1, 0), (2, 0)],
    [(0, 0), (1, 0), (2, 1)],
    [(0, 0), (1, 0), (2, -1)],
    [(0, 0), (1, 1), (2, 1)],
    [(0, 0), (1, 1), (2, 2)],
    [(0, 0), (0, 1), (1, 2)],
    [(0, 0), (1, 0)],
    [(0, 0), (1, 1)],
]

WARP_COEFFS = [(2, 3, 0.22), (3, -2, 0.22), (1, -2, 0.14), (2, 1, 0.14)]
SOIL_COEFFS = [
    (4, -1, 0.18), (-1, 4, 0.18), (5, 2, 0.22), (-3, -4, 0.22),
    (6, -3, 0.22), (4, 5, 0.20), (7, 1, 0.18), (-2, 7, 0.18),
    (8, -2, 0.14), (-5, 6, 0.14), (9, 3, 0.10), (-4, -8, 0.10),
]
TONE_COEFFS = [
    (2, 3, 0.20), (3, -2, 0.20), (4, 1, 0.24),
    (-2, 4, 0.24), (5, -3, 0.20), (3, 5, 0.18),
]


def toroidal_dist2(x1: int, y1: int, x2: int, y2: int) -> int:
    dx = min(abs(x1 - x2), SIZE - abs(x1 - x2))
    dy = min(abs(y1 - y2), SIZE - abs(y1 - y2))
    return dx * dx + dy * dy


def flip_h(motif):
    return [row[::-1] for row in motif]


def rotate_motif(motif, turns: int):
    result = [list(row) for row in motif]
    for _ in range(turns % 4):
        result = [list(row) for row in zip(*result[::-1])]
    return result


def rotate_pattern(pattern, turns: int):
    result = list(pattern)
    for _ in range(turns % 4):
        result = [(-dy, dx) for dx, dy in result]
    return result


def can_stamp_clean(occupied: np.ndarray, motif, ox: int, oy: int) -> bool:
    h, w = len(motif), len(motif[0])
    for dy in range(h):
        for dx in range(w):
            if motif[dy][dx] is None:
                continue
            if occupied[(oy + dy) % SIZE, (ox + dx) % SIZE]:
                return False
    return True


def stamp_motif(grid: np.ndarray, occupied: np.ndarray, motif, ox: int, oy: int) -> None:
    h, w = len(motif), len(motif[0])
    for dy in range(h):
        for dx in range(w):
            val = motif[dy][dx]
            if val is not None:
                ny, nx = (oy + dy) % SIZE, (ox + dx) % SIZE
                grid[ny, nx] = val
                occupied[ny, nx] = True


def find_components(grid: np.ndarray, target_vals) -> list:
    visited = np.zeros((SIZE, SIZE), dtype=bool)
    comps = []
    for y in range(SIZE):
        for x in range(SIZE):
            if not visited[y, x] and int(grid[y, x]) in target_vals:
                q = deque([(y, x)])
                visited[y, x] = True
                comp = []
                while q:
                    cy, cx = q.popleft()
                    comp.append((cy, cx))
                    for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                        ny, nx = (cy + dy) % SIZE, (cx + dx) % SIZE
                        if not visited[ny, nx] and int(grid[ny, nx]) in target_vals:
                            visited[ny, nx] = True
                            q.append((ny, nx))
                comps.append(comp)
    comps.sort(key=len, reverse=True)
    return comps


def synthesize_dry_grass(seed: int = RANDOM_SEED):
    rng = random.Random(seed)
    y_idx, x_idx = np.mgrid[0:SIZE, 0:SIZE]
    u = 2.0 * math.pi * x_idx / SIZE
    v = 2.0 * math.pi * y_idx / SIZE

    # Strictly integer-frequency periodic domain warp (exact C-infinity toroidal wrap)
    wx = np.zeros((SIZE, SIZE), dtype=np.float64)
    wy = np.zeros((SIZE, SIZE), dtype=np.float64)
    for kx, ky, amp in WARP_COEFFS:
        wx += amp * np.sin(kx * u + ky * v + rng.uniform(0.0, 2.0 * math.pi))
        wy += amp * np.cos(kx * u + ky * v + rng.uniform(0.0, 2.0 * math.pi))

    def warped_field(coeffs, warp_scale: float) -> np.ndarray:
        field = np.zeros((SIZE, SIZE), dtype=np.float64)
        for kx, ky, amp in coeffs:
            phase = rng.uniform(0.0, 2.0 * math.pi)
            field += amp * np.cos(kx * (u + wx * warp_scale) + ky * (v + wy * warp_scale) + phase)
        mn, mx = float(field.min()), float(field.max())
        return (field - mn) / (mx - mn)

    soil_field = warped_field(SOIL_COEFFS, WARP_SCALE_SOIL)
    tone_field = warped_field(TONE_COEFFS, WARP_SCALE_TONE)

    # Layer 1: Ground strata (compact dry soil pockets, thatch rims, muted olive/ochre turf)
    grid = np.full((SIZE, SIZE), 5, dtype=np.uint8)
    for y in range(SIZE):
        for x in range(SIZE):
            sf, tf = soil_field[y, x], tone_field[y, x]
            if sf < SOIL_THRESHOLD:
                grid[y, x] = 1
            elif sf < SOIL_THRESHOLD + THATCH_BORDER_WIDTH:
                grid[y, x] = 2
            elif tf > 1.0 - OLIVE_BIAS:
                grid[y, x] = 3
            elif tf > 0.34:
                grid[y, x] = 4
            else:
                grid[y, x] = 5

    # Layer 2: Interlocking slender grass-blade weave
    for _ in range(BLADE_STROKE_ATTEMPTS):
        x, y = rng.randrange(SIZE), rng.randrange(SIZE)
        sf = soil_field[y, x]
        if sf < SOIL_THRESHOLD + 0.01:
            continue
        pat = rotate_pattern(rng.choice(BLADE_PATTERNS), rng.randrange(4))
        if rng.random() < 0.5:
            pat = [(-dx, dy) for (dx, dy) in pat]
        tf = tone_field[y, x]
        if sf < SOIL_THRESHOLD + 0.12:
            seq = rng.choice([(2, 4, 5), (2, 3, 4), (2, 4, 4)])
        elif tf > 1.0 - OLIVE_BIAS:
            seq = rng.choice([(3, 4, 5), (3, 4, 4), (4, 5, 4)])
        elif tf > 0.34:
            seq = rng.choice([(4, 5, 5), (4, 5, 6), (5, 4, 5), (4, 4, 5)])
        else:
            seq = rng.choice([(5, 5, 6), (4, 5, 5), (5, 6, 5), (5, 5, 4)])
        for i, (dx, dy) in enumerate(pat):
            nx, ny = (x + dx) % SIZE, (y + dy) % SIZE
            if soil_field[ny, nx] < SOIL_THRESHOLD:
                continue
            grid[ny, nx] = seq[min(i, len(seq) - 1)]

    # Layer 3: Break oversized contiguous exposed soil pockets (> MAX_SOIL_COMPONENT_PX)
    # Prevents dark landmark puddles that would betray tiling across 3x3 or 5x5 grids
    soil_breaks = 0
    for _pass in range(6):
        comps = find_components(grid, (0, 1))
        broke = False
        for comp in comps:
            if len(comp) > MAX_SOIL_COMPONENT_PX:
                broke = True
                cy, cx = comp[len(comp) // 2]
                pat = rng.choice([[(0, 0), (1, 0), (2, 0)], [(0, 0), (1, 0), (1, 1)], [(0, 0), (1, -1), (2, -1)]])
                for i, (dx, dy) in enumerate(pat):
                    ny, nx = (cy + dy) % SIZE, (cx + dx) % SIZE
                    if grid[ny, nx] == 1:
                        grid[ny, nx] = 2 if i != 1 else rng.choice([2, 4])
                        soil_breaks += 1
        if not broke:
            break

    # Layer 4: Subtle micro-relief crevices on exposed compact dry soil
    soil_pts = [(x, y) for y in range(SIZE) for x in range(SIZE) if grid[y, x] == 1]
    rng.shuffle(soil_pts)
    crevices = []
    for (x, y) in soil_pts:
        if len(crevices) >= CREVICE_TARGET:
            break
        if all(toroidal_dist2(x, y, cx, cy) >= 36 for (cx, cy) in crevices):
            if grid[y, (x + 1) % SIZE] == 1:
                crevices.append((x, y))
                grid[y, x] = 0
                if rng.random() < 0.4:
                    grid[y, (x + 1) % SIZE] = 0
                else:
                    grid[(y + 1) % SIZE, x] = 2

    # Layer 5: Crisp non-overlapping top-down dry grass tufts (intact silhouettes)
    occupied = np.zeros((SIZE, SIZE), dtype=bool)
    tuft_centers = []
    for _ in range(TUFT_ATTEMPTS):
        if len(tuft_centers) >= TUFT_TARGET:
            break
        x, y = rng.randrange(SIZE), rng.randrange(SIZE)
        sf = soil_field[(y + 1) % SIZE, (x + 1) % SIZE]
        if sf < SOIL_THRESHOLD + 0.03:
            continue
        tf = tone_field[(y + 1) % SIZE, (x + 1) % SIZE]
        if tf > 1.0 - OLIVE_BIAS and rng.random() < 0.55:
            motif = rng.choice(TUFTS_OLIVE)
        else:
            motif = rng.choice(TUFTS_WARM)
        motif = rotate_motif(motif, rng.randrange(4))
        if rng.random() < 0.5:
            motif = flip_h(motif)
        if all(toroidal_dist2(x, y, tx, ty) >= TUFT_MIN_DIST2 for (tx, ty) in tuft_centers):
            if can_stamp_clean(occupied, motif, x, y):
                tuft_centers.append((x, y))
                stamp_motif(grid, occupied, motif, x, y)

    # Layer 6: Loose short dry straw fragments crossing grass mat & dry soil margins
    straw_centers = []
    for _ in range(STRAW_ATTEMPTS):
        if len(straw_centers) >= STRAW_TARGET:
            break
        x, y = rng.randrange(SIZE), rng.randrange(SIZE)
        pat = rotate_pattern(rng.choice(STRAW_PATTERNS), rng.randrange(4))
        if rng.random() < 0.5:
            pat = [(-dx, dy) for (dx, dy) in pat]
        if any(occupied[(y + dy) % SIZE, (x + dx) % SIZE] for (dx, dy) in pat):
            continue
        if all(toroidal_dist2(x, y, sx, sy) >= STRAW_MIN_DIST2 for (sx, sy) in straw_centers):
            straw_centers.append((x, y))
            has_tip = rng.random() < STRAW_TIP_PROB
            for i, (dx, dy) in enumerate(pat):
                nx, ny = (x + dx) % SIZE, (y + dy) % SIZE
                if i == len(pat) - 1 and has_tip:
                    grid[ny, nx] = 7
                elif i == 0 and len(pat) >= 4 and rng.random() < 0.45:
                    grid[ny, nx] = 5
                else:
                    grid[ny, nx] = 6
                occupied[ny, nx] = True

    # Layer 7: Background stray isolated-pixel cleanup (preserves deliberate tufts & straw tips)
    cleaned = grid.copy()
    cleaned_count = 0
    for y in range(SIZE):
        for x in range(SIZE):
            if occupied[y, x]:
                continue
            c = grid[y, x]
            nbrs4 = [
                grid[(y - 1) % SIZE, x],
                grid[(y + 1) % SIZE, x],
                grid[y, (x - 1) % SIZE],
                grid[y, (x + 1) % SIZE],
            ]
            nbrs8 = [
                grid[(y + dy) % SIZE, (x + dx) % SIZE]
                for dy in (-1, 0, 1)
                for dx in (-1, 0, 1)
                if dy != 0 or dx != 0
            ]
            if c not in nbrs8:
                vals, cnts = np.unique(nbrs4, return_counts=True)
                cleaned[y, x] = vals[np.argmax(cnts)]
                cleaned_count += 1
    grid = cleaned

    rgba = PALETTE_RGBA[grid]
    stats = {
        "tufts_placed": len(tuft_centers),
        "straw_fragments_placed": len(straw_centers),
        "soil_crevices_placed": len(crevices),
        "soil_break_pixels": soil_breaks,
        "background_strays_cleaned": cleaned_count,
    }
    return grid, rgba, stats


def save_png(arr: np.ndarray, path: str) -> None:
    img = Image.fromarray(arr, mode="RGBA")
    img.save(path, format="PNG", compress_level=9, optimize=False)


def main():
    parser = argparse.ArgumentParser(description="Generate TER-017 Dry Grass Base Terrain and QA evidence.")
    parser.add_argument("--out-dir", default="TER-017-Dry-Grass", help="Output asset root directory.")
    args = parser.parse_args()

    out_dir = args.out_dir
    qa_dir = os.path.join(out_dir, "qa-evidence")
    os.makedirs(qa_dir, exist_ok=True)

    grid, rgba, stats = synthesize_dry_grass(RANDOM_SEED)

    master_path = os.path.join(out_dir, "TER-017-dry-grass.png")
    save_png(rgba, master_path)

    master_img = Image.fromarray(rgba, mode="RGBA")
    save_png(rgba, os.path.join(qa_dir, "dry-grass-preview.png"))

    img_200 = master_img.resize((SIZE * 2, SIZE * 2), Image.Resampling.NEAREST)
    img_200.save(os.path.join(qa_dir, "dry-grass-200-percent.png"), format="PNG", compress_level=9, optimize=False)

    img_400 = master_img.resize((SIZE * 4, SIZE * 4), Image.Resampling.NEAREST)
    img_400.save(os.path.join(qa_dir, "dry-grass-400-percent.png"), format="PNG", compress_level=9, optimize=False)

    save_png(np.tile(rgba, (3, 3, 1)), os.path.join(qa_dir, "dry-grass-3x3-test.png"))
    save_png(np.tile(rgba, (5, 5, 1)), os.path.join(qa_dir, "dry-grass-5x5-test.png"))

    with open(master_path, "rb") as f:
        digest = hashlib.sha256(f.read()).hexdigest()

    print(f"Generated {master_path} | SHA-256: {digest}")
    print(f"Placement stats: {stats}")


if __name__ == "__main__":
    main()
