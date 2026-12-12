// Read-only deployment diagnostics for the approved domain and aliases; no credentials or writes.
import {productionOrigin} from '../src/release-seo.mjs';
const origins=[productionOrigin,'https://construction-remodeling.pages.dev','https://www.constructioncalculatoronline.com'];
const paths=['/','/linear-feet-calculator/','/project/','/contact/','/robots.txt','/build-info.json','/sitemap.xml','/definitely-not-a-calculator-qa/'];
const rows=await Promise.all(origins.flatMap(origin=>(origin===productionOrigin?paths:['/','/linear-feet-calculator/?release-audit=1','/build-info.json']).map(async path=>{try{let r=await fetch(origin+path,{redirect:'manual',signal:AbortSignal.timeout(10000)}),body=await r.text();let result={origin,path,status:r.status,robots:r.headers.get('x-robots-tag'),contentType:r.headers.get('content-type'),csp:!!r.headers.get('content-security-policy'),location:r.headers.get('location'),metaNoindex:/<meta name="robots" content="[^"]*noindex/i.test(body),canonical:body.match(/<link rel="canonical" href="([^"]+)"/)?.[1]||null};if(path==='/build-info.json'&&r.ok)try{let j=JSON.parse(body);result.build={revision:j.revision,mode:j.mode,routes:j.routes,tools:j.tools}}catch{}if(path==='/sitemap.xml')result.sitemapEntries=(body.match(/<loc>/g)||[]).length;if(path==='/contact/')result.contactEmailPresent=body.includes('mailto:contact@constructioncalculatoronline.com');return result}catch(e){return {origin,path,error:e.cause?.code||e.name,message:e.message}}})));
console.log('PUBLIC DOMAIN PROBE '+JSON.stringify(rows));if(rows.some(r=>r.error))console.log('Public network reachability incomplete; do not infer deployment status.');else console.log('Public HTTP responses observed; compare build revision, release mode and actual redirects before declaring deployment complete.');

const marker=rows.find(r=>r.origin===productionOrigin&&r.path==='/build-info.json')?.build;
if(marker?.mode==='release'){
 const {auditRelease}=await import('./audit-live-release.mjs');
 const report=await auditRelease(productionOrigin,{expectedRevision:process.env.EXPECTED_PUBLIC_SHA||null});
 console.log('LIVE RELEASE AUDIT '+JSON.stringify({origin:report.origin,checks:report.checks,passed:report.passed,failures:report.failures}));
}else console.log('LIVE RELEASE AUDIT deferred: confirmed domain is not yet serving a release marker. Review production environment and deployment.');
