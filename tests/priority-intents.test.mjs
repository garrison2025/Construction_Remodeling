import {test} from 'node:test';
import assert from 'node:assert/strict';
import {catalog} from '../src/engine.mjs';
const run=(slug,patch)=>{let t=catalog.find(t=>t.slug===slug);return t.run({...Object.fromEntries(t.fields.map(f=>[f.id,f.value])),...patch})};
const r=(q,l)=>q.rows.find(x=>x.label===l)?.value;
const C='carpet-installation-cost-calculator',H='home-addition-cost-calculator';
test('500 square foot addition uses explicit area and ignores inactive dimensions',()=>{let q=run(H,{areaMode:'total',addedArea:500,l:'',w:'',floors:0,low:100,mid:150,high:200,tax:0,cont:0,extra:0});assert.equal(r(q,'Mid estimate'),75000)});
test('total area itemized mode does not use rate fields',()=>{let q=run(H,{areaMode:'total',addedArea:500,mode:'items',low:'',mid:'',high:'',materials:10000,labor:8000,design:1500,extra:500,tax:0,cont:10});assert.equal(r(q,'Added area'),500);assert.equal(r(q,'Total'),22000)});
test('invalid addition area rejected',()=>{assert.throws(()=>run(H,{areaMode:'total',addedArea:0}));assert.throws(()=>run(H,{areaMode:'unknown'}))});
test('area-only carpet budget includes measured rates and no order',()=>{let q=run(C,{carpetMode:'area',floorArea:1000,material:3,pad:.75,labor:1,remove:0,waste:10,l:'',w:'',roll:''});assert.equal(r(q,'Estimated cost'),5050);assert.equal(r(q,'Budget carpet area'),1100);assert.equal(q.materials,undefined);assert.equal(q.diagram,undefined)});
test('square yard and square foot prices equivalent for area estimate',()=>{let a=run(C,{carpetMode:'area',floorArea:200,rateUnit:'sqyd',material:27,waste:0}),b=run(C,{carpetMode:'area',floorArea:200,rateUnit:'sqft',material:3,waste:0});assert.equal(r(a,'Estimated cost'),r(b,'Estimated cost'))});
test('roll mode price normalization preserves order cost and yardage',()=>{let q=run(C,{l:14,w:10,roll:12,direction:'auto',waste:0,rateUnit:'sqyd',material:27,pad:0,labor:0,remove:0});assert.equal(r(q,'Purchase carpet'),168);assert.equal(r(q,'Purchase carpet in square yards'),168/9);assert.equal(r(q,'Estimated cost'),504);assert.equal(q.materials[0].unitPrice,3);assert.equal(q.materials[0].cost,504)});
test('invalid carpet method and unit rejected',()=>{assert.throws(()=>run(C,{carpetMode:'unknown'}));assert.throws(()=>run(C,{rateUnit:'unknown'}));assert.throws(()=>run(C,{carpetMode:'area',floorArea:0}))});

test('addition estimates report all-in cost per measured added square foot',()=>{let q=run(H,{kind:'bathroom',areaMode:'total',addedArea:100,mode:'rate',low:100,mid:150,high:200,extra:1000,tax:10,cont:0});assert.ok(Math.abs(r(q,'Low estimate per square foot')-121)<1e-9);assert.ok(Math.abs(r(q,'Mid estimate per square foot')-176)<1e-9);assert.ok(Math.abs(r(q,'High estimate per square foot')-231)<1e-9);let item=run(H,{kind:'bedroom',areaMode:'total',addedArea:500,mode:'items',materials:10000,labor:8000,design:1500,extra:500,tax:0,cont:10});assert.ok(Math.abs(r(item,'Total per square foot')-44)<1e-9)});
