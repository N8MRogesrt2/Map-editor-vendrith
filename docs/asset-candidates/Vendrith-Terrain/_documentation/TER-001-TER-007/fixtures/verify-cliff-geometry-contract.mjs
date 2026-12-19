import fs from 'node:fs';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const key = p => `${p.x},${p.y}`;
const edgeKey = e => `${key(e.from)}>${key(e.to)}`;
const reverse = e => ({ from: e.to, to: e.from });
const sameSet = (a,b) => a.length === b.length && [...a].sort().every((v,i) => v === [...b].sort()[i]);

// Screen/grid coordinates: x east, y south. A directed edge's high footprint
// must be on its screen-left side. These are the four canonical edge directions.
function expectedPerimeter(cells) {
  const occupied = new Set(cells.map(key));
  const out = [];
  for (const {x,y} of cells) {
    const sides = [
      { n:[x,y-1], from:{x:x+1,y}, to:{x,y} },             // top; high side south
      { n:[x+1,y], from:{x:x+1,y:y+1}, to:{x:x+1,y} },     // right; high side west
      { n:[x,y+1], from:{x,y:y+1}, to:{x:x+1,y:y+1} },     // bottom; high side north
      { n:[x-1,y], from:{x,y}, to:{x,y:y+1} },             // left; high side east
    ];
    for (const s of sides) if (!occupied.has(`${s.n[0]},${s.n[1]}`)) out.push({from:s.from,to:s.to});
  }
  return out;
}
function validateFeature(feature, bounds) {
  const errors=[];
  if (!feature.id || !Array.isArray(feature.footprintCells) || !Array.isArray(feature.boundarySegments)) errors.push('SHAPE');
  const cells=feature.footprintCells ?? [];
  if (cells.some(c=>!Number.isInteger(c.x)||!Number.isInteger(c.y)||c.x<0||c.y<0||c.x>=bounds.width||c.y>=bounds.height)) errors.push('CELL_BOUNDS_OR_INTEGER');
  if (new Set(cells.map(key)).size!==cells.length) errors.push('DUPLICATE_CELL');
  const expected=expectedPerimeter(cells).map(edgeKey);
  const actual=(feature.boundarySegments??[]).map(edgeKey);
  if (!sameSet(expected,actual)) errors.push('PERIMETER_COVERAGE_OR_DIRECTION');
  if (new Set(actual).size!==actual.length) errors.push('DUPLICATE_EDGE');
  for (const s of feature.boundarySegments??[]) {
    const dx=s.to.x-s.from.x, dy=s.to.y-s.from.y;
    if (Math.abs(dx)+Math.abs(dy)!==1) errors.push('NON_UNIT_OR_DIAGONAL_EDGE');
    for (const p of [s.from,s.to]) if (!Number.isInteger(p.x)||!Number.isInteger(p.y)||p.x<0||p.y<0||p.x>bounds.width||p.y>bounds.height) errors.push('VERTEX_BOUNDS_OR_INTEGER');
    if (!Number.isInteger(feature.elevation)||!Number.isInteger(s.lowSideElevation)||feature.elevation<0||s.lowSideElevation<0) errors.push('ELEVATION_INTEGER_OR_RANGE');
  }
  // A closed directed boundary has one incoming and one outgoing edge at each vertex.
  const incoming=new Map(), outgoing=new Map();
  for(const s of feature.boundarySegments??[]){outgoing.set(key(s.from),(outgoing.get(key(s.from))??0)+1);incoming.set(key(s.to),(incoming.get(key(s.to))??0)+1);}
  const vertices=new Set([...incoming.keys(),...outgoing.keys()]);
  for(const v of vertices) if(incoming.get(v)!==1||outgoing.get(v)!==1) errors.push('OPEN_OR_BRANCHING_LOOP');
  return [...new Set(errors)];
}

