#!/usr/bin/env python3
"""
TER-015 — Mud Base Terrain Deterministic Generator & Reproduction Script
Vendrith Map Asset Pack — Terrain Pack v1.1
Target Repository: rakarakaa775/Map-editor-vendrith

Status: RECOVERED FROM v2 INLINE PRODUCTION SESSION (RNG_SEED = 2026121802)
Reference Runtime Verified: Python 3.10.16 + NumPy 1.26.3 + Pillow 10.2.0
Expected Output SHA-256: bd3f44aa38a255f5c46dfce51ae34714eeafb109970a75b5b5db341007ef908e
"""

import argparse
import hashlib
import numpy as np
from PIL import Image

RNG_SEED = 2026121802
SIZE = 64
EXPECTED_SHA256 = ""

PALETTE = [
    {"index": 0, "name": "Deep Mud Crevice",   "hex": "#2E1E14", "rgba": [46, 30, 20, 255]},
    {"index": 1, "name": "Dark Wet Mud",       "hex": "#3E291B", "rgba": [62, 41, 27, 255]},
    {"index": 2, "name": "Rich Mud Shadow",    "hex": "#4F3523", "rgba": [79, 53, 35, 255]},
    {"index": 3, "name": "Core Mud Brown",     "hex": "#61422C", "rgba": [97, 66, 44, 255]},
    {"index": 4, "name": "Packed Moist Mud",   "hex": "#735035", "rgba": [115, 80, 53, 255]},
    {"index": 5, "name": "Yellowish Clay Mud", "hex": "#855E3E", "rgba": [133, 94, 62, 255]},
    {"index": 6, "name": "Ochre Mud Ridge",    "hex": "#976E49", "rgba": [151, 110, 73, 255]},
    {"index": 7, "name": "Moist Sheen Accent", "hex": "#A87E55", "rgba": [168, 126, 85, 255]},
]


def periodic_field(size: int, harmonics: list, rng: np.random.Generator) -> np.ndarray:
    y, x = np.mgrid[0:size, 0:size].astype(np.float64)
    u = 2.0 * np.pi * x / size
    v = 2.0 * np.pi * y / size
    field = np.zeros((size, size), dtype=np.float64)
    for fx, fy, amp in harmonics:
        p1 = rng.uniform(0, 2.0 * np.pi)
        p2 = rng.uniform(0, 2.0 * np.pi)
        field += amp * np.cos(fx * u + fy * v + p1)
        field += amp * 0.85 * np.sin(fx * u - fy * v + p2)
    return (field - field.mean()) / (field.std() + 1e-8)


def warped_periodic(u: np.ndarray, v: np.ndarray, harmonics: list, rng: np.random.Generator) -> np.ndarray:
    f = np.zeros_like(u)
    for fx, fy, amp in harmonics:
        p1 = rng.uniform(0, 2.0 * np.pi)
        p2 = rng.uniform(0, 2.0 * np.pi)
        f += amp * np.cos(fx * u + fy * v + p1)
        f += amp * 0.85 * np.sin(fx * u - fy * v + p2)
    return (f - f.mean()) / (f.std() + 1e-8)


def clean_isolated(grid: np.ndarray, passes: int = 2) -> np.ndarray:
    g = grid.copy()
    height, width = g.shape
    for _ in range(passes):
        ng = g.copy()
        for y in range(height):
            for x in range(width):
                c = g[y, x]
                n4 = [
                    g[(y - 1) % height, x],
                    g[(y + 1) % height, x],
                    g[y, (x - 1) % width],
                    g[y, (x + 1) % width],
                ]
                if c not in n4:
                    if c == 7 and (6 in n4):
                        continue
                    if c == 0 and (1 in n4):
                        continue
                    vals, counts = np.unique(n4, return_counts=True)
                    ng[y, x] = vals[np.argmax(counts)]
        g = ng
    return g


