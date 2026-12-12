import {test} from 'node:test';
import assert from 'node:assert/strict';
import {catalog} from '../src/engine.mjs';
import {visibleFields,primaryResult} from '../src/field-state.mjs';
const run=(slug,patch={})=>{const t=catalog.find(x=>x.slug===slug),v={...Object.fromEntries(t.fields.map(f=>[f.id,f.value])),...patch};return {t,v,r:t.run(v)}};
const value=(q,label)=>q.r.rows.find(x=>x.label===label)?.value;
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' vs '+b);
const patch={installScope:'installed',installLabor:2,installRemoval:1,installExtra:50,waste:0};
for(const [slug,params,area,material] of [
 ['siding-calculator',{l:10,w:10,gable:0,open:0,cover:20,price:40},100,200],
 ['stucco-calculator',{l:12,w:10,open:0,depth:.5,yield:1,price:20},120,100],
 ['blown-in-insulation-calculator',{area:900,cover:45,minimum:23,price:35},900,735]
]){
 test(slug+' installed estimate retains material order without service costs',()=>{
  const q=run(slug,{...params,...patch}),total=material+area*3+50;
  near(value(q,'Estimated installed total'),total);
  near(value(q,'Installed cost per square foot'),total/area);
  near(q.r.materials.reduce((s,x)=>s+x.cost,0),material);
  assert.equal(primaryResult(q.t,q.r,q.v).label,'Estimated installed total');
  assert.ok(visibleFields(q.t,q.v).includes('installLabor'));
  const base=run(slug,{...params,...patch,installScope:'materials',installLabor:'',installRemoval:'',installExtra:''});
  assert.equal(value(base,'Estimated installed total'),undefined);
  assert.deepEqual(base.r.materials,q.r.materials);
  assert.ok(!visibleFields(base.t,base.v).includes('installLabor'));
 });
}
test('installed siding includes selected accessories exactly once',()=>{
 const q=run('siding-calculator',{...patch,l:10,w:10,gable:0,open:0,cover:20,price:40,extraScope:'system',wrapArea:100,wrapCover:100,wrapPrice:35});
 near(q.r.materials.reduce((s,x)=>s+x.cost,0),235);
 near(value(q,'Estimated installed total'),585);
});
test('unknown installed scope and zero net area rejected',()=>{
 assert.throws(()=>run('siding-calculator',{installScope:'unknown'}));
 assert.throws(()=>run('blown-in-insulation-calculator',{...patch,area:0}));
});