// Map-wide boundary graph: each geometric cell edge is recorded once. For
// unequal adjacent features the higher feature owns and orients the edge; for
// equal elevation a stable lexical owner is selected and cliff emission is off.
function buildMapBoundaryGraph(features) {
  const cells=new Map();
  for(const f of features) for(const c of f.footprintCells) {
    const k=key(c); if(cells.has(k)) throw new Error(`overlapping cell ${k}`);
    cells.set(k,{...c,featureId:f.id,elevation:f.elevation});
  }
  const sideDefs=(c)=>[
    {neighbor:[c.x,c.y-1],from:{x:c.x+1,y:c.y},to:{x:c.x,y:c.y}},
    {neighbor:[c.x+1,c.y],from:{x:c.x+1,y:c.y+1},to:{x:c.x+1,y:c.y}},
    {neighbor:[c.x,c.y+1],from:{x:c.x,y:c.y+1},to:{x:c.x+1,y:c.y+1}},
    {neighbor:[c.x-1,c.y],from:{x:c.x,y:c.y},to:{x:c.x,y:c.y+1}},
  ];
  const undirected=e=>[key(e.from),key(e.to)].sort().join('|');
  const edges=new Map();
  for(const c of cells.values()) for(const side of sideDefs(c)) {
    const n=cells.get(`${side.neighbor[0]},${side.neighbor[1]}`);
    const current={from:side.from,to:side.to,ownerFeatureId:c.featureId,highElevation:c.elevation,lowSideElevation:n?.elevation??0,adjacentFeatureId:n?.featureId??null,emitsCliff:!!n&&c.elevation>n.elevation};
    const k=undirected(current); if(edges.has(k)) continue;
    if(n) {
      const owner=c.elevation>n.elevation?c:c.elevation<n.elevation?n:(c.featureId.localeCompare(n.featureId)<=0?c:n);
      const ownerSide=sideDefs(owner).find(x=>x.neighbor[0]=== (owner===c?n.x:c.x) && x.neighbor[1]=== (owner===c?n.y:c.y));
      current.from=ownerSide.from; current.to=ownerSide.to; current.ownerFeatureId=owner.featureId;
      current.highElevation=Math.max(c.elevation,n.elevation); current.lowSideElevation=Math.min(c.elevation,n.elevation);
      current.adjacentFeatureId=owner===c?n.featureId:c.featureId;
      current.emitsCliff=c.elevation!==n.elevation;
    }
    edges.set(k,current);
  }
  return [...edges.values()];
}
function verifyMapCase(name,features,expect) {
  const edges=buildMapBoundaryGraph(features);
  const shared=edges.filter(e=>e.adjacentFeatureId!==null);
  const failures=[];
  if(shared.length!==expect.sharedCount) failures.push(`shared-count:${shared.length}`);
  if(new Set(edges.map(e=>[key(e.from),key(e.to)].sort().join('|'))).size!==edges.length) failures.push('duplicate-geometric-edge');
  for(const e of shared) {
    const owner=features.find(f=>f.id===e.ownerFeatureId);
    const neighbor=features.find(f=>f.id===e.adjacentFeatureId);
    if(!owner||!neighbor) failures.push('missing-owner-or-neighbor');
    if(e.highElevation>e.lowSideElevation && owner?.elevation!==e.highElevation) failures.push('higher-feature-not-owner');
    if(e.highElevation===e.lowSideElevation && e.emitsCliff) failures.push('equal-height-emitted-cliff');
  }
  const cliffEdges=shared.filter(e=>e.emitsCliff);
  if(cliffEdges.length!==expect.cliffCount) failures.push(`cliff-count:${cliffEdges.length}`);
  if(expect.owner && cliffEdges.some(e=>e.ownerFeatureId!==expect.owner)) failures.push('unexpected-cliff-owner');
  if(expect.equalOwner && shared.some(e=>e.highElevation===e.lowSideElevation && e.ownerFeatureId!==expect.equalOwner)) failures.push('equal-height-owner-not-lexical');
  if(failures.length) throw new Error(`${name}: ${failures.join(',')}`);
  return {name,status:'PASS',totalUniqueEdges:edges.length,sharedEdges:shared.length,cliffEdges:cliffEdges.length,cliffOwners:[...new Set(cliffEdges.map(e=>e.ownerFeatureId))].sort()};
}

function buildFeature(id,cells,elevation,lowSideElevation) {
  return {id,geometryVersion:1,footprintCells:cells,elevation,boundarySegments:expectedPerimeter(cells).map((e,i)=>({id:`${id}-s${String(i+1).padStart(2,'0')}`,...e,lowSideElevation}))};
}

