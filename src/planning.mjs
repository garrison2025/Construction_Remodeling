import {decimal,add,mul} from './purchase-precision.mjs';
import {completedSnapshot} from './inventory.mjs';
import {roomGeometry,roomValues,isStale} from './project.mjs';
import {catalog} from './engine.mjs';
// Layout geometry comes from the numeric engine; fallback supports legacy diagrams.
export function gridCells(d,inputs,slug,limit=1000){
 if(d.type!=='grid')return null;
 if(Object.hasOwn(d,'cells'))return {cells:d.cells&&d.cells.length<=limit?d.cells:null,columns:d.x,rows:d.y};
 const a=slug==='paver-calculator'?Number(inputs.pl)/12:Number(inputs.tl);
 const b=slug==='paver-calculator'?Number(inputs.pw)/12:Number(inputs.tw);
 const {x,y,length,width}=d;
 if(![a,b,length,width].every(Number.isFinite)||a<=0||b<=0||length<0||width<0||!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||x<0||y<0)throw Error('Invalid grid geometry');
 if(x*y>limit)return {cells:null,columns:x,rows:y};
 let cells=[];for(let j=0;j<y;j++)for(let i=0;i<x;i++){let l=Math.max(0,Math.min(a,length-i*a)),w=Math.max(0,Math.min(b,width-j*b));cells.push({x:i*a,y:j*b,l,w,edge:l<a-1e-9||w<b-1e-9})}
 return {cells,columns:x,rows:y};
}
export function budgetVisual(rows){
 let lookup=l=>rows.find(r=>r.label===l&&r.unit==='USD')?.value;
 let low=lookup('Low estimate'),mid=lookup('Mid estimate'),high=lookup('High estimate');
 if([low,mid,high].every(Number.isFinite)&&low>=0&&low<=mid&&mid<=high)return {type:'range',rows:[{label:'Low',value:low},{label:'Mid',value:mid},{label:'High',value:high}]};
 return null;
}
export function projectTotals(project){
 let totals={rooms:project.rooms.length,floor:0,wall:0,trim:0,stale:0,calculations:project.items.length};
 for(let room of project.rooms){let g=roomGeometry(room);totals.floor+=g.floorArea;totals.wall+=g.netWallArea;totals.trim+=g.netTrim}
 for(let item of project.items)if(isStale(item,project.rooms))totals.stale++;
 return totals;
}
export function recalculateSnapshot(item,rooms){
 let room=rooms.find(r=>r.id===item.roomId),tool=catalog.find(t=>t.slug===item.tool);
 if(!room||!tool||!item.inputs||typeof item.inputs!=='object'||Array.isArray(item.inputs))throw Error('This snapshot cannot be recalculated. Open the calculator instead.');
 let geometry=roomValues(item.tool,room,item.inputs.mode);if(!geometry)throw Error('This calculation is not linked to room geometry.');
 if(item.inputs.areaBasis==='known'||(item.inputs.trimMode&&item.inputs.trimMode!=='measure')||item.inputs.regionMode==='multi'||(item.inputs.carpetMode&&item.inputs.carpetMode!=='roll')||(item.inputs.shapeMode&&item.inputs.shapeMode!=='rectangle'))throw Error('This calculation uses independent measurements. Open the calculator instead.');let inputs={...item.inputs,...geometry},result=tool.run(inputs);
 if(!result.rows.length||result.rows.some(r=>!Number.isFinite(r.value)||r.value<0))throw Error('Recalculation produced invalid quantities.');
 return {...item,inputs,rows:result.rows,cuts:result.cuts||null,materials:result.materials||null,roomRevision:room.revision,updated:new Date().toISOString()};
}

