// Run after deployment. Submit only changed public URLs verified against the live build.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
const base='https://neleredikkat.com';
const read=path=>fs.readFileSync('out'+path,'utf8');
const sitemap=read('/sitemap.xml');
const entries=[...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([,row])=>new URL(row.match(/<loc>([^<]+)<\/loc>/)[1]));
const keyFile=fs.readdirSync('public').find(x=>/^[0-9a-f]{32}\.txt$/.test(x));
assert(keyFile);
const key=fs.readFileSync('public/'+keyFile,'utf8').trim();
assert.equal(key+'.txt',keyFile);
const ledger='.wrangler/indexnow-sent.json';
const sent=fs.existsSync(ledger)?JSON.parse(fs.readFileSync(ledger,'utf8')):{};
const digest=text=>crypto.createHash('sha256').update(text).digest('hex');
const changes=[];
const pending={};
for(const url of entries){
 assert.equal(url.origin,base);
 const raw=read(url.pathname+'index.html');
 const main=raw.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1]||raw.split('</body>')[0];
 const hash=digest(main.replace(/<[^>]*>/g,' ').replace(/\s+/g,' '));
 assert(!raw.includes('content="noindex')&&raw.includes('rel="canonical" href="'+url.href+'"'));
 if(hash!==sent[url.href]){pending[url.href]=hash;changes.push(url.href)}
}
console.log('Changed',changes.length);
if(!process.argv.includes('--send')||!changes.length)process.exit();
async function get(url){
 for(let i=0;i<3;i++){
  try{const res=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(20000)});if(res.ok)return await res.text()}catch{}
  await new Promise(resolve=>setTimeout(resolve,1500*(i+1)));
 }
 throw new Error('Live URL verification failed');
}
assert((await get(base+'/sitemap.xml'))===sitemap);
assert((await get(base+'/'+keyFile)).trim()===key);
const queue=changes.slice();
await Promise.all(Array.from({length:5},async()=>{
 while(queue.length){
 const url=queue.pop();
 assert((await get(url))===read(new URL(url).pathname+'index.html'),url)
 }
}));
const res=await fetch('https://www.bing.com/indexnow',{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8','User-Agent':'NelereDikkat/1.0 (+https://neleredikkat.com/)'},body:JSON.stringify({host:'neleredikkat.com',key,keyLocation:base+'/'+keyFile,urlList:changes}),signal:AbortSignal.timeout(45000)});
console.log('IndexNow',res.status,changes.length);
assert([200,202].includes(res.status));
fs.mkdirSync('.wrangler',{recursive:true});
fs.writeFileSync(ledger,JSON.stringify({...sent,...pending}));
