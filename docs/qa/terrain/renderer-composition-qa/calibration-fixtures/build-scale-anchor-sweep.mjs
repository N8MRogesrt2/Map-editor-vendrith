import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const root = path.resolve('.terrain-transfer-staging/extracted/Asset');
const out = path.resolve('.terrain-transfer-staging/renderer-composition-qa/calibration-fixtures');
const roles = [
  { role: 'RIDGE_TOP', dir: 'TER-004', files: ['TER-004-A.png','TER-004-B.png','TER-004-C.png','TER-004-D.png'] },
  { role: 'CLIFF_FACE', dir: 'TER-003', files: ['dirt_cliff_face_A_v4.png','dirt_cliff_face_B_v4.png','dirt_cliff_face_C_v4.png','dirt_cliff_face_D_v4.png'] },
  { role: 'CLIFF_FOOT', dir: 'TER-005', files: ['TER-005-A.png','TER-005-B.png','TER-005-C.png','TER-005-D.png'] },
  { role: 'CLIFF_CORNER', dir: 'TER-007', files: ['TER-007-A.png','TER-007-B.png','TER-007-C.png','TER-007-D.png'] },
];
const scales = [0.5, 0.75, 1.0];
const anchors = [
  ['TOP_LEFT',0,0],['TOP_CENTER',0.5,0],['TOP_RIGHT',1,0],
  ['CENTER_LEFT',0,0.5],['CENTER',0.5,0.5],['CENTER_RIGHT',1,0.5],
  ['BOTTOM_LEFT',0,1],['BOTTOM_CENTER',0.5,1],['BOTTOM_RIGHT',1,1],
];

function decodePng(file) {
  const b=fs.readFileSync(file); let o=8, w=0,h=0,depth=0,type=0,interlace=0,parts=[];
  while(o<b.length){const n=b.readUInt32BE(o),t=b.toString('ascii',o+4,o+8),d=b.subarray(o+8,o+8+n); if(t==='IHDR'){w=d.readUInt32BE(0);h=d.readUInt32BE(4);depth=d[8];type=d[9];interlace=d[12];} if(t==='IDAT')parts.push(d); o+=12+n; if(t==='IEND')break;}
  if(depth!==8||type!==6||interlace!==0)throw new Error(`Unsupported PNG format ${file}: depth=${depth}, type=${type}, interlace=${interlace}`);
  const raw=zlib.inflateSync(Buffer.concat(parts)), stride=w*4, pixels=Buffer.alloc(h*stride); let p=0;
  const paeth=(a,b,c)=>{const q=a+b-c, da=Math.abs(q-a),db=Math.abs(q-b),dc=Math.abs(q-c);return da<=db&&da<=dc?a:db<=dc?b:c;};
  for(let y=0;y<h;y++){const filter=raw[p++], row=y*stride; for(let x=0;x<stride;x++){const v=raw[p++],a=x>=4?pixels[row+x-4]:0,up=y?pixels[row-stride+x]:0,c=y&&x>=4?pixels[row-stride+x-4]:0; let add=0; if(filter===1)add=a; else if(filter===2)add=up; else if(filter===3)add=Math.floor((a+up)/2); else if(filter===4)add=paeth(a,up,c); else if(filter!==0)throw new Error(`Unknown PNG filter ${filter}`); pixels[row+x]=(v+add)&255;}}
  return {width:w,height:h,pixels};
}
let crcTable; function crc32(buf){if(!crcTable){crcTable=Array.from({length:256},(_,n)=>{let c=n;for(let k=0;k<8;k++)c=(c&1)?(0xedb88320^(c>>>1)):(c>>>1);return c>>>0;});}let c=0xffffffff;for(const v of buf)c=crcTable[(c^v)&255]^(c>>>8);return (c^0xffffffff)>>>0;}
function chunk(type,data){const t=Buffer.from(type),len=Buffer.alloc(4),crc=Buffer.alloc(4);len.writeUInt32BE(data.length);crc.writeUInt32BE(crc32(Buffer.concat([t,data])));return Buffer.concat([len,t,data,crc]);}
function encodePng(w,h,pixels){const raw=Buffer.alloc(h*(w*4+1));for(let y=0;y<h;y++){raw[y*(w*4+1)]=0;pixels.copy(raw,y*(w*4+1)+1,y*w*4,(y+1)*w*4);}const ih=Buffer.alloc(13);ih.writeUInt32BE(w,0);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=6;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);}
function canvas(w,h,color=[38,42,49,255]){const p=Buffer.alloc(w*h*4);for(let i=0;i<w*h;i++)p.set(color,i*4);return p;}
function rect(p,w,h,x,y,rw,rh,c,fill=true){for(let yy=Math.max(0,y);yy<Math.min(h,y+rh);yy++)for(let xx=Math.max(0,x);xx<Math.min(w,x+rw);xx++){if(!fill&&xx!==x&&xx!==x+rw-1&&yy!==y&&yy!==y+rh-1)continue;p.set(c,(yy*w+xx)*4);}}
function blitNearest(dst,dw,dh,src,sw,sh,x,y,outW,outH){for(let yy=0;yy<outH;yy++){const dy=y+yy;if(dy<0||dy>=dh)continue;const sy=Math.min(sh-1,Math.floor(yy*sh/outH));for(let xx=0;xx<outW;xx++){const dx=x+xx;if(dx<0||dx>=dw)continue;const sx=Math.min(sw-1,Math.floor(xx*sw/outW));const si=(sy*sw+sx)*4,di=(dy*dw+dx)*4;dst.set(src.subarray(si,si+4),di);}}}
const srcRecords=[];
for(const group of roles)for(let i=0;i<group.files.length;i++){const file=path.join(root,group.dir,group.files[i]),img=decodePng(file);if(img.width!==64||img.height!==64)throw new Error(`Unexpected dimensions ${file}`);let opaque=0;for(let a=3;a<img.pixels.length;a+=4)if(img.pixels[a]===255)opaque++;srcRecords.push({role:group.role,variant:'ABCD'[i],file:path.relative(root,file),width:img.width,height:img.height,opaquePixels:opaque,totalPixels:img.width*img.height,alphaOpaqueRatio:opaque/(img.width*img.height),img});}