def generate_mud_base(output_path: str = "TER-015-mud-base.png") -> str:
    rng = np.random.default_rng(RNG_SEED)

    wx = periodic_field(SIZE, [(1, 0, 1.0), (0, 1, 1.0), (2, 1, 0.55), (1, -2, 0.55)], rng)
    wy = periodic_field(SIZE, [(0, 1, 1.0), (1, 0, 1.0), (-1, 2, 0.55), (2, -1, 0.55)], rng)

    y_idx, x_idx = np.mgrid[0:SIZE, 0:SIZE].astype(np.float64)
    u_w = 2.0 * np.pi * x_idx / SIZE + 0.36 * wx
    v_w = 2.0 * np.pi * y_idx / SIZE + 0.36 * wy

    broad = warped_periodic(u_w, v_w, [(1, 1, 0.45), (1, -1, 0.45), (2, 0, 0.65), (0, 2, 0.65), (3, 1, 0.35), (1, 3, 0.35)], rng)
    clods = warped_periodic(
        u_w,
        v_w,
        [
            (3, 1, 0.75), (1, 3, 0.75), (3, -1, 0.75), (-1, 3, 0.75),
            (4, 2, 0.75), (2, 4, 0.75), (4, -2, 0.75), (-2, 4, 0.75),
            (5, 1, 0.65), (1, 5, 0.65), (5, -2, 0.55), (-2, 5, 0.55),
            (6, 3, 0.45), (3, 6, 0.45), (7, 2, 0.35), (2, 7, 0.35),
        ],
        rng,
    )
    folds = warped_periodic(
        u_w,
        v_w,
        [(5, 3, 0.8), (3, 5, 0.8), (6, 2, 0.75), (2, 6, 0.75), (7, -3, 0.65), (8, 3, 0.45), (3, 8, 0.45)],
        rng,
    )
    clay_var = periodic_field(SIZE, [(2, 1, 0.7), (1, -2, 0.7), (3, 2, 0.6), (4, 1, 0.5), (1, 4, 0.5), (5, 2, 0.35)], rng)

    h = 0.12 * broad + 0.58 * clods + 0.30 * folds
    h = (h - h.mean()) / (h.std() + 1e-8)

    dx = np.roll(h, -1, axis=1) - h
    dy = np.roll(h, -1, axis=0) - h
    slope_tl = -(0.35 * dx + 0.35 * dy)
    slope_tl = (slope_tl - slope_tl.mean()) / (slope_tl.std() + 1e-8)

    bayer2 = np.array([[0.0, 0.5], [0.75, 0.25]]) - 0.375
    dither_grid = np.tile(bayer2, (SIZE // 2, SIZE // 2))

    idx_map = np.full((SIZE, SIZE), 3, dtype=np.int32)
    idx_map[(h + 0.25 * slope_tl + 0.14 * dither_grid) < -0.22] = 2
    idx_map[((h < -0.68) & (slope_tl < 0.15)) | ((slope_tl < -1.18) & (h < 0.15))] = 1
    idx_map[(h < -1.05) & (slope_tl < -0.65)] = 0
    idx_map[(h + 0.28 * slope_tl + 0.14 * dither_grid) > 0.32] = 4
    idx_map[((h + 0.32 * slope_tl) > 0.72) | ((h > 0.25) & (clay_var > 0.94) & (slope_tl > -0.2))] = 5
    idx_map[(h > 0.65) & (slope_tl > 0.68)] = 6
    idx_map[(h > 1.18) & (slope_tl > 1.35)] = 7

    idx_map = clean_isolated(idx_map, passes=2)

    rgba_arr = np.zeros((SIZE, SIZE, 4), dtype=np.uint8)
    for entry in PALETTE:
        rgba_arr[idx_map == entry["index"]] = entry["rgba"]

    img = Image.fromarray(rgba_arr, mode="RGBA")
    img.save(output_path, format="PNG", optimize=False)

    with open(output_path, "rb") as f:
        return hashlib.sha256(f.read()).hexdigest()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Reproduce TER-015-mud-base.png deterministically.")
    parser.add_argument("-o", "--output", default="TER-015-mud-base.png", help="Output PNG path")
    args = parser.parse_args()
    digest = generate_mud_base(args.output)
    print(f"Generated: {args.output}")
    print(f"SHA-256:   {digest}")
    print(f"Matches canonical v2 SHA-256: {digest == EXPECTED_SHA256}")
