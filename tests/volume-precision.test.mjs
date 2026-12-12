import {test} from 'node:test';
import assert from 'node:assert/strict';
import {catalog} from '../src/engine.mjs';
const run=(slug,patch)=>{const t=catalog.find(x=>x.slug===slug);return t.run({...Object.fromEntries(t.fields.map(f=>[f.id,f.value])),...patch})};
const get=(r,label)=>r.rows.find(x=>x.label===label)?.value;
test('concrete bag and ready-mix thresholds use original measured volume',()=>{
 let p={regionMode:'volume',volumeYards:'1',yield:'27',waste:0,step:1,minimumOrder:0,orderMode:'bags'};
 assert.equal(get(run('concrete-slab-calculator',p),'Bags'),1);
 let r=run('concrete-slab-calculator',{...p,volumeYards:'1.0000000000000004'});
 assert.equal(get(r,'Bags'),2);assert.equal(get(r,'Ready-mix order'),2);
 assert.equal(get(run('concrete-slab-calculator',{...p,volumeYards:0,minimumOrder:2}),'Ready-mix order'),0);
});
for(const [slug,patch] of [['mulch-calculator',{bag:'0.02'}],['stucco-calculator',{yield:'0.02'}]]){
 test(slug+' does not confuse a decimal equality with positive overage',()=>{
  const p={regionMode:'single',l:'0.1',w:'0.2',open:0,depth:12,waste:0,...patch};
  assert.equal(get(run(slug,p),'Bags'),1);
  assert.equal(get(run(slug,{...p,w:'0.20000000000000004'}),'Bags'),2);
 });
}
test('gravel order increment preserves actual loose weight threshold',()=>{
 let p={regionMode:'single',l:9,w:12,open:0,depth:3,factor:1,density:1,orderMode:'weight',orderStep:1};
 assert.equal(get(run('gravel-calculator',p),'Selected order quantity'),1);
 assert.equal(get(run('gravel-calculator',{...p,density:'1.0000000000000004'}),'Selected order quantity'),2);
});
test('grout repeating cell uses exact decimal volume before package rounding',()=>{
 const p={regionMode:'single',area:1,l:1,w:1,joint:.5,depth:1,waste:0,yield:80};
 assert.equal(get(run('grout-calculator',p),'Purchase packages'),1);
 assert.equal(get(run('grout-calculator',{...p,area:'1.0000000000000004'}),'Purchase packages'),2);
 assert.equal(get(run('grout-calculator',{...p,joint:0}),'Purchase packages'),0);
});
test('multi-region volumes combine before adding allowance and rounding',()=>{
 const p={regionMode:'multi',regions:'0.1|0.2|0|12;0.2|0.4|0|12',bag:'0.11',waste:10};
 assert.equal(get(run('mulch-calculator',p),'Bags'),1);
});
