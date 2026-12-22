import {readFileSync,existsSync} from 'node:fs';
import assert from 'node:assert/strict';
import {POSTS,postUrl} from '../src/data/posts.ts';

const base='https://neleredikkat.com';
const read=path=>readFileSync('out'+path,'utf8');
const urls=[...read('/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const pages=new Set(urls);
const titles=new Set(), descriptions=new Set();
assert.equal(pages.size,urls.length);
assert(pages.has(base+'/blog/') && POSTS.length>=100);
const blogIndex=read('/blog/index.html');
assert.equal(new Set(POSTS.map(p=>p.slug)).size,POSTS.length);
for(const p of POSTS) assert(pages.has(base+postUrl(p)),p.slug);
for(const url of urls){
  const pathname=new URL(url).pathname;
  const html=read(pathname+'index.html');
  assert.equal(html.match(/<h1[ >]/g)?.length,1,url);
  assert.equal(html.match(/rel="canonical"/g)?.length,1,url);
  assert(html.includes('rel="canonical" href="'+url+'"'),url);
  assert(!/name="robots" content="[^"]*noindex/.test(html),url);
  for(const [pattern,seen] of [[/<title>(.*?)<\/title>/g,titles],[/name="description" content="([^"]*)"/g,descriptions]]){
    const values=[...html.matchAll(pattern)];
    assert.equal(values.length,1,url);
    const value=values[0][1].trim();
    assert(value&&!seen.has(value),url+' '+value);
    seen.add(value);
  }
  const img=html.match(/property="og:image" content="([^"]+)"/)?.[1];
  assert(img && existsSync('out'+new URL(img).pathname),url);
  const schema=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].flatMap(m=>{
    const data=JSON.parse(m[1]);
    return data['@graph']??data;
  });
  const links=[...html.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)].map(m=>m[1]);
  for (const href of links) assert(existsSync('out'+new URL(href,base).pathname),url+' '+href);
  if(pathname.startsWith('/blog/')&&pathname!=='/blog/'){
    assert.equal(html.match(/<table[ >]/g)?.length,1,url);
    assert(blogIndex.includes('href="'+pathname+'"'),url);
    const article=schema.find(s=>s['@type']==='BlogPosting');
    assert(article?.url===url && article?.image[0]===img && article?.author?.name,url);
    assert(schema.some(s=>s['@type']==='BreadcrumbList'),url);
    const guides=links.filter(l=>l.endsWith('/#checklist'));
    assert(guides.length>=2,url);
    for(const l of guides){
      const guide=read(l.split('#')[0]+'index.html');
      assert(guide.includes('id="checklist"')&&guide.includes('href="'+pathname+'"'),l+' '+url);
    }
  }
}
console.log('SEO OK',urls.length,'URL,',POSTS.length,'blog');
