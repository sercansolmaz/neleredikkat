import fs from 'node:fs';
import assert from 'node:assert/strict';
const base='https://neleredikkat.com';
const read=path=>fs.readFileSync('out'+path,'utf8');
const paths=[...read('/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
const inbound=new Map(paths.map(p=>[p,new Set()]));
const fields=JSON.parse(fs.readFileSync('src/data/fieldGuides.json','utf8'));
const written=JSON.parse(fs.readFileSync('src/data/written.json','utf8'));
const specs=JSON.parse(fs.readFileSync('src/data/criteria.json','utf8'));
const broken=new Set();
const flags=[];
for(const path of paths){
 const page=read(path+'index.html');
 for(const [,href] of page.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)){
  const target=new URL(href,base).pathname;
  if(!fs.existsSync('out'+target))broken.add(target);
  if(target!==path)inbound.get(target)?.add(path);
 }
 const slug=path.split('/')[2];
 if(path.startsWith('/rehberler/')&&slug){
  const e=fields[slug]??(Object.hasOwn(written,slug)?{...JSON.parse(fs.readFileSync('src/data/detailed/'+slug+'.json','utf8')),shop:specs[slug].shop}:null);
  const body=page.split('<article')[1]?.split('</article>')[0]?.replaceAll('&#x27;',"'").replaceAll('&quot;','"').replaceAll('&amp;','&')||'';
  if(!e||![e.cost,e.mistake,e.trial].every(s=>body.includes(s))||(slug==='kulak-mumlari'?!body.includes('https://www.canada.ca/'):!body.includes('href="/blog/'))||body.includes('data-affiliate="field"')!==e.shop)flags.push(path);
 }
}
const orphan=paths.filter(p=>!inbound.get(p).size);
console.log({pages:paths.length,broken:[...broken],orphan,flags});
assert(!broken.size&&!flags.length&&!orphan.length);
if(process.argv[2]){
 // Optional Search Console page export as JSON. No search queries leave the device.
 const rows=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
 const items=rows.flatMap(r=>{
 const link=r.page||r.keys?.[0];if(!link||!link.startsWith(base+'/'))return [];
 const path=new URL(link).pathname;
 if(!inbound.has(path)||!(r.impressions>0)||!(r.position>0))return [];
 return [{path,clicks:r.clicks,impressions:r.impressions,position:r.position,links:inbound.get(path).size}];
 });
 console.table(items.filter(x=>x.position>=4&&x.position<=20).sort((a,b)=>b.impressions-a.impressions).slice(0,30));
}
