// Bounded, read-only deployment observation. No provider credentials or runtime changes.
import {productionOrigin} from '../src/release-seo.mjs';
import {auditRelease} from './audit-live-release.mjs';
import {mkdir,writeFile} from 'node:fs/promises';
import {setTimeout as delay} from 'node:timers/promises';
const expected=process.env.EXPECTED_PUBLIC_SHA||null;
const attempts=process.env.GITHUB_EVENT_NAME==='push'?6:1;
let observations=[],marker=null;
for(let attempt=1;attempt<=attempts;attempt++){
 try{
  const response=await fetch(productionOrigin+'/build-info.json',{cache:'no-store',redirect:'manual',signal:AbortSignal.timeout(10000)});
  if(!response.ok)throw Error('HTTP '+response.status);
  marker=await response.json();
  observations.push({attempt,status:response.status,revision:marker.revision,mode:marker.mode,matched:marker.mode==='release'&&(!expected||marker.revision===expected)});
  if(observations.at(-1).matched)break;
 }catch(e){observations.push({attempt,error:e.message});}
 if(attempt<attempts)await delay(15000);
}
const matched=observations.at(-1)?.matched===true;
let audit=null,social=null;
if(marker?.mode==='release'){
 audit=await auditRelease(productionOrigin,{expectedRevision:expected});
 try{
  const [image,home]=await Promise.all(['/assets/social-card.png','/'].map(path=>fetch(productionOrigin+path,{redirect:'manual',cache:'no-store',signal:AbortSignal.timeout(15000)})));
  const data=Buffer.from(await image.arrayBuffer()),html=await home.text();
  const png=data.length>=24&&data.subarray(0,8).toString('hex')==='89504e470d0a1a0a';
  social={status:image.status,type:image.headers.get('content-type'),bytes:data.length,width:png?data.readUInt32BE(16):null,height:png?data.readUInt32BE(20):null,homeMetadata:home.ok&&html.includes('property="og:image" content="'+productionOrigin+'/assets/social-card.png"')&&html.includes('name="twitter:card" content="summary_large_image"')};
  social.ok=image.ok&&png&&social.type?.includes('image/png')&&social.width===1200&&social.height===630&&data.length<102400&&social.homeMetadata;
 }catch(e){social={ok:false,error:e.message};}
}
const report={observedAt:new Date().toISOString(),expected,matched,observations,marker,audit,social};
await mkdir('production-observation',{recursive:true});
await writeFile('production-observation/report.json',JSON.stringify(report,null,2)+'\n');
console.log('PRODUCTION OBSERVATION '+JSON.stringify({...report,audit:audit?{checks:audit.checks,passed:audit.passed,failures:audit.failures}:null}));
const aliases=audit?.failures.filter(r=>r.name.startsWith('https://'))??[];
const other=audit?.failures.filter(r=>!r.name.startsWith('https://'))??[];
const summary='### Production observation\n\n'+
 '- Expected revision: '+(expected||'not specified')+'\n'+
 '- Observed revision: '+(marker?.revision||'unavailable')+'\n'+
 '- Expected release observed: '+(matched?'yes':'no / unconfirmed')+'\n'+
 '- HTTP audit: '+(audit?audit.passed+'/'+audit.checks:'not run')+'\n'+
 '- Alias failures: '+aliases.length+'\n'+
 '- Other failures: '+other.length+'\n'+
 '- Social image and metadata: '+(social?.ok?'passed':social?'failed':'not checked')+'\n';
if(process.env.GITHUB_STEP_SUMMARY){const {appendFile}=await import('node:fs/promises');await appendFile(process.env.GITHUB_STEP_SUMMARY,summary);}
if(!matched||!audit||other.length||!social?.ok)console.log('::warning::Production observation incomplete or non-alias issue detected; inspect report. No deployment is triggered by this observation.');
