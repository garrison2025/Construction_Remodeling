import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cutListMarkup} from '../src/field-state.mjs';
test('cut diagrams escape SKU and preserve stock labels and lengths',()=>{let s=cutListMarkup([{sku:'<img src=x onerror=alert(1)>',length:96,left:1.75,cuts:[60,34],kerf:.125,existing:true}]);assert.ok(!s.includes('<img'));assert.ok(s.includes('&lt;img'));assert.ok(s.includes('remaining 1.75 in'));assert.ok(s.includes('60 in'));assert.ok(s.includes('34 in'));assert.equal((s.match(/class="cut-row"/g)||[]).length,1)});
