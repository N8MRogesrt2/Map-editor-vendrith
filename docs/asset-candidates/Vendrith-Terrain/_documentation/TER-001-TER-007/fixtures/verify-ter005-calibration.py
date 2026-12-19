#!/usr/bin/env python3
"""Read-only source-pixel calibration for TER-005 Model A visual datums.

Compares TER-003 bottom -> TER-005 top and TER-005 bottom -> TER-002 top.
No renderer transforms, offsets, crops, anchors, collision, or gameplay are tested.
"""
import hashlib, json, struct, zlib
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
OUT = HERE / "ter005-calibration-verification.json"

def decode_png(path):
    data = path.read_bytes()
    if data[:8] != b'\x89PNG\r\n\x1a\n':
        raise ValueError(f"{path}: invalid PNG signature")
    pos, compressed = 8, []
    width = height = bit_depth = color_type = interlace = None
    while pos < len(data):
        length = struct.unpack(">I", data[pos:pos+4])[0]
        kind, chunk = data[pos+4:pos+8], data[pos+8:pos+8+length]
        pos += 12 + length
        if kind == b"IHDR":
            width, height, bit_depth, color_type, compression, filtering, interlace = struct.unpack(">IIBBBBB", chunk)
        elif kind == b"IDAT":
            compressed.append(chunk)
        elif kind == b"IEND":
            break
    if (bit_depth, color_type, interlace) != (8, 6, 0):
        raise ValueError(f"{path}: expected 8-bit RGBA non-interlaced PNG")
    stride, channels = width * 4, 4
    raw = zlib.decompress(b"".join(compressed))
    offset, previous, rows = 0, bytearray(stride), []
    for _ in range(height):
        filt = raw[offset]
        offset += 1
        scan = bytearray(raw[offset:offset+stride])
        offset += stride
        for i in range(stride):
            a = scan[i-channels] if i >= channels else 0
            b = previous[i]
            c = previous[i-channels] if i >= channels else 0
            if filt == 0: predictor = 0
            elif filt == 1: predictor = a
            elif filt == 2: predictor = b
            elif filt == 3: predictor = (a+b)//2
            elif filt == 4:
                p = a+b-c
                pa, pb, pc = abs(p-a), abs(p-b), abs(p-c)
                predictor = a if pa <= pb and pa <= pc else (b if pb <= pc else c)
            else: raise ValueError(f"{path}: unsupported PNG filter {filt}")
            scan[i] = (scan[i] + predictor) & 255
        rows.append([tuple(scan[i:i+4]) for i in range(0, stride, 4)])
        previous = scan
    if len(rows) != height or offset != len(raw):
        raise ValueError(f"{path}: malformed scanline data")
    if (width, height) != (64, 64):
        raise ValueError(f"{path}: expected 64x64, got {width}x{height}")
    if any(px[3] != 255 for row in rows for px in row):
        raise ValueError(f"{path}: non-opaque pixel found")
    return {"pixels": rows, "sha256": hashlib.sha256(data).hexdigest(), "bytes": len(data)}

def edge_metrics(a, b, row_a, row_b):
    pairs = [(a["pixels"][row_a][x], b["pixels"][row_b][x]) for x in range(64)]
    rgb = [abs(p[c]-q[c]) for p,q in pairs for c in range(3)]
    alpha = [abs(p[3]-q[3]) for p,q in pairs]
    return {
        "meanRgbDelta": round(sum(rgb)/len(rgb), 4),
        "maxChannelDelta": max(rgb),
        "meanAlphaDelta": round(sum(alpha)/len(alpha), 4),
        "maxAlphaDelta": max(alpha),
        "exactRgbMatch": all(p[:3] == q[:3] for p,q in pairs),
        "exactRgbaMatch": all(p == q for p,q in pairs),
    }

ter2_path = ROOT / "TER-002" / "dirt_base_v2.png"
ter2 = decode_png(ter2_path)
faces, feet = {}, {}
for v in "ABCD":
    faces[v] = decode_png(ROOT / "TER-003" / f"dirt_cliff_face_{v}_v4.png")
    feet[v] = decode_png(ROOT / "TER-005" / f"TER-005-{v}.png")

