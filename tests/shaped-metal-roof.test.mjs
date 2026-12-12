import {test} from 'node:test';
import assert from 'node:assert/strict';
import {catalog} from '../src/engine.mjs';
import {visibleFields} from '../src/field-state.mjs';
const t=catalog.find(x=>x.slug==='metal-roofing-calculator');
const p={...Object.fromEntries(t.fields.map(f=>[f.id,f.value])),regionMode:'shaped',roofPlaneRows:'12|0|8|6',coverage:36,panelIncrement:1,panelAllowance:0,panelFootPrice:5,panelMaxLength:0};
const run=(patch={})=>t.run({...p,...patch});
const val=(q,label)=>q.rows.find(x=>x.label===label)?.value;
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' vs '+b);
test('centered triangle orders strip maxima instead of only net area',()=>{
 const q=run();near(val(q,'Slope area'),48);assert.equal(val(q,'Panels'),4);near(val(q,'Ordered panel length'),24);near(val(q,'Effective-width order area'),72);near(val(q,'Extra effective-width area'),24);near(val(q,'Panel cost'),120);
 assert.deepEqual(q.materials.map(x=>[x.quantity,x.unitPrice]),[[2,40],[2,20]]);
});
test('trapezoid with centered ridge and multiple planes',()=>{
 const q=run({roofPlaneRows:'24|12|14|6;12|0|8|6'});near(val(q,'Slope area'),300);assert.equal(val(q,'Panels'),12);near(val(q,'Ordered panel length'),122);near(val(q,'Panel cost'),610);
});
test('length increments and extra allowance are applied per strip',()=>{
 const q=run({roofPlaneRows:'12|0|8|6',panelAllowance:1,panelIncrement:2});near(val(q,'Ordered panel length'),24+8/12);
});
test('asymmetric triangle has correct boundary maxima',()=>{
 const q=run({roofPlaneRows:'12|0|9|3',panelIncrement:1});near(val(q,'Slope area'),54);near(val(q,'Ordered panel length'),30);
});
test('invalid ridge and maximum stock length rejected',()=>{
 assert.throws(()=>run({roofPlaneRows:'12|8|8|5'}));assert.throws(()=>run({panelMaxLength:7}));assert.throws(()=>run({panelIncrement:0}));
});
test('rectangular modes remain compatible and hide inactive shaped fields',()=>{
 const v={...p,regionMode:'single',l:24,w:14,price:80,roofPlaneRows:'invalid',panelIncrement:''};
 const q=t.run(v);assert.equal(val(q,'Panels'),8);near(val(q,'Panel cost'),640);assert.ok(!visibleFields(t,v).includes('roofPlaneRows'));assert.ok(visibleFields(t,p).includes('roofPlaneRows'));assert.ok(!visibleFields(t,p).includes('l'));
});
