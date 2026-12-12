// Read-only post-domain launch audit. No changes to DNS, indexing or runtime.
import {pageSEO} from '../src/seo.mjs';
import {releaseConfig,indexable} from '../src/release-seo.mjs';
import {pathToFileURL} from 'node:url';

export async function auditRelease(origin,{request=fetch,expectedRevision=null,previewOrigin='https://construction-remodeling.pages.dev'}={}){
 const cfg=releaseConfig({SITE_INDEXING:'enabled',SITE_CANONICAL_ORIGIN:origin,CF_PAGES_BRANCH:'main'});
 origin=cfg.origin;
 const rows=[];
 const expect=(name,ok,detail='')=>rows.push({name,ok:!!ok,detail});
 async function get(url){const r=await request(url,{redirect:'manual',signal:AbortSignal.timeout(15000),cache:'no-store'});return {status:r.status,headers:r.headers,text:await r.text()};}
 const noindex=r=>/noindex/i.test(r.headers.get('x-robots-tag')||'')||/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(r.text);
 const canonical=r=>[...r.text.matchAll(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/gi)].map(m=>m[1]);
 async function inspect(name,url,fn){try{fn(await get(url))}catch(e){expect(name,false,e.message)}}
 const paths=Object.keys(pageSEO);
 const allowed=paths.filter(p=>indexable(cfg,p));
 for(const path of paths){
  await inspect(path,origin+path,r=>{
   const yes=indexable(cfg,path),c=canonical(r);
   expect(path+' HTTP',r.status===200,r.status);
   expect(path+' index policy',noindex(r)===!yes);
   expect(path+' canonical',yes?c.length===1&&c[0]===origin+path:c.length===0,c.join(', '));
   expect(path+' security headers',!!r.headers.get('content-security-policy')&&r.headers.get('x-content-type-options')==='nosniff');
  });
 }
 await inspect('sitemap',origin+'/sitemap.xml',r=>{
  const actual=[...r.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
  const expected=allowed.map(p=>origin+p);
  expect('sitemap HTTP and type',r.status===200&&/xml/i.test(r.headers.get('content-type')||''));
  expect('sitemap exact URL set',actual.length===expected.length&&new Set(actual).size===actual.length&&expected.every(x=>actual.includes(x)),actual.length);
 });
 await inspect('robots',origin+'/robots.txt',r=>{
  expect('robots HTTP',r.status===200);
  expect('robots sitemap declaration',r.text.split(/\r?\n/).includes('Sitemap: '+origin+'/sitemap.xml'));
  expect('robots does not block public paths',!/^Disallow:\s*\S+/im.test(r.text));
 });
 await inspect('404',origin+'/__release_audit_missing_page__/',r=>expect('real noindex 404',r.status===404&&noindex(r),r.status));
 await inspect('build marker',origin+'/build-info.json',r=>{
  const j=JSON.parse(r.text);
  expect('build marker HTTP and scope',r.status===200&&j.mode==='release'&&j.routes===paths.length&&j.tools===33&&j.visualReferences===80,JSON.stringify(j));
  if(expectedRevision)expect('deployed revision',j.revision===expectedRevision,j.revision);
 });
 const h=new URL(origin).hostname,alternate='https://'+(h.startsWith('www.')?h.slice(4):'www.'+h);
 for(const alias of [previewOrigin,alternate]){
  for(const path of ['/','/linear-feet-calculator/?release-audit=1']){
   await inspect(alias+path,alias+path,r=>{
    let location=r.headers.get('location'),target=null;
    try{if(location)target=new URL(location,alias).href}catch{}
    expect(alias+path+' permanent redirect',[301,308].includes(r.status)&&target===origin+path,{status:r.status,target});
   });
  }
 }
 return {origin,expectedRevision,checks:rows.length,passed:rows.filter(r=>r.ok).length,failures:rows.filter(r=>!r.ok),rows};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const origin=process.argv[2];
 if(!origin)throw Error('Usage: node scripts/audit-live-release.mjs https://confirmed-domain.com [expected-main-sha]');
 const report=await auditRelease(origin,{expectedRevision:process.argv[3]||null});
 console.log(JSON.stringify(report,null,2));
 if(report.failures.length)process.exitCode=1;
}
