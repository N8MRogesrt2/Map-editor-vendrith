#!/usr/bin/env python3
"""
TER-016 — Forest Floor Base Terrain (64x64 RGBA Seamless Toroidal HD Pixel Art)
Vendrith Map Asset Pack — Terrain Pack v1.1
Target Repository: rakarakaa775/Map-editor-vendrith
"""

import numpy as np
from PIL import Image

SIZE = 64
RNG_SEED = 202612167

PALETTE = [
    {"index": 0, "name": "Dark Contact-Shadow Brown",    "hex": "#1B130E", "rgba": [27, 19, 14, 255]},
    {"index": 1, "name": "Deep Humus Brown",             "hex": "#2B1F16", "rgba": [43, 31, 22, 255]},
    {"index": 2, "name": "Dark Organic Brown",           "hex": "#3E2D20", "rgba": [62, 45, 32, 255]},
    {"index": 3, "name": "Medium Decomposed-Leaf Brown", "hex": "#573E29", "rgba": [87, 62, 41, 255]},
    {"index": 4, "name": "Subdued Olive-Brown",          "hex": "#5B5331", "rgba": [91, 83, 49, 255]},
    {"index": 5, "name": "Warm Reddish Brown",           "hex": "#6E442B", "rgba": [110, 68, 43, 255]},
    {"index": 6, "name": "Muted Ochre",                  "hex": "#845A36", "rgba": [132, 90, 54, 255]},
    {"index": 7, "name": "Light Dry-Leaf Brown",         "hex": "#986D43", "rgba": [152, 109, 67, 255]},
]


def periodic_field(size: int, harmonics: list, rng: np.random.Generator) -> np.ndarray:
    y, x = np.mgrid[0:size, 0:size].astype(np.float64)
    u = 2.0 * np.pi * x / size
    v = 2.0 * np.pi * y / size
    field = np.zeros((size, size), dtype=np.float64)
    for fx, fy, amp in harmonics:
        p1 = rng.uniform(0.0, 2.0 * np.pi)
        p2 = rng.uniform(0.0, 2.0 * np.pi)
        p3 = rng.uniform(0.0, 2.0 * np.pi)
        p4 = rng.uniform(0.0, 2.0 * np.pi)
        field += amp * np.cos(fx * u + fy * v + p1)
        field += amp * np.sin(fx * u - fy * v + p2)
        field += amp * 0.92 * np.cos(fy * u + fx * v + p3)
        field += amp * 0.92 * np.sin(-fy * u + fx * v + p4)
    return (field - field.mean()) / (field.std() + 1e-8)


def rotate_flip_shape(shape: list, rot_k: int, flip_x: bool) -> list:
    pts = []
    for x, y in shape:
        if flip_x:
            x = -x
        for _ in range(rot_k):
            x, y = -y, x
        pts.append((x, y))
    min_x = min(p[0] for p in pts)
    min_y = min(p[1] for p in pts)
    return sorted(list({(p[0] - min_x, p[1] - min_y) for p in pts}))


