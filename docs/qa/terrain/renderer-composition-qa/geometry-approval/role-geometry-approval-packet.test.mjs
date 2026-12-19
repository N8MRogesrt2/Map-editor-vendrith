import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const dir = path.dirname(new URL(import.meta.url).pathname);
const packet = JSON.parse(fs.readFileSync(path.join(dir,'ROLE-GEOMETRY-APPROVAL-PACKET.json'),'utf8'));
const md = fs.readFileSync(path.join(dir,'ROLE-GEOMETRY-APPROVAL-PACKET.md'),'utf8');
const measurements = JSON.parse(fs.readFileSync(path.join(dir,'../source-art-measurements/TER-SOURCE-ART-GEOMETRY-MEASUREMENTS.json'),'utf8'));
const sweep = JSON.parse(fs.readFileSync(path.join(dir,'../calibration-fixtures/SCALE-ANCHOR-SWEEP-METRICS.json'),'utf8'));

test('all sixteen source assets remain measured at 64x64 fully opaque',()=>{
 assert.equal(measurements.length,16);
 assert.ok(measurements.every(x=>x.width===64&&x.height===64&&x.alpha_min===255&&x.alpha_max===255));
 assert.equal(packet.source.primaryAssetCount,16);
});
test('only the full native source canvas is recorded as evidenced crop',()=>{
 assert.deepEqual(packet.source.evidencedSourceCrop,{x:0,y:0,width:64,height:64});
 assert.ok(packet.roles.every(x=>x.crop==='FULL_SOURCE_CANVAS_EVIDENCED'));
 assert.match(md,/full source canvas is a source-texture rectangle, not an approved destination rectangle/i);
});
test('scale sweep candidates remain unapproved',()=>{
 assert.deepEqual(packet.scaleEvidence.sweepCandidates,[0.5,0.75,1.0]);
 assert.equal(packet.scaleEvidence.approvedScale,null);
 assert.equal(sweep.logicalCellBaseline,32);
 assert.match(md,/no scale is approved by the sweep/i);
});
test('TER-007 stays composite and all numeric geometry fields stay unresolved',()=>{
 const corners=packet.roles.filter(x=>x.role.startsWith('CLIFF_CORNER_'));
 assert.equal(corners.length,4);
 assert.ok(corners.every(x=>x.composite===true&&x.scale===null&&x.anchor===null&&x.offset===null&&x.destinationBounds===null&&x.clipPolicy===null));
 assert.ok(packet.roles.every(x=>x.scale===null&&x.anchor===null&&x.offset===null&&x.destinationBounds===null&&x.clipPolicy===null));
});
test('owner-approved semantic draw order is preserved',()=>{
 assert.deepEqual(packet.ownerApprovedDrawOrderBackToFront,['GROUND_BASE','CLIFF_FOOT','CLIFF_FACE','CLIFF_RIDGE_TOP','WORLD_OBJECTS','EDITOR_SELECTION_AND_DEBUG']);
});
test('staging governance and read-only source status are explicit',()=>{
 for(const v of Object.values(packet.governance)) assert.equal(v,false);
 assert.match(md,/Source PNGs: read-only/);
});
