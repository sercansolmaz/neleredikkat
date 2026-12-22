'use client';
import {useEffect,useState} from 'react';
import {amazonSearchUrl} from '@/lib/amazon';
import {getAmazonSearches} from '@/data/amazonSearches';

type Choice={id:string;label:string};
type Result={nodes:Choice[];indices:Choice[];trail?:Choice[];index?:string;state:string};
export default function AmazonNodes({slug,query}:{slug:string;query:string}){

 const [path,go]=useState<string[]>([]);
 const [variant,select]=useState(0);
 const [index,pick]=useState('');
 const [retry,again]=useState(0);
 const [visible,show]=useState(false);
 const [data,set]=useState<{key:string;result:Result}>();
 const variants=getAmazonSearches(slug);
 const params=new URLSearchParams({v:'2',guide:slug,variant:String(variant)});
 if(index)params.set('index',index);
 if(path.length)params.set('path',path.join(','));
 const key=params.toString()+'&retry='+retry;
 const result=data?.key===key?data.result:null;
 useEffect(()=>{
   if(!visible)return;
   const abort=new AbortController();
   fetch('/api/amazon-categories?'+key,{signal:abort.signal}).then(r=>r.json()).then(x=>{
    if(!abort.signal.aborted)set({key,result:Array.isArray(x.nodes)?x:{nodes:[],indices:[],state:'unavailable'}});
   }).catch(()=>{if(!abort.signal.aborted)set({key,result:{nodes:[],indices:[],state:'unavailable'}})});
   return ()=>abort.abort();
 },[visible,key]);
 const active=variants[variant]?.query||query;
 return <div className="border-t border-slate-200 pt-4 text-sm space-y-3">
 <details onToggle={e=>show(e.currentTarget.open)}><summary className="cursor-pointer font-bold">Amazon’da kategoriye göre daralt</summary>
 <div className="space-y-3 pt-3">
 <label>Arama türü<select className="nd-input" value={variant} onChange={e=>{select(+e.target.value);pick('');go([])}}>{variants.map((v,i)=><option key={i} value={i}>{v.label}</option>)}</select></label>
 {result&&result.indices.length>1&&<label>Amazon bölümü<select className="nd-input" value={index||result.index} onChange={e=>{pick(e.target.value);go([])}}>{result.indices.map(x=><option key={x.id} value={x.id}>{x.label}</option>)}</select></label>}
 {!!path.length&&<button className="underline" onClick={()=>go(path.slice(0,-1))}>← Üst kategori</button>}
 <p role="status">{!result?'Kategoriler yükleniyor…':result.trail?.map(n=>n.label).join(' / ')}</p>
 {result?.nodes.map(n=><div key={n.id} className="flex flex-wrap justify-between gap-3">
 <a data-affiliate="category" data-guide={slug} target="_blank" rel="sponsored nofollow noopener" className="underline" href={amazonSearchUrl(active)+'&rh='+encodeURIComponent('n:'+n.id)}>{n.label} ↗</a>
 {path.length<5&&<button className="font-bold" aria-label={n.label+' alt başlıkları'} onClick={()=>go([...path,n.id])}>Alt başlıklar →</button>}</div>)}
 {result&&!result.nodes.length&&<p>{result.state==='leaf'?'Bu dalın sonuna geldin.':'Alt kategoriler şu anda alınamadı. Yukarıdaki arama bağlantılarını kullanabilirsin.'} {result.state!=='leaf'&&<button className="underline" onClick={()=>again(retry+1)}>Yeniden dene</button>}</p>}
 {!!result?.trail?.length&&<a data-affiliate="category" data-guide={slug} target="_blank" rel="sponsored nofollow noopener" className="underline" href={amazonSearchUrl(active)+'&rh='+encodeURIComponent('n:'+path[path.length-1])}>Bu kategoride ara ↗</a>}
 </div></details></div>
}