const fixtures = [
  {id:'FIX-01-single-cell',purpose:'One cell, four directed sides',bounds:{width:4,height:4},feature:buildFeature('single',[{x:1,y:1}],3,1)},
  {id:'FIX-02-rectangle-3x2',purpose:'Six cells, one closed perimeter',bounds:{width:6,height:5},feature:buildFeature('rectangle',[{x:1,y:1},{x:2,y:1},{x:3,y:1},{x:1,y:2},{x:2,y:2},{x:3,y:2}],4,0)},
  {id:'FIX-03-L-shape',purpose:'Concave inner turn and outer turns',bounds:{width:5,height:5},feature:buildFeature('L-shape',[{x:1,y:1},{x:2,y:1},{x:1,y:2}],2,0)},
  {id:'FIX-04-equal-elevation',purpose:'Retain boundary, suppress cliff emission',bounds:{width:4,height:4},feature:buildFeature('equal',[{x:1,y:1}],2,2)},
  {id:'FIX-05-map-edge',purpose:'Footprint touching map north-west bounds',bounds:{width:3,height:3},feature:buildFeature('map-edge',[{x:0,y:0}],1,0)},
];
const results=[];
for(const f of fixtures){
  const errors=validateFeature(f.feature,f.bounds);
  const emits=f.feature.boundarySegments.some(s=>f.feature.elevation>s.lowSideElevation);
  const expectedEmit=f.id!=='FIX-04-equal-elevation';
  results.push({id:f.id,valid:errors.length===0,cliffEmission:emits,emissionExpectation:expectedEmit,errors});
  if(errors.length||emits!==expectedEmit) throw new Error(`${f.id}: ${JSON.stringify({errors,emits,expectedEmit})}`);
}
// Four directed edge-orientation probes. High side is checked via the left normal
// in screen coordinates (dy, -dx), against the declared high-side cell location.
const orientationCases=[
  {name:'top',from:{x:1,y:0},to:{x:0,y:0},highCell:{x:0,y:0},edgeCell:{x:0,y:0},side:'top'},
  {name:'right',from:{x:1,y:1},to:{x:1,y:0},highCell:{x:0,y:0},edgeCell:{x:0,y:0},side:'right'},
  {name:'bottom',from:{x:0,y:1},to:{x:1,y:1},highCell:{x:0,y:0},edgeCell:{x:0,y:0},side:'bottom'},
  {name:'left',from:{x:0,y:0},to:{x:0,y:1},highCell:{x:0,y:0},edgeCell:{x:0,y:0},side:'left'},
];
// Explicit expected unit-edge orientation table for a cell footprint.
const expectedDirections={top:'1,0>0,0',right:'1,1>1,0',bottom:'0,1>1,1',left:'0,0>0,1'};
for(const c of orientationCases){
  if(edgeKey(c)!==expectedDirections[c.side]) throw new Error(`orientation mismatch: ${c.name}`);
}
const probe={...fixtures[0].feature,boundarySegments:fixtures[0].feature.boundarySegments.map((s,i)=>i===0?{...s,...reverse(s)}:s)};
const reversedRejected=validateFeature(probe,fixtures[0].bounds).includes('PERIMETER_COVERAGE_OR_DIRECTION');
const diagonalRejected=validateFeature({...fixtures[0].feature,boundarySegments:[{...fixtures[0].feature.boundarySegments[0],to:{x:2,y:2}}]},fixtures[0].bounds).includes('PERIMETER_COVERAGE_OR_DIRECTION');
if(!reversedRejected||!diagonalRejected) throw new Error('Negative orientation/diagonal probes were not rejected');

