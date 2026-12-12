import {validateInventory} from './inventory.mjs';
const DB='build-studio-projects',STORE='state',KEY='active';
export function emptyProject(){return {version:2,name:'My renovation',selectedRoom:null,rooms:[],items:[]}}
let dbPromise;
function database(){if(!dbPromise){dbPromise=new Promise((resolve,reject)=>{if(!globalThis.indexedDB){reject(Error('IndexedDB is unavailable.'));return}const req=indexedDB.open(DB,1);req.onupgradeneeded=()=>req.result.createObjectStore(STORE);req.onsuccess=()=>{const db=req.result;db.onversionchange=()=>{db.close();dbPromise=null};resolve(db)};req.onerror=()=>reject(req.error||Error('Could not open local storage'));req.onblocked=()=>reject(Error('Close other tabs using this workspace.'))}).catch(e=>{dbPromise=null;throw e})}return dbPromise}
export async function loadProject(){const db=await database();return new Promise((resolve,reject)=>{let tx=db.transaction(STORE,'readonly'),r=tx.objectStore(STORE).get(KEY);r.onsuccess=()=>{let d=r.result;if(d&&d.version!==2){reject(Error('Unsupported project version.'));return}resolve(d||emptyProject())};r.onerror=()=>reject(r.error);tx.onabort=()=>reject(tx.error||Error('Read aborted'))})}
export async function changeProject(update){const db=await database();return new Promise((resolve,reject)=>{let tx=db.transaction(STORE,'readwrite'),store=tx.objectStore(STORE),r=store.get(KEY),next,reason;r.onsuccess=()=>{try{let current=r.result||emptyProject();if(current.version!==2)throw Error('Unsupported project version.');next=update(current);if(!next||next.version!==2)throw Error('Invalid project mutation.');store.put(next,KEY)}catch(e){reason=e;tx.abort()}};tx.oncomplete=()=>resolve(next);tx.onabort=()=>reject(reason||tx.error||Error('Transaction aborted'));tx.onerror=()=>{} })}
function val(v){if(!['number','string'].includes(typeof v)||String(v).trim()==='')throw Error('Enter all room dimensions.');let x=Number(v);if(!Number.isFinite(x)||x<0||x>100000)throw Error('Enter a non-negative dimension within range.');return x}
export function roomGeometry(v){let length=val(v.length),width=val(v.width),height=val(v.height),doorLength=val(v.doorLength),openingArea=val(v.openingArea);if(length<=0||width<=0||height<=0)throw Error('Room length, width and height must be positive.');let perimeter=2*(length+width),wallArea=perimeter*height;if(doorLength>perimeter||openingArea>wallArea)throw Error('Opening deductions exceed room dimensions.');return {length,width,height,doorLength,openingArea,floorArea:length*width,perimeter,netTrim:perimeter-doorLength,netWallArea:wallArea-openingArea}}
export function roomValues(slug,room,mode){let g=roomGeometry(room);switch(slug){
case 'linear-feet-calculator':return mode==='room'?{length:g.length+"'",width:g.width+"'",opening:g.doorLength+"'"}:null;
case 'trim-calculator':return {l:g.length,w:g.width,open:g.doorLength};
case 'interior-painting-cost-calculator':return {l:g.length,w:g.width,height:g.height,open:g.openingArea};
case 'square-footage-calculator':case 'laminate-flooring-calculator':case 'hardwood-flooring-calculator':return {l:g.length,w:g.width,open:0};
case 'carpet-installation-cost-calculator':case 'drop-ceiling-calculator':case 'recessed-lighting-calculator':return {l:g.length,w:g.width};
default:return null}}
export function isStale(item,rooms){if(!item.roomId)return false;let r=rooms.find(x=>x.id===item.roomId);return !r||r.revision!==item.roomRevision}
const record=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const idOK=v=>typeof v==='string'&&v.length>0&&v.length<=150;
const textOK=(v,max)=>typeof v==='string'&&v.length<=max;
const scalar=v=>typeof v==='string'||typeof v==='number'&&Number.isFinite(v);
export function validateImport(d){
 if(!record(d)||d.version!==2||!textOK(d.name,100)||!Array.isArray(d.rooms)||!Array.isArray(d.items)||d.rooms.length>100||d.items.length>1000)throw Error('Invalid project file.');
 let ids=new Set;for(const r of d.rooms){
  if(!record(r)||!idOK(r.id)||ids.has(r.id)||!textOK(r.name,100)||!Number.isSafeInteger(r.revision)||r.revision<1)throw Error('Invalid room record.');
  roomGeometry(r);ids.add(r.id);
 }
 let itemIds=new Set;
 for(const i of d.items){
  // Preserve older snapshots without optional structured data and deleted-room links.
  if(!record(i)||!idOK(i.id)||itemIds.has(i.id)||!textOK(i.tool,150)||!textOK(i.title,300)||!Array.isArray(i.rows)||i.rows.length>2000||i.rows.some(r=>!record(r)||!textOK(r.label,500)||!textOK(r.unit,100)||!Number.isFinite(r.value)||r.value<0))throw Error('Invalid calculation snapshot.');
  if(i.roomId!=null&&(!idOK(i.roomId)||!Number.isSafeInteger(i.roomRevision)||i.roomRevision<1))throw Error('Invalid snapshot room reference.');
  if(i.inputs!=null&&(!record(i.inputs)||Object.keys(i.inputs).length>200||Object.values(i.inputs).some(v=>!scalar(v))))throw Error('Invalid snapshot parameters.');
  if(i.materials!=null&&(!Array.isArray(i.materials)||i.materials.length>2000||i.materials.some(m=>!record(m)||typeof m.sku!=='string'||typeof m.spec!=='string'||typeof m.unit!=='string'||![m.quantity,m.unitPrice,m.cost].every(n=>Number.isFinite(n)&&n>=0)||!Number.isFinite(m.quantity*m.unitPrice))))throw Error('Invalid saved material data.');
  if(i.cuts!=null&&!Array.isArray(i.cuts))throw Error('Invalid saved cut data.');
  itemIds.add(i.id);
 }
 if(d.selectedRoom!==null&&!ids.has(d.selectedRoom))throw Error('Invalid selected room.');
 if(d.inventory!==undefined)validateInventory(d.inventory);
 return d;
}