// Visual comparison board: A variant for each role at each candidate scale.
const panelW=176,panelH=210,cols=3,rows=4,boardW=panelW*cols,boardH=panelH*rows,board=canvas(boardW,boardH);
for(let ri=0;ri<roles.length;ri++)for(let si=0;si<scales.length;si++){
 const group=roles[ri],scale=scales[si],rec=srcRecords.find(r=>r.role===group.role&&r.variant==='A'),px=si*panelW,py=ri*panelH;
 rect(board,boardW,boardH,px+8,py+8,panelW-16,panelH-16,[52,58,68,255],true);
 // One logical 32x32 cell, enlarged 2x for inspection.
 const cellX=px+56,cellY=py+70,cellPx=64; rect(board,boardW,boardH,cellX,cellY,cellPx,cellPx,[80,86,96,255],true);
 for(let k=1;k<4;k++){rect(board,boardW,boardH,cellX+k*16-1,cellY,2,cellPx,[104,110,120,255],true);rect(board,boardW,boardH,cellX,cellY+k*16-1,cellPx,2,[104,110,120,255],true);}
 const dest=Math.round(64*scale),drawW=dest*2,drawH=dest*2,anchorX=cellX+cellPx/2,anchorY=cellY+cellPx;
 blitNearest(board,boardW,boardH,rec.img.pixels,64,64,Math.round(anchorX-drawW/2),anchorY-drawH,drawW,drawH);
 // Cell boundary is redrawn over the sprite to show the one-cell clip window.
 rect(board,boardW,boardH,cellX,cellY,cellPx,cellPx,[240,196,92,255],false);
}
fs.writeFileSync(path.join(out,'SCALE-ANCHOR-COMPARISON-BOARD.png'),encodePng(boardW,boardH,board));