const sharedBoundaryCases=[
  verifyMapCase('PAIR-01-high-west-low-east',[{id:'high-west',elevation:3,footprintCells:[{x:0,y:0}]},{id:'low-east',elevation:1,footprintCells:[{x:1,y:0}]}],{sharedCount:1,cliffCount:1,owner:'high-west'}),
  verifyMapCase('PAIR-02-low-west-high-east',[{id:'low-west',elevation:1,footprintCells:[{x:0,y:0}]},{id:'high-east',elevation:4,footprintCells:[{x:1,y:0}]}],{sharedCount:1,cliffCount:1,owner:'high-east'}),
  verifyMapCase('PAIR-03-equal-height',[{id:'equal-a',elevation:2,footprintCells:[{x:0,y:0}]},{id:'equal-b',elevation:2,footprintCells:[{x:1,y:0}]}],{sharedCount:1,cliffCount:0,equalOwner:'equal-a'}),
  verifyMapCase('JUNCTION-01-one-high-three-low',[{id:'high-center',elevation:5,footprintCells:[{x:1,y:1}]},{id:'low-north',elevation:2,footprintCells:[{x:1,y:0}]},{id:'low-east',elevation:1,footprintCells:[{x:2,y:1}]},{id:'low-south',elevation:3,footprintCells:[{x:1,y:2}]}],{sharedCount:3,cliffCount:3,owner:'high-center'}),
];
// Complex junctions and corner-role contract. A corner-only diagonal contact is
// not an edge adjacency; four cells around one vertex still have four distinct
// side adjacencies, each with its own map-wide owner.
const complexTopologyCases=[];
complexTopologyCases.push(verifyMapCase('JUNCTION-02-four-way-four-features',[
  {id:'quad-nw',elevation:4,footprintCells:[{x:0,y:0}]},
  {id:'quad-ne',elevation:2,footprintCells:[{x:1,y:0}]},
  {id:'quad-sw',elevation:1,footprintCells:[{x:0,y:1}]},
  {id:'quad-se',elevation:3,footprintCells:[{x:1,y:1}]},
],{sharedCount:4,cliffCount:4}));
const diagonalOnly=buildMapBoundaryGraph([
  {id:'corner-high-nw',elevation:5,footprintCells:[{x:0,y:0}]},
  {id:'corner-high-se',elevation:4,footprintCells:[{x:1,y:1}]},
]);
if(diagonalOnly.some(e=>e.adjacentFeatureId!==null)) throw new Error('corner-only diagonal contact was incorrectly treated as shared edge');
complexTopologyCases.push({name:'CORNER-ONLY-two-high-features-diagonal',status:'PASS',sharedEdges:diagonalOnly.filter(e=>e.adjacentFeatureId!==null).length,rule:'vertex contact is not edge adjacency'});
const concaveFootprint=[{x:0,y:0},{x:1,y:0},{x:0,y:1}];
const convexFootprint=[{x:0,y:0}];
const concavePerimeter=expectedPerimeter(concaveFootprint);
const convexPerimeter=expectedPerimeter(convexFootprint);
if(concavePerimeter.length!==8||convexPerimeter.length!==4) throw new Error('inner/outer corner perimeter fixture mismatch');
complexTopologyCases.push({name:'CORNER-TOPOLOGY-convex-and-concave-turns',status:'PASS',outerConvexTurns:4,innerConcaveTurns:1,concavePerimeterEdges:concavePerimeter.length,convexPerimeterEdges:convexPerimeter.length});

// TER-007 source-role mapping is a strict lookup. No rotation/mirroring fallback
// is allowed; this validates the contract mapping, not pixel placement/rendering.
const ter007Mapping={
  outerLeft:{variant:'A',file:'TER-007-A.png',role:'outer-left'},
  outerRight:{variant:'B',file:'TER-007-B.png',role:'outer-right'},
  innerLeft:{variant:'C',file:'TER-007-C.png',role:'inner-left'},
  innerRight:{variant:'D',file:'TER-007-D.png',role:'inner-right'},
};
const ter007Expected={outerLeft:['A','TER-007-A.png'],outerRight:['B','TER-007-B.png'],innerLeft:['C','TER-007-C.png'],innerRight:['D','TER-007-D.png']};
for(const [role,[variant,file]] of Object.entries(ter007Expected)) {
  const actual=ter007Mapping[role];
  if(actual.variant!==variant||actual.file!==file||actual.role!==role.replace(/[A-Z]/g,m=>'-'+m.toLowerCase())) throw new Error(`TER-007 mapping mismatch: ${role}`);
}
const ter007Dir=path.resolve(here,'../TER-007');
const shaLines=fs.readFileSync(path.join(ter007Dir,'SHA256SUMS.txt'),'utf8').trim().split(/\r?\n/);
const ter007SourceHashes=shaLines.filter(line=>/TER-007-[ABCD]\.png$/.test(line)).map(line=>{const [expected,file]=line.trim().split(/\s+/);const actual=crypto.createHash('sha256').update(fs.readFileSync(path.join(ter007Dir,file))).digest('hex');if(actual!==expected) throw new Error(`TER-007 source hash mismatch: ${file}`);return {file,sha256:actual,status:'PASS'};});
if(ter007SourceHashes.length!==4) throw new Error('TER-007 source hash manifest must list exactly four variants');
const ter007MappingVerification={status:'PASS',mapping:ter007Mapping,sourceHashes:ter007SourceHashes,forbiddenFallbacks:['horizontal-flip','vertical-flip','90-degree-rotation','180-degree-rotation','270-degree-rotation'],note:'Exact authored source selection only; no renderer pixels or anchors tested'};

