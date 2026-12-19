import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const root = path.resolve('docs/asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007');
const outDir = path.dirname(new URL(import.meta.url).pathname);
const assets = [
  ...['A','B','C','D'].map(v=>({role:'TER-003 CLIFF FACE',name:`TER-003 ${v}`,file:`TER-003/dirt_cliff_face_${v}_v4.png`})),
  ...['A','B','C','D'].map(v=>({role:'TER-004 RIDGE TOP',name:`TER-004 ${v}`,file:`TER-004/TER-004-${v}.png`})),
  ...['A','B','C','D'].map(v=>({role:'TER-005 CLIFF FOOT',name:`TER-005 ${v}`,file:`TER-005/TER-005-${v}.png`})),
  ...['A','B','C','D'].map(v=>({role:'TER-007 OPAQUE CORNER COMPOSITE',name:`TER-007 ${v}`,file:`TER-007/TER-007-${v}.png`})),
];
const cellW=360, cellH=340, cols=4, rows=4, pad=24, imgX=40, imgY=48, scale=4, tile=64*scale;
const width=pad*2+cols*cellW, height=pad*2+rows*cellH;
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
let svg=[`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,`<rect width="100%" height="100%" fill="#171b22"/>`,`<style>text{font-family:Arial,sans-serif;fill:#f3f4f6}.small{font-size:11px;fill:#cbd5e1}.head{font-size:16px;font-weight:bold}.role{font-size:11px;fill:#93c5fd}.grid{stroke:#f8fafc;stroke-opacity:.45;stroke-width:1}.axis{font-size:10px;fill:#fde68a}</style>`,`<text x="24" y="24" font-size="18" font-weight="bold">TER Cliff Source Coordinate Review — Native 64×64</text>`,`<text x="24" y="42" class="small">Nearest-neighbor 4× display • grid every 8 source pixels • guides are measurement references, NOT approved anchors/crops</text>`];
const manifest=[];
assets.forEach((a,i)=>{
 const col=i%cols,row=Math.floor(i/cols), x=pad+col*cellW, y=pad+row*cellH;
 const p=path.join(root,a.file), buf=fs.readFileSync(p), hash=crypto.createHash('sha256').update(buf).digest('hex');
 const b64=buf.toString('base64');
 svg.push(`<g transform="translate(${x},${y})"><text x="0" y="16" class="head">${esc(a.name)}</text><text x="0" y="33" class="role">${esc(a.role)}</text><image x="${imgX}" y="${imgY}" width="${tile}" height="${tile}" preserveAspectRatio="none" image-rendering="pixelated" xlink:href="data:image/png;base64,${b64}"/>`);
 for(let n=0;n<=64;n+=8){const q=n*scale;svg.push(`<line x1="${imgX+q}" y1="${imgY}" x2="${imgX+q}" y2="${imgY+tile}" class="grid"/><line x1="${imgX}" y1="${imgY+q}" x2="${imgX+tile}" y2="${imgY+q}" class="grid"/><text x="${imgX+q}" y="${imgY+tile+14}" text-anchor="middle" class="axis">${n}</text><text x="${imgX-7}" y="${imgY+q+3}" text-anchor="end" class="axis">${n}</text>`);}
 svg.push(`<line x1="${imgX+tile/2}" y1="${imgY+tile/2-8}" x2="${imgX+tile/2}" y2="${imgY+tile/2+8}" stroke="#f43f5e" stroke-width="2"/><line x1="${imgX+tile/2-8}" y1="${imgY+tile/2}" x2="${imgX+tile/2+8}" y2="${imgY+tile/2}" stroke="#f43f5e" stroke-width="2"/><text x="0" y="${imgY+tile+38}" class="small">64×64 • RGBA • alpha 255 • SHA256 ${hash.slice(0,16)}…</text></g>`);
 manifest.push({name:a.name,role:a.role,path:a.file,sha256:hash,canvas:[64,64],alpha:'opaque',displayScale:4,gridStepSourcePixels:8});
});
svg.push('</svg>');
fs.writeFileSync(path.join(outDir,'TER-SOURCE-COORDINATE-REVIEW-BOARD.svg'),svg.join('\n'));
fs.writeFileSync(path.join(outDir,'TER-SOURCE-COORDINATE-REVIEW-BOARD.json'),JSON.stringify({status:'VISUAL_REFERENCE_ONLY_NOT_ANCHOR_APPROVAL',assets:manifest,grid:{stepSourcePixels:8,displayScale:4,centerCrosshair:'visual center only; not a proposed semantic anchor'},prohibitions:['no crop approval','no scale approval','no role anchor assignment','no destination bounds or offsets','no TER-007 decomposition']},null,2)+'\n');
console.log(`Created board with ${assets.length} verified source images: ${width}x${height}`);
