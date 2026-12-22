import assert from 'node:assert/strict';
import worker from '../worker/index.js';
import {discover} from '../worker/amazon.js';
const env={CREATORS_TR_ID:'mock',CREATORS_TR_SECRET:'mock'};
const original=globalThis.fetch;
let calls=0;
globalThis.fetch=async(url,init)=>{
 calls++;
 if(url.endsWith('/token'))return Response.json({access_token:'mock',expires_in:3600});
 const b=JSON.parse(init.body);
 assert.equal(b.partnerTag,'neleredikkat-21');
 if(url.endsWith('getBrowseNodes'))return Response.json({browseNodesResult:{browseNodes:[{id:'101',children:[{id:'102',displayName:'USB mikrofon'}]}]}});
 if(b.searchIndex==='All')return Response.json({searchResult:{searchRefinements:{searchIndex:{bins:[{id:'Baby',displayName:'Bebek'},{id:'Electronics',displayName:'Elektronik'},{id:'Computers',displayName:'Bilgisayar'}]}}}});
 assert.equal(b.searchIndex,'Electronics');
 return Response.json({searchResult:{items:[{browseNodeInfo:{browseNodes:[{id:102,displayName:'Ürünlerini Keşfedin'}]}},{browseNodeInfo:{browseNodes:[{id:101,displayName:'Ses kaydı'}]}}]}});
};
try{
 const s='mikrofon-alirken';
 assert.equal((await discover(s,env,{path:['1234']})).state,'invalid');
 const v=await discover(s,env,{path:['101']});
 assert.equal(v.nodes[0].label,'USB mikrofon');
 assert.equal(v.trail[0].id,'101');assert.equal(v.indices.length,3);assert.equal(v.index,'Electronics');
 assert.equal((await discover(s,env,{variant:99})).state,'invalid');
 assert.equal((await discover(s,env,{index:'bad'})).state,'invalid');
 assert.equal(calls,4);
 const data=new Map();
 env.ND_LOGS={get:k=>data.get(k)?.n,put:(k,v,o)=>data.set(k,o.metadata),list:()=>({list_complete:true,keys:[...data].map(([name,metadata])=>({name,metadata}))})};
 const origin='https://neleredikkat.com',path=origin+'/api/popular';
 const add=route=>worker.fetch(new Request(path,{method:'POST',headers:{origin},body:JSON.stringify({route})}),env);
 assert.equal((await add('private')).status,400);
 for(let i=0;i<3;i++)assert.equal((await add('/rehberler/klasik-gitar/')).status,204);
 assert.deepEqual(await (await worker.fetch(new Request(path),env)).json(),['/rehberler/klasik-gitar/']);
 console.log('Discovery, cache, navigation, validation, weekly totals OK');
}finally{globalThis.fetch=original}