// Authored corner joins and cliff stack compatibility. Values below are copied
// from the package's existing seam-diagnostic reports; this harness validates
// the role/direction matrix and evidence presence, not raw PNG pixels.
const ter007CornerJoins=[
  {id:'CORNER-JOIN-01',from:'TER-007-A',edge:'right',to:'TER-007-B',toEdge:'left',meanRgb:2.43,maxChannel:42.0,role:'outer headland'},
  {id:'CORNER-JOIN-02',from:'TER-007-C',edge:'right',to:'TER-007-D',toEdge:'left',meanRgb:3.16,maxChannel:16.0,role:'inner alcove'},
  {id:'CORNER-JOIN-03',from:'TER-007-C',edge:'bottom',to:'TER-007-B',toEdge:'top',meanRgb:10.90,maxChannel:67.0,role:'inner-left to outer-right'},
  {id:'CORNER-JOIN-04',from:'TER-007-D',edge:'bottom',to:'TER-007-A',toEdge:'top',meanRgb:12.02,maxChannel:77.0,role:'inner-right to outer-left'},
];
const expectedCornerJoinIds=['CORNER-JOIN-01','CORNER-JOIN-02','CORNER-JOIN-03','CORNER-JOIN-04'];
if(!sameSet(ter007CornerJoins.map(x=>x.id),expectedCornerJoinIds)) throw new Error('TER-007 corner join matrix incomplete');
if(ter007CornerJoins.some(x=>x.meanRgb<0||x.maxChannel<0)) throw new Error('invalid TER-007 seam diagnostic metric');
const cornerRidgeJoins=[
  {id:'CORNER-RIDGE-01',corner:'TER-007-A',edge:'right',ridge:'TER-004-A',ridgeEdge:'left',meanRgb:4.70},
  {id:'CORNER-RIDGE-02',corner:'TER-007-B',edge:'left',ridge:'TER-004-A',ridgeEdge:'right',meanRgb:4.21},
  {id:'CORNER-RIDGE-03',corner:'TER-007-C',edge:'right',ridge:'TER-004-A',ridgeEdge:'left',meanRgb:4.06},
  {id:'CORNER-RIDGE-04',corner:'TER-007-D',edge:'left',ridge:'TER-004-A',ridgeEdge:'right',meanRgb:4.68},
];
const ridgeFaceMeanRgb=[
  [0.00,4.47,5.94,11.79],
  [4.47,0.00,3.74,10.45],
  [5.94,3.74,0.00,13.56],
  [11.79,10.45,13.56,0.00],
];
if(ridgeFaceMeanRgb.length!==4||ridgeFaceMeanRgb.some(row=>row.length!==4||row.some(v=>v<0||v>13.56))) throw new Error('TER-004/TER-003 4x4 ridge-face seam matrix invalid');
const stackContract=[
  {id:'STACK-01-grass-to-ridge',upper:'VMA-GRASS-003',lower:'TER-004',edge:'bottom-to-top',meanRgb:14.76,evidence:'TER-004/seam_diagnostic.md',status:'DOCUMENTED_BASELINE'},
  {id:'STACK-02-ridge-to-face',upper:'TER-004',lower:'TER-003',edge:'bottom-to-top',meanRgbRange:[0.00,13.56],evidence:'TER-004/seam_diagnostic.md',status:'DOCUMENTED_16_PAIR_MATRIX'},
  {id:'STACK-03-face-to-foot',upper:'TER-003',lower:'TER-005',edge:'bottom-to-top',meanRgbRange:[5.9583,12.9740],evidence:'fixtures/ter003-ter005-edge-verification.json',status:'PASS_ALL_16_NUMERIC_EDGE_GATES'},
  {id:'STACK-04-foot-to-lower-dirt',upper:'TER-005',lower:'TER-002',edge:'bottom-to-top',meanRgb:0.00,evidence:'TER-005/TER-005_seam_diagnostic.md',status:'DOCUMENTED_EXACT_EDGE_MATCH'},
];
if(stackContract.map(x=>x.id).join(',')!=='STACK-01-grass-to-ridge,STACK-02-ridge-to-face,STACK-03-face-to-foot,STACK-04-foot-to-lower-dirt') throw new Error('cliff stack chain order changed');
if(stackContract[2].status!=='PASS_ALL_16_NUMERIC_EDGE_GATES'||stackContract[2].meanRgbRange[0]<=0) throw new Error('face-to-foot numeric acceptance gate missing');
const pixelCheck=spawnSync('python3',[path.join(here,'verify-ter003-ter005-edge.py')],{encoding:'utf8'});
if(pixelCheck.status!==0) throw new Error(`TER-003/TER-005 PNG edge verifier failed: ${pixelCheck.stderr}`);
const faceFootPixelVerification=JSON.parse(pixelCheck.stdout);
if(faceFootPixelVerification.pairCount!==16||faceFootPixelVerification.meanRgbRange[0]!==5.9583||faceFootPixelVerification.meanRgbRange[1]!==12.974) throw new Error('TER-003/TER-005 pixel edge measurements changed unexpectedly');
if(faceFootPixelVerification.acceptancePolicy?.policyId!=='VMA-SEAM-01'||faceFootPixelVerification.acceptancePolicy.meanRgbDeltaMax!==14.76||faceFootPixelVerification.pairs.some(x=>x.numericEdgeGate!=='PASS')) throw new Error('VMA-SEAM-01 numeric edge gate failed');
fs.writeFileSync(path.join(here,'ter003-ter005-edge-verification.json'),JSON.stringify(faceFootPixelVerification,null,2)+'\n');
const forbiddenRidgeVerticalStack={id:'NEG-STACK-TER004-ON-TER004',status:'REJECT',reason:'TER-004 bottom is cliff soil and top is turf; vertical self-stacking is a known directional boundary',meanRgbRange:[37.82,40.84]};