// Explicitly chosen snapshots are additive only. This is not pooled optimization or inventory reservation.
export function procurementSummary(project,selectedIds){
 const selected=new Set(selectedIds),groups=new Map(),warnings=[],excluded=[];let totalCents=0n;
 const maxCents=100000000000000n; // $1 trillion; cents remain distinguishable in Number output.
 const groupAmounts=new Map();
 const cents=a=>(a.n*200n+a.d)/(2n*a.d);
 for(const item of project.items){if(!selected.has(item.id))continue;
  if(completedSnapshot(project,item.id)){excluded.push(item.id);warnings.push('A completed cut snapshot was excluded from the material order.');continue}
  if(isStale(item,project.rooms)){excluded.push(item.id);warnings.push('A stale snapshot was excluded. Recalculate it before ordering.');continue}
  if(!Array.isArray(item.materials)||!item.materials.length){warnings.push('A selected snapshot has no structured material order lines.');continue}
  for(let i=0;i<item.materials.length;i++){let m=item.materials[i];if(!m||typeof m.sku!=='string'||!m.sku.trim()||m.sku.length>40||typeof m.spec!=='string'||!m.spec.trim()||m.spec.length>160||!['panels','packages','ft²','bags','containers','yd³','pieces','short ton'].includes(m.unit)||!Number.isFinite(m.quantity)||m.quantity<0||m.quantity>1e12||(!['ft²','yd³','short ton'].includes(m.unit)&&!Number.isSafeInteger(m.quantity))||!Number.isFinite(m.unitPrice)||m.unitPrice<0||!Number.isFinite(m.cost)||m.cost<0||Math.abs(m.cost-m.quantity*m.unitPrice)>1e-7*Math.max(1,m.cost)){warnings.push('An invalid material line was excluded. Recalculate the snapshot.');continue}
   const key=JSON.stringify(m.explicitSku===true?[m.sku,m.spec,m.unit,m.unitPrice]:[item.id,i,m.sku,m.spec,m.unit,m.unitPrice]);
   let line=groups.get(key);const previous=groupAmounts.get(key),quantity=add(previous?.quantity??decimal(0),decimal(m.quantity)),nextQty=(line?.quantity??0)+m.quantity,nextCents=cents(mul(quantity,decimal(m.unitPrice))),nextTotal=totalCents-(previous?.cents??0n)+nextCents;
   if(!Number.isFinite(nextQty)||nextCents>maxCents||nextTotal>maxCents){warnings.push('A material line exceeded the supported numeric range and was excluded. Split the order or correct its inputs.');continue}
   if(!line){line={sku:m.sku,spec:m.spec,unit:m.unit,unitPrice:m.unitPrice,quantity:0,cost:0,sources:0,explicitSku:m.explicitSku===true};groups.set(key,line)}
   groupAmounts.set(key,{quantity,cents:nextCents});line.quantity=nextQty;line.cost=Number(nextCents)/100;line.sources++;totalCents=nextTotal;
  }
 }
 let lines=[...groups.values()];return {lines,total:Number(totalCents)/100,warnings:[...new Set(warnings)],excluded};
}

export function snapshotState(project,item,selectedIds){
 if(completedSnapshot(project,item.id))return 'completed';
 if(isStale(item,project.rooms))return 'stale';
 if(!Array.isArray(item.materials)||!item.materials.length)return 'measurement';
 return selectedIds.has(item.id)?'selected':'ready';
}
export function snapshotMatches(project,item,selectedIds,filters={}){
 let room=project.rooms.find(r=>r.id===item.roomId),tool=catalog.find(t=>t.slug===item.tool),roomKey=room?room.id:item.roomId?'@deleted':'@unlinked';
 if(filters.room&&filters.room!==roomKey)return false;
 if(filters.category&&filters.category!==tool?.category)return false;
 if(filters.state&&filters.state!==snapshotState(project,item,selectedIds))return false;
 let query=String(filters.query??'').trim().toLowerCase();
 if(!query)return true;
 let searchable=[item.title,item.tool,room?.name,...(Array.isArray(item.materials)?item.materials.flatMap(m=>[m?.sku,m?.spec]):[])].filter(x=>typeof x==='string').join(' ').toLowerCase();
 return query.split(/\s+/).every(term=>searchable.includes(term));
}
