import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const dir=dirname(fileURLToPath(import.meta.url));
const report=readFileSync(join(dir,'TER-005-VISUAL-LANDMARK-NOMINATION.md'),'utf8');
const data=JSON.parse(readFileSync(join(dir,'TER-005-VISUAL-LANDMARK-MEASUREMENTS.json'),'utf8'));
const worksheet=readFileSync(join(dir,'SOURCE-COORDINATE-NOMINATION-WORKSHEET.md'),'utf8');
test('TER-005 edge datums are proposed consistently for all four variants',()=>{
 assert.equal(data.assets.length,4);
 for(const a of data.assets){
  assert.deepEqual(a.upperJoin.sourcePixelLocus,{x:[0,63],y:0});
  assert.deepEqual(a.groundJoin.sourcePixelLocus,{x:[0,63],y:63});
  assert.equal(a.groundJoin.comparisonEvidence.exactRgbaPixels,64);
  assert.equal(a.upperJoin.pairingSelected,false);
 }
 assert.match(report,/OWNER-APPROVED SOURCE-EDGE DATUMS/);
 assert.match(report,/not as single points/);
 assert.equal((worksheet.match(/APPROVED SOURCE DATUM/g)||[]).length,8);
});
test('TER-005 landmark nomination does not approve renderer or gameplay geometry',()=>{
 for(const token of ['Point anchor coordinates','destination rectangle','collision','walkability','integration']) assert.ok(report.toLowerCase().includes(token.toLowerCase()));
 assert.match(data.ownerDecision,/APPROVED/);
 assert.equal(data.ownerDecisionDate,'2026-11-23');
});