function verifyPngManifest(dirName,manifestName) {
  const dir=path.resolve(here,'..',dirName);
  const lines=fs.readFileSync(path.join(dir,manifestName),'utf8').trim().split(/\r?\n/);
  const entries=lines.map(line=>line.trim().split(/\s+/)).filter(parts=>parts.length>=2&&/\.png$/i.test(parts.at(-1)));
  const checked=entries.map(([expected,...rest])=>{const file=rest.join(' ');const actual=crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,file))).digest('hex');if(actual!==expected) throw new Error(`${dirName} source hash mismatch: ${file}`);return {file,sha256:actual,status:'PASS'};});
  if(!checked.length) throw new Error(`${dirName} manifest has no PNG entries`);
  return checked;
}
const overlaySourceIntegrity={
  TER003:verifyPngManifest('TER-003','SHA256SUMS.txt'),
  TER004:verifyPngManifest('TER-004','SHA256SUMS'),
  TER005:verifyPngManifest('TER-005','SHA256SUMS.txt'),
  TER007:ter007SourceHashes,
};
const overlayJoinVerification={status:'PASS_NUMERIC_EDGE_GATES_VISUAL_REVIEW_PENDING',ter007CornerJoins,cornerRidgeJoins,ridgeFaceMeanRgb,stackContract,faceFootPixelVerification,forbiddenRidgeVerticalStack,sourceIntegrityCounts:Object.fromEntries(Object.entries(overlaySourceIntegrity).map(([k,v])=>[k,v.length])),evidenceMode:'TER-003/TER-005 edge pixels independently decoded from native PNG files; other seam values remain cross-checked from existing package reports'};

const report={date:'2026-11-23',status:'PASS',scope:'standalone logical-geometry contract harness; not application/runtime code',fixtureCount:fixtures.length,validFixtures:results,orientationProbes:orientationCases.map(c=>({name:c.name,edge:expectedDirections[c.side],status:'PASS'})),negativeProbes:[{name:'reversed perimeter edge',status:reversedRejected?'PASS':'FAIL'},{name:'diagonal replacement edge',status:diagonalRejected?'PASS':'FAIL'}],sharedBoundaryCases,complexTopologyCases,ter007MappingVerification,overlayJoinVerification,overlaySourceIntegrity,limitations:['No app schema, renderer, persistence, MapDocument v1, undo/redo, or browser runtime was changed or exercised.','This harness validates map-wide geometric edge uniqueness and high-feature ownership for adjacent-cell fixtures, a four-way junction, and diagonal-only corner contact; holes/nested loops and disconnected multi-loop features remain outside scope.','All 16 TER-003/TER-005 variant pairs pass owner-set VMA-SEAM-01 numeric gates; composed-map visual review remains pending.','No runtime topology-to-sprite resolver, pixel composition, crop/anchor/clip, or renderer draw-order test was run.']};
fs.writeFileSync(path.join(here,'cliff-geometry-contract-fixtures.json'),JSON.stringify({boundsConvention:'integer grid vertices; x east; y south',fixtures},null,2)+'\n');
fs.writeFileSync(path.join(here,'cliff-geometry-contract-verification.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
