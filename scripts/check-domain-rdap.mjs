// One-time, read-only .com registry lookup; no registration or pricing guarantee.
import {mkdir,writeFile} from 'node:fs/promises';
const names=process.argv.slice(2);
if(!names.length||names.length>20||names.some(n=>!/^[a-z0-9-]+\.com$/.test(n)))throw Error('Provide 1–20 .com domain names');
let results=[];
for(let domain of names){
 try{
  let r=await fetch('https://rdap.verisign.com/com/v1/domain/'+domain,{redirect:'error',signal:AbortSignal.timeout(12000),headers:{accept:'application/rdap+json, application/json'}});
  let j=await r.json().catch(()=>null);
  let state=r.status===200&&j?.ldhName?.toLowerCase()===domain?'registered':r.status===404&&Number(j?.errorCode)===404?'not_found_in_registry':'unconfirmed';
  results.push({domain,http:r.status,state,events:state==='registered'?(j.events||[]).filter(e=>['registration','expiration'].includes(e.eventAction)):[]});
 }catch(e){results.push({domain,state:'unconfirmed',error:e.message})}
}
await mkdir('public-audit',{recursive:true});await writeFile('public-audit/domain-rdap.json',JSON.stringify({checkedAt:new Date().toISOString(),source:'Verisign .com RDAP',results,note:'Registry not found is not a registrar availability, reservation, price or trademark guarantee.'},null,2));
console.log('DOMAIN RDAP '+JSON.stringify(results));
