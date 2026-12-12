import {test} from 'node:test';
import assert from 'node:assert/strict';
import {catalog} from '../src/engine.mjs';
import {referenceCases} from '../src/reference-cases.mjs';
for(const c of referenceCases)test('Worked example: '+c.id,()=>{let t=catalog.find(t=>t.slug===c.slug),v={...Object.fromEntries(t.fields.map(f=>[f.id,f.value])),...c.patch},r=t.run(v);for(const [label,expected] of Object.entries(c.expected)){let value=r.rows.find(q=>q.label===label)?.value;assert.ok(Number.isFinite(value)&&Math.abs(value-expected)<=1e-7*Math.max(1,expected),label+': expected '+expected+', got '+value)}});
