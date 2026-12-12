import {test} from 'node:test';
import assert from 'node:assert/strict';
import {catalog} from '../src/engine.mjs';
import {decimal,div,purchaseCeil} from '../src/purchase-precision.mjs';
const run=(slug,patch)=>{const t=catalog.find(x=>x.slug===slug);return t.run({...Object.fromEntries(t.fields.map(f=>[f.id,f.value])),...patch})};
const get=(r,label)=>r.rows.find(x=>x.label===label)?.value;
test('decimal ceiling distinguishes real overage from a binary multiplication artifact',()=>{
 assert.equal(purchaseCeil(div(decimal('1.0000000000000004'),decimal(1))),2);
 assert.equal(purchaseCeil(div(decimal('.0200'),decimal('.02'))),1);
 assert.equal(purchaseCeil(decimal('1e-20')),1);
 assert.throws(()=>purchaseCeil(decimal('9007199254740992')));
 assert.throws(()=>decimal('1e9999'));
});
for(const slug of ['insulation-calculator','sod-calculator','polymeric-sand-calculator','siding-calculator']){
 test(slug+' exact decimal area and actual overage',()=>{
  let p={regionMode:'single',l:'0.1',w:'0.2',open:0,gable:0,cover:'0.02',waste:0,areaBasis:'dimensions'};
  assert.equal(get(run(slug,p),'Purchase units'),1);
  assert.equal(get(run(slug,{...p,w:'0.20000000000000004'}),'Purchase units'),2);
 });
}
test('known area, allowance and multiple regions preserve exact package threshold',()=>{
 assert.equal(get(run('insulation-calculator',{regionMode:'single',areaBasis:'known',knownArea:'1.0000000000000004',cover:1,waste:0}),'Purchase units'),2);
 assert.equal(get(run('sod-calculator',{regionMode:'multi',regions:'0.1|0.2|0;0.2|0.4|0',cover:'0.11',waste:10}),'Purchase units'),1);
});
test('measured slope shingles use decimal inputs; projected slope remains numerical',()=>{
 assert.equal(get(run('roofing-calculator',{mode:'slope',regionMode:'single',area:'1.0000000000000004',cover:1,waste:0}),'Purchase units'),2);
});
test('blown insulation both label constraints round actual overage upward',()=>{
 assert.equal(get(run('blown-in-insulation-calculator',{regionMode:'single',area:'1000.0000000000004',cover:1000,minimum:1,waste:0}),'Required bags'),2);
 assert.equal(get(run('blown-in-insulation-calculator',{regionMode:'single',area:1000,cover:1000,minimum:1,waste:0}),'Required bags'),1);
});
