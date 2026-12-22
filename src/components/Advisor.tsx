'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {GUIDES} from '@/data/guides';
import fields from '@/data/fieldGuides.json';
import {quick} from '@/lib/catalog';
import {normalizeTurkish as fold} from '@/lib/search';
import {getAmazonSearches} from '@/data/amazonSearches';
import ShortChecks from './ShortChecks';
import AffiliateLink from './AffiliateLink';
import {AMAZON_DISCLOSURE} from '@/lib/amazon';
const records=[
 ...GUIDES.filter(g=>g.status==='published').map(g=>({name:g.shortTitle.replace(/ (alırken|seçerken|kiralarken|yaptırırken)$/i,''),slug:g.slug,href:'/'+g.categorySlug+'/'+g.slug+'/',tags:g.aliases,checks:g.checklistItems.map(x=>x.text)})),
 ...quick.filter(x=>x.expanded).map(q=>{const f=fields[q.slug as keyof typeof fields];return {name:q.name,slug:q.slug,href:q.href,tags:[] as string[],checks:[f.trial,'Şu hatadan kaçın — '+f.mistake.toLocaleLowerCase('tr')+'.','Teklifte ek gideri kontrol et — '+f.cost+'.']}})
].map(r=>({...r,terms:[r.name,...r.tags].map(fold).filter(t=>t.length>2)}));
const examples=['120 m² evde iki kedim var, robot süpürge arıyorum','Evde gece dijital piyano çalışacağım','İki kişi podcast kaydetmek için mikrofon istiyorum'];
function recommend(input:string){
 const text=fold(input),words=text.split(' ');
 const rank=records.map(item=>({item,score:Math.max(0,...item.terms.map((t,i)=>{
 const tokens=t.split(' ');
 return tokens.every(w=>words.some(x=>x===w||(w.length>=4&&x.startsWith(w))))?(text===t?100:0)+tokens.length*10+(i===0?3:0)+t.length/100:0;
 }))})).filter(x=>x.score).sort((a,b)=>b.score-a.score);
 const top=rank[0]?.item;
 if(!top)return null;
 const tips:string[]=[];
 const slug=top.slug;
 if(/supurge|hali-yikama/.test(slug)){
 if(/kedi|kopek|evcil|tuy/.test(text))tips.push('Tüy biriken halıda bir turdan sonra ruloyu kontrol et. Dolanan tüyü temizleme süresini de ölç.');
 const area=input.match(/(\d{1,4})\s*(?:m²|m2|metrekare)/i);
 if(area)tips.push(area[1]+' m² toplam alandan sabit mobilyaları ve girilmeyecek odaları çıkar. Kalan yüzeyde tek tur süresini karşılaştır.');
 if(/hali/.test(text))tips.push('En yüksek halı kenarını ölç ve saçaklı bölümde geçişi dene.');
 }
 if(/piyano|davul|gitar/.test(slug)&&/gece|sessiz|komsu/.test(text))tips.push('Kulaklık takılıyken tuş, tel veya pedal sesini yan odadan birine dinlet. Zemine geçen titreşimi ayrıca dene.');
 if(/mikrofon|podcast|mikser|ses-karti/.test(slug)&&/iki|2 |konuk/.test(text))tips.push('İki kişi aynı anda konuşurken sesleri ayrı kanallarda kaydet. Kurguda bir kişiyi bağımsız kısabildiğini dene.');
 if(/butce|ucuz|ekonomik/.test(text))tips.push('Kullanmak için zorunlu olan ek parçaları ilk ödemeye ekle. İsteğe bağlı parçaları ayır.');
 if(/seyahat|tasimak|yolculuk/.test(text))tips.push('Taşıyacağın ekipmanı tüm parçalarıyla tart. Çantadaki en dar açıklığı ölç.');
 const checks=[...tips,...top.checks.slice(0,5)];
 const field=fields[slug as keyof typeof fields];
 const options=field?.shop?[{label:top.name,query:top.name}]:getAmazonSearches(slug);
 const best=[...options].sort((a,b)=>fold(b.query).split(' ').filter(w=>words.includes(w)).length-fold(a.query).split(' ').filter(w=>words.includes(w)).length)[0];
 return {top,checks,other:rank.slice(1,4).map(x=>x.item),best};
}
export default function Advisor(){
 const [query,set]=useState(''),[submitted,run]=useState('');
 const [saved,load]=useState<string[]>([]);
 useEffect(()=>{function sync(){try{load(records.filter(r=>localStorage.getItem('nd-plan-v1:'+r.slug)).map(r=>r.slug))}catch{}}
 sync();window.addEventListener('pageshow',sync);return()=>window.removeEventListener('pageshow',sync)},[]);
 const r=submitted?recommend(submitted):null;
 return <div className="nd-library !p-0">
 <section className="nd-panel space-y-4"><h2>Nasıl kullanacağını anlat</h2><p>Ürün adını ve senin için önemli koşulları yaz. Rehberlerle eşleştirme bu cihazda yapılır.</p>
 <form onSubmit={e=>{e.preventDefault();run(query.trim())}}>
 <textarea aria-label="İhtiyacım" className="nd-input" rows={3} maxLength={360} placeholder={examples[0]} value={query} onChange={e=>{set(e.target.value);run('')}}/>
 <button disabled={!query.trim()} className="nd-go mt-2">Listemi hazırla</button></form>
 <div className="flex flex-wrap gap-2">{examples.map(s=><button className="text-left text-sm rounded-xl border px-3 py-2" key={s} onClick={()=>{set(s);run(s)}}>{s}</button>)}</div>
 {submitted&&!r&&<p role="status">Ürünü tanıyamadım. Daha kısa bir ad dene veya <Link href="/rehberler/" className="underline">dizine göz at</Link>.</p>}
 {r&&<div className="space-y-4"><Link className="nd-go" href={r.top.href}>{r.top.name} rehberine git →</Link>
 <ShortChecks key={submitted} slug="advisor" temporary checks={r.checks}/>
 {r.other.map(x=><Link key={x.href} href={x.href} className="block underline">{x.name} →</Link>)}
 {r.best&&<div className="text-sm"><p>{AMAZON_DISCLOSURE}</p><AffiliateLink className="underline font-bold" item={r.best} guide={r.top.slug} placement="assistant">Amazon’da {r.best.query} ara ↗</AffiliateLink></div>}
 <button className="underline print:hidden" onClick={()=>window.print()}>Listeyi yazdır / PDF</button></div>}</section>
 <section id="gecmis" className="nd-panel space-y-2"><h2>Karar geçmişim</h2>
 {saved.length?records.filter(r=>saved.includes(r.slug)).map(r=><Link key={r.slug} className="block underline" href={r.href+'#karar'}>{r.name} →</Link>):<p>Rehberde “Bu cihazda sakla” seçeneğiyle kaydettiğin kararlar burada görünür.</p>}
 </section></div>
}