def synthesize_forest_floor() -> tuple[Image.Image, np.ndarray]:
    rng = np.random.default_rng(RNG_SEED)

    # Layer B: Medium-to-fine isotropic toroidal humus substrate (prevents macro craters on 3x3/5x5)
    humus_mid = periodic_field(SIZE, [(4, 2, 0.9), (2, 4, 0.9), (5, 3, 1.0), (3, 5, 1.0)], rng)
    humus_fine = periodic_field(SIZE, [(7, 3, 1.0), (3, 7, 1.0), (9, 5, 0.8), (5, 9, 0.8), (11, 4, 0.65), (4, 11, 0.65)], rng)
    olive_field = periodic_field(SIZE, [(4, 3, 1.0), (3, 4, 1.0), (6, 2, 0.85), (2, 6, 0.85)], rng)
    red_field = periodic_field(SIZE, [(3, 3, 0.9), (5, 2, 1.0), (2, 5, 1.0), (7, 4, 0.7)], rng)

    humus_h = 0.45 * humus_mid + 0.55 * humus_fine
    humus_h = (humus_h - humus_h.mean()) / (humus_h.std() + 1e-8)

    # Underlying compacted humus and dark organic soil substrate
    idx_map = np.full((SIZE, SIZE), 2, dtype=np.int32)
    idx_map[humus_h < -0.30] = 1
    idx_map[humus_h < -1.55] = 0
    idx_map[humus_h > 0.55] = 3

    # Layer A & C: Small, asymmetric, irregular decomposed leaf-litter silhouettes (3-7 px)
    leaf_shapes = [
        [(0, 0), (1, 0), (0, 1), (1, 1), (2, 1), (1, 2)],
        [(0, 0), (1, 0), (2, 0), (1, 1), (2, 1)],
        [(1, 0), (2, 0), (0, 1), (1, 1), (2, 1), (1, 2), (2, 2)],
        [(0, 0), (1, 0), (1, 1), (2, 1), (2, 2)],
        [(0, 0), (1, 0), (0, 1), (1, 1), (0, 2)],
        [(1, 0), (0, 1), (1, 1), (2, 1), (3, 1), (1, 2), (2, 2)],
        [(0, 0), (1, 0), (0, 1)],
        [(0, 0), (1, 0), (2, 0), (1, 1)],
        [(0, 0), (1, 0), (2, 0), (0, 1), (1, 1), (0, 2)],
    ]

    # 8x8 toroidal stratified jittered placement avoids repeating landmarks or diagonal streaks
    grid_n = 8
    cell_sz = SIZE // grid_n
    fragments = []
    for gy in range(grid_n):
        for gx in range(grid_n):
            n_frags = int(rng.choice([3, 4], p=[0.42, 0.58]))
            for _ in range(n_frags):
                ax = (gx * cell_sz + int(rng.integers(0, cell_sz))) % SIZE
                ay = (gy * cell_sz + int(rng.integers(0, cell_sz))) % SIZE
                sh_idx = int(rng.integers(0, len(leaf_shapes)))
                rot_k = int(rng.integers(0, 4))
                flip_x = bool(rng.integers(0, 2))
                pts = rotate_flip_shape(leaf_shapes[sh_idx], rot_k, flip_x)
                z_order = float(rng.uniform(0.0, 1.0))
                fragments.append((z_order, ax, ay, pts))

    fragments.sort(key=lambda item: item[0])

    for _, ax, ay, pts in fragments:
        pt_set = set(pts)
        local_olive = olive_field[ay, ax]
        local_red = red_field[ay, ax]
        local_humus = humus_h[ay, ax]

        r_val = rng.uniform(0.0, 1.0)
        if local_olive > 0.52 and r_val < 0.48:
            body_col = 4  # Subdued Olive-Brown
        elif local_red > 0.22 and r_val < 0.52:
            body_col = 5  # Warm Reddish Brown
        elif r_val < 0.31:
            body_col = 3  # Medium Decomposed-Leaf Brown
        elif r_val < 0.61:
            body_col = 5  # Warm Reddish Brown
        elif r_val < 0.88:
            body_col = 6  # Muted Ochre
        else:
            body_col = 2  # Dark Organic Brown (heavily decayed leaf)

        # Lower-right 1px contact shadow beneath overlapping leaf edges (upper-left lighting)
        for dx, dy in pts:
            for sdx, sdy in [(1, 0), (0, 1)]:
                nx, ny = dx + sdx, dy + sdy
                if (nx, ny) not in pt_set:
                    px = (ax + nx) % SIZE
                    py = (ay + ny) % SIZE
                    if idx_map[py, px] >= 2 and rng.uniform(0.0, 1.0) < 0.48:
                        idx_map[py, px] = 0 if (idx_map[py, px] >= 3 and rng.uniform(0.0, 1.0) < 0.44) else 1

        # Paint irregular leaf fragment silhouette
        for dx, dy in pts:
            px = (ax + dx) % SIZE
            py = (ay + dy) % SIZE
            idx_map[py, px] = body_col

        # Upper-left dry-leaf curled rim highlight (consistent upper-left directional lighting)
        if len(pts) >= 4 and body_col in (3, 5, 6):
            ul_candidates = [
                (dx, dy) for (dx, dy) in pts
                if (dx - 1, dy) not in pt_set or (dx, dy - 1) not in pt_set
            ]
            if ul_candidates:
                hx, hy = ul_candidates[int(rng.integers(0, len(ul_candidates)))]
                px = (ax + hx) % SIZE
                py = (ay + hy) % SIZE
                if body_col in (3, 5) and rng.uniform(0.0, 1.0) < 0.72:
                    idx_map[py, px] = 6  # Muted Ochre
                elif body_col == 6 and local_humus > -0.65 and rng.uniform(0.0, 1.0) < 0.78:
                    idx_map[py, px] = 7  # Light Dry-Leaf Brown

    # Fine organic humus micro-particles in remaining humus gaps (non-noisy, clustered)
    for y in range(SIZE):
        for x in range(SIZE):
            if idx_map[y, x] in (1, 2) and rng.uniform(0.0, 1.0) < 0.032:
                idx_map[y, x] = int(rng.choice([3, 4, 5], p=[0.42, 0.28, 0.30]))

    rgba_arr = np.zeros((SIZE, SIZE, 4), dtype=np.uint8)
    for entry in PALETTE:
        rgba_arr[idx_map == entry["index"]] = entry["rgba"]

    return Image.fromarray(rgba_arr, mode="RGBA"), idx_map


if __name__ == "__main__":
    img, _ = synthesize_forest_floor()
    img.save("TER-016-forest-floor.png", format="PNG", optimize=False)
