import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import written from '@/data/written.json';
type Detail=Record<'focus'|'trial'|'scenario'|'mistake'|'cost'|'value'|'seller'|'question'|'answer'|'check1'|'check2'|'check3',string>;
import criteria from '@/data/criteria.json';
import methods from '@/data/methods.json';
import topics from '@/data/topics.json';
import notes from '@/data/shortNotes.json';
import paths from '@/data/readingPaths.json';
import Link from 'next/link';
import fields from '@/data/fieldGuides.json';
import groups from '@/data/fieldGroups.json';
import {quick,quickBySlug,sections} from '@/lib/catalog';
import {POSTS,postUrl} from '@/data/posts';
import {AMAZON_DISCLOSURE} from '@/lib/amazon';
import AffiliateLink from './AffiliateLink';
import Correction from './Correction';
import DecisionPad from './DecisionPad';
import ShortChecks from './ShortChecks';
type Entry=typeof fields[keyof typeof fields];
const referenceByGuide:Record<string,{url:string,label:string}>={
 'dis-beyazlaticilar':{url:'https://www.nhs.uk/tests-and-treatments/teeth-whitening/',label:'NHS · Diş beyazlatma öncesi değerlendirme'},
 'hoppalalar-ve-salincaklar':{url:'https://www.cpsc.gov/SafeSleep',label:'CPSC · Bebekler için güvenli uyku'},
};
const criteriaBySlug:Record<string,{axis:string,method:string,shop:boolean,second?:string,extra?:string}>=criteria;
const methodList:Record<string,typeof methods.plan>=methods;
const rules:Record<string,string[]>=topics;
export const guides:Record<string,Entry>={...fields};
for(const q of quick){
 const spec=criteriaBySlug[q.slug];
 if(!spec)continue;
 const m=methodList[spec.method];
 guides[q.slug]={group:'topic:'+q.topic,focus:spec.axis,trial:m.trial,cost:m.cost,mistake:m.risk,shop:spec.shop};
}
const sets:Record<string,typeof groups[keyof typeof groups]>=groups;
const upper=(s:string)=>s[0].toLocaleUpperCase('tr')+s.slice(1);
export default function FieldGuide({q,post}:{q:typeof quick[number];post:typeof POSTS[number]}){
 const {name,slug,href}=q;
 const reference=referenceByGuide[slug];
 const matched=POSTS.filter(p=>(paths[p.slug as keyof typeof paths].slugs as string[]).includes(slug));
 const read=matched.length?matched.slice(0,2):[post];
 const record=guides[slug];
 const also='also' in record?quickBySlug.get(record.also):null;

 const detail:Detail|undefined=Object.hasOwn(written,slug)?JSON.parse(readFileSync(join(process.cwd(),'src/data/detailed',slug+'.json'),'utf8')):undefined;
 const spec=detail?undefined:criteriaBySlug[slug];
 const {group,focus,trial,cost,mistake,shop}={...record,...detail};
 const [opening,example,ask]=rules[q.topic];
 const {scenario,seller}=detail??(spec?{scenario:example,seller:ask}:sets[group]);
 const note=spec&&notes[q.id];
 const words=slug.split('-').filter(w=>w.length>3);
 const relevance=(s:string)=>s.split('-').filter(w=>words.includes(w)).length;
 const peers=quick.filter(x=>x.slug!==slug&&(guides[x.slug]?.group===group||x.topic===q.topic))
 .sort((a,b)=>Number(b.topic===q.topic)-Number(a.topic===q.topic)||Number(b.written||b.expanded)-Number(a.written||a.expanded)||relevance(b.slug)-relevance(a.slug)||Math.abs(a.id-q.id)-Math.abs(b.id-q.id)).slice(0,3);
 const other=spec?.second;
 const questions=detail?[seller,'Bu teklifte '+cost+' dahil mi? Ayrıysa bedelini yazabilir misiniz?'] : [upper(focus)+' konusunda karşılaştırabileceğim ölçü, örnek veya açıklama var mı?',...(other?[upper(other)+' için bu seçeneğe ait bilgiyi paylaşabilir misiniz?']:[]),seller,spec?'Bu seçeneğin teslim dahil toplam bedelini ve ayrıca ödenecek kalemleri yazabilir misiniz?':upper(cost)+' fiyata dahil mi? Ayrıysa bedeli nedir?'];
 const checks=detail?[detail.check1,detail.check2,detail.check3,upper(cost)+' için olası tutarı kontrol ettim.','Satıcıdan yanıt aldım. '+seller]:['İlk kullanımda neyi başarmam gerektiğini yazdım.',upper(focus)+' için kabul edeceğim sonucu belirledim.',...(other?[upper(other)+' açısından iki seçeneğin farkını not ettim.']:[]),...trial.split('. ').map(x=>x.endsWith('.')?x:x+'.'),'İki seçeneği aynı koşullarda karşılaştırdım.',upper(cost)+' için tutarı öğrendim.','Teklifin kapsamını ve varsa değişiklik koşullarını okudum.'];
 const url='https://neleredikkat.com'+href;
 const schema={'@context':'https://schema.org','@type':'Article',headline:name+' seçim rehberi',url,description:name+' · '+focus+'. '+trial,dateModified:'2026-12-14',author:{'@type':'Organization',name:'Nelere Dikkat',url:'https://neleredikkat.com/hakkimizda/'}};
 if(detail && slug==='kulak-mumlari')return <article className="nd-library field">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({...schema,headline:name+' ve sağlık iddiaları'}).replace(/</g,'\\u003c')}}/>
 <header className="nd-banner"><Link className="underline" href="/rehberler/">Rehberler</Link><h1>{name}</h1><p className="text-xl">{focus}</p></header>
 <div className="grid lg:grid-cols-2 gap-5 items-start"><section className="nd-panel space-y-5">
 <h2>Sağlık uyarısı</h2><p>{trial}</p>
 <a className="underline" href="https://www.canada.ca/en/health-canada/services/medical-procedures/ear-candling.html">Health Canada · Kulak mumlarına ilişkin uyarı (İngilizce)</a>
 <h2>Tanıtımları değerlendirirken</h2><p>{scenario}</p><p>{mistake}</p>
 <h2>{cost}</h2><p>{detail.value}</p><p>{seller}</p>
 </section><ShortChecks slug={'written-'+slug} checks={checks.slice(0,3)}/></div>
 <section className="nd-panel space-y-3"><h2>{detail.question}</h2><p>{detail.answer}</p></section>
 <p>Bu rehber yapay zekâ desteğiyle hazırlandı. Tıbbi değerlendirme yerine geçmez. <Link className="underline" href="/metodoloji/">Yöntemimiz</Link></p>
 <Correction title={name} url={url}/></article>
 return <article className="nd-library field">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
 <header className="nd-banner">
 <Link className="underline" href={'/rehberler/?konu='+encodeURIComponent(q.topic)}>{sections[q.section]} / {q.topic}</Link>
 <h1>{name}</h1><p className="text-xl">Seçiminde ilk ölçüt · {focus}</p>
 <nav className="flex flex-wrap gap-3 mt-5"><a className="rounded-full px-4 py-2 bg-white text-emerald-900 font-bold" href="#checklist">Kontrol listesi</a><a className="border rounded-full px-4 py-2" href="#karar">Bana uygun mu?</a></nav></header>
 <div className="grid lg:grid-cols-2 gap-5 items-start"><div className="nd-panel space-y-5">
 <small>{spec?"Uygulamalı seçim rehberi":"Seçim rehberi"} {!detail&&"· 14 Aralık 2026"}</small><h2>{upper(focus)}</h2><p className="text-lg">{trial}</p>{reference&&detail&&<p className="text-sm">Kaynak · <a className="underline" href={reference.url} hrefLang="en">{reference.label} (İngilizce)</a></p>}{note&&<p className="rounded-xl bg-emerald-50 text-emerald-950 p-4">{note}</p>}
  {other&&<><h2>İkinci ölçüt · {upper(other)}</h2><p>{spec.extra}</p></>}
 <h2>{spec?opening:"Günlük kullanımda ne değişir?"}</h2><p>{scenario}</p>
 <aside className="rounded-xl bg-amber-50 text-amber-950 p-4"><strong>Sık yapılan hata</strong><p>{mistake}{!/[.!?]$/.test(mistake)&&'.'}</p></aside>
 <h2>Fiyat farkına değer mi?</h2>{detail?<p>{detail.value}</p>:spec?<><p>Hesaba katılacak kalem · <strong>{upper(cost)}</strong>. İki teklifte de bu kalemin tutarını öğren. Aşağıdaki hesaplayıcıda tek seferlik giderleri ve düzenli ödemeleri ayrı yaz.</p>
 <details><summary>Örnek bir karşılaştırma</summary><p>{['gıda','paket','meyve'].includes(spec.method)?'Bir paketin fiyatı 90 TL ve tamamından 6 porsiyon çıkıyor. Daha büyük paket 120 TL. Büyük paketten yalnızca 7 porsiyon kullanırsan porsiyon maliyeti 17,14 TL olur. Küçük pakette ise 15 TL. Büyük paket ancak 8 porsiyonu geçtiğinde avantajlı.':spec.method==='dijital'?'Aylık 150 TL ödeyerek altı ay kullanırsan toplam 900 TL tutar. Yıllık paket 1.200 TL ise sekiz ayda başa baş gelir. Yılın kalanında gerçekten ihtiyaç duyup duymayacağını düşün.':'İlk teklif 800 TL, ikincisi tüm masraflar dahil 950 TL olsun. İlk seçenekte 200 TL ek ödeme çıkarsa toplam 1.000 TL olur. Aradaki fark 150 TL olduğu için ek bedel bu eşiği geçtiğinde ikinci seçenek daha ucuzdur.'} Bunlar hesap örneği için varsayılan tutarlardır.</p></details></>:<p>Denemeyi önce elindeki çözümle tekrarla. Zorlandığın adımı yeni seçenek de çözemiyorsa satın almayı ertele. İkisi de işini görüyorsa {cost} için ayrıca ödeme gerekip gerekmediğini karşılaştır.</p>}
 <Link href={'/karsilastir/?konu='+slug} className="underline font-semibold">İki teklifi karşılaştır →</Link>
 </div><ShortChecks slug={(detail?'written-':'field-')+slug} checks={checks}/></div>
 <DecisionPad key={slug} {...{name,slug,focus:upper(focus),cost,questions}}/>
 <section className="nd-panel space-y-4"><h2>Sık sorulan sorular</h2>
  {detail&&<details open><summary>{detail.question}</summary><p>{detail.answer}</p></details>}
 <details><summary>Teklifleri hangi sırayla eleyebilirim?</summary><p>Önce {focus} için belirlediğin koşulu karşılamayanları ayır. Deneyemediğin seçeneğe soru işareti koy. Kalan teklifleri aynı süre ve kullanım sayısıyla hesapla.</p></details>
 {spec?<details><summary>{upper(focus)} hakkında bilgi bulamıyorsam ne sorayım?</summary><p>{questions[0]} {seller} Yanıtın seçtiğin seçeneğe ait olduğunu doğrula. Belirsizlik sürüyorsa bu noktayı karar formunda boş bırak.</p></details>:<details><summary>{upper(cost)} için bedel belirtilmemişse ne yapmalıyım?</summary><p>İlk hesapta yalnız kesin bedelleri kullan. Ardından ek kalem için yazılı fiyat alıp hesabı yenile. Sıralama değişiyorsa bu kalem netleşmeden karar verme.</p></details>}</section>
 {shop&&<section className="nd-panel space-y-3 print:hidden"><h2>Seçenekleri araştır</h2><p>{AMAZON_DISCLOSURE}</p>
 <AffiliateLink guide={slug} placement="field" className="nd-go" item={{label:name,query:name}}>Amazon’da {name.toLocaleLowerCase('tr')} ara ↗</AffiliateLink>
 {also&&<p>Gerekliyse birlikte değerlendir · <Link className="underline" href={also.href}>{also.name} rehberi</Link></p>}</section>}
 <section className="space-y-3"><h2>İlgili rehberler</h2><div className="nd-grid">{peers.map(x=><Link className="nd-panel" prefetch={false} key={x.slug} href={x.href}>{x.name} →<small className="block mt-2 font-normal">{upper(guides[x.slug].focus)}</small></Link>)}</div></section>
 {read.map(p=><Link key={p.slug} className="nd-panel" href={postUrl(p)}>Blog · {p.title} →</Link>)}
 {detail&&<p className="text-sm">Bu rehber yapay zekâ desteğiyle hazırlandı. Ürün testi içermez. Bilgileri satın almadan önce üreticinin belgeleriyle doğrulayabilirsin. <Link className="underline" href="/metodoloji/">Yöntemimiz</Link></p>}
  {spec&&<p className="text-sm">Bu sayfa, konuya özel seçim ölçütü ile ortak karşılaştırma yöntemlerinden oluşturuldu. Konu dizininde Google Ürün Taksonomisi ve editoryal başlıklar kullanılır. Bir ürün testi içermez. <Link className="underline" href="/metodoloji/">Nasıl hazırlıyoruz?</Link></p>}
 <Correction title={name} url={url}/>
 </article>
}
