import {visibleFields} from '../src/field-state.mjs';
import {readFile,readdir,stat} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {catalog} from '../src/engine.mjs';
import {pageSEO} from '../src/seo.mjs';
import {guides} from '../src/guides.mjs';
import {methodReferences} from '../src/intent-content.mjs';
import {diagramFor} from '../src/diagrams.mjs';
import {referenceCases} from '../src/reference-cases.mjs';
import {referenceDrawing} from '../src/reference-drawings.mjs';
const dirs=(await readdir('dist',{withFileTypes:true})).filter(d=>d.isDirectory()&&d.name!=='assets');assert.equal(dirs.length,46);
let paths=['dist/index.html','dist/404.html',...dirs.map(d=>'dist/'+d.name+'/index.html')];
for(let p of paths){let html=await readFile(p,'utf8');assert.ok(html.includes('noindex,nofollow'),p);assert.equal((html.match(/<h1>/g)||[]).length,1,p);for(let m of html.matchAll(/href="(\/[^"#]*)"/g)){let target=m[1];if(target.startsWith('/assets/'))await stat('dist'+target);else await stat('dist'+target+'index.html')}}
for(let t of catalog)await stat('dist/'+t.slug+'/index.html');
assert.ok((await readFile('dist/robots.txt','utf8')).includes('Allow: /'));assert.ok((await readFile('dist/_headers','utf8')).includes("connect-src 'none'"));assert.ok((await readFile('dist/_headers','utf8')).includes('X-Robots-Tag: noindex, nofollow'));await assert.rejects(stat('dist/sitemap.xml'));
assert.equal(Object.keys(pageSEO).length,47);assert.equal(Object.values(pageSEO).reduce((sum,p)=>sum+p.candidateCount,0),639);assert.equal(new Set(Object.values(pageSEO).map(p=>p.title)).size,47);assert.equal(Object.values(pageSEO).filter(p=>p.indexPolicy==='NOINDEX').length,1);assert.ok(Object.values(pageSEO).every(p=>p.title.length<=60),'SEO title length guideline');
for(let [route,meta] of Object.entries(pageSEO)){let html=await readFile('dist'+route+'index.html','utf8');assert.ok(html.includes('<meta property="og:title"'),route);assert.ok(html.includes('<meta name="description"'),route);assert.ok(!html.includes('rel="canonical"'),route);assert.ok(html.includes('noindex,nofollow'),route)}
console.log('47 SEO records, 639 research-candidate count, unique titles, descriptions, social metadata and noindex verified. No canonical domain or sitemap selected.');
console.log('47 candidate routes and 404: paths, H1, internal links and preview indexing checks passed.');

assert.equal(Object.keys(guides).length,33);let svgFiles=[];for(let t of catalog){let html=await readFile('dist/'+t.slug+'/index.html','utf8'),p='dist/assets/'+t.slug+'.svg',svg=await readFile(p,'utf8');assert.ok(html.includes('class="tool-guide"'),t.slug);assert.ok(html.includes('/assets/'+t.slug+'.svg'));assert.equal(svg,diagramFor(t).svg);assert.ok(svg.includes('<title>')&&svg.includes('<desc>'));assert.ok(!/<script|onload=|foreignObject/i.test(svg));svgFiles.push(svg)}assert.equal(new Set(svgFiles).size,33);let library=await readFile('dist/diagrams/index.html','utf8');assert.equal((library.match(/<figure>/g)||[]).length,80);console.log('33 dedicated guides, 33 original SVG files and diagram library links verified.');

assert.equal(referenceCases.length,47);for(let c of referenceCases){let t=catalog.find(t=>t.slug===c.slug),p='dist/assets/'+c.slug+'--'+c.id+'.svg',svg=await readFile(p,'utf8');assert.equal(svg,referenceDrawing(t,c).svg);assert.ok(!/<script|onload=|foreignObject/i.test(svg));assert.ok((await readFile('dist/'+c.slug+'/index.html','utf8')).includes('/assets/'+c.slug+'--'+c.id+'.svg'));svgFiles.push(svg)}assert.equal(new Set(svgFiles).size,80);console.log('80 visual references: 33 base schematics and 47 worked-case illustrations.');

for(let [slug,count] of [['linear-feet-calculator',1],['home-addition-cost-calculator',1],['carpet-installation-cost-calculator',3]]){let html=await readFile('dist/'+slug+'/index.html','utf8');assert.ok(html.includes('class="reading method-references"'));assert.equal((html.match(/<section class="reading method-references">[\s\S]*?<\/section>/)?.[0].match(/href="https:\/\//g)||[]).length,count)}console.log('Five scoped measurement and planning references verified.');

for(const t of catalog){let html=await readFile('dist/'+t.slug+'/index.html','utf8');assert.ok(html.includes('class="reading intent-guide"'),t.slug)}console.log('All 33 calculator pages contain intent-specific content.');

for(let p of ['about','contact','methodology','terms','privacy','diagrams','measurement','cost-estimators','interior','exterior','insulation','landscaping']){let html=await readFile('dist/'+p+'/index.html','utf8');assert.ok(!html.includes('src="/assets/app.mjs"'),p);assert.ok(html.includes('href="/assets/favicon.svg"'),p)}console.log('12 static pages do not load calculator JavaScript.');

for(let t of catalog){let html=await readFile('dist/'+t.slug+'/index.html','utf8');let expected=visibleFields(t,Object.fromEntries(t.fields.map(f=>[f.id,f.value])));let actual=[...html.matchAll(/<label class="field" data-field="([^"]+)"( hidden)?>/g)].filter(m=>!m[2]).map(m=>m[1]);assert.deepEqual(actual,expected,t.slug);assert.ok(html.includes('class="result-main"'),t.slug)}console.log('Static initial form visibility and default results verified for all 33 tools.');

for(let t of catalog){let html=await readFile('dist/'+t.slug+'/index.html','utf8');assert.ok(html.includes('class="parameter-group"'),t.slug)}console.log('Task-first parameter groups verified for all 33 calculators.');

let soffitHTML=await readFile('dist/soffit-fascia-calculator/index.html','utf8');assert.equal((soffitHTML.match(/class="cut-row"/g)||[]).length,8);console.log('Default soffit stock diagrams available before JavaScript.');

for(const [slug,refs] of Object.entries(methodReferences)){const urls=refs.map(([,url])=>url);assert.equal(new Set(urls).size,urls.length,slug+' duplicate source URL');const html=await readFile('dist/'+slug+'/index.html','utf8');const section=html.match(/<section class="reading method-references">[\s\S]*?<\/section>/)?.[0];assert.ok(section,slug+' source section missing');assert.equal((section.match(/href="https:\/\//g)||[]).length,refs.length,slug+' rendered reference count');}console.log('All tool-level reference URLs unique and rendered.');
