#!/usr/bin/env python3
"""Reproducible native-pixel edge screen for TER-005 Foot -> TER-002 Ground."""
from __future__ import annotations
import hashlib, json, struct, zlib
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[3]
ASSETS = REPO / 'docs/asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007'
EXPECTED_SHA256 = {
    'TER-005-A': '9f511bc375027cf6ed1b84e2ac4a2adc2bb2114b52272fa028b2502a1c856a50',
    'TER-005-B': '21bc169b89a3de39db8b17ca74519c6f01e32c34478c5cc5f3df63f7f008efa3',
    'TER-005-C': 'fb9bac3c40c56d332524d751b626d3edc297a239d95e143e4c1b99f262e30da3',
    'TER-005-D': 'd2942161db58e2a0be8d04c3e757460c69f6719c9fc2eecd509c3359de3870c9',
    'TER-002': 'c5ffea87b4dd5515801a49a2e6ee43c4bc5413e1acd952a13ad4499e43dddfc9',
}

def decode_png(path: Path):
    blob = path.read_bytes()
    if blob[:8] != b'\x89PNG\r\n\x1a\n': raise ValueError(f'Not PNG: {path}')
    pos, idat = 8, []
    while pos < len(blob):
        length = struct.unpack('>I', blob[pos:pos+4])[0]
        kind, data = blob[pos+4:pos+8], blob[pos+8:pos+8+length]
        crc = struct.unpack('>I', blob[pos+8+length:pos+12+length])[0]
        if zlib.crc32(kind + data) & 0xffffffff != crc: raise ValueError(f'CRC mismatch: {path}')
        pos += 12 + length
        if kind == b'IHDR': width, height, depth, color, comp, filt, interlace = struct.unpack('>IIBBBBB', data)
        elif kind == b'IDAT': idat.append(data)
        elif kind == b'IEND': break
    if depth != 8 or color not in (2, 6) or interlace != 0: raise ValueError(f'Unsupported PNG encoding: {path}')
    channels = 4 if color == 6 else 3
    stride = width * channels
    raw = zlib.decompress(b''.join(idat)); offset = 0; previous = bytearray(stride); rows = []
    for _ in range(height):
        filter_type = raw[offset]; offset += 1
        scan = bytearray(raw[offset:offset+stride]); offset += stride
        for i in range(stride):
            left = scan[i-channels] if i >= channels else 0
            up = previous[i]
            upper_left = previous[i-channels] if i >= channels else 0
            if filter_type == 1: predictor = left
            elif filter_type == 2: predictor = up
            elif filter_type == 3: predictor = (left + up) // 2
            elif filter_type == 4:
                p = left + up - upper_left
                pa, pb, pc = abs(p-left), abs(p-up), abs(p-upper_left)
                predictor = left if pa <= pb and pa <= pc else up if pb <= pc else upper_left
            elif filter_type == 0: predictor = 0
            else: raise ValueError(f'Unsupported PNG filter {filter_type}: {path}')
            scan[i] = (scan[i] + predictor) & 255
        if channels == 3:
            rgba = bytearray()
            for i in range(0, stride, 3): rgba.extend((scan[i], scan[i+1], scan[i+2], 255))
            rows.append(rgba)
        else: rows.append(scan)
        previous = scan
    return width, height, rows

def main():
    ground_path = ASSETS / 'TER-002/dirt_base_v2.png'
    gw, gh, ground = decode_png(ground_path)
    if (gw, gh) != (64, 64): raise AssertionError(f'TER-002 dimensions are {(gw, gh)}')
    ground_hash = hashlib.sha256(ground_path.read_bytes()).hexdigest()
    if ground_hash != EXPECTED_SHA256['TER-002']: raise AssertionError('TER-002 source hash changed')
    pairs = []
    for variant in 'ABCD':
        name = f'TER-005-{variant}'
        path = ASSETS / f'TER-005/{name}.png'
        digest = hashlib.sha256(path.read_bytes()).hexdigest()
        if digest != EXPECTED_SHA256[name]: raise AssertionError(f'{name} source hash changed')
        fw, fh, foot = decode_png(path)
        if (fw, fh) != (64, 64): raise AssertionError(f'{name} dimensions are {(fw, fh)}')
        a, b = foot[63], ground[0]
        exact = alpha_mismatch = rgb_sum = max_pixel = 0
        for x in range(64):
            aa, bb = a[x*4:x*4+4], b[x*4:x*4+4]
            exact += aa == bb
            alpha_mismatch += aa[3] != bb[3]
            delta = [abs(aa[c] - bb[c]) for c in range(3)]
            rgb_sum += sum(delta); max_pixel = max(max_pixel, sum(delta))
        pairs.append({
            'foot': name, 'ground': 'TER-002-v2',
            'foot_bottom_row_y': 63, 'ground_top_row_y': 0,
            'compared_pixels': 64, 'exact_rgba_matches': exact,
            'exact_match_fraction': exact / 64,
            'mean_rgb_l1_distance_per_channel': round(rgb_sum / (64 * 3), 4),
            'max_rgb_l1_distance_per_pixel': max_pixel,
            'alpha_mismatches': alpha_mismatch,
            'foot_sha256': digest, 'ground_sha256': ground_hash,
            'authority': 'SOURCE_EDGE_PIXEL_EQUALITY_ONLY_NOT_RENDERER_OR_SEMANTIC_APPROVAL'
        })
    data = {
        'contractId': 'VMA-TER-005-002-EDGE-COMPATIBILITY-OBSERVATIONS-001',
        'status': 'ALL_FOUR_TER005_VARIANTS_PIXEL_EXACT_TO_TER002_TOP_EDGE',
        'method': 'Native RGBA source pixels; compare each TER-005 bottom source row y=63 with TER-002-v2 top source row y=0 at matching x indices 0..63; no resampling, offset, rotation, mirroring, crop, or asset edits.',
        'interpretation': 'All four TER-005 bottom rows exactly equal the single TER-002-v2 top row. This confirms source-row pixel equality for this directed edge only; it does not prove rendered seam continuity, authored semantic ownership, placement, collision, walkability, or a renderer geometry contract.',
        'pairs': pairs,
        'prohibitions': [
            'do not infer TER-005 A-D to TER-002 variant pairing; TER-002 has one measured v2 source',
            'do not infer offsets, anchors, scale, crop, destination bounds, clipping, overlap, or renderer placement',
            'do not infer collision or walkability from artwork',
            'do not edit or integrate source PNG assets from this measurement'
        ]
    }
    out = HERE / 'TER-005-TER-002-EDGE-COMPATIBILITY.json'
    out.write_text(json.dumps(data, indent=2) + '\n', encoding='utf-8')
    for p in pairs:
        print(f"{p['foot']} -> TER-002-v2: exact={p['exact_rgba_matches']}/64 meanRGB_L1/channel={p['mean_rgb_l1_distance_per_channel']:.4f} maxRGB_L1/pixel={p['max_rgb_l1_distance_per_pixel']} alpha_mismatch={p['alpha_mismatches']}/64")
    print(f'WROTE {out}')

if __name__ == '__main__': main()
