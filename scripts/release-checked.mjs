import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const node=(name,...args)=>execFileSync(process.execPath,['scripts/'+name+'.mjs',...args],{encoding:'utf8'});
const wrangler=(...args)=>execFileSync(process.env.WRANGLER_BIN||'wrangler',args,{encoding:'utf8',maxBuffer:4e6});
const publish=process.argv.includes('--publish');
const current=()=>JSON.parse(wrangler('deployments','list','--json')).sort((a,b)=>b.created_on.localeCompare(a.created_on))[0].versions;
const prior=publish?current():null;
if(publish)assert(prior.length===1&&prior[0].percentage===100);
execFileSync('npm',['run','build'],{stdio:'inherit'});
const config=node('pack-cloudflare').trim().split('Configuration: ').pop();
assert(/^\.wrangler\/site-\d+\/wrangler\.toml$/.test(config)&&fs.existsSync(config));
console.log(node('notify-changes'));
if(!publish)process.exit();
const result=wrangler('versions','upload','--config',config,'--keep-vars','--message','Rehber ve içerik güncellemesi');
const version=result.match(/Worker Version ID: ([0-9a-f-]{36})/)?.[1];
assert(version);
assert.deepEqual(current(),prior);
const activate=id=>wrangler('versions','deploy',id+'@100%','--yes','--message','Rehber ve içerik güncellemesi');
activate(version);
for(let i=0;i<6;i++){
 await new Promise(resolve=>setTimeout(resolve,5000));
 try{
  const valid=await Promise.all(['/','/sitemap.xml','/rehberler/klasik-gitar/','/ne-almaliyim/'].map(async path=>{
   const live=await fetch('https://neleredikkat.com'+path,{redirect:'error',signal:AbortSignal.timeout(18000)});
   return live.ok&&await live.text()===fs.readFileSync('out'+path+(path.endsWith('/')?'index.html':''),'utf8');
  }));
  if(valid.every(Boolean)&&current()[0].version_id===version)break;
 }catch{ /* allow propagation */ }
 if(i===5){
  assert.equal(current()[0].version_id,version);
  activate(prior[0].version_id);
  throw Error('Live verification failed. Previous release restored.');
 }
}
console.log(node('notify-changes','--send'));
