import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=file=>fs.readFileSync(file,'utf8');
const data=file=>JSON.parse(read(file+'.json'));
const quick=data('src/data/shortIndex');
const topics=data('src/data/topics');
const notes=data('src/data/shortNotes');
const written=data('src/data/written');
const uniqueText=new Set();
const specs=data('src/data/criteria');
const methods=data('src/data/methods');
const entries=data('src/data/fieldGuides');
const enhanced=new Set(data('src/data/expanded'));
assert.equal(enhanced.size,Object.keys(entries).length);
for(const prop of ['trial','mistake','focus'])assert.equal(new Set(Object.values(entries).map(x=>x[prop])).size,enhanced.size,prop);
const detailed=data('worker/published');
const routes=new Set(detailed);
const sitemap=read('out/sitemap.xml');
assert.equal(notes.length,quick.length);
const pages=[...read('src/lib/catalog.ts').matchAll(/^ \['([a-z-]+)'/gm)].map(m=>m[1]);
assert.ok(pages.length>=12);
for(const slug of pages)assert.ok(sitemap.includes('https://neleredikkat.com/'+slug+'/'),slug);
const patterns=new Set();
for(const [i,[slug,name,topic]] of quick.entries()){
 const route='/rehberler/'+slug+'/';
 const html=read('out'+route+'index.html');
 assert(!routes.has(route),route);
 routes.add(route);
 assert(name&&topics[topic].length===3,slug);
 assert(html.includes('id="checklist"')&&html.includes('content="noindex, follow"')!==(enhanced.has(slug)||Object.hasOwn(written,slug)),slug);
 assert(html.includes('rel="canonical" href="https://neleredikkat.com'+route+'"'),slug);
 assert.equal(sitemap.includes('https://neleredikkat.com'+route+'</loc>'),enhanced.has(slug)||Object.hasOwn(written,slug),slug);
 if(Object.hasOwn(written,slug)){
 const item=data('src/data/detailed/'+slug);
 assert(!enhanced.has(slug)&&specs[slug],slug);
 const body=html.split('<article')[1].split('</article>')[0].replaceAll('&#x27;',"'").replaceAll('&quot;','"').replaceAll('&amp;','&');
 for(const k of ['trial','scenario','value','mistake','seller','question','answer','check1','check2','check3']){
 assert(item[k]&&body.includes(item[k]),slug+' '+k);
 if(['trial','scenario','value','mistake','answer'].includes(k)){
 assert(!uniqueText.has(item[k]),slug+' duplicate '+k);uniqueText.add(item[k]);
 }
 }
 if(slug==='kulak-mumlari'){
   assert(body.includes('href="https://www.canada.ca/en/health-canada/services/medical-procedures/ear-candling.html"')&&body.includes('Sağlık uyarısı')&&body.includes('id="checklist"'),slug);
   assert(!/id="karar"|Satıcıya sor|amazon\.com|karsilastir|sponsored/i.test(body),slug);
 }else assert(body.includes('id="karar"')&&body.includes('href="/blog/')&&body.includes('Satıcıya sor'),slug);
 }else if(!enhanced.has(slug)){
 const c=specs[slug];
 const pattern=JSON.stringify([topic,c.axis,c.method,notes[i],c.second]);
 assert(!patterns.has(pattern),slug);
 patterns.add(pattern);
 if(c.second)assert(c.extra&&html.includes(c.extra)&&html.includes('İkinci ölçüt'),slug);
 assert(c&&c.axis&&methods[c.method]&&html.includes(c.axis)&&html.includes(methods[c.method].trial)&&html.includes('id="karar"')&&html.includes('Sık yapılan hata')&&html.includes('Satıcıya sor')&&html.includes('href="/blog/'),slug);
}
if(enhanced.has(slug))assert(entries[slug]&&html.includes('id="karar"')&&html.includes('Sık yapılan hata')&&html.includes('Satıcıya sor'),slug);
 assert(!/amzn1\.|\/Users\/|CREATORS_TR_SECRET/.test(html),slug);
}
for(const route of detailed)assert(fs.existsSync('out'+route+'index.html'),route);
assert.equal(routes.size,detailed.length+enhanced.size+Object.keys(specs).length);assert(routes.size>=5000);
const words=[];
const stories=data('src/data/stories');
const articles=read('out/sitemap.xml').match(/<loc>https:\/\/neleredikkat\.com\/blog\/[^/]+\/<\/loc>/g);
assert(articles.length>=115);
assert.equal(Object.keys(stories).length,articles.length);
for(const [slug,story] of Object.entries(stories)){
 const html=read('out/blog/'+slug+'/index.html');
 const article=html.split('<article>')[1]?.split('</article>')[0];
 assert(article?.includes('<textarea')&&html.includes('#checklist')&&story.length===3,slug);
 const count=article.replace(/<[^>]+>/g,' ').trim().split(/\s+/).length;
 words.push(count);
}
console.log({guides:routes.size,detailed:detailed.length+enhanced.size+Object.keys(written).length,applied:Object.keys(specs).length-Object.keys(written).length,extraNotes:notes.filter(Boolean).length,posts:words.length,min:Math.min(...words),average:Math.round(words.reduce((a,b)=>a+b,0)/words.length),max:Math.max(...words)});
