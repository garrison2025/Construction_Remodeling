import {test} from 'node:test';
import assert from 'node:assert/strict';
import {catalog} from '../src/engine.mjs';
import {gridCells} from '../src/planning.mjs';
const run=(slug,patch)=>{let t=catalog.find(x=>x.slug===slug),v={...Object.fromEntries(t.fields.map(f=>[f.id,f.value])),...patch};let r=t.run(v);return {r,v,m:gridCells(r.diagram,v,slug),value:l=>r.rows.find(x=>x.label===l)?.value}};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,a+' vs '+b);
test('paver 25 by 13 inches, 12 by 6 material with 1 inch gaps: 4 full, no cut',()=>{let q=run('paver-calculator',{l:25/12,w:13/12,pl:12,pw:6,joint:1,waste:0});assert.equal(q.value('Full cells'),4);assert.equal(q.value('Edge-cut cells'),0);assert.equal(q.value('Purchase pavers'),4);near(q.m.cells[1].x,13/12);near(q.m.cells[2].y,7/12)});
test('paver 26 by 14 inches, 1 inch joint: terminal gap not counted as a cut',()=>{let q=run('paver-calculator',{l:26/12,w:14/12,pl:12,pw:6,joint:1,waste:0});assert.equal(q.value('Purchase pavers'),4);assert.equal(q.m.cells.length,4)});
test('running bond on 24 by 12 inch, no joints, has 3 full and 2 edge cuts',()=>{let q=run('paver-calculator',{l:2,w:1,pl:12,pw:6,joint:0,pattern:'running',waste:0,price:2.5});assert.equal(q.value('Full cells'),3);assert.equal(q.value('Edge-cut cells'),2);assert.equal(q.value('Purchase pavers'),5);assert.equal(q.value('Material cost'),12.5);near(q.m.cells.reduce((a,c)=>a+c.l*c.w,0),2);near(q.m.cells[2].l,.5);near(q.m.cells[4].l,.5)});
test('rotation changes conservative purchase count',()=>{let p={l:30/12,w:12/12,pl:12,pw:6,waste:0};assert.equal(run('paver-calculator',p).value('Purchase pavers'),6);assert.equal(run('paver-calculator',{...p,direction:'rotated'}).value('Purchase pavers'),5)});
test('stagger and joints agree with drawn geometry',()=>{for(let p of [{l:2.6,w:1.4,joint:.125},{l:3,w:2,joint:1},{l:.5,w:.2,joint:.25}]){let q=run('paver-calculator',{...p,pattern:'running',waste:0});assert.equal(q.m.cells.length,q.value('Purchase pavers'));assert.equal(q.m.cells.filter(c=>c.edge).length,q.value('Edge-cut cells'));for(let c of q.m.cells){assert.ok(c.l>0&&c.w>0);assert.ok(c.x+c.l<=p.l+1e-9&&c.y+c.w<=p.w+1e-9)}}});
test('joint larger than short side is invalid',()=>assert.throws(()=>run('paver-calculator',{joint:6})));
test('large layout calculates quantities but skips drawing',()=>{let q=run('paver-calculator',{l:100,w:100,pl:12,pw:6,waste:0});assert.equal(q.value('Purchase pavers'),20000);assert.equal(q.m.cells,null)});
test('excessive grid is rejected before constructing cells',()=>assert.throws(()=>run('paver-calculator',{l:100000,w:100000,pl:1,pw:1})));
test('balanced 9 by 5 ceiling, 4 by 2 tiles gives 2.5 and 1.5 foot borders',()=>{let q=run('drop-ceiling-calculator',{l:9,w:5,tl:4,tw:2,borderMode:'centered',waste:0});assert.equal(q.value('Grid cells'),9);assert.equal(q.value('Full tiles'),1);assert.equal(q.value('Edge-cut tiles'),8);assert.equal(q.value('Length-side border width'),2.5);assert.equal(q.value('Width-side border width'),1.5);near(q.m.cells.reduce((a,c)=>a+c.l*c.w,0),45);near(q.m.cells[0].l,2.5);near(q.m.cells[8].w,1.5)});
test('balanced exact multiples keep complete tiles',()=>{let q=run('drop-ceiling-calculator',{l:8,w:6,tl:4,tw:2,borderMode:'centered',waste:0});assert.equal(q.value('Grid cells'),6);assert.equal(q.value('Full tiles'),6);assert.equal(q.value('Edge-cut tiles'),0);assert.equal(q.value('Length-side border width'),undefined)});
test('small centered ceiling uses single clipped tile',()=>{let q=run('drop-ceiling-calculator',{l:2,w:1,tl:4,tw:2,borderMode:'centered',waste:0});assert.equal(q.value('Grid cells'),1);assert.equal(q.value('Edge-cut tiles'),1);near(q.m.cells[0].l*q.m.cells[0].w,2)});

