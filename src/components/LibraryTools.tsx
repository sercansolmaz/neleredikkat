'use client';
import {useSearchParams} from 'next/navigation';
import Link from 'next/link';
import {useEffect,useState} from 'react';
import {quick,quickBySlug,sections} from '@/lib/catalog';
import {normalizeTurkish} from '@/lib/search';
import {GUIDES} from '@/data/guides';
import {departments} from '@/data/departments';
import topics from '@/data/topics.json';
import {giftId} from '@/data/giftGuide';

const fold=normalizeTurkish;
const old=GUIDES.filter(g=>g.status==='published').map(g=>{
 const t=departments.find(d=>d.groups.some(k=>k.guides.includes(g.slug)));
 return {written:false,expanded:true,name:g.shortTitle,href:'/'+g.categorySlug+'/'+g.slug+'/',topic:t?.groups.find(k=>k.guides.includes(g.slug))?.title||'',section:g.categorySlug,terms:g.aliases.join(' ')+' '+t?.name}
});
const all=[...old,...quick].map(x=>({...x,text:fold([x.name,x.topic,sections[x.section],'terms' in x?x.terms:''].join(' '))}));
const words=(s:string)=>fold(s).split(' ').filter(x=>x&&x!=='ve');
function param(k:string){return new URLSearchParams(location.search).get(k)||''}
export function Directory({fresh=false}:{fresh?:boolean}){
 const [full,only]=useState(false);
 const [text,set]=useState(''),[section,select]=useState(''),[topic,choose]=useState(''),[size,more]=useState(30);
 useEffect(()=>{const sync=()=>{choose(param('konu'));set(param('q'));select(Object.hasOwn(sections,param('bolum'))?param('bolum'):'');more(30)};sync();window.addEventListener('popstate',sync);return()=>window.removeEventListener('popstate',sync)},[]);
 const items=fresh?all.slice(old.length):all;
 const allowed=items.filter(x=>(!full||x.expanded||x.written)&&(!section||x.section===section));
 const terms=words(text);
 const matches=allowed.filter(x=>(!topic||x.topic===topic)&&terms.every(t=>x.text.includes(t))).sort((a,b)=>Number(fold(b.name)===fold(text))-Number(fold(a.name)===fold(text)));
 return <>
 <div className="nd-panel"><div className="grid sm:grid-cols-3 gap-3">
 <label>Rehber ara<input className="nd-input" type="search" value={text} onChange={e=>{set(e.target.value);more(30)}} placeholder="Gitar, parfüm, masa…"/></label>
 <label>Bölüm<select className="nd-input" value={section} onChange={e=>{select(e.target.value);choose('');more(30)}}><option value="">Tüm bölümler</option>{Object.entries(sections).map(([id,n])=><option key={id} value={id}>{n}</option>)}</select></label>
 <label>Konu<select className="nd-input" value={topic} onChange={e=>{choose(e.target.value);more(30)}}><option value="">Tüm konular</option>{[...new Set(allowed.map(x=>x.topic))].sort((a,b)=>a.localeCompare(b,'tr')).map(t=><option key={t}>{t}</option>)}</select></label></div>
 <label className="flex items-center gap-2 my-2"><input type="checkbox" checked={full} onChange={e=>{only(e.target.checked);choose('');more(30)}}/>Yalnızca ayrıntılı rehberler</label><div className="flex justify-between gap-3 mt-2"><strong role="status">{matches.length.toLocaleString('tr')} rehber</strong><button className="underline" onClick={()=>{set('');choose('');select('');only(false);more(30);history.replaceState(null,'',location.pathname)}}>Temizle</button></div></div>
 {fresh&&<p>13 Aralık 2026 tarihinde eklenen rehberler. Aynı gün eklenenler konu sırasına göre gösterilir.</p>}
 {!matches.length&&<Link className="nd-go" href="/rehber-talep-et/">Bulamadığın rehberi iste</Link>}
 <div className="nd-grid">{matches.slice(0,size).map(x=><Link className="nd-panel" key={x.href} prefetch={false} href={x.href}><small className="block text-emerald-700 dark:text-emerald-300">{x.topic} · {x.written?'Ayrıntılı':x.expanded?'Özgün metin':'Uygulamalı'}</small>{x.name} ↗</Link>)}</div>
 {matches.length>size&&<button className="nd-go" onClick={()=>more(size+60)}>Daha fazla göster</button>}
 </>
}
type Card={title:string;body:string;href?:string;tag?:string;tip?:string};
export function Finder({cards,gifts=false}:{cards:Card[];gifts?:boolean}){
 const [query,set]=useState(''),[tag,pick]=useState(''),[limit,more]=useState(36);
 const tags=[...new Set(cards.flatMap(x=>x.tag?[x.tag]:[]))];
 const terms=words(query);
 const matches=cards.filter(c=>(!tag||tag===c.tag)&&terms.every(w=>fold(c.title+' '+c.body+' '+(c.tag||'')).includes(w)));
 return <><div className="flex flex-wrap gap-3 items-center">
 <input type="search" className="nd-input flex-1 basis-56" aria-label="Listede ara" placeholder="Listede ara…" value={query} onChange={e=>{set(e.target.value);more(36)}}/>
 {!!tags.length&&<select aria-label="Konu seç" className="nd-input flex-1 basis-56" value={tag} onChange={e=>{pick(e.target.value);more(36)}}><option value="">Tümü</option>{tags.map(t=><option key={t}>{t}</option>)}</select>}
 <span role="status">{matches.length} sonuç</span></div>
 <div className="nd-grid">{matches.slice(0,gifts?matches.length:limit).map(c=><article key={c.title+c.href+c.tag} id={giftId(c.title+(gifts?"":c.tag||""))} className="nd-panel space-y-3 scroll-mt-20 target:ring-2 target:ring-emerald-500">
 {c.tag&&<small className="font-bold text-emerald-700 dark:text-emerald-300">{c.tag}</small>}
 <h2>{c.title}</h2><p>{c.body}</p>{c.tip&&<p className="nd-note text-sm">{c.tip}</p>}
 {c.href&&<Link href={c.href} prefetch={false} className="font-semibold underline">{c.href.includes('#hesap')?'Hesaplamaya git':c.href.startsWith('/araclar/')?'Aracı aç':'Rehberi aç'} →</Link>}
 </article>)}</div>
 {!gifts&&matches.length>limit&&<button className="nd-go" onClick={()=>more(limit+60)}>Devamını göster</button>}
 {!matches.length&&<button className="nd-go" onClick={()=>{set('');pick('')}}>Filtreleri temizle</button>}
 </>
}
const fields=['Seçenek adı','Başlangıç fiyatı (TL)','Ek giderler (TL)','Aylık gider (TL)','Önceliğimi karşılıyor mu?'];
const money=(x:number)=>x.toLocaleString('tr',{maximumFractionDigits:2})+' TL';
const empty=()=>['','','','','Belirsiz',''];
export function Compare(){
 const [rows,set]=useState([empty(),empty()]),[months,period]=useState('12');
 const slug=useSearchParams().get('konu')||'';
 const q=quickBySlug.get(slug);
 const rule=q?(topics as Record<string,string[]>)[q.topic]:null;
 const totals=rows.map(r=>Math.round((Number(r[1])+Number(r[2])+Number(months)*Number(r[3]))*100)/100);
 const valid=rows.every(r=>r[1]!==''&&r.slice(1,4).every(n=>Number(n)>=0&&Number(n)<=1e10))&&Number.isInteger(+months)&&+months>=1&&+months<=600;
 return <>
 {q&&rule&&<aside className="nd-note"><strong>{q.name} · {rule[0]}</strong><p>{rule[1]}</p><Link className="underline" href={q.href}>Listeye dön</Link></aside>}
 <label className="block max-w-xs">Kaç ay kullanacaksın?<input type="number" min="1" max="600" className="nd-input" value={months} onChange={e=>period(e.target.value)}/></label>
 <div className="nd-grid">{rows.map((r,i)=><fieldset className="nd-panel" key={i}><legend className="font-bold px-2">{i?'B':'A'} seçeneği</legend>
 {fields.map((f,j)=>{const props={className:'nd-input',value:r[j],onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLSelectElement>)=>set(rows.map((row,k)=>k===i?row.map((v,l)=>l===j?e.target.value:v):row))};
 return <label key={j}>{f}{j===4?<select {...props}>{['Belirsiz','Evet','Hayır'].map(n=><option key={n}>{n}</option>)}</select>:<input {...props} type={j?'number':'text'} min={0} step="any" placeholder={j===0?(i?'B':'A'):j===1?'Fiyatı yaz':'0'}/>}</label>})}
 {rule&&<label>{rule[2]}<textarea value={r[5]} onChange={e=>set(rows.map((row,k)=>k===i?[...row.slice(0,5),e.target.value]:row))} className="nd-input" rows={3} placeholder="Bu seçenek için aldığın yanıtı yaz"/></label>}
 <b>{valid?money(totals[i]):'—'}</b></fieldset>)}</div>
 <div className="nd-note" aria-live="polite">{valid?<><b>{totals[0]===totals[1]?'Toplam giderler eşit.':(totals[0]<totals[1]?rows[0][0]||'A':rows[1][0]||'B')+' için toplam gider '+money(Math.abs(totals[0]-totals[1]))+' daha düşük.'}</b>
 {rows.some(r=>r[4]!=='Evet')&&<p>Önceliğini karşılamayan veya belirsiz kalan seçeneği satın almadan önce doğrula.</p>}</>:'İki fiyatı da gir. Süre 1–600 tam ay, giderler sıfır veya pozitif olmalı.'}
 <p className="text-sm">Başlangıç fiyatına ek giderleri ve seçili ayların toplamını ekliyoruz. Boş ek giderler sıfır sayılır. Veriler tarayıcıda hesaplanır.</p></div>
 <button className="underline" onClick={()=>{set([empty(),empty()]);period('12')}}>Sıfırla</button>
 </>
}
export function Popular(){
 const [paths,update]=useState<string[]|null>(null);
 const [failed,fail]=useState(false);
 useEffect(()=>{fetch('/api/popular').then(r=>r.json()).then(x=>{if(!Array.isArray(x))throw Error();update(x)}).catch(()=>fail(true))},[]);
 const cards=paths?.flatMap(path=>all.filter(x=>x.href===path))||[];
 return <section className="nd-panel space-y-4">
 <h2>Bu hafta</h2>
 <p>Türkiye saatiyle pazartesiden beri site aramasından en az üç kez açılan rehberler. Tekrar açılışlar dahil, sayılar yaklaşık. Kişilerin yazdığı ifadeler gösterilmez.</p>
 {failed?'Liste şu anda alınamadı.':!paths?'Yükleniyor…':cards.length?<ol className="list-decimal pl-6">{cards.map(c=><li key={c.href}><Link className="underline" href={c.href}>{c.name}</Link></li>)}</ol>:'Henüz sıralama oluşturacak kadar seçim yok.'}
 <p><Link className="underline" href="/rehberler/">Tüm rehberleri keşfet →</Link></p>
 </section>
}