const metrics=[];
for(const rec of srcRecords)for(const scale of scales){const size=64*scale;for(const [name,fx,fy] of anchors){const ax=32*fx,ay=32*fy,left=ax-fx*size,top=ay-fy*size,right=left+size,bottom=top+size;const visibleW=Math.max(0,Math.min(32,right)-Math.max(0,left)),visibleH=Math.max(0,Math.min(32,bottom)-Math.max(0,top));const visible=visibleW*visibleH,total=size*size;metrics.push({role:rec.role,variant:rec.variant,scale,sourceRect:{x:0,y:0,width:64,height:64},destinationSize:{width:size,height:size},anchorCandidate:name,anchorLogical:{x:ax,y:ay},destinationBoundsLogical:{left,top,right,bottom},overhangLogical:{left:Math.max(0,-left),top:Math.max(0,-top),right:Math.max(0,right-32),bottom:Math.max(0,bottom-32)},oneCellClipVisibleRatio:visible/total,oneCellClipLossRatio:1-visible/total,sourceOpaqueRatio:rec.alphaOpaqueRatio});}}
const payload={status:'STAGING_EXPERIMENT_ONLY_NOT_A_RENDERER_GOLDEN',logicalCellBaseline:32,sourceCanvas:{width:64,height:64},scales,anchorCandidates:anchors.map(([name,x,y])=>({name,fraction:{x,y}})),sourceAssets:srcRecords.map(({img,...r})=>r),metrics,notes:['All tested PNGs are 64x64 RGBA and fully opaque; sprite bounds therefore equal the complete scaled source rectangle.','Anchor positions are a test sweep, not approved per-role anchors.','One-cell clipping ratios are geometric diagnostics only; clipping is not recommended or approved.','The visual board uses variant A for each role; metrics cover all 16 source tiles.','No runtime renderer, PixiJS, MapDocument, or asset binding was invoked or modified.']};
fs.writeFileSync(path.join(out,'SCALE-ANCHOR-SWEEP-METRICS.json'),JSON.stringify(payload,null,2)+'\n');

