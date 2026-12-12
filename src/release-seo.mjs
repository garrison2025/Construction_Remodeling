import {pageSEO} from './seo.mjs';
// Owner confirmed the production domain on 2026-12-12. Default to release only in Cloudflare Pages main builds; explicit disabled remains the rollback switch.
export const productionOrigin='https://constructioncalculatoronline.com';
export const contactEmail='contact@constructioncalculatoronline.com';
export function releaseConfig(env={}){
 const production=env.CF_PAGES==='1'&&env.CF_PAGES_BRANCH==='main';
 if((env.SITE_INDEXING??(production?'enabled':'disabled'))!=='enabled'||(env.CF_PAGES_BRANCH&&env.CF_PAGES_BRANCH!=='main')||(env.CF_PAGES==='1'&&!production))return {enabled:false,origin:null};
 const raw=env.SITE_CANONICAL_ORIGIN??(production?productionOrigin:undefined);
 if(typeof raw!=='string'||!/^https:\/\/[a-z0-9.-]+$/i.test(raw))throw Error('SITE_CANONICAL_ORIGIN must be an HTTPS custom-domain origin without trailing slash.');
 let u=new URL(raw),h=u.hostname;
 if(!h.includes('.')||h.endsWith('.pages.dev')||h.endsWith('.localhost')||/^\d+\.\d+\.\d+\.\d+$/.test(h)||h==='pages.dev'||h.endsWith('.invalid'))throw Error('Set a real custom-domain origin for release.');
 return {enabled:true,origin:u.origin};
}
export const indexable=(cfg,path)=>cfg.enabled&&pageSEO[path]?.indexPolicy==='CONDITIONAL_INDEX';
export function schemaFor(cfg,path,entry,tool,categoryName,description){
 if(!indexable(cfg,path))return null;
 const site=cfg.origin+'/',url=cfg.origin+path,graph=[{'@type':'WebSite','@id':site+'#website',url:site,name:'Build Studio',inLanguage:'en'}];
 if(path!=='/'){
  const crumbs=[{name:'Home',item:site}];if(tool)crumbs.push({name:categoryName,item:cfg.origin+'/'+tool.category+'/'});crumbs.push({name:tool?.title||entry.title,item:url});
  graph.push({'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:crumbs.map((x,i)=>({'@type':'ListItem',position:i+1,...x}))});
 }
 const page={'@type':'WebPage','@id':url+'#page',url,name:entry.title,description,inLanguage:'en',isPartOf:{'@id':site+'#website'}};
 if(tool){page.mainEntity={'@id':url+'#calculator'};graph.push({'@type':'WebApplication','@id':url+'#calculator',name:tool.title,url,description:tool.description,applicationCategory:'UtilitiesApplication',operatingSystem:'Any',browserRequirements:'JavaScript enabled',isAccessibleForFree:true,offers:{'@type':'Offer',price:0,priceCurrency:'USD'}})}
 graph.push(page);return {'@context':'https://schema.org','@graph':graph};
}
export function sitemap(cfg){if(!cfg.enabled)return null;return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+Object.keys(pageSEO).filter(p=>indexable(cfg,p)).map(p=>'  <url><loc>'+cfg.origin+p+'</loc></url>').join('\n')+'\n</urlset>\n'}
export function robots(cfg){return 'User-agent: *\nAllow: /\n'+(cfg.enabled?'Sitemap: '+cfg.origin+'/sitemap.xml\n':'')}
export function robotsHeaders(cfg){return cfg.enabled?['https://:project.pages.dev/*','https://:version.:project.pages.dev/*','https://www.constructioncalculatoronline.com/*','/project','/project/','/project/*','/diagrams','/diagrams/','/diagrams/*','/404.html'].map(p=>p+'\n  X-Robots-Tag: noindex, nofollow\n').join(''):'/*\n  X-Robots-Tag: noindex, nofollow\n'}
