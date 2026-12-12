import {test} from 'node:test';
import assert from 'node:assert/strict';
import {catalog} from '../src/engine.mjs';
import {visibleFields} from '../src/field-state.mjs';
const run=(slug,patch)=>{const t=catalog.find(x=>x.slug===slug),v={...Object.fromEntries(t.fields.map(f=>[f.id,f.value])),...patch};return {t,v,r:t.run(v)}};
const val=(q,label)=>q.r.rows.find(x=>x.label===label)?.value;
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' vs '+b);
test('multiple flights plus rectangular landing independently reserve roll rows',()=>{
 const q=run('carpet-installation-cost-calculator',{carpetMode:'flights',flightRows:'6|36|10|7|1;7|36|10|7|1',landingRows:'3|3',roll:12,repeat:0,waste:0,material:3,pad:0,stepLabor:10,stepRemoval:0,labor:2,remove:1});
 assert.equal(val(q,'Steps'),13);assert.equal(val(q,'Landings'),1);near(val(q,'Flight carpet purchase'),72);near(val(q,'Landing carpet purchase'),36);near(val(q,'Purchase carpet'),108);near(val(q,'Estimated cost'),481);assert.equal(q.r.materials[0].quantity,108);assert.ok(visibleFields(q.t,q.v).includes('landingRows'));assert.ok(!visibleFields(q.t,q.v).includes('steps'));
});
test('empty optional landings accepted and oversized landing strip rejected',()=>{
 const p={carpetMode:'flights',flightRows:'4|36|10|7|1',landingRows:'',roll:12,repeat:0,waste:0};
 assert.equal(val(run('carpet-installation-cost-calculator',p),'Landings'),0);
 assert.throws(()=>run('carpet-installation-cost-calculator',{...p,landingRows:'10|3',maxRoll:5}));
});
test('balanced nonexact 4x2 ceiling reserves one stock tee per bay and row boundary',()=>{
 const q=run('drop-ceiling-calculator',{ceilingMode:'rectangular',l:9,w:5,tl:4,tw:2,borderMode:'centered',waste:0,mainStock:12,edgeStock:12,hangerSpacing:4,price:4,mainPrice:10,cross4Price:3,edgePrice:6,hangerPrice:1});
 assert.equal(val(q,'Purchase tiles'),9);assert.equal(val(q,'Main beams'),2);assert.equal(val(q,'4 ft cross tees'),6);assert.equal(val(q,'2 ft cross tees'),0);assert.equal(val(q,'Wall molding'),4);assert.equal(val(q,'Hanger assemblies allowance'),6);near(val(q,'Total material cost'),104);
});
test('new grid supports edge start and rejects unsupported 2x2 nonexact layout',()=>{
 const p={ceilingMode:'rectangular',l:9,w:5,tl:4,tw:2,borderMode:'edge',waste:0};
 assert.equal(val(run('drop-ceiling-calculator',p),'4 ft cross tees'),6);
 assert.throws(()=>run('drop-ceiling-calculator',{...p,tl:2}));
 assert.throws(()=>run('drop-ceiling-calculator',{...p,l:3}));
});
