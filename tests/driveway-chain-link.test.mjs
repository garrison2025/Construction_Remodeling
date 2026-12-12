import {test} from 'node:test';
import assert from 'node:assert/strict';
import {catalog} from '../src/engine.mjs';
import {visibleFields,primaryResult} from '../src/field-state.mjs';
const run=(slug,patch)=>{const t=catalog.find(x=>x.slug===slug),v={...Object.fromEntries(t.fields.map(f=>[f.id,f.value])),...patch};return {t,v,r:t.run(v)}};
const value=(q,label)=>q.r.rows.find(x=>x.label===label)?.value;
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' vs '+b);
test('driveway installed cost uses rounded material order and separate delivery',()=>{
 const p={l:12,w:20,open:0,depth:3,factor:1.2,density:1.5,orderMode:'weight',orderStep:1,price:50};
 const base=run('gravel-calculator',p),q=run('gravel-calculator',{...p,installScope:'installed',installLabor:2,installRemoval:1,deliveryCost:80,installExtra:0});
 near(value(q,'Selected order quantity'),4);near(value(q,'Estimated installed total'),1000);near(value(q,'Installed cost per square foot'),1000/240);near(value(q,'Delivery'),80);near(value(q,'Other separate costs'),0);
 assert.deepEqual(base.r.materials,q.r.materials);assert.equal(primaryResult(q.t,q.r,q.v).label,'Estimated installed total');assert.ok(!visibleFields(base.t,base.v).includes('deliveryCost'));
});
test('driveway multi-region labor uses net area instead of volume or waste',()=>{
 const q=run('gravel-calculator',{regionMode:'multi',regions:'10|10|20|3;5|4|0|6',orderMode:'volume',orderStep:0,factor:1,density:1,volumePrice:0,installScope:'installed',installLabor:2,installRemoval:1,deliveryCost:30,installExtra:20});
 near(value(q,'Installation labor'),200);near(value(q,'Removal / preparation'),100);near(value(q,'Estimated installed total'),350);
});
test('straight chain link uses independent fabric and rail counts and distinct post types',()=>{
 const q=run('fence-cost-calculator',{fenceMode:'chain',l:100,span:10,meshRoll:50,railStock:10,meshPrice:100,post:25,terminalPrice:35,railPrice:20,gates:0,gatePosts:0,fittingsCost:50,labor:2,remove:1,panel:''});
 assert.equal(value(q,'Fabric rolls'),2);assert.equal(value(q,'Line posts'),9);assert.equal(value(q,'Terminal posts'),2);assert.equal(value(q,'Top rails'),10);near(value(q,'Material cost'),745);near(value(q,'Estimated cost'),1045);
 assert.ok(!visibleFields(q.t,q.v).includes('panel'));
});
test('chain link conservatively rounds each independent run and explicit gates',()=>{
 const q=run('fence-cost-calculator',{fenceMode:'chain',regionMode:'multi',regions:'11;11;0',span:10,meshRoll:50,railStock:10,gates:1,gatePosts:1,fittingsCost:0});
 assert.equal(value(q,'Fabric rolls'),2);assert.equal(value(q,'Line posts'),2);assert.equal(value(q,'Terminal posts'),5);assert.equal(value(q,'Top rails'),4);assert.equal(value(q,'Gates'),1);
 const base=run('fence-cost-calculator',{fenceMode:'sections',meshRoll:'',railStock:''});
 assert.ok(!visibleFields(base.t,base.v).includes('meshRoll'));assert.equal(value(base,'Sections'),13);
});
