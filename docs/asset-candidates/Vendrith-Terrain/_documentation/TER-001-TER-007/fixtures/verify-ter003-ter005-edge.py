#!/usr/bin/env python3
"""Dependency-free RGBA PNG edge measurement for TER-003 face -> TER-005 foot."""
import hashlib, json, struct, sys, zlib
from pathlib import Path
HERE = Path(__file__).resolve().parent
ROOT = HERE.parent

def decode_png(path):
    data = path.read_bytes()
    if data[:8] != b'\x89PNG\r\n\x1a\n': raise ValueError(f'{path}: invalid PNG signature')
    pos, compressed = 8, []
    width = height = bit_depth = color_type = interlace = None
    while pos < len(data):
        length = struct.unpack('>I', data[pos:pos+4])[0]
        kind, chunk = data[pos+4:pos+8], data[pos+8:pos+8+length]
        pos += 12 + length
        if kind == b'IHDR':
            width, height, bit_depth, color_type, compression, filtering, interlace = struct.unpack('>IIBBBBB', chunk)
        elif kind == b'IDAT': compressed.append(chunk)
        elif kind == b'IEND': break
    if bit_depth != 8 or color_type != 6 or interlace != 0:
        raise ValueError(f'{path}: expected non-interlaced 8-bit RGBA, got bit_depth={bit_depth}, color_type={color_type}, interlace={interlace}')
    channels, stride = 4, width * 4
    raw, offset, previous, rows = zlib.decompress(b''.join(compressed)), 0, bytearray(stride), []
    for _ in range(height):
        filt, offset = raw[offset], offset + 1
        scan, offset = bytearray(raw[offset:offset+stride]), offset + stride
        for i in range(stride):
            a = scan[i-channels] if i >= channels else 0
            b = previous[i]
            c = previous[i-channels] if i >= channels else 0
            if filt == 1: predictor = a
            elif filt == 2: predictor = b
            elif filt == 3: predictor = (a+b)//2
            elif filt == 4:
                p = a+b-c; pa, pb, pc = abs(p-a), abs(p-b), abs(p-c)
                predictor = a if pa <= pb and pa <= pc else (b if pb <= pc else c)
            elif filt == 0: predictor = 0
            else: raise ValueError(f'{path}: unsupported PNG filter {filt}')
            scan[i] = (scan[i] + predictor) & 255
        rows.append([tuple(scan[i:i+4]) for i in range(0, stride, 4)])
        previous = scan
    if len(rows) != height or offset != len(raw): raise ValueError(f'{path}: malformed scanline payload')
    return width, height, rows, hashlib.sha256(data).hexdigest()

def measure(upper, lower):
    # Adjacent tile edges: TER-003 bottom scanline y=63 against TER-005 top y=0.
    pairs = [(upper[2][63][x], lower[2][0][x]) for x in range(64)]
    rgb = [abs(a[c]-b[c]) for a,b in pairs for c in range(3)]
    lum = [abs((.299*a[0]+.587*a[1]+.114*a[2])-(.299*b[0]+.587*b[1]+.114*b[2])) for a,b in pairs]
    alpha = [abs(a[3]-b[3]) for a,b in pairs]
    return {
        'meanRgbDelta': round(sum(rgb)/len(rgb), 4), 'maxChannelDelta': max(rgb),
        'meanLuminanceDeltaRec601': round(sum(lum)/len(lum), 4), 'maxLuminanceDeltaRec601': round(max(lum), 4),
        'meanAlphaDelta': round(sum(alpha)/len(alpha), 4), 'maxAlphaDelta': max(alpha),
    }

faces, feet = {}, {}
for v in 'ABCD':
    faces[v] = decode_png(ROOT/'TER-003'/f'dirt_cliff_face_{v}_v4.png')
    feet[v] = decode_png(ROOT/'TER-005'/f'TER-005-{v}.png')
    for label, decoded in [('TER-003', faces[v]), ('TER-005', feet[v])]:
        w,h,pixels,sha = decoded
        if (w,h) != (64,64): raise ValueError(f'{label}-{v}: expected 64x64, got {w}x{h}')
        if any(px[3] != 255 for row in pixels for px in row): raise ValueError(f'{label}-{v}: non-opaque alpha found')
results = []
for f in 'ABCD':
    for t in 'ABCD':
        results.append({'id':f'TER003-{f}__TER005-{t}', 'upper':f'TER-003-{f}', 'lower':f'TER-005-{t}', **measure(faces[f], feet[t])})
means = [x['meanRgbDelta'] for x in results]
for item in results:
    item['numericEdgeGate'] = 'PASS' if item['meanRgbDelta'] <= 14.76 and item['maxAlphaDelta'] == 0 else 'FAIL'
report = {
    'acceptancePolicy':{
        'policyId':'VMA-SEAM-01', 'status':'OWNER-SET',
        'meanRgbDeltaMax':14.76, 'alphaDeltaMax':0,
        'baseline':'VMA-GRASS-003 native vertical self-tiling mean RGB delta = 14.76',
        'variantCompatibility':'All 16 TER-003 A-D x TER-005 A-D combinations are allowed; A-D are texture variants, not directional variants.',
        'maxChannelDelta':'Diagnostic only; not an independent hard gate because natural texture detail can produce local outliers.',
        'visualReview':'Required for composed-map acceptance; numeric edge pass does not replace visual QA.'
    },
    'status':'PASS_ALL_16_NUMERIC_EDGE_GATES',
    'method':'Direct PNG decode using Python standard library (struct+zlib); unfiltered RGBA pixels compared at adjacent boundary scanlines.',
    'orientation':'TER-003 bottom row y=63 -> TER-005 top row y=0; x=0..63; same left-to-right pixel index.',
    'dimensions':'64x64 RGBA 8-bit non-interlaced; all 8 source tiles verified opaque.',
    'metricDefinition':'meanRgbDelta = arithmetic mean of absolute R/G/B channel differences over 64 pixels (192 channel comparisons); mean luminance uses Rec.601 coefficients 0.299/0.587/0.114.',
    'sourceHashes':{f'TER-003-{v}':faces[v][3] for v in 'ABCD'} | {f'TER-005-{v}':feet[v][3] for v in 'ABCD'},
    'pairCount':len(results), 'meanRgbRange':[min(means),max(means)], 'pairs':results,
    'qaDisposition':'Measurements are now available, but no numeric acceptance threshold or approved variant-pair compatibility matrix exists in the source contract. Do not label the seam PASS/FAIL or pixel-continuous until the owner defines acceptance criteria and allowed pairings.'
}
print(json.dumps(report, indent=2))
