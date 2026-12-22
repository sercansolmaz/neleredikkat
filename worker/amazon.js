import {departments} from '../src/data/departments.ts';
import {getAmazonSearches} from '../src/data/amazonSearches.ts';

const marketplace='www.amazon.com.tr';
const indices=new Map(departments.flatMap(d=>d.groups.flatMap(g=>g.guides.map(s=>[s,g.index]))));

let token,expires=0,busy=false,nextCall=0;
const cache=new Map();
const valid=id=>typeof id==='string'&&/^[1-9]\d{0,18}$/.test(id);
function options(bins=[],check=valid){
 const out=new Map();
 if(Array.isArray(bins))for(const b of bins){
  const id=Number.isSafeInteger(b?.id)?String(b.id):b?.id;
  if(check(id)&&typeof b.displayName==='string'&&b.displayName.trim()&&b.displayName.length<100)
   out.set(id,{id,label:b.displayName.trim()});
 }
 return [...out.values()].slice(0,12);
}
async function post(url,body,headers={}){
 const stage=headers.Authorization?'catalog':'auth';
 try {
 const res=await fetch(url,{method:'POST',redirect:'manual',signal:AbortSignal.timeout(6500),
   headers:{'Content-Type':'application/json','Accept':'application/json','User-Agent':'NelereDikkat/1.0 (https://neleredikkat.com)',...headers},body:JSON.stringify(body)});
 if(!res.ok)throw Error((headers.Authorization?'catalog':'auth')+'-'+res.status);
 return await res.json();
 }catch(e){
   if(/^(auth|catalog)-[0-9]{3}$/.test(e.message))throw e;
   const kind=e instanceof SyntaxError?'nonjson':e.name==='TimeoutError'?'timeout':/redirect/i.test(e.message)?'redirect':/signal/i.test(e.message)?'signal':'transport';
   throw Error(stage+'-'+kind)
 }
}
async function call(env,operation,body){
 if(!token||Date.now()>=expires){
  const a=await post('https://api.amazon.co.uk/auth/o2/token',{client_id:env.CREATORS_TR_ID,client_secret:env.CREATORS_TR_SECRET,grant_type:'client_credentials',scope:'creatorsapi::default'});
  if(!a.access_token)throw Error('auth-empty');
  token=a.access_token;expires=Date.now()+Math.max(0,Number(a.expires_in||60)-60)*1000;
 }
 const delay=nextCall-Date.now();
 if(delay>0)await new Promise(resolve=>setTimeout(resolve,delay));
 nextCall=Date.now()+1100;
 const result=await post('https://creatorsapi.amazon/catalog/v1/'+operation,{marketplace,partnerTag:'neleredikkat-21',...body},{'x-marketplace':marketplace,Authorization:'Bearer '+token});
 if(result.errors?.length&&!result.searchResult&&!result.browseNodesResult)throw Error('catalog-rejected');
 return result;
}
const blank=state=>({nodes:[],indices:[],state});
async function load(key,loader){
 const prior=cache.get(key);
 if(prior?.until>Date.now())return prior.value;
 if(busy)return blank('busy');
 busy=true;
 try {
  const value=await loader();
  if(cache.size>=360)cache.delete(cache.keys().next().value);
  cache.set(key,{value,until:Date.now()+(value.nodes.length?900000:60000)});
  return value;
 }catch(e){
  const code=/^(auth|catalog)-(\d{3}|empty|rejected|nonjson|timeout|redirect|signal|transport)$/.test(e.message)?e.message:e.name==='TimeoutError'?'timeout':'network';
  if(code==='catalog-401')expires=0;
  console.warn('Creators',code);
  return blank(code);
 }finally{busy=false}
}
export async function discover(slug,env,{path=[],index='',variant=0}={}){
 const searches=getAmazonSearches(slug);
 const start=indices.get(slug);
 if(!start||start==='-'||!Number.isInteger(variant)||variant<0||!searches[variant]||
    path.length>5||!path.every(valid)||new Set(path).size!==path.length)return blank('invalid');
 if(!env.CREATORS_TR_ID||!env.CREATORS_TR_SECRET)return blank('unconfigured');
 const keywords=searches[variant].query;
 const key=slug+':'+variant;
 const search=async searchIndex=>{
  const result=await call(env,'searchItems',{keywords,searchIndex,itemCount:5,
   resources:['searchRefinements','browseNodeInfo.browseNodes']});
  const r=result.searchResult;
  const ref=r?.searchRefinements;
  const choices=options(ref?.searchIndex?.bins,id=>typeof id==='string'&&/^[A-Za-z][A-Za-z0-9]{1,55}$/.test(id)&&id!=='All');
  // Secondary item nodes often represent campaigns and storefronts.
  const main=options(r?.items?.map(i=>i.browseNodeInfo?.browseNodes?.[0]))
    .filter(n=>!/indirim|kampanya|fırsat|keşfe[td]|ürünlerini|avantaj|kupon|mağazası|hediye fikir|prime day|arborist|deals|best sell|amazon|öne çıkan/i.test(n.label));
  const branches=options(ref?.browseNode?.bins);
  const nodes=searchIndex==='Books'&&branches.length?branches:main.length?main:branches;
  if(searchIndex==='All'&&nodes.length&&choices.length)choices.unshift({id:'All',label:'Tüm bölümler'});
  return {nodes,indices:choices,index:searchIndex,state:nodes.length?'ok':'empty'};
 };
 let result=await load(key,async()=>search(start));
 if(start==='All'&&result.indices.length){
  const choices=result.indices;
  const preferred=/mikrofon|ses-karti|piyano|gitar|midi|mikser/.test(slug)?['MusicalInstruments','Electronics','Computers']:
    /kedi|kopek/.test(slug)?['PetSupplies']:/arac|otomobil|motosiklet|aku-|tavan-|ev-sarj/.test(slug)?['Automotive']:
    /sac-|tiras/.test(slug)?['Beauty','HealthPersonalCare']:['Kitchen','Home','Garden','HomeImprovement'];
  const selected=index||(result.nodes.length?'All':preferred.find(id=>choices.some(x=>x.id===id)));
  if(!selected)return result;
  if(!choices.some(x=>x.id===selected))return blank('invalid');
  if(selected!=='All')result={...await load(key+':'+selected,()=>search(selected)),indices:choices,index:selected};
 }else if(index&&index!==start)return blank('invalid');
 const trail=[];
 for(const id of path){
  const current=result.nodes.find(n=>n.id===id);
  if(!current)return result.state==='ok'?blank('invalid'):result;
  trail.push(current);
  const branch=await load('node:'+id,async()=>{
   const tree=await call(env,'getBrowseNodes',{browseNodeIds:[id],resources:['browseNodes.children','browseNodes.ancestor']});
   const node=tree.browseNodesResult?.browseNodes?.find(x=>String(x.id)===id);
   if(!node)return blank('missing-node');
   const nodes=options(node.children);
   return {nodes,state:nodes.length?'ok':'leaf'};
  });
  result={...result,...branch};
 }
 return {...result,trail};
}
export async function refinements(slug,env){return (await discover(slug,env)).nodes}