const lines=['# TER Source-Art Scale / Anchor / Overhang Sweep','', '**Status:** STAGING EXPERIMENT ONLY — NOT A RENDERER GOLDEN — NO PLANNER VALUES APPROVED','', '## Scope','', 'This fixture measures geometric consequences of candidate scales and anchor positions using the extracted TER source PNGs. It does not emulate PixiJS or claim runtime placement validation. The 32×32 logical cell is the documented default baseline; per-document tileSize may differ.','', '## Source integrity','', '| Role | Variants | Source dimensions | Alpha |','|---|---:|---:|---|'];
for(const g of roles){const rs=srcRecords.filter(r=>r.role===g.role);lines.push(`| ${g.role} | 4 | 64×64 | fully opaque (${rs.every(r=>r.alphaOpaqueRatio===1)?'4/4':'CHECK'}) |`);}
lines.push('', '## Candidate scale consequences','', '| Scale | Destination size | Fit against 32×32 cell | Geometric implication |','|---:|---:|---|---|','| 0.50× | 32×32 | exact one-cell rectangle | no overhang when aligned to cell bounds; this does not identify the semantic anchor |','| 0.75× | 48×48 | 16 px larger per axis | overhang is unavoidable for a single-cell destination rectangle |','| 1.00× | 64×64 | 32 px larger per axis | overhang is unavoidable for a single-cell destination rectangle |','', 'The scale sweep is nearest-neighbor and integer-sized for these 64 px source images. It is a geometry comparison, not a recommendation.','', '## Anchor sweep','', 'Nine candidate anchor points were tested: top/center/bottom × left/center/right. For each asset, scale, and anchor, the JSON records logical destination bounds, overhang on each side, and the fraction of opaque destination area that would remain visible if clipped to one 32×32 logical cell. The anchor candidates are deliberately not assigned to semantic roles.','', 'Because the source tiles are fully opaque and share the same dimensions, the overhang distribution depends on anchor location, while the one-cell clipping-loss ratio depends only on scale in this test. It does not depend on role or variant pixel colors. The metrics cover all 16 assets; the visual board shows variant A per role at all three scales.','', '## Visual fixture','', '- `SCALE-ANCHOR-COMPARISON-BOARD.png` — 4 rows (RIDGE_TOP, CLIFF_FACE, CLIFF_FOOT, CLIFF_CORNER) × 3 columns (0.50×, 0.75×, 1.00×). Each panel places variant A at a hypothetical bottom-center anchor; the gold outline is the 32×32 logical cell window, enlarged 2×.','- `SCALE-ANCHOR-SWEEP-METRICS.json` — full source metadata and per-asset × scale × anchor geometric metrics.','', '## Role-by-role disposition','', '| Role | Source bound | Anchor | Offset | Clip policy |','|---|---|---|---|---|');
for(const g of roles)lines.push(`| ${g.role} | full 64×64 source canvas | UNRESOLVED | UNRESOLVED | UNRESOLVED |`);
lines.push('', '## Bottom-center anchor example (illustrative only)','', '| Scale | Destination bounds (logical px) | Overhang L/T/R/B | One-cell visible | One-cell loss |','|---:|---|---|---:|---:|','| 0.50× | 0,0 → 32,32 | 0 / 0 / 0 / 0 | 100% | 0% |','| 0.75× | -8,-16 → 40,32 | 8 / 16 / 8 / 0 | 44.44% | 55.56% |','| 1.00× | -16,-32 → 48,32 | 16 / 32 / 16 / 0 | 25% | 75% |','', 'These values are identical across the four semantic roles and all variants because each source image has the same 64×64 fully opaque rectangle. They describe a one-cell clip thought experiment only; no clipping behavior is approved.', '', '## Findings and limits','', '1. The 0.50× candidate maps the full 64×64 source rectangle to 32×32. It is the only tested scale that fits exactly within one default logical cell without overhang when the destination rectangle is cell-aligned. This does **not** prove it is visually correct for any role.','2. The 0.75× and 1.00× candidates necessarily overhang a single 32×32 cell. The distribution of overhang varies with anchor candidate. In this sweep, the one-cell visible/loss ratio is scale-dependent and is the same across all nine anchor candidates: 100%/0% at 0.50×, 44.44%/55.56% at 0.75×, and 25%/75% at 1.00×. Clipping opaque source pixels would remove artwork.','3. Source alpha provides no crop boundary: all 16 files are fully opaque. No source crop other than the full 64×64 canvas is evidenced.','4. No per-role anchor or offset can be selected from these measurements alone. Role-specific visual semantics, intended overlaps, feature extents, and a real renderer path are still required.','5. TER-007 remains an opaque composite role; this sweep does not split or layer its artwork.','', '## Gate result','', '**PASS:** fixture generation, source dimensions/opacity verification, nearest-neighbor scale sweep, anchor sweep, and deterministic metric export.','', '**NOT APPROVED / NOT TESTED:** renderer coordinates, per-role anchors, offsets, clipping policy, crop rectangles, draw bands, runtime visual output, or golden-image acceptance.','', '**Governance:** staging only. No runtime files, asset bindings, MapDocument schema, production repository, branches, commits, pushes, PRs, merges, or deployments changed.','');
fs.writeFileSync(path.join(out,'SCALE-ANCHOR-SWEEP-REPORT.md'),lines.join('\n'));
console.log(JSON.stringify({board:path.join(out,'SCALE-ANCHOR-COMPARISON-BOARD.png'),metrics:path.join(out,'SCALE-ANCHOR-SWEEP-METRICS.json'),report:path.join(out,'SCALE-ANCHOR-SWEEP-REPORT.md'),assets:srcRecords.length,metricRows:metrics.length,boardSize:[boardW,boardH]},null,2));
