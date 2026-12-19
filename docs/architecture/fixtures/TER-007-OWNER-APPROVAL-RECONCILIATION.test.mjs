import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(here,'../../..');
const packageRoot=path.join(root,'docs/asset-candidates/terrain/Vendrith-Terrain-TER-001-TER-007');
const read=(p)=>fs.readFileSync(path.join(root,'docs',p),'utf8');
const addendum=fs.readFileSync(path.join(packageRoot,'OWNER-APPROVAL-ADDENDUM.md'),'utf8');
const orientation=fs.readFileSync(path.join(packageRoot,'VARIANT-ORIENTATION-AUDIT.md'),'utf8');
const geometry=fs.readFileSync(path.join(packageRoot,'CLIFF-GEOMETRY-TECHNICAL-VERIFICATION.md'),'utf8');
const harness=fs.readFileSync(path.join(packageRoot,'fixtures/verify-cliff-geometry-contract.mjs'),'utf8');
const decision=read('architecture/TER-007-OWNER-DIRECTION-REFERENCE-DECISION-2026-11-27.md');
const audit=read('architecture/TER-007-OWNER-APPROVAL-RECONCILIATION-AUDIT-2026-11-27.md');

test('existing 2026-11-23 owner approval is retained for TER-007',()=>{
  assert.match(addendum,/2026-11-23/);
  assert.match(addendum,/TER-007: OWNER APPROVED/);
  assert.match(audit,/TER-007 asset owner approval:\*\* APPROVED/);
});

test('owner approval evidence is not expanded into a directional lookup approval',()=>{
  assert.match(addendum,/Scope: TER-006 and TER-007 only/);
  assert.match(addendum,/Runtime status remains NOT TESTED/);
  assert.match(audit,/Eight directed-turn variant lookup:\*\* NOT EVIDENCED \/ NOT APPROVED/);
});

test('semantic A-D roles are documented independently of turn-pair selection',()=>{
  for(const phrase of ['outer-left A','outer-right B','inner-left C','inner-right D']) assert.ok(orientation.includes(phrase),phrase);
  assert.match(harness,/outerLeft:\{variant:'A'/);
  assert.match(harness,/innerRight:\{variant:'D'/);
  assert.match(audit,/does not derive those keys from any of the eight directed turn pairs/);
});

test('geometry verification explicitly limits its TER-007 role lookup scope',()=>{
  assert.match(geometry,/not a topology-to-art resolver test/i);
  assert.match(geometry,/does not prove that a renderer can infer the four corner roles/i);
});

test('eight-row directed-turn lookup remains explicitly open',()=>{
  assert.match(decision,/E \| N \| -1 \| Convex \/ outer \| OPEN: A or B/);
  assert.match(decision,/E \| S \| \+1 \| Concave \/ inner \| OPEN: C or D/);
  assert.match(audit,/Keep the Stage 9C directional decision open/);
});

test('runtime, license and integration remain separate unapproved gates',()=>{
  assert.match(addendum,/License status remains UNKNOWN/);
  assert.match(addendum,/Repository integration status remains NOT INTEGRATED/);
  assert.match(audit,/Runtime resolver and rendering:\*\* NOT IMPLEMENTED \/ NOT APPROVED/);
  assert.match(audit,/License\/provenance:\*\* UNKNOWN/);
});
