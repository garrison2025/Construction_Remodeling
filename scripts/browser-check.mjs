import { chromium } from 'playwright';
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import assert from 'node:assert/strict';
import {catalog} from '../src/engine.mjs';
const root=resolve('dist');
const headers=Object.fromEntries((await readFile('dist/_headers','utf8')).split('\n').filter(x=>/^\s+[^:]+:/.test(x)).map(x=>{let i=x.indexOf(':');return [x.slice(0,i).trim(),x.slice(i+1).trim()]}));
const types={'.html':'text/html; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.txt':'text/plain; charset=utf-8','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{try{let pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);let p=resolve(root,'.'+pathname);if(p!==root&&!p.startsWith(root+sep))throw Error('invalid path');if((await stat(p)).isDirectory())p=resolve(p,'index.html');res.writeHead(200,{...headers,'Content-Type':types[extname(p)]||'application/octet-stream'});res.end(await readFile(p))}catch{res.writeHead(404,{'Content-Type':'text/plain'});res.end('Not found')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
let b,ctx,pass=0,errors=[];
async function until(check){for(let i=0;i<100;i++){if(await check())return;await new Promise(r=>setTimeout(r,100))}throw Error('Timed out waiting for browser state');}
try{
 b=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});ctx=await b.newContext({viewport:{width:1440,height:900},acceptDownloads:true});
 let page=await ctx.newPage();
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&/Content Security Policy|Refused to/i.test(m.text()))errors.push(m.text())});
 for(const width of [390,1440]){await page.setViewportSize({width,height:900});for(const t of catalog){let r=await page.goto(origin+'/'+t.slug+'/');assert.equal(r.status(),200);assert.match(r.headers()['x-robots-tag'],/noindex/);await page.locator('.result-main').waitFor();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),t.slug+' '+width+' overflow');assert.equal(await page.locator('#results .error').count(),0);pass++;}}
 await page.goto(origin+'/diagrams/');assert.equal(await page.locator('.diagram-library img').count(),33);for(let img of await page.locator('.diagram-library img').all()){await img.scrollIntoViewIfNeeded();await img.evaluate(async node=>{try{await node.decode()}catch(e){throw Error('SVG decode failed: '+node.src+' — '+e.message)}if(!node.naturalWidth)throw Error('Invalid SVG image '+node.src)});pass++;}assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));pass++;
 await page.goto(origin+'/project/');await until(async()=>await page.locator('#room-form [name=length]').inputValue()==='16');
 await page.locator('#room-form [name=name]').fill('Persistence test room');await page.locator('#room-save').click();await until(async()=> (await page.locator("#rooms").textContent()).includes("Persistence test room"));pass++;
 await page.goto(origin+'/laminate-flooring-calculator/');await page.locator('#apply-room').click();await until(async()=> (await page.locator("#notice").textContent()).includes("Applied dimensions"));await page.locator('[name=sku]').fill('CI-TEST');await page.locator('[name=cover]').fill('20');await page.locator('[name=waste]').fill('0');await page.locator('#save-result').click();await until(async()=> (await page.locator("#notice").textContent()).includes("Saved locally"));pass++;
 await page.goto(origin+'/project/');await until(async()=> (await page.locator("#project-items").textContent()).includes("Laminate Flooring"));assert.match(await page.locator('#project-items').innerText(),/Purchase units: 10/);await page.reload();await until(async()=> (await page.locator("#project-items").textContent()).includes("Laminate Flooring"));assert.match(await page.locator('#rooms').innerText(),/Persistence test room/);pass++;
 await page.locator('#project-items input[type=checkbox]').check();assert.match(await page.locator('#procurement-total').innerText(),/\$400\.00/);pass++;
 await page.locator('#room-form [name=length]').fill('18');await page.locator('#room-save').click();await until(async()=> (await page.locator("#project-items").textContent()).includes("STALE"));assert.equal(await page.locator('#project-items input[type=checkbox]').isDisabled(),true);assert.match(await page.locator('#procurement-total').innerText(),/\$0\.00/);pass++;
 await page.getByRole('button',{name:'Recalculate from room'}).click();await until(async()=> (await page.locator("#project-items").textContent()).includes("Purchase units: 11"));await page.locator('#project-items input[type=checkbox]').check();assert.match(await page.locator('#procurement-total').innerText(),/\$440\.00/);pass++;
 const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#export-procurement').click()]);let csv=await readFile(await download.path(),'utf8');assert.match(csv,/CI-TEST/);assert.match(csv,/"11","packages","40","440"/);pass++;
 let tab=await ctx.newPage();await tab.goto(origin+'/project/');await until(async()=> (await tab.locator("#project-items").textContent()).includes("Purchase units: 11"));assert.match(await tab.locator('#rooms').innerText(),/Persistence test room/);pass++;
 assert.deepEqual(errors,[]);console.log('HTTP browser checks passed: '+pass+'; real IndexedDB persistence, stale recalculation, cross-tab reads, CSV and production-style CSP.');
}finally{await ctx?.close();await b?.close();server.close();}