test('basket weave alternates two-piece square modules without overlap',()=>{
 const q=run('paver-calculator',{l:2,w:2,pl:12,pw:6,joint:0,pattern:'basket',waste:0});
 assert.equal(q.value('Full cells'),8);assert.equal(q.value('Purchase pavers'),8);assert.equal(q.m.cells.length,8);
 near(q.m.cells.reduce((s,c)=>s+c.l*c.w,0),4);
 near(q.m.cells[0].l,1);near(q.m.cells[2].l,.5);
 for(let i=0;i<q.m.cells.length;i++)for(let j=i+1;j<q.m.cells.length;j++){let a=q.m.cells[i],b=q.m.cells[j];assert.ok(Math.min(a.x+a.l,b.x+b.l)-Math.max(a.x,b.x)<=1e-9||Math.min(a.y+a.w,b.y+b.w)-Math.max(a.y,b.y)<=1e-9);}
});
test('basket weave supports exact face dimensions with joint, rotation and clipping',()=>{
 let q=run('paver-calculator',{l:24.375/12,w:24.375/12,pl:12.125,pw:6,joint:.125,pattern:'basket',direction:'rotated',waste:0});
 assert.equal(q.value('Full cells'),8);near(q.m.cells[0].l,.5);
 q=run('paver-calculator',{l:1.5,w:1.25,pl:12,pw:6,joint:0,pattern:'basket',waste:0});
 near(q.m.cells.reduce((s,c)=>s+c.l*c.w,0),1.875);assert.equal(q.value('Purchase pavers'),q.m.cells.length);
 assert.throws(()=>run('paver-calculator',{pattern:'basket',pl:12,pw:6,joint:.125}));
});
test('running bond cut pairing reduces purchase only when two kerfs fit',()=>{
 const p={l:23/12,w:1,pl:12,pw:6,joint:0,pattern:'running',waste:0,price:2};
 const q=run('paver-calculator',{...p,paverReuseMode:'pair',paverKerf:.125});
 assert.equal(q.value('Pavers saved before allowance'),1);assert.equal(q.value('Purchase pavers'),4);assert.equal(q.value('Material cost'),8);
 assert.equal(run('paver-calculator',{...p,paverReuseMode:'reserve',paverKerf:''}).value('Purchase pavers'),5);
 assert.equal(run('paver-calculator',{...p,paverReuseMode:'pair',paverKerf:.6}).value('Pavers saved before allowance'),0);
});
test('pairing preserves base volume and applies waste after reuse',()=>{
 const p={l:23/12,w:1,pl:12,pw:6,joint:0,pattern:'running',base:4,waste:25,paverReuseMode:'pair',paverKerf:.125};
 const q=run('paver-calculator',p);assert.equal(q.value('Stock pavers before allowance'),4);assert.equal(q.value('Purchase pavers'),5);near(q.value('Base volume'),23/12*4/324);
 assert.throws(()=>run('paver-calculator',{...p,l:100,w:100}));
});
