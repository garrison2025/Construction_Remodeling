import {readFile,readdir} from 'node:fs/promises';
import {join} from 'node:path';
import {gzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {catalog} from '../src/engine.mjs';
const root='dist',assets=['engine.mjs','purchase-precision.mjs','app.mjs','project.mjs','planning.mjs','inventory.mjs','field-state.mjs','style.css'];
let common=0,commonGzip=0;for(let a of assets){let b=await readFile(join(root,'assets',a));common+=b.length;commonGzip+=gzipSync(b).length}
assert.ok(commonGzip<=100*1024,'Shared JS/CSS compressed budget exceeded');
let rows=[];for(let slug of ['',...catalog.map(t=>t.slug)]){let b=await readFile(join(root,slug,'index.html'));let gz=gzipSync(b).length;assert.ok(gz<=30*1024,'HTML compressed budget exceeded: '+slug);rows.push({route:'/'+(slug?slug+'/':''),raw:b.length,gzip:gz,initialUpperBoundGzip:gz+commonGzip});}
let svgs=(await readdir(join(root,'assets'))).filter(x=>x.endsWith('.svg'));assert.equal(svgs.length,81);
let info=JSON.parse(await readFile(join(root,'build-info.json'),'utf8'));assert.equal(info.mode,'preview');assert.equal(info.tools,33);assert.equal(info.routes,47);
console.log('STATIC PERFORMANCE BUDGET '+JSON.stringify({sharedBytes:common,sharedGzipBytes:commonGzip,maxPageGzipBytes:Math.max(...rows.map(x=>x.gzip)),maxInitialUpperBoundGzipBytes:Math.max(...rows.map(x=>x.initialUpperBoundGzip)),svgFiles:svgs.length}));console.log('Static budget checks passed; this is a compression estimate, not measured CDN traffic or Core Web Vitals.');
