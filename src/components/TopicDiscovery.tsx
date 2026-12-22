'use client';
import {useState} from 'react';
import {getAmazonSearches} from '@/data/amazonSearches';
import {GUIDES} from '@/data/guides';
import {searchDecisionContent,normalizeTurkish} from '@/lib/search';
import {amazonSearchUrl} from '@/lib/amazon';

const pool=GUIDES.filter(x=>x.status==='published'&&getAmazonSearches(x.slug).length);
type Node={id:string;label:string};
export default function TopicDiscovery(){
 const [slug,select]=useState('mikrofon-alirken'),[tree,show]=useState<Node[]>([]),[path,walk]=useState<Node[]>([]),[state,status]=useState('');
 const loading=state==='loading';
 const q=getAmazonSearches(slug)[0].query;
 async function inspect(branch:Node[]){
  status('loading');show([]);
  const p=new URLSearchParams({guide:slug,v:'2'});
  if(branch.length)p.set('path',branch.map(x=>x.id).join(','));
  try{
   const data=await (await fetch('/api/amazon-categories?'+p)).json();
   if(!Array.isArray(data.nodes))throw Error();
   walk(branch);show(data.nodes);status(data.nodes.length?'ready':data.state==='leaf'?'Son kategori.':'Kategori yanıtı alınamadı.');
  }catch{status('Bağlantı kurulamadı.')}
 }
 return <section className="nd-panel space-y-3"><h2 className="text-xl font-bold">Yeni rehber konuları</h2>
 <p>Bir rehber seç. Amazon Türkiye alt kategorilerini mevcut başlıklarla karşılaştır. Adaylar otomatik yayımlanmaz.</p>
 <select className="nd-input" disabled={loading} aria-label="Başlangıç rehberi" value={slug} onChange={e=>{select(e.target.value);walk([]);show([]);status('')}}>{pool.map(g=><option key={g.slug} value={g.slug}>{g.shortTitle}</option>)}</select>
 <button className="nd-go" disabled={loading} onClick={()=>inspect([])}>Kategori ağacını incele</button>
 {!!path.length&&<p><button className="underline" disabled={loading} onClick={()=>inspect(path.slice(0,-1))}>← Geri</button> {path.map(n=>n.label).join(' / ')}</p>}
 <p role="status">{loading?'Yükleniyor…':state==='ready'?'':state}</p>
 {tree.map(n=>{
 const results=searchDecisionContent(n.label,5).filter(x=>x.type==='guide');
 const direct=results.find(x=>normalizeTurkish(x.title).replace(/ (alirken|secerken)$/,'')===normalizeTurkish(n.label));
 return <div className="border-t pt-3" key={n.id}><a className="underline" href={amazonSearchUrl(q)+'&rh='+encodeURIComponent('n:'+n.id)} rel="sponsored nofollow noopener" target="_blank">{n.label} ↗</a> · {direct?'Mevcut rehber':results.length?'Yakın başlık var, kapsamı incele':'Yeni konu adayı'}
 {results.slice(0,2).map(x=><a className="block underline text-sm" key={x.href} href={x.href}>{x.title}</a>)}
 {path.length<5&&<button className="font-semibold" disabled={loading} onClick={()=>inspect([...path,n])}>Alt başlıkları incele →</button>}</div>
 })}
 </section>
}
