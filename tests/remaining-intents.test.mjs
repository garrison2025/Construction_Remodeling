import {test} from 'node:test';
import assert from 'node:assert/strict';
import {catalog} from '../src/engine.mjs';
import {visibleFields,primaryResult} from '../src/field-state.mjs';
const run=(slug,patch={})=>{const t=catalog.find(x=>x.slug===slug),v={...Object.fromEntries(t.fields.map(f=>[f.id,f.value])),...patch};return {t,v,r:t.run(v)}};
const val=(q,label)=>q.r.rows.find(x=>x.label===label)?.value;
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' vs '+b);
test('ceiling-only excludes inactive wall measurements and reports unit cost',()=>{
 const q=run('interior-painting-cost-calculator',{ceiling:'only',l:12,w:10,height:'',open:'',coats:1,coverage:350,price:35,finishPack:1,primer:0,waste:0,labor:2});
 assert.equal(val(q,'Wall area'),0);assert.equal(val(q,'Ceiling area'),120);assert.equal(val(q,'Total'),275);near(val(q,'Cost per painted square foot'),275/120);assert.ok(!visibleFields(q.t,q.v).includes('height'));assert.ok(!visibleFields(q.t,q.v).includes('open'));
});
test('trim budget separates measured labor from material allowance and creates no stock order',()=>{
 const q=run('trim-calculator',{trimMode:'budget',stock:'',budgetLength:50,waste:10,trimMaterialRate:2,trimLaborRate:2,trimExtra:10});
 near(val(q,'Estimated total'),220);near(val(q,'Cost per measured foot'),4.4);assert.equal(q.r.materials,undefined);assert.equal(primaryResult(q.t,q.r,q.v).label,'Estimated total');assert.ok(visibleFields(q.t,q.v).includes('budgetLength'));assert.ok(!visibleFields(q.t,q.v).includes('stock'));
});
test('sod pieces use actual labeled package count and do not change procurement',()=>{
 const p={l:20,w:30,open:0,cover:450,price:200,waste:0};const q=run('sod-calculator',{...p,piecesPerPack:150}),b=run('sod-calculator',p);
 assert.equal(val(q,'Labeled area per piece'),3);assert.equal(val(q,'Pieces in ordered packages'),300);assert.equal(val(b,'Pieces in ordered packages'),undefined);assert.deepEqual(q.r.materials,b.r.materials);
});
