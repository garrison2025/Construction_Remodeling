import {test} from 'node:test';
import assert from 'node:assert/strict';
import {procurementSummary} from '../src/planning.mjs';
const line=(patch={})=>({sku:'A',spec:'12 in effective width × 12 ft stock',unit:'panels',unitPrice:12,quantity:4,cost:48,explicitSku:true,...patch});
const snap=(id,materials,patch={})=>({id,materials,...patch});
test('explicit selection aggregates matching SKU only',()=>{let p={rooms:[],items:[snap('a',[line()]),snap('b',[line({quantity:2,cost:24})]),snap('c',[line({sku:'B'})])]};let q=procurementSummary(p,['a','b']);assert.equal(q.lines.length,1);assert.equal(q.lines[0].quantity,6);assert.equal(q.total,72)});
test('different specification or price and generic SKU stay separate',()=>{let p={rooms:[],items:[snap('a',[line()]),snap('b',[line({spec:'8 in × 12 ft'})]),snap('c',[line({unitPrice:15,cost:60})]),snap('d',[line({explicitSku:false})]),snap('e',[line({explicitSku:false})])]};assert.equal(procurementSummary(p,['a','b','c','d','e']).lines.length,5)});
test('stale and invalid imported material records excluded',()=>{let p={rooms:[{id:'r',revision:2}],items:[snap('a',[line()],{roomId:'r',roomRevision:1}),snap('b',[line({cost:1000})]),snap('c',[line()])]};let q=procurementSummary(p,['a','b','c']);assert.equal(q.total,48);assert.equal(q.warnings.length,2);assert.deepEqual(q.excluded,['a'])});
test('unselected snapshots do not enter order',()=>{assert.equal(procurementSummary({rooms:[],items:[snap('a',[line()])]},[]).total,0)});

test('distinct material lines round independently and total equals displayed cents',()=>{let p={rooms:[],items:[snap('a',[line({sku:'X',quantity:1,unitPrice:1.005,cost:1.005})]),snap('b',[line({sku:'Y',quantity:1,unitPrice:1.005,cost:1.005})])]};let q=procurementSummary(p,['a','b']);assert.deepEqual(q.lines.map(x=>x.cost),[1.01,1.01]);assert.equal(q.total,2.02)});
test('matching explicit SKU rounds once after grouping',()=>{let m=line({quantity:1,unitPrice:1.005,cost:1.005});let q=procurementSummary({rooms:[],items:[snap('a',[m]),snap('b',[m])]},['a','b']);assert.equal(q.lines.length,1);assert.equal(q.lines[0].quantity,2);assert.equal(q.total,2.01)});
test('fractional coverage quantities use decimal multiplication for order cost',()=>{let m=line({unit:'yd³',quantity:0.1,unitPrice:10.05,cost:1.005});let q=procurementSummary({rooms:[],items:[snap('a',[m])]},['a']);assert.equal(q.total,1.01)});
