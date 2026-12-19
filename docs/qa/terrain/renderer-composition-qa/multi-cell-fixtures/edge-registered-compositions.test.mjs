import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const dir=path.dirname(new URL(import.meta.url).pathname);
const data=JSON.parse(fs.readFileSync(path.join(dir,'EDGE-REGISTERED-COMPOSITION-METRICS.json'),'utf8'));
const joins=[...data.compositions[1].joins,...data.compositions[2].joins,...data.additionalVerticalStackEdgeMetrics];
test('fixture is explicitly source-edge registered, not a renderer placement plan',()=>{
 assert.equal(data.status,'SOURCE_EDGE_REGISTERED_COMPOSITION_ONLY_NOT_RENDERER_CALIBRATION');
 assert.equal(data.logicalTileSizeUsed,null);
 assert.equal(data.scaleUsed,1);
 assert.match(data.placementRule,/no overlap, crop, clipping, offset, or resampling/);
});
test('all captured source assets retain 64x64 native canvas and reproducible hashes',()=>{
 for(const asset of Object.values(data.sourceAssets)){
  assert.equal(asset.width,64);assert.equal(asset.height,64);
  const bytes=fs.readFileSync(path.resolve(dir,'../../extracted/Asset',asset.file));
  assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),asset.sha256);
 }
});
test('all eight documented edge joins remain within VMA-SEAM-01 numeric gate',()=>{
 assert.equal(joins.length,8);
 for(const join of joins){assert.ok(join.meanRgbDelta<=14.76,`${join.label}: mean ${join.meanRgbDelta}`);assert.equal(join.maxAlphaDelta,0,join.label);}
});
test('vertical ridge-face-foot stack preserves exact source edge registration',()=>{
 const ridge=joins.find(x=>x.label==='TER-004-A bottom → TER-003-A top');
 const face=joins.find(x=>x.label==='TER-003-A bottom → TER-005-A top');
 assert.ok(ridge);assert.ok(face);assert.equal(ridge.meanRgbDelta,0);assert.equal(ridge.maxChannelDelta,0);assert.equal(face.maxAlphaDelta,0);
});
test('TER-007 authored corner joins remain isolated; no 2x2 topology is invented',()=>{
 assert.equal(data.compositions[1].joins.length,4);
 assert.equal(data.compositions[2].joins.length,2);
 assert.equal(data.compositions.length,3);
});
