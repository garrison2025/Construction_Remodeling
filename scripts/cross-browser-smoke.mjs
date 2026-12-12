// One-off / manual diagnostic; does not affect deployment or add runtime dependencies.
import {firefox,webkit} from 'playwright';
import {createServer} from 'node:http';
import {readFile,stat,mkdir,writeFile} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
const root=resolve('dist'),headers=Object.fromEntries((await readFile('dist/_headers','utf8')).split('\n').filter(x=>/^\s+[^:]+:/.test(x)).map(x=>{let i=x.indexOf(':');return [x.slice(0,i).trim(),x.slice(i+1).trim()]}));
const mime={'.html':'text/html; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png'};
const server=createServer(async(req,res)=>{try{let path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));if(path!==root&&!path.startsWith(root+sep))throw Error('invalid path');if((await stat(path)).isDirectory())path=resolve(path,'index.html');const bytes=await readFile(path);res.writeHead(200,{...headers,'Content-Type':mime[extname(path)]||'application/octet-stream'});res.end(bytes)}catch{res.writeHead(404);res.end('Not found')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port,rows=[];
const paths=['/','/linear-feet-calculator/','/concrete-slab-calculator/','/insulation-calculator/','/paver-calculator/','/project/','/diagrams/'];
try{
 for(const [name,engine] of [['Firefox',firefox],['WebKit',webkit]]){
  let browser;try{browser=await engine.launch({headless:true});const ctx=await browser.newContext({viewport:{width:390,height:844}});
   for(const path of paths){const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&/Content Security Policy|Refused to/i.test(m.text()))errors.push(m.text())});
    let result={engine:name,path};try{const res=await page.goto(origin+path);if(path.endsWith('-calculator/'))await page.locator('.result-main').waitFor();if(path==='/project/')await page.getByText('No calculations saved.',{exact:false}).waitFor();result.status=res.status();Object.assign(result,await page.evaluate(()=>({oneH1:document.querySelectorAll('h1').length===1,overflow:document.documentElement.scrollWidth>innerWidth+1,calcError:!!document.querySelector('#results .error')})));
     if(path==='/insulation-calculator/'){await page.locator('[name=areaBasis]').selectOption('known');await page.locator('[name=knownArea]').fill('1.0000000000000004');await page.locator('[name=cover]').fill('1');await page.locator('[name=waste]').fill('0');result.exactPurchase=/^2(?:\s|$)/.test(await page.locator('.result-main').innerText());}
     result.ok=result.status===200&&result.oneH1&&!result.overflow&&!result.calcError&&result.exactPurchase!==false&&!errors.length;
    }catch(e){result.ok=false;result.error=e.message;}result.errors=errors;rows.push(result);await page.close();
   }await ctx.close();
  }catch(e){rows.push({engine:name,ok:false,error:e.message});}finally{await browser?.close()}
 }
}finally{server.close();}
await mkdir('cross-browser-review',{recursive:true});await writeFile('cross-browser-review/report.json',JSON.stringify(rows,null,2)+'\n');
console.log('CROSS_BROWSER_DIAGNOSTIC '+JSON.stringify({passed:rows.filter(r=>r.ok).length,checks:rows.length,failures:rows.filter(r=>!r.ok),rows}));
if(rows.some(r=>!r.ok))process.exitCode=1;
