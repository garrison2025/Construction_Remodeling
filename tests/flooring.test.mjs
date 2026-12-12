import {test} from 'node:test';
import assert from 'node:assert/strict';
import {catalog} from '../src/engine.mjs';
import {procurementSummary,recalculateSnapshot} from '../src/planning.mjs';
const run=(slug,patch={})=>{let t=catalog.find(x=>x.slug===slug),inputs={...Object.fromEntries(t.fields.map(f=>[f.id,f.value])),...patch};let r=t.run(inputs);return {inputs,r,value:l=>r.rows.find(x=>x.label===l)?.value}};
const L='laminate-flooring-calculator',H='hardwood-flooring-calculator',C='carpet-installation-cost-calculator';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,a+' vs '+b);
const p={floorMode:'plank',l:8,w:1,open:0,plankL:48,plankW:6,packCount:2,gap:0,waste:0,price:20,pattern:'half'};
test('half stagger fixed planks: 3 full, 2 cut, 3 packages',()=>{let q=run(L,p);assert.equal(q.value('Plank positions'),5);assert.equal(q.value('Full planks'),3);assert.equal(q.value('Cut positions'),2);assert.equal(q.value('Purchase units'),3);assert.equal(q.value('Material cost'),60);near(q.r.diagram.cells.reduce((s,c)=>s+c.l*c.w,0),8)});
test('straight fixed planks use 4 full positions',()=>{let q=run(H,{...p,pattern:'straight'});assert.equal(q.value('Full planks'),4);assert.equal(q.value('Purchase units'),2)});
test('expansion gap removes both sides and rotated geometry conserves installed area',()=>{let q=run(L,{...p,l:8,w:4,gap:.25,direction:'rotated'});near(q.value('Net installation area'),(8-.5/12)*(4-.5/12));near(q.r.diagram.cells.reduce((s,c)=>s+c.l*c.w,0),q.value('Net installation area'));assert.equal(q.r.diagram.cells.length,q.value('Plank positions'))});
test('minimum end length rejects too short staggered ends',()=>assert.throws(()=>run(L,{...p,minEnd:30})));
test('minimum edge width rejects narrow final strip',()=>assert.throws(()=>run(L,{...p,w:1.1,minWidth:2})));
test('non-rectangular floor deductions refused in layout mode',()=>assert.throws(()=>run(L,{...p,open:1})));
test('coverage mode remains compatible with labeled pack coverage',()=>{let q=run(L,{l:20,w:10,cover:21,waste:5,sku:'ABC'});assert.equal(q.value('Purchase units'),10);assert.equal(q.r.materials[0].quantity,10);assert.equal(q.r.materials[0].explicitSku,true)});
test('carpet orientation auto selects less roll material',()=>{let q=run(C,{l:14,w:10,roll:12,waste:0,direction:'auto'});assert.equal(q.value('Purchase carpet'),168);assert.equal(q.value('Straight strips'),1);assert.equal(q.value('Parallel seams'),0);assert.equal(run(C,{l:14,w:10,roll:12,waste:0,direction:'rotated'}).value('Purchase carpet'),240)});
test('carpet straight repeat rounds each strip and itemizes material only for order',()=>{let q=run(C,{l:10,w:9,roll:12,waste:0,repeat:36,material:3,pad:1,labor:2,remove:.5});assert.equal(q.value('Cut length per strip'),12);assert.equal(q.value('Purchase carpet'),144);assert.equal(q.value('Estimated cost'),747);assert.equal(q.r.materials[0].cost,432)});
test('carpet max roll length refuses unsupported end seam',()=>assert.throws(()=>run(C,{l:14,w:10,roll:12,maxRoll:9,direction:'auto'})));
test('carpet decimal purchase area remains a valid structured order line',()=>{let q=run(C,{l:10.25,w:9,roll:11.5,waste:0,sku:'C'});let p=procurementSummary({rooms:[],items:[{id:'c',materials:q.r.materials}]},['c']);near(p.lines[0].quantity,117.875);assert.equal(p.warnings.length,0)});
test('recalculated flooring snapshot replaces old procurement quantity',()=>{let q=run(L,{l:10,w:10,cover:20,waste:0,sku:'ABC'});let old={id:'a',tool:L,roomId:'r',roomRevision:1,inputs:q.inputs,rows:q.r.rows,materials:q.r.materials};let room={id:'r',revision:2,name:'Room',length:16,width:12,height:8,doorLength:0,openingArea:0};let next=recalculateSnapshot(old,[room]);assert.equal(next.materials[0].quantity,10);assert.equal(old.materials[0].quantity,5);assert.equal(procurementSummary({rooms:[room],items:[next]},['a']).lines[0].quantity,10)});

test('opposite factory-end pairing reduces stock before package rounding',()=>{
 const v={...p,l:92/12,offcutMode:'pair',floorKerf:.125},q=run(L,v),base=run(L,{...v,offcutMode:'reserve'});
 assert.equal(q.value('Plank positions'),5);assert.equal(q.value('Paired wall-end cuts'),1);assert.equal(q.value('Stock boards before allowance'),4);assert.equal(q.value('Purchase units'),2);assert.equal(base.value('Purchase units'),3);assert.equal(q.value('Material cost'),40);assert.equal(q.r.materials[0].quantity,2);near(q.r.diagram.cells.reduce((s,c)=>s+c.l*c.w,0),92/12);
});
test('positive kerf prevents pairing two exact half planks',()=>{
 let q=run(H,{...p,offcutMode:'pair',floorKerf:.125});assert.equal(q.value('Paired wall-end cuts'),0);assert.equal(q.value('Purchase units'),3);
 assert.equal(run(H,{...p,offcutMode:'pair',floorKerf:0}).value('Paired wall-end cuts'),1);
});
test('ripped width rows and single-cell rows do not share factory-end stock',()=>{
 let q=run(L,{...p,l:92/12,w:.75,offcutMode:'pair',floorKerf:.125});assert.equal(q.value('Paired wall-end cuts'),0);
 assert.equal(run(H,{...p,l:1,w:2,offcutMode:'pair',floorKerf:.125}).value('Paired wall-end cuts'),0);
});
test('rotated layout and extra allowance preserve feasible pairing count',()=>{
 let q=run(H,{...p,l:1,w:92/12,direction:'rotated',offcutMode:'pair',floorKerf:.125,waste:10});assert.equal(q.value('Paired wall-end cuts'),1);assert.equal(q.value('Stock boards before allowance'),4);assert.equal(q.value('Purchase units'),3);
});
test('reserve and labeled coverage ignore invalid inactive kerf',()=>{
 assert.equal(run(L,{...p,offcutMode:'reserve',floorKerf:''}).value('Purchase units'),3);
 assert.equal(run(L,{l:20,w:10,cover:20,waste:0,offcutMode:'pair',floorKerf:''}).value('Purchase units'),10);
 assert.throws(()=>run(L,{...p,offcutMode:'pair',floorKerf:-1}));
});
