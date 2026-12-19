#!/usr/bin/env python3
"""Read-only RGBA PNG pixel landmark inventory; emits evidence, never anchors."""
import json, struct, zlib, hashlib
from pathlib import Path
ROOT=Path('.terrain-transfer-staging/extracted/Asset')
OUT=Path('.terrain-transfer-staging/renderer-composition-qa/geometry-approval/source-landmark-review')
meta=json.loads((ROOT/'TER-004/metadata.json').read_text())
grass={tuple(c) for c in meta['palette']['grass_colors_from_VMA_GRASS_003']}

def decode(path):
    data=path.read_bytes(); pos=8; w=h=ct=bd=None; compressed=bytearray()
    while pos < len(data):
        n=struct.unpack('>I',data[pos:pos+4])[0]; typ=data[pos+4:pos+8]; chunk=data[pos+8:pos+8+n]; pos+=12+n
        if typ==b'IHDR': w,h,bd,ct,comp,filt,inter=struct.unpack('>IIBBBBB',chunk)
        elif typ==b'IDAT': compressed.extend(chunk)
        elif typ==b'IEND': break
    if (bd,ct)!=(8,6): raise ValueError(f'unsupported PNG format {path}: bitdepth={bd}, color={ct}')
    raw=zlib.decompress(compressed); stride=w*4; rows=[]; prev=bytearray(stride); off=0
    for y in range(h):
        ft=raw[off]; off+=1; scan=bytearray(raw[off:off+stride]); off+=stride
        for i in range(stride):
            a=scan[i-4] if i>=4 else 0; b=prev[i]; c=prev[i-4] if i>=4 else 0
            if ft==1: scan[i]=(scan[i]+a)&255
            elif ft==2: scan[i]=(scan[i]+b)&255
            elif ft==3: scan[i]=(scan[i]+((a+b)//2))&255
            elif ft==4:
                p=a+b-c; pa=abs(p-a); pb=abs(p-b); pc=abs(p-c); pr=a if pa<=pb and pa<=pc else (b if pb<=pc else c); scan[i]=(scan[i]+pr)&255
            elif ft!=0: raise ValueError(f'unsupported filter {ft}')
        rows.append([tuple(scan[i:i+4]) for i in range(0,stride,4)]); prev=scan
    return w,h,rows

def spans(indices):
    if not indices: return []
    out=[]; s=p=indices[0]
    for v in indices[1:]:
        if v!=p+1: out.append([s,p]); s=v
        p=v
    out.append([s,p]); return out

records=[]
for role,pattern in [('TER-003','dirt_cliff_face_?_v4.png'),('TER-004','TER-004-?.png'),('TER-005','TER-005-?.png'),('TER-007','TER-007-?.png')]:
    for path in sorted((ROOT/role).glob(pattern)):
        w,h,px=decode(path); rgb=[[p[:3] for p in row] for row in px]
        mask=[[rgb[y][x] in grass for x in range(w)] for y in range(h)]
        coords=[(x,y) for y in range(h) for x in range(w) if mask[y][x]]
        bbox=[min(x for x,y in coords),min(y for x,y in coords),max(x for x,y in coords),max(y for x,y in coords)] if coords else None
        per_col=[]
        for x in range(w):
            ys=[y for y in range(h) if mask[y][x]]
            per_col.append({'x':x,'y_spans':spans(ys)})
        per_row=[]
        for y in range(h):
            xs=[x for x in range(w) if mask[y][x]]
            per_row.append({'y':y,'x_spans':spans(xs),'grass_pixels':len(xs)})
        records.append({'asset':role+'-'+path.stem.split('_')[-2] if role=='TER-003' else path.stem,
          'file':str(path),'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'canvas':[w,h],
          'alpha_values':sorted({p[3] for row in px for p in row}), 'grass_palette_pixel_count':len(coords),
          'grass_palette_bbox_inclusive':bbox,'grass_mask_per_column':per_col,'grass_mask_per_row':per_row,
          'top_edge_rgb_sha256':hashlib.sha256(bytes(v for p in rgb[0] for v in p)).hexdigest(),
          'bottom_edge_rgb_sha256':hashlib.sha256(bytes(v for p in rgb[-1] for v in p)).hexdigest(),
          'landmark_authority':'SOURCE_PIXEL_OBSERVATION_ONLY_NOT_ANCHOR_OR_FOOTPRINT'})
# TER-004-only visual references: continuity row and per-column lower grass-mask envelope.
# These are source-pixel observations, not semantic anchors or crop/footprint geometry.
bw,bh,base_px=decode(ROOT/'TER-001/grass_base.png')
ter004_visual=[]
for variant in 'ABCD':
    asset=next(a for a in records if a['asset']==f'TER-004-{variant}')
    aw,ah,pixels=decode(ROOT/'TER-004'/f'TER-004-{variant}.png')
    profile=[]
    for x in range(aw):
        ys=[y for y in range(ah) if pixels[y][x][:3] in grass]
        profile.append(max(ys) if ys else None)
    row0_match=(aw==bw and pixels[0]==base_px[0])
    ter004_visual.append({
      'asset':f'TER-004-{variant}',
      'source_sha256':asset['sha256'],
      'turf_surface_reference':{
        'source_row_y':0,
        'reference_asset':'TER-001/grass_base.png',
        'reference_row_y':0,
        'exact_rgba_row_match':row0_match,
        'pixel_width':aw,
        'authority':'TEXTURE_CONTINUITY_OBSERVATION_ONLY_NOT_PLACEMENT_ANCHOR'
      },
      'cliff_facing_grass_mask_lower_envelope':{
        'coordinate_definition':'for each source column x, greatest y containing an exact VMA-GRASS-003 grass-palette pixel',
        'source_x_range':[0,aw-1],
        'last_grass_palette_y_by_column':profile,
        'observed_y_min':min(v for v in profile if v is not None),
        'observed_y_max':max(v for v in profile if v is not None),
        'distinct_y_count':len(set(profile)),
        'authority':'PALETTE_MASK_PROFILE_ONLY_NOT_A_SEMANTIC_SILHOUETTE_OR_ANCHOR'
      }
    })
ter004_doc={
 'contractId':'VMA-TER-004-VISUAL-LANDMARK-OBSERVATIONS-001',
 'status':'MEASURED_VISUAL_REFERENCES_ONLY_NO_ANCHORS_NOMINATED',
 'coordinateConvention':'zero-based source pixel indices; x=0..63, y=0..63',
 'method':'native RGBA PNG decode; exact grass palette from TER-004/metadata.json; no resampling and no asset edits',
 'logicalModel':'one ridge placement attached to the cliff feature authoritative top boundary (owner-approved Option A); both observations below are internal visual references only',
 'assets':ter004_visual,
 'prohibitions':['row 0 is not a renderer origin or anchor','grass-mask lower envelope is not a semantic silhouette','no logical anchor coordinates nominated','no scale, destination bounds, crop, offset, clipping, overlap, or walkability inferred']
}
(OUT/'TER-004-VISUAL-LANDMARK-MEASUREMENTS.json').write_text(json.dumps(ter004_doc,indent=2)+'\n')
lines=[
 '# TER-004 A–D — Visual Landmark Measurement Review', '',
 '**Status:** MEASURED VISUAL REFERENCES ONLY — NO ANCHORS NOMINATED  ',
 '**Owner semantic model:** Option A — one ridge placement attached to the cliff feature’s authoritative top boundary.  ',
 '**Source:** native 64×64 RGBA TER-004 A–D PNGs; exact VMA-GRASS-003 palette in `TER-004/metadata.json`.  ',
 '**Reference:** `TER-001/grass_base.png`, row 0.  ',
 '', '## Interpretation boundary', '',
 'The two observations are deliberately kept as visual evidence inside one logical ridge placement:',
 '- **Turf-surface continuity reference:** source row `y=0` compared byte-for-byte at RGBA pixel level with row `y=0` of `TER-001/grass_base.png`. This is not an anchor or renderer origin.',
 '- **Cliff-facing grass-mask lower envelope:** for each source column `x`, the greatest `y` containing a pixel from the exact eight-color grass palette. This is a palette-mask profile, not a semantic silhouette, crop, or anchor.',
 '',
 '## Variant summary', '',
 '| Variant | Row 0 matches grass-base row 0 | Turf row pixels | Lower-envelope Y min–max | Distinct Y values |',
 '|---|---:|---:|---:|---:|'
]
for a in ter004_visual:
    prof=a['cliff_facing_grass_mask_lower_envelope']
    t=a['turf_surface_reference']
    lines.append(f"| {a['asset']} | {'YES' if t['exact_rgba_row_match'] else 'NO'} | {t['pixel_width']} | {prof['observed_y_min']}–{prof['observed_y_max']} | {prof['distinct_y_count']} |")
lines += ['', '## Per-column measurements', '', 'Values are `x=0..63`; each entry is the last grass-palette pixel Y in that column. `—` means no matching grass-palette pixel in that column.', '']
for a in ter004_visual:
    vals=a['cliff_facing_grass_mask_lower_envelope']['last_grass_palette_y_by_column']
    lines += [f"### {a['asset']}", '', '```text', 'x:  '+ ' '.join(f'{x:02d}' for x in range(64)), 'y:  '+ ' '.join('— ' if v is None else f'{v:02d}' for v in vals), '```', '']
lines += [
 '## Decision and geometry gates', '',
 '- The turf-facing and cliff-facing observations remain internal visual details of one TER-004 ridge placement.',
 '- No independent logical anchors are created for these two edges.',
 '- The row-0 continuity match and lower-envelope profile do not nominate a placement coordinate.',
 '- Scale, destination footprint, offset, crop, clipping, overlap, renderer placement, and collision/walkability remain unresolved.',
 '- Source PNGs remain unchanged; this is staging-only measurement evidence.'
]
(OUT/'TER-004-VISUAL-LANDMARK-MEASUREMENTS.md').write_text('\n'.join(lines)+'\n')

result={'contractId':'VMA-TER-SOURCE-LANDMARK-EVIDENCE-001','status':'SOURCE_PIXEL_LANDMARK_INVENTORY_COMPLETE_NO_ANCHORS_APPROVED',
 'palette_source':'TER-004/metadata.json exact VMA-GRASS-003 grass palette RGB entries',
 'coordinateConvention':'zero-based source pixel coordinates; inclusive intervals and bounds',
 'assets':records,'ter004VisualLandmarkMeasurements':'TER-004-VISUAL-LANDMARK-MEASUREMENTS.json','prohibitions':['no anchor assignment','no crop assignment','no destination bounds','no scale approval','no clipping or overlap ownership','no role footprint inference']}
(OUT/'SOURCE-LANDMARK-MEASUREMENTS.json').write_text(json.dumps(result,indent=2)+'\n')
print(f"Measured {len(records)} source assets; emitted grass-mask spans and top/bottom edge fingerprints")
for r in records: print(r['asset'], 'grass=',r['grass_palette_pixel_count'],'bbox=',r['grass_palette_bbox_inclusive'],'alpha=',r['alpha_values'])
