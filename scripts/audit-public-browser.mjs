import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {pageSEO} from '../src/seo.mjs';
import {catalog} from '../src/engine.mjs';
import {productionOrigin} from '../src/release-seo.mjs';
const previewOrigin='https://construction-remodeling.pages.dev';
const expected=process.env.EXPECTED_PUBLIC_SHA||null;
let origin=productionOrigin,build=null,buildError=null,originProbes=[];
for(const candidate of [productionOrigin,previewOrigin]){
 try{let r=await fetch(candidate+'/build-info.json',{signal:AbortSignal.timeout(10000),redirect:'manual',cache:'no-store'});if(r.ok){const marker=await r.json();if(marker.mode==='release'||marker.mode==='preview'){origin=candidate;build=marker;originProbes.push({origin:candidate,mode:marker.mode,revision:marker.revision});break;}throw Error('Unexpected build marker');}throw Error('HTTP '+r.status);}catch(e){originProbes.push({origin:candidate,error:e.message});}
}
if(!build)buildError=originProbes.map(p=>p.origin+': '+p.error).join('; ');
const paths=Object.keys(pageSEO),tools=new Set(catalog.map(t=>'/'+t.slug+'/'));
const results=[],failures=[];
const soffitPath='/soffit-fascia-calculator/';
const visualPaths=new Set(['/', '/linear-feet-calculator/', '/project/', soffitPath]);
let browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
await mkdir('public-audit',{recursive:true});
async function inspect(path,width){
 const context=await browser.newContext({viewport:{width,height:900},deviceScaleFactor:1});
 const page=await context.newPage();let errors=[],external=[],failed=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error'&&/Content Security Policy|Refused to/i.test(m.text()))errors.push(m.text())});
 const allowedAnalytics=[];
 page.on('request',q=>{if(q.url().startsWith(origin+'/')||q.url().startsWith('data:'))return;let u=new URL(q.url());const release=build?.mode==='release'&&origin===productionOrigin;const allowed=release&&((u.origin==='https://static.cloudflareinsights.com'&&/^\/beacon\.min\.js(?:\/[^/]+)?$/.test(u.pathname)&&q.resourceType()==='script')||(u.origin==='https://cloudflareinsights.com'&&u.pathname==='/cdn-cgi/rum'));if(allowed)allowedAnalytics.push(q.url());else external.push(q.url())});
 page.on('requestfailed',q=>failed.push({url:q.url(),error:q.failure()?.errorText}));
 let r={path,width};
 try{
  await page.addInitScript(()=>{window.__auditPerf={lcp:null,cls:0};try{new PerformanceObserver(list=>{for(let e of list.getEntries())window.__auditPerf.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(list=>{for(let e of list.getEntries())if(!e.hadRecentInput)window.__auditPerf.cls+=e.value}).observe({type:'layout-shift',buffered:true})}catch{}});
  let res=await page.goto(origin+path,{waitUntil:'load',timeout:20000});r.status=res.status();r.finalUrl=page.url();r.headers={robots:res.headers()['x-robots-tag']||null,csp:!!res.headers()['content-security-policy'],nosniff:res.headers()['x-content-type-options']||null};
  if(tools.has(path))await page.locator('.result-main').waitFor({timeout:5000});
  await page.waitForTimeout(250);
  Object.assign(r,await page.evaluate(()=>{let n=performance.getEntriesByType('navigation')[0],resources=performance.getEntriesByType('resource');return {title:document.title,h1:document.querySelectorAll('h1').length,lang:document.documentElement.lang,overflow:document.documentElement.scrollWidth>innerWidth+1,metaRobots:document.querySelector('meta[name=robots]')?.content||null,calculatorErrors:document.querySelectorAll('#results .error').length,ttfbMs:Math.round(n.responseStart),loadMs:Math.round(n.loadEventEnd),lcpMs:window.__auditPerf.lcp===null?null:Math.round(window.__auditPerf.lcp),observedCls:window.__auditPerf.cls,transferredBytes:n.transferSize+resources.reduce((s,e)=>s+e.transferSize,0),resources:resources.length}}));
  if(visualPaths.has(path))await page.screenshot({path:'public-audit/'+(path==='/'?'home':path.split('/')[1])+'-'+width+'.png'});
 }catch(e){r.error=e.message}
 r.pageErrors=errors;r.allowedAnalyticsRequests=allowedAnalytics;r.externalRequests=external;r.failedRequests=failed;
 const shouldIndex=build?.mode==='release'&&origin===productionOrigin&&pageSEO[path]?.indexPolicy==='CONDITIONAL_INDEX';
 const assertions={navigation:!r.error,http:r.status===200,finalUrl:r.finalUrl===origin+path,oneH1:r.h1===1,english:r.lang==='en',noOverflow:!r.overflow,noCalculatorErrors:!r.calculatorErrors,csp:!!r.headers?.csp,nosniff:r.headers?.nosniff==='nosniff',robots:shouldIndex?!/noindex/i.test(r.headers?.robots||'')&&/^index,follow$/i.test(r.metaRobots||''):/noindex/i.test(r.headers?.robots||'')&&/noindex/i.test(r.metaRobots||''),noPageErrors:!errors.length,noExternalRequests:!external.length,noFailedRequests:!failed.length};
 r.failedAssertions=Object.keys(assertions).filter(key=>!assertions[key]);r.ok=r.failedAssertions.length===0;
 if(!r.ok)failures.push({path,width,error:r.error||'Inspect route assertions',failedAssertions:r.failedAssertions,status:r.status,finalUrl:r.finalUrl,headers:r.headers,metaRobots:r.metaRobots,pageErrors:errors.slice(0,3),externalRequests:external.slice(0,3),failedRequests:failed.slice(0,3)});
 results.push(r);await context.close();
}
try{
 // Two workers bound concurrent traffic; fresh contexts prevent cached transfers from contaminating measurements.
 const jobs=[...paths.map(path=>[path,390]),...['/','/linear-feet-calculator/','/home-addition-cost-calculator/','/carpet-installation-cost-calculator/','/concrete-slab-calculator/','/project/',soffitPath].map(path=>[path,1440])];
 let cursor=0;await Promise.all(Array.from({length:2},async()=>{while(cursor<jobs.length){let [path,width]=jobs[cursor++];await inspect(path,width)}}));
}finally{await browser.close()}
const measured=results.filter(r=>Number.isFinite(r.observedCls));
const soffit=results.filter(r=>r.path===soffitPath).map(({path,width,status,ok,observedCls,lcpMs,error})=>({path,width,status,ok,observedCls,lcpMs,error}));
const layout={measured:measured.length,atMostPointOne:measured.filter(r=>r.observedCls<=.1).length,abovePointOne:measured.filter(r=>r.observedCls>.1).length,abovePointTwoFive:measured.filter(r=>r.observedCls>.25).length,worst:[...measured].sort((a,b)=>b.observedCls-a.observedCls).slice(0,12).map(({path,width,observedCls})=>({path,width,observedCls}))};
let report={origin,originProbes,expectedRevision:expected,build,buildError,revisionMatches:!!(expected&&build?.revision===expected),checks:results.length,passed:results.filter(r=>r.ok).length,failures,layout,soffit,results,measurement:'Fresh Chromium contexts on GitHub runner; load + 250ms observation, unthrottled, not Lighthouse or field CWV.'};
await writeFile('public-audit/report.json',JSON.stringify(report,null,2)+'\n');
console.log('PUBLIC BROWSER SUMMARY '+JSON.stringify({origin,originProbes,build,buildError,expected,revisionMatches:report.revisionMatches,checks:report.checks,passed:report.passed,analyticsRequests:results.reduce((n,r)=>n+r.allowedAnalyticsRequests.length,0),failureCount:failures.length,failureTypes:Object.fromEntries([...new Set(failures.flatMap(f=>f.failedAssertions))].map(k=>[k,failures.filter(f=>f.failedAssertions.includes(k)).length])),failures:failures.slice(0,8),layout,soffit,selected:results.filter(r=>['/','/linear-feet-calculator/','/home-addition-cost-calculator/','/carpet-installation-cost-calculator/','/concrete-slab-calculator/','/project/'].includes(r.path)).map(({path,width,ttfbMs,loadMs,lcpMs,observedCls,transferredBytes})=>({path,width,ttfbMs,loadMs,lcpMs,observedCls,transferredBytes}))}));
