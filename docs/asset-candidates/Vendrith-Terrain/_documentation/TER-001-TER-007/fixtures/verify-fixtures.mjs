import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let sharp;
try { sharp = require('sharp'); }
catch { sharp = require('/home/codespace/.npm/_npx/4b4c857f6efdfb61/node_modules/sharp/dist/index.cjs'); }

const root = '/workspaces/Map-editor-vendrith/.terrain-transfer-staging/extracted/Asset';
const fixtureDir = path.dirname(new URL(import.meta.url).pathname);
const packages = [['TER-001','SHA256SUMS.txt'],['TER-002','SHA256SUMS.txt'],['TER-003','SHA256SUMS.txt'],['TER-004','SHA256SUMS'],['TER-005','SHA256SUMS.txt'],['TER-006','SHA256SUMS.txt'],['TER-007','SHA256SUMS.txt']];
const results = [], errors = [];
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
for (const [pkg, manifestName] of packages) {
  const dir = path.join(root,pkg), manifest = fs.readFileSync(path.join(dir,manifestName),'utf8');
  for (const line of manifest.split(/\r?\n/)) {
    const m = line.trim().match(/^([a-f0-9]{64})\s+(.+\.png)$/i);
    if (!m) continue;
    const expected=m[1], name=m[2], file=path.join(dir,name);
    if (!fs.existsSync(file)) { errors.push({pkg,name,error:'MISSING'}); continue; }
    const bytes=fs.readFileSync(file), actual=sha(bytes);
    let meta;
    try { meta=await sharp(file).metadata(); } catch(e) { errors.push({pkg,name,error:'PNG_DECODE_FAILED',detail:String(e)}); continue; }
    const stats=await sharp(file).stats(), hashOk=actual===expected;
    if(!hashOk) errors.push({pkg,name,error:'SHA256_MISMATCH',expected,actual});
    const isTile=meta.width===64 && meta.height===64;
    const alphaOpaque=!meta.hasAlpha || (stats.channels[3]?.min===255 && stats.channels[3]?.max===255);
    if(isTile && !alphaOpaque) errors.push({pkg,name,error:'NON_OPAQUE_PRODUCTION_TILE'});
    let uniqueRgb=null;
    if(isTile){
      const raw=await sharp(file).removeAlpha().raw().toBuffer({resolveWithObject:true}), data=raw.data, channels=raw.info.channels, set=new Set();
      for(let i=0;i<data.length;i+=channels) set.add(data[i]+','+data[i+1]+','+data[i+2]);
      uniqueRgb=set.size;
    }
    results.push({package:pkg,file:name,sha256:actual,hashOk,width:meta.width,height:meta.height,format:meta.format,channels:meta.channels,alphaOpaque,uniqueRgb});
  }
}
const fixtures=[['cliff-stack-source-art-fixture.png',512,360],['snow-normal-compact-fixture.png',528,176],['ter007-corner-reference-1x.png',320,320],['cliff-overlay-role-reference.png',1160,790],['ter007-corner-topology-reference.png',1100,680],['snow-style-family-reference.png',1120,520]];
for(const [name,w,h] of fixtures){
  const file=path.join(fixtureDir,name);
  if(!fs.existsSync(file)){errors.push({file:name,error:'FIXTURE_MISSING'});continue;}
  const meta=await sharp(file).metadata(), actualSha=sha(fs.readFileSync(file));
  if(meta.width!==w||meta.height!==h||meta.format!=='png') errors.push({file:name,error:'FIXTURE_DIMENSION_OR_FORMAT_MISMATCH'});
  results.push({fixture:name,sha256:actualSha,hashOk:true,width:meta.width,height:meta.height,format:meta.format,channels:meta.channels});
}
const report={generatedAt:'2026-11-23',mode:'offline-source-asset-verification',packagePngsChecked:results.filter(x=>x.package).length,fixturesChecked:results.filter(x=>x.fixture).length,errors,results};
fs.writeFileSync(path.join(fixtureDir,'fixture-verification.json'),JSON.stringify(report,null,2)+'\n');
const lines=[
'# Fixture & Source PNG Verification','',
'- Date: 2026-11-23',
'- Mode: Offline source-asset verification; no World Builder runtime execution.',
'- Source: .terrain-transfer-staging/extracted/Asset/',
'- Packages: TER-001 through TER-007','',
'## Result','',
'- Manifest-listed PNGs checked: '+report.packagePngsChecked,
'- Generated fixtures checked: '+report.fixturesChecked,
'- SHA-256 / dimension / decode errors: '+errors.length,
'- Overall result: '+(errors.length===0?'PASS — all listed source PNG hashes match their package manifests and all fixtures decode at expected dimensions.':'FAIL — see fixture-verification.json.'),
'','## Source image inventory','',
'| Package | PNG | Dimensions | Channels | Opaque | Unique RGB colors (64×64 only) | Manifest SHA-256 |',
'|---|---|---:|---:|---:|---:|---|',
...results.filter(x=>x.package).map(x=>'| '+x.package+' | '+x.file+' | '+x.width+'×'+x.height+' | '+x.channels+' | '+(x.alphaOpaque?'yes':'n/a')+' | '+(x.uniqueRgb??'—')+' | '+(x.hashOk?'MATCH':'MISMATCH')+' |'),
'','## Fixture image inventory','',
'| Fixture | Dimensions | SHA-256 |','|---|---:|---|',
...results.filter(x=>x.fixture).map(x=>'| '+x.fixture+' | '+x.width+'×'+x.height+' | '+x.sha256+' |'),
'','## Interpretation','',
'- A manifest match establishes byte identity against the staged package manifest; it does not establish source licensing or runtime suitability.',
'- The cliff stack is a vertical contact sheet of complete opaque tiles, not a layered composite. It does not test alpha compositing, clipping, draw offsets, z-order, collision, or gameplay traversal.',
'- The snow fixture intentionally separates Normal (A/B) from Compact (C/D); it does not certify a mixed-family boundary.',
'- The TER-007 fixture is a nearest-neighbor display-size copy of the package 5×5 mock-map preview; it is not a production tile or engine screenshot.',
'- The three *reference* fixtures preserve source tile pixels and add labels/topology notes. They are source-role review aids, not renderer golden outputs, and do not establish cropping, alpha, orientation transforms, z-order, collision, or runtime behavior.',
'- `build-reference-fixtures.mjs` regenerates the three reference boards from the staged TER source PNGs without modifying those sources.',
'- No source PNG, source archive, runtime asset directory, Supabase project, or World-of-vendrith checkout was modified.',
'','## Runtime boundary','',
'All Pixi rendering, editor placement, collision, walkability, save/load, undo/redo, and browser interaction tests remain NOT RUN.'
];
fs.writeFileSync(path.join(path.dirname(fixtureDir),'FIXTURE-INSPECTION-REPORT.md'),lines.join('\n')+'\n');
fs.writeFileSync(path.join(fixtureDir,'FIXTURE-SHA256SUMS.txt'),results.filter(x=>x.fixture).map(x=>x.sha256+'  '+x.fixture).join('\n')+'\n');
console.log(JSON.stringify({packagePngsChecked:report.packagePngsChecked,fixturesChecked:report.fixturesChecked,errors,fixtureHashes:results.filter(x=>x.fixture)},null,2));
if(errors.length) process.exit(1);
