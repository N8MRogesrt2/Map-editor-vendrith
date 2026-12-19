import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
const sharp=require('/home/codespace/.npm/_npx/4b4c857f6efdfb61/node_modules/sharp/dist/index.cjs');
const root='/workspaces/Map-editor-vendrith/docs/asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007';
const out=path.join(root,'fixtures');
const src=p=>fs.readFileSync(path.join(root,p));
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const base=(w,h,inner)=>Buffer.from(`<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#191d25"/>${inner}</svg>`);
const text=(x,y,s,size=18,weight=400,color='#eef2f8')=>`<text x="${x}" y="${y}" font-family="DejaVu Sans, sans-serif" font-size="${size}" font-weight="${weight}" fill="${color}">${esc(s)}</text>`;
const rect=(x,y,w,h,fill='#272d38')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}"/>`;
const tile2x=async p=>sharp(src(p)).resize(128,128,{kernel:'nearest'}).png().toBuffer();
async function put(name,w,h,svg,images){await sharp(base(w,h,svg)).composite(images).png().toFile(path.join(out,name));}
// Cliff role board: exact source pixels shown individually, deliberately not composited.
let s=text(28,34,'CLIFF OVERLAY — ASSET ROLE REFERENCE',22,700)+text(28,62,'Source tiles at 2× nearest-neighbor. Role board only; NOT a renderer composite or crop prescription.',13,600,'#ffcf73');
const rows=[['TER-001 · walkable grass ground','TER-001/grass_base.png'],['TER-004 · upper grass lip / top edge','TER-004/TER-004-A.png'],['TER-003 · vertical cliff face','TER-003/dirt_cliff_face_A_v4.png'],['TER-005 · lower foot transition','TER-005/TER-005-A.png'],['TER-002 · walkable lower dirt ground','TER-002/dirt_base_v2.png']];
let comp=[];
for(let i=0;i<rows.length;i++){const [title,p]=rows[i],y=85+i*137;s+=rect(24,y,1112,124)+text(44,y+34,title,18,700)+text(44,y+67,p,12,400,'#b1bccb');comp.push({input:await tile2x(p),left:990,top:y-2});}
await put('cliff-overlay-role-reference.png',1160,790,s,comp);
// TER-007 topology sheet: variants and documented adjacency, no transforms.
s=text(28,34,'TER-007 — CORNER TOPOLOGY REFERENCE',22,700)+text(28,62,'A/B outer; C/D inner. Adjacency notes are schematic; no rotation, reflection, or engine placement is applied.',13,600,'#ffcf73');
const corners=[['A · outer-left','TER-007/TER-007-A.png','Documented: A right → B left'],['B · outer-right','TER-007/TER-007-B.png','Documented: A right → B left'],['C · inner-left','TER-007/TER-007-C.png','Documented: C right → D left; C bottom → B top'],['D · inner-right','TER-007/TER-007-D.png','Documented: D bottom → A top']];
comp=[];
for(let i=0;i<corners.length;i++){const [title,p,note]=corners[i],x=i%2?570:30,y=i<2?95:390;s+=rect(x,y,500,250)+text(x+18,y+30,title,18,700)+text(x+170,y+75,note,12,400,'#b1bccb')+text(x+170,y+105,'Native source: 64×64 RGBA',12,400,'#b1bccb');comp.push({input:await tile2x(p),left:x+18,top:y+52});}
await put('ter007-corner-topology-reference.png',1100,680,s,comp);
// Snow style board: homogeneous families and explicit mixed-family policy.
s=text(28,34,'TER-006 — SNOW STYLE-FAMILY REFERENCE',22,700)+text(28,62,'Normal (A/B) and Compact (C/D) are styles within snow; mixed-family boundaries need explicit policy.',13,600,'#ffcf73');
const fam=[['NORMAL FAMILY — A / B',['TER-006/TER-006-A.png','TER-006/TER-006-B.png']],['COMPACT FAMILY — C / D',['TER-006/TER-006-C.png','TER-006/TER-006-D.png']]];
comp=[];
for(let i=0;i<fam.length;i++){const [title,files]=fam[i],x=i?570:30;s+=rect(x,100,520,285)+text(x+18,132,title,18,700);for(let j=0;j<files.length;j++){const p=files[j];comp.push({input:await tile2x(p),left:x+18+j*245,top:160});s+=text(x+18+j*245,365,path.basename(p),12,400,'#b1bccb');}}
s+=rect(30,415,1060,75,'#3e3022')+text(50,459,'TEST RULE: no silent Normal ↔ Compact mixing; require transition art or emit a validation warning.',15,600,'#ffcf73');
await put('snow-style-family-reference.png',1120,520,s,comp);
console.log('Created 3 reference fixture PNGs with source tiles at 2× nearest-neighbor.');
for(const f of ['cliff-overlay-role-reference.png','ter007-corner-topology-reference.png','snow-style-family-reference.png']){const p=path.join(out,f);console.log(f,JSON.stringify(await sharp(p).metadata()),fs.statSync(p).size+' bytes');}