face_to_foot = []
for f in "ABCD":
    for t in "ABCD":
        m = edge_metrics(faces[f], feet[t], 63, 0)
        m.update({"upperAsset": f"TER-003-{f}", "lowerAsset": f"TER-005-{t}"})
        m["vmaSeam01"] = "PASS" if m["meanRgbDelta"] <= 14.76 and m["maxAlphaDelta"] == 0 else "FAIL"
        face_to_foot.append(m)

foot_to_ground = []
for t in "ABCD":
    m = edge_metrics(feet[t], ter2, 63, 0)
    m.update({"upperAsset": f"TER-005-{t}", "lowerAsset": "TER-002"})
    foot_to_ground.append(m)

result = {
    "fixtureId": "TER-005-MODEL-A-CAL-01",
    "status": "MEASURED",
    "method": "Dependency-free native PNG decode (Python struct+zlib); 64 corresponding RGBA pixels compared at source scanlines.",
    "coordinateConvention": "Source-image coordinates: origin top-left; x increases right; y increases down; inclusive pixel indices 0..63.",
    "approvedVisualDatums": {
        "FOOT_UPPER_JOIN_EDGE": {"xStart": 0, "xEnd": 63, "y": 0},
        "FOOT_GROUND_JOIN_EDGE": {"xStart": 0, "xEnd": 63, "y": 63},
        "note": "Datums identify source-art boundary scanlines only; they are not renderer anchors, pivots, destination rectangles, offsets, or transforms."
    },
    "sourceFiles": {
        "TER-002": {"file": "TER-002/dirt_base_v2.png", "sha256": ter2["sha256"], "bytes": ter2["bytes"]},
        **{f"TER-003-{v}": {"file": f"TER-003/dirt_cliff_face_{v}_v4.png", "sha256": faces[v]["sha256"], "bytes": faces[v]["bytes"]} for v in "ABCD"},
        **{f"TER-005-{v}": {"file": f"TER-005/TER-005-{v}.png", "sha256": feet[v]["sha256"], "bytes": feet[v]["bytes"]} for v in "ABCD"}
    },
    "upperJoin": {
        "comparison": "TER-003 bottom y=63 -> TER-005 top y=0",
        "pairCount": len(face_to_foot),
        "vmaSeam01PassCount": sum(x["vmaSeam01"] == "PASS" for x in face_to_foot),
        "meanRgbRange": [min(x["meanRgbDelta"] for x in face_to_foot), max(x["meanRgbDelta"] for x in face_to_foot)],
        "pairs": face_to_foot
    },
    "groundJoin": {
        "comparison": "TER-005 bottom y=63 -> TER-002 top y=0",
        "pairCount": len(foot_to_ground),
        "exactRgbaPassCount": sum(x["exactRgbaMatch"] for x in foot_to_ground),
        "pairs": foot_to_ground
    },
    "limits": [
        "No renderer or destination coordinate system was exercised.",
        "No anchor, pivot, scale, offset, crop, clipping, overhang, or draw-order value is inferred.",
        "No collision, navigation, passability, or walkability behavior is tested.",
        "Numeric scanline comparison is not composed-map visual QA."
    ]
}
OUT.write_text(json.dumps(result, indent=2) + "\n")
print(json.dumps({
    "output": str(OUT),
    "sourceHashes": {k:v["sha256"] for k,v in result["sourceFiles"].items()},
    "upperJoin": {"pass": result["upperJoin"]["vmaSeam01PassCount"], "total": 16, "meanRgbRange": result["upperJoin"]["meanRgbRange"]},
    "groundJoin": {"exactRgba": result["groundJoin"]["exactRgbaPassCount"], "total": 4, "pairs": [{"asset":x["upperAsset"],"meanRgbDelta":x["meanRgbDelta"],"exactRgba":x["exactRgbaMatch"]} for x in foot_to_ground]}
}, indent=2))
