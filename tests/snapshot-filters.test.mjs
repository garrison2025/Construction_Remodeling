import {test} from 'node:test';
import assert from 'node:assert/strict';
import {snapshotState,snapshotMatches} from '../src/planning.mjs';
const item={id:'a',title:'Laminate Flooring Calculator',tool:'laminate-flooring-calculator',roomId:'r',roomRevision:2,materials:[{sku:'ACME-OAK',spec:'Oak planks'}]};
const project={rooms:[{id:'r',name:'Living room',revision:2}],items:[item]};
test('selected state is planning selection, not proof of purchase',()=>{assert.equal(snapshotState(project,item,new Set()),'ready');assert.equal(snapshotState(project,item,new Set(['a'])),'selected');assert.equal(snapshotState(project,{...item,materials:[]},new Set(['a'])),'measurement')});
test('stale room revision takes priority over selected state',()=>{assert.equal(snapshotState(project,{...item,roomRevision:1},new Set(['a'])),'stale');assert.equal(snapshotState(project,{...item,roomId:'missing'},new Set()),'stale')});
test('search matches multiple terms across tool room and SKU',()=>{assert.equal(snapshotMatches(project,item,new Set(),{query:'living oak',room:'r',category:'interior',state:'ready'}),true);assert.equal(snapshotMatches(project,item,new Set(),{query:'living concrete'}),false);assert.equal(snapshotMatches(project,item,new Set(),{room:'@unlinked'}),false)});
test('filters distinguish independent and deleted room snapshots',()=>{assert.equal(snapshotMatches(project,{...item,roomId:null},new Set(),{room:'@unlinked'}),true);assert.equal(snapshotMatches(project,{...item,roomId:'gone'},new Set(),{room:'@deleted',state:'stale'}),true)});
