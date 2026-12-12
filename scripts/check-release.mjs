import {execFileSync} from 'node:child_process';
import {readFile,stat} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {pageSEO} from '../src/seo.mjs';
import {releaseConfig} from '../src/release-seo.mjs';
const origin='https://constructioncalculatoronline.com';
const env={...process.env,SITE_INDEXING:'enabled',SITE_CANONICAL_ORIGIN:origin,CF_PAGES_BRANCH:'main'};
assert.throws(()=>releaseConfig({...env,SITE_CANONICAL_ORIGIN:'https://construction-remodeling.pages.dev'}));
assert.throws(()=>releaseConfig({...env,SITE_CANONICAL_ORIGIN:'http://example.com'}));
assert.equal(releaseConfig({...env,CF_PAGES_BRANCH:'preview'}).enabled,false);
assert.equal(releaseConfig({}).enabled,false);
assert.deepEqual(releaseConfig({CF_PAGES:'1',CF_PAGES_BRANCH:'main'}),{enabled:true,origin:'https://constructioncalculatoronline.com'});
assert.equal(releaseConfig({CF_PAGES:'1',CF_PAGES_BRANCH:'main',SITE_INDEXING:'disabled'}).enabled,false);
assert.equal(releaseConfig({CF_PAGES:'1',CF_PAGES_BRANCH:'staging',SITE_INDEXING:'enabled',SITE_CANONICAL_ORIGIN:'https://constructioncalculatoronline.com'}).enabled,false);
assert.equal(releaseConfig({CF_PAGES:'1'}).enabled,false);
try{
 execFileSync(process.execPath,['scripts/build.mjs'],{env,stdio:'inherit'});
 let count=0,xml=await readFile('dist/sitemap.xml','utf8'),headers=await readFile('dist/_headers','utf8'),robots=await readFile('dist/robots.txt','utf8');
 assert.equal((xml.match(/<loc>/g)||[]).length,46);assert.ok(robots.includes('Sitemap: '+origin+'/sitemap.xml'));assert.ok(!/^\/\*\n  X-Robots-Tag: noindex/m.test(headers));assert.ok(headers.includes('https://:project.pages.dev/*\n  X-Robots-Tag: noindex'));assert.ok(headers.includes('https://:version.:project.pages.dev/*\n  X-Robots-Tag: noindex'));
 for(let [path,meta] of Object.entries(pageSEO)){let html=await readFile('dist'+path+'index.html','utf8'),yes=meta.indexPolicy==='CONDITIONAL_INDEX';
 assert.ok(!/Development preview ·|PREVIEW · V2|DEVELOPMENT PREVIEW|ENGINEERING PREVIEW|This preview does not certify/.test(html),path+' release chrome');assert.ok(html.includes('LOCAL / FREE'),path);assert.equal(html.includes('content="index,follow"'),yes,path);assert.equal(xml.includes('<loc>'+origin+path+'</loc>'),yes,path);assert.equal(html.includes('rel="canonical" href="'+origin+path+'"'),yes,path);
 if(yes){let m=html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);assert.ok(m,path);let json=JSON.parse(m[1]);assert.equal(json['@context'],'https://schema.org');assert.ok(json['@graph'].some(x=>x['@type']==='WebPage'&&x.url===origin+path));count++}else assert.ok(headers.includes(path+'\n  X-Robots-Tag: noindex'));
 }
 assert.equal(count,46);
 assert.ok(headers.includes("script-src 'self' https://static.cloudflareinsights.com"));
 assert.ok(headers.includes("connect-src 'self' https://cloudflareinsights.com"));
 assert.ok(!headers.includes("'unsafe-inline'")&&!headers.includes("'unsafe-eval'"));
 const privacy=await readFile('dist/privacy/index.html','utf8');assert.ok(privacy.includes('Cloudflare Web Analytics'));
 const home=await readFile('dist/index.html','utf8'),contact=await readFile('dist/contact/index.html','utf8');
 assert.ok(home.includes('Construction Calculator Online – 33 Free Building Tools'));
 assert.ok(home.includes('<h1>Free Online<br>Construction <em>Calculators</em></h1>'));
 assert.ok(contact.includes('href="mailto:contact@constructioncalculatoronline.com"'));
 assert.ok(!headers.includes('/diagrams/\n  X-Robots-Tag: noindex'));const missing=await readFile('dist/404.html','utf8');assert.ok(missing.includes('noindex,nofollow'));assert.ok(missing.includes('LOCAL / FREE'));assert.ok(!/Development preview ·|DEVELOPMENT PREVIEW|PREVIEW · V2/.test(missing));console.log('Release simulation verified: 46 canonicals, sitemap URLs and valid JSON-LD; project and 404 remain noindex.');
}finally{execFileSync(process.execPath,['scripts/build.mjs'],{env:{...process.env,SITE_INDEXING:'disabled',SITE_CANONICAL_ORIGIN:''},stdio:'inherit'})}
const preview=await readFile('dist/index.html','utf8');assert.ok(preview.includes('DEVELOPMENT PREVIEW'));assert.ok(preview.includes('noindex,nofollow'));await assert.rejects(stat('dist/sitemap.xml'));const previewHeaders=await readFile('dist/_headers','utf8');assert.ok(previewHeaders.includes("connect-src 'none'"));assert.ok(!previewHeaders.includes('cloudflareinsights.com'));console.log('Preview restored; no sitemap or canonical domain deployed.');
