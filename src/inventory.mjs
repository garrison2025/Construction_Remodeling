import {dim,cutPlan} from './engine.mjs';
const families=['linear-feet-calculator','trim-calculator'];
const uid=x=>typeof x==='string'&&x.length>0&&x.length<=150;
const skuOK=x=>typeof x==='string'&&x.trim()===x&&x.length>0&&x.length<=40;
const n=(x,min,max)=>{if(x===null||x===undefined||String(x).trim()==='')throw Error('Enter all stock values.');let v=Number(x);if(!Number.isFinite(v)||v<min||v>max)throw Error('Stock value is outside supported range.');return v};
export function inventoryState(p){return p.inventory??{revision:0,stock:[],jobs:[]}}
export function completedSnapshot(p,id){return inventoryState(p).jobs.some(j=>j.sources.includes(id))}
export function validateInventory(a){
 if(!a||!Number.isSafeInteger(a.revision)||a.revision<0||!Array.isArray(a.stock)||a.stock.length>1000||!Array.isArray(a.jobs)||a.jobs.length>500)throw Error('Invalid inventory data.');
 let ids=new Set(),jobs=new Set(),sources=new Set();
 for(let s of a.stock){if(!uid(s.id)||ids.has(s.id)||!families.includes(s.family)||!skuOK(s.sku)||typeof s.length!=='number'||!Number.isFinite(s.length)||s.length<=0||s.length>1e6)throw Error('Invalid stock piece.');ids.add(s.id)}
 for(let j of a.jobs){if(!uid(j.id)||jobs.has(j.id)||!families.includes(j.family)||!skuOK(j.sku)||!Array.isArray(j.sources)||!j.sources.length||j.sources.length>100||!Number.isSafeInteger(j.existing)||j.existing<0||j.existing>500||!Number.isSafeInteger(j.purchased)||j.purchased<0||j.purchased>500||!Number.isSafeInteger(j.reusable)||j.reusable<0||j.reusable>500||typeof j.cost!=='number'||!Number.isFinite(j.cost)||j.cost<0||j.cost>5e11||typeof j.date!=='string'||j.date.length>40||!Number.isFinite(Date.parse(j.date)))throw Error('Invalid completed cut record.');
  jobs.add(j.id);for(let id of j.sources){if(!uid(id)||sources.has(id))throw Error('Repeated completed snapshot.');sources.add(id)}
 }
 return a;
}
export function addStock(p,values,id){
 let a=inventoryState(p),sku=String(values.sku??'').trim(),family=values.family,length=n(values.length,0.000001,1e6),qty=n(values.qty,1,1000);
 if(!families.includes(family)||!skuOK(sku)||!Number.isSafeInteger(qty)||!uid(id)||a.stock.length+qty>1000)throw Error('Check SKU, family and stock count (max 1,000 pieces).');
 let stock=[...a.stock,...Array.from({length:qty},(_,i)=>({id:id+':'+i,family,sku,length}))];
 return {...p,inventory:validateInventory({...a,stock,revision:a.revision+1})};
}
export function removeStock(p,id){let a=inventoryState(p);if(!a.stock.some(s=>s.id===id))throw Error('Stock already changed. Reload the workspace.');return {...p,inventory:{...a,stock:a.stock.filter(s=>s.id!==id),revision:a.revision+1}}}
export function snapshotDemand(p,item){
 if(!item||completedSnapshot(p,item.id)||item.roomId&&p.rooms.find(r=>r.id===item.roomId)?.revision!==item.roomRevision)return null;
 let v=item.inputs;if(!v||!families.includes(item.tool))return null;
 let raw=item.tool==='linear-feet-calculator'&&v.mode==='cut'?v.runs:item.tool==='trim-calculator'&&v.trimMode==='cuts'?v.trimCuts:null;
 let sku=String(v.sku??'').trim();if(typeof raw!=='string'||!skuOK(sku))return null;
 let parts=raw.split(/[\n,;]+/).map(x=>x.trim()).filter(Boolean);if(!parts.length||parts.length>500)throw Error('Invalid saved cut list.');
 let pieces=parts.map(dim);if(pieces.some(x=>!Number.isFinite(x)||x<=0||x>1e6))throw Error('Invalid cut length in saved snapshot.');
 return {id:item.id,family:item.tool,sku,pieces,kerf:n(v.kerf,0,1000)};
}
export function pooledPlan(p,ids,settings){
 let a=validateInventory(inventoryState(p)),unique=[...new Set(ids)].sort();if(!unique.length||unique.length>100)throw Error('Select 1–100 eligible cut snapshots.');
 let sources=unique.map(id=>snapshotDemand(p,p.items.find(i=>i.id===id)));if(sources.some(x=>!x))throw Error('A snapshot is stale, completed, missing an explicit SKU or not a supported cut mode.');
 let {family,sku,kerf}=sources[0];if(sources.some(x=>x.family!==family||x.sku!==sku||x.kerf!==kerf))throw Error('Select one product SKU, calculator family and matching kerf.');
 let pieces=sources.flatMap(s=>s.pieces);if(pieces.length>500)throw Error('At most 500 cuts per combined plan.');
 let length=n(settings.length,.000001,1e6),price=n(settings.price,.01,1e9),min=n(settings.min,0,1e6);
 let groups=new Map();for(let s of a.stock.filter(s=>s.family===family&&s.sku===sku)){let g=groups.get(s.length)||[];g.push(s.id);groups.set(s.length,g)}
 let stock=[...groups.entries()].sort((a,b)=>a[0]-b[0]).map(([length,ids])=>({length,price:0,count:ids.length,existing:true,ids:[...ids].sort()}));
 if(stock.length>11)throw Error('At most 11 existing stock lengths per SKU in this planner. Remove unavailable lengths first.');
 stock.push({length,price,count:null,existing:false,ids:[]});
 let q=cutPlan(pieces,stock,kerf,'cost'),bins=q.bins.map(b=>({...b,left:Math.max(0,b.left),stockId:b.existing?stock[b.id].ids.shift():null}));
 let plan={revision:a.revision,sources:unique,family,sku,kerf,settings:{length,price,min},bins,cost:q.cost,purchased:q.purchased,optimal:q.optimal};
 plan.signature=JSON.stringify([a.revision,sources,plan.settings,bins]);return plan;
}
export function finishPlan(p,preview,id,date){
 if(!uid(id))throw Error('Invalid completion ID.');
 let plan=pooledPlan(p,preview.sources,preview.settings);if(plan.signature!==preview.signature)throw Error('Inventory or cut requests changed. Generate a new preview.');
 let a=inventoryState(p);if(a.jobs.some(j=>j.id===id)||a.jobs.length>=500)throw Error('Cut history limit reached. Export your project.');
 let used=new Set(plan.bins.filter(b=>b.existing).map(b=>b.stockId)),stock=a.stock.filter(s=>!used.has(s.id));
 let remainders=plan.bins.filter(b=>b.left>1e-9&&b.left>=plan.settings.min);
 for(let [i,b] of remainders.entries())stock.push({id:id+':rem:'+i,family:plan.family,sku:plan.sku,length:b.left});
 let job={id,date,family:plan.family,sku:plan.sku,sources:plan.sources,existing:used.size,purchased:plan.purchased,reusable:remainders.length,cost:plan.cost};
 return {...p,inventory:validateInventory({revision:a.revision+1,stock,jobs:[...a.jobs,job]})};
}
