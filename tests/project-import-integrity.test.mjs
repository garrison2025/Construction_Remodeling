import {test} from 'node:test';
import assert from 'node:assert/strict';
import {emptyProject,validateImport,roomGeometry} from '../src/project.mjs';
import {procurementSummary} from '../src/planning.mjs';
const room={id:'r',name:'Room',revision:1,length:10,width:8,height:8,doorLength:0,openingArea:0};
const item={id:'i',tool:'insulation-calculator',title:'Insulation',rows:[{label:'Purchase units',unit:'units',value:1}]};
test('room validation rejects coercion of null, bool and arrays',()=>{
 for(const x of [null,false,true,[],[1],{}]){assert.throws(()=>roomGeometry({...room,doorLength:x}));assert.throws(()=>validateImport({...emptyProject(),rooms:[{...room,doorLength:x}]}));}
 assert.equal(roomGeometry({...room,doorLength:'0'}).netTrim,36);
});
test('import rejects invalid snapshot types without rejecting older snapshots',()=>{
 const p={...emptyProject(),rooms:[room],items:[item]};assert.equal(validateImport(p),p);
 for(const patch of [{inputs:[]},{inputs:{length:{}}},{rows:[null]},{roomId:'r',roomRevision:0},{materials:[null]},{materials:[{sku:'x',spec:'x',unit:'pieces',quantity:1e308,unitPrice:2,cost:1}]},{cuts:{}}])assert.throws(()=>validateImport({...p,items:[{...item,...patch}]}));
});
test('large generated result lists and deleted-room snapshots remain importable',()=>{
 const p={...emptyProject(),items:[{...item,roomId:'removed',roomRevision:1,rows:Array.from({length:501},(_,i)=>({label:'Panel '+i,unit:'pieces',value:1}))}]};assert.equal(validateImport(p),p);
});
test('procurement reports numeric overflow instead of Infinity',()=>{
 const material={sku:'X',spec:'Stock',unit:'pieces',quantity:1,unitPrice:1e308,cost:1e308,explicitSku:true};
 const p={...emptyProject(),items:[{...item,id:'a',materials:[material]},{...item,id:'b',materials:[material]}]};
 let result=procurementSummary(p,['a','b']);assert.ok(Number.isFinite(result.total));assert.equal(result.total,1e308);assert.equal(result.lines[0].quantity,1);assert.ok(result.warnings.some(w=>w.includes('numeric range')));
});
