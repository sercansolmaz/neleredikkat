// Run after next build. Keep the original export intact for local previews.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const read=p=>fs.readFileSync(p,'utf8');
const rows=JSON.parse(read('src/data/shortIndex.json'));
const base='.wrangler/site-'+Date.now();
const template=read('out/rehberler/'+rows[0][0]+'/__next._tree.txt').replace('"key":"'+rows[0][0]+'"','"key":"__SLUG__"');
const index=read('out/rehberler/'+rows[0][0]+'/__next._index.txt');
const omit=new Set();
for(const [slug] of rows){
  assert(/^[a-z0-9-]+$/.test(slug));
  const prefix='out/rehberler/'+slug+'/';
  for(const [name,expected] of [['tree',template.replace('__SLUG__',slug)],['index',index],['full',read(prefix+'index.txt')]]){
    const file=prefix+'__next._'+name+'.txt';
    assert(read(file)===expected,'Unexpected navigation payload in '+file);
    omit.add(file);
  }
}
function write(file,bytes){
 const target=path.join(base,file);
 fs.mkdirSync(path.dirname(target),{recursive:true});
 fs.writeFileSync(target,bytes);
}
let count=0;
for(const name of fs.readdirSync('out',{recursive:true})){
 const file=path.join('out',name);
 if(omit.has(file)||name.split('/').some(x=>x.startsWith('.'))||fs.lstatSync(file).isDirectory())continue;
 assert(fs.lstatSync(file).isFile());
 const bytes=fs.readFileSync(file);
 for(const value of ['/Users/','.codex/','amzn1.oa2-cs','amzn1.application-','@gmail.com','@icloud.com','@hotmail.com'])assert(!bytes.includes(value),file);
 write(file,bytes);
 count++;
}
assert(count<=20000);
for(const p of ['worker/amazon.js','worker/published.json','src/data/shortIndex.json','src/data/departments.ts','src/data/products.ts','src/data/amazonSearches.ts','wrangler.toml'])write(p,read(p));
const sitePaths=JSON.parse(read('worker/siteRoutes.json'));
for(const route of sitePaths)assert(fs.existsSync('out'+route+'index.html'),route);
write('worker/siteRoutes.json',JSON.stringify(sitePaths));
const original=read('worker/index.js');
const marker='    // Diğer her şey';
assert(original.includes(marker));
const extra="    // Serve byte-identical Next navigation resources without duplicating static files.\n    const match=/^\\/rehberler\\/([a-z0-9-]+)\\/(__next\\._(?:tree|index|full)\\.txt)$/.exec(url.pathname);\n    if (match && knownRoutes.has('/rehberler/'+match[1]+'/') && ['GET','HEAD'].includes(request.method)) {\n      if(match[2]==='__next._full.txt'){\n        url.pathname='/rehberler/'+match[1]+'/index.txt';\n        return env.ASSETS.fetch(new Request(url,request));\n      }\n      const body=match[2]==='__next._tree.txt'?TREE_VALUE.replace('__SLUG__',match[1]):INDEX_VALUE;\n      return new Response(request.method==='HEAD'?null:body,{headers:{'Content-Type':'text/plain;charset=UTF-8','Cache-Control':'no-cache','X-Robots-Tag':'noindex'}});\n    }\n".replace('TREE_VALUE',()=>JSON.stringify(template)).replace('INDEX_VALUE',()=>JSON.stringify(index));
write('worker/index.js',original.replace(marker,()=>extra+marker));
console.log(count+' static files. Configuration: '+base+'/wrangler.toml');
