import {readFile,readdir,stat} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {catalog} from '../src/engine.mjs';
const dirs=(await readdir('dist',{withFileTypes:true})).filter(d=>d.isDirectory()&&d.name!=='assets');assert.equal(dirs.length,46);
let paths=['dist/index.html','dist/404.html',...dirs.map(d=>'dist/'+d.name+'/index.html')];
for(let p of paths){let html=await readFile(p,'utf8');assert.ok(html.includes('noindex,nofollow'),p);assert.equal((html.match(/<h1>/g)||[]).length,1,p);for(let m of html.matchAll(/href="(\/[^"#]*)"/g)){let target=m[1];if(target.startsWith('/assets/'))await stat('dist'+target);else await stat('dist'+target+'index.html')}}
for(let t of catalog)await stat('dist/'+t.slug+'/index.html');
assert.ok((await readFile('dist/robots.txt','utf8')).includes('Disallow: /'));assert.ok((await readFile('dist/_headers','utf8')).includes("connect-src 'none'"));
console.log('47 candidate routes and 404: paths, H1, internal links and preview indexing checks passed.');
