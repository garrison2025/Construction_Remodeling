import {test} from 'node:test';
import assert from 'node:assert/strict';
import {pageSEO} from '../src/seo.mjs';
import {auditRelease} from '../scripts/audit-live-release.mjs';
const origin='https://example.com',revision='test-revision';
const paths=Object.keys(pageSEO).filter(p=>pageSEO[p].indexPolicy==='CONDITIONAL_INDEX');
function mock(change={}){
 return async(url)=>{
  const u=new URL(url),p=u.pathname;
  if(u.origin!==origin)return new Response(null,{status:change.badRedirect?302:301,headers:{location:origin+p+(change.dropQuery?'':u.search)}});
  if(p==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
  if(p==='/sitemap.xml')return new Response('<urlset>'+paths.filter(x=>!change.missingUrl||x!=='/').map(x=>'<url><loc>'+origin+x+'</loc></url>').join('')+'</urlset>',{headers:{'content-type':'application/xml'}});
  if(p==='/build-info.json')return Response.json({revision:change.oldRevision?'old':revision,mode:change.preview?'preview':'release',routes:47,tools:33,visualReferences:80});
  const yes=paths.includes(p),exists=Object.hasOwn(pageSEO,p),blocked=!yes||change.blockPublic;
  return new Response((yes?'<link rel="canonical" href="'+origin+p+'">':'')+'<meta name="robots" content="'+(blocked?'noindex,nofollow':'index,follow')+'">',{status:exists?200:404,headers:{'content-security-policy':"default-src 'self'",'x-content-type-options':'nosniff'}});
 };
}
test('release audit accepts exact public contract and private noindex',async()=>{
 const r=await auditRelease(origin,{request:mock(),expectedRevision:revision});
 assert.equal(r.failures.length,0,JSON.stringify(r.failures));assert.equal(r.passed,r.checks);
});
test('release audit detects blocked indexing, missing sitemap entry, old revision and bad redirects',async()=>{
 const r=await auditRelease(origin,{request:mock({blockPublic:true,missingUrl:true,oldRevision:true,badRedirect:true,dropQuery:true,preview:true}),expectedRevision:revision});
 for(const key of ['/ index policy','sitemap exact URL set','deployed revision','build marker HTTP and scope'])assert.ok(r.failures.some(x=>x.name===key),key);
 assert.equal(r.failures.filter(x=>x.name.endsWith('permanent redirect')).length,4);
});
test('release audit rejects preview origin as canonical',async()=>{
 await assert.rejects(auditRelease('https://construction-remodeling.pages.dev',{request:mock()}));
});
