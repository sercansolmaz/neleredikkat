import {Expense} from './DecisionPad';
import fields from '@/data/fieldGuides.json';
import {Suspense} from 'react';
import Link from 'next/link';
import {library,quick} from '@/lib/catalog';
import {TOOLS} from '@/data/tools';
import {GUIDES} from '@/data/guides';
import {GIFT_GROUPS} from '@/data/giftGuide';
import {POSTS,postUrl} from '@/data/posts';
import {articleMath} from '@/data/articleMath';
import {Directory,Finder,Compare,Popular} from './LibraryTools';
import ContactForm from './ContactForm';
import topics from '@/data/topics.json';
import terms from '@/data/terms.json';

const info=[
 ['Rehberleri nasıl kullanabilirim?','Önce kullanım amacını belirle. Kontrol listesini işaretle ve toplam maliyeti hesapla.','rehberler'],
 ['Rehber türleri nasıl ayrılıyor?','Uygulamalı rehberlerde konu için seçilen ölçüte göre ortak karşılaştırma yöntemleri ve hesap örnekleri gösterilir. Ayrıntılı rehberlerde ayrıca ürüne özel deneme ve hata örnekleri bulunur.','metodoloji'],
 ['Kayıtlarım başka cihazda görünür mü?','Kontrol işaretlerin ve kayıtlı rehberlerin bu tarayıcıda saklanır. Tarayıcı verilerini silersen veya farklı bir cihaz açarsan aktarılmaz.','gizlilik'],
 ['İki seçeneğin gerçek maliyetini nasıl karşılaştırırım?','Aynı kullanım süresi için ilk ödemeyi, ek giderleri ve aylık tutarı karşılaştır. Kararını vermeden önce ikisinin de ihtiyacına uyduğunu işaretle.','karsilastir'],
 ['Buradan ürün sipariş edebilir miyim?','Site sipariş veya ödeme almaz. Mağaza bağlantısı varsa fiyat, teslimat ve satıcı bilgisini mağazada kontrol edebilirsin.','baglanti-aciklamasi'],
 ['Amazon bağlantılarından gelir elde ediyor musunuz?','Uygun satın almalardan komisyon kazanabiliriz. Rehberin amacı seçim ölçütlerini açıklamaktır. Bağlantılar iş ortaklığı etiketi taşır.','baglanti-aciklamasi'],
 ['Hesaplamalardaki fiyatlar güncel mi?','Yazılardaki örnek tutarlar hesap yöntemini göstermek içindir. Kendi teklifini ve kullanım miktarını gir.','hesaplamalar'],
 ['Yanlış bir bilgi gördüğümde ne yapmalıyım?','Sayfa sonundaki düzeltme kutusuna hangi ifadeyi kontrol etmemiz gerektiğini yaz. Sayfa adresi otomatik eklenir.','iletisim'],
 ['Aradığım rehber yoksa ne yapabilirim?','Ürün adını, nasıl kullanacağını ve zorlandığın kararı gönder. Kişisel belge veya ödeme bilgisi ekleme.','rehber-talep-et']
];
const privacy=[
 ['Bu siteyi kullanırken','Nelere Dikkat, alışveriş rehberleri ve karar araçları sunar. Site üzerinde sipariş verilmez. Sayfalar Cloudflare üzerinden sunulur. Bir sayfa istediğinde bağlantı adresi, istenen sayfa ve tarayıcı bilgileri ağ hizmetleri tarafından işlenebilir.'],
 ['Cihazında tutulan bilgiler','Karar notları, tutarlar ve yanıtlar yalnızca kaydetmeyi seçtiğinde bu tarayıcıya yazılır. Kaydı ilgili rehberde silebilirsin. Asistana yazdığın metin tarayıcıda işlenir. WhatsApp bağlantısını açarsan hazır sorular ve başlık WhatsApp’a iletilir. Tema tercihin, kayıtlı rehberlerin ve işaretlediğin maddeler tarayıcının yerel depolamasında saklanır. İlgili listeden kaldırabilir veya tarayıcı ayarlarında bu siteye ait verileri temizleyebilirsin. Karşılaştırma merkezine yazdığın tutarlar sayfa içinde hesaplanır.'],
 ['Aramalar ve ilgi sıralaması','Arama sonuç sayfasında yazdığın ifade adres satırına eklenir. Yeni arama istatistiklerinde yalnızca katalogdaki rehber seçimi ve haftalık sayaç tutulur. Popülerlik listesinde en az üç açılış gerekir. Haftalık sayaçlar son kayıtlarından sekiz gün sonra silinir. Önceki sürümde kaydedilmiş arama ifadeleri editör erişimine açık olabilir. Aramalara kişisel bilgi yazma.'],
 ['İletişim ve düzeltmeler','Ad, e-posta, konu ve yazdığın mesaj, kullandığın forma göre forms.neleredikkat.com üzerinden ekibe iletilir. Düzeltmelerde sayfanın başlığı ve adresi de eklenir. Bu bilgiler talebini incelemek ve yanıtlamak için kullanılır. Kimlik, sağlık, parola veya ödeme bilgisi gönderme.'],
 ['Ölçüm ve mağaza bağlantıları','Simple Analytics ile dar ve geniş ekranlarda rehberde ilerleme, kontrol listesine başlama ve tamamlama, karar aracını kullanma, hesap alanını değiştirme ve Amazon bağlantısı tıklamaları sayılır. Bu olaylara cevaplarını, tuttuğun notları veya girdiğin miktarları eklemeyiz. Uygun rehberlerde kategori seçenekleri için site sunucusu Amazon’a önceden belirlenmiş bir ürün terimi iletir. Amazon bağlantısını açtığında mağazanın veri uygulamaları geçerlidir. Bağlantıdaki iş ortaklığı kodu siteye aittir.'],
 ['Sorular ve talepler','Hakkındaki bir kaydın incelenmesi, düzeltilmesi veya silinmesi için info@neleredikkat.com adresine yazabilirsin. Kaydı bulmaya yetecek kısa bir açıklama ve yaklaşık tarih ekle.']
];
import summaries from '@/data/written.json';
const upgraded=quick.filter(q=>q.expanded||q.written).map(q=>({title:q.name,body:q.written?summaries[q.slug as keyof typeof summaries]:fields[q.slug as keyof typeof fields].trial,href:q.href,tag:q.topic}));
const published=GUIDES.filter(g=>g.status==='published');
const href=(g:typeof published[number])=>'/'+g.categorySlug+'/'+g.slug+'/';
const known:Record<string,string>={'Gitar kaposu':'gitar-kaposu','Telefon gimbalı':'telefon-gimbali','Masa tipi mikrofon kolu':'mikrofon-kolu','Klipli akort cihazı':'gitar-akort-aletleri','Görüntü yakalama kartı':'goruntu-yakalama-karti','Dijital metronom':'metronom','XLR mikrofon kablosu':'mikrofon-kablosu','Video hafıza kartı':'hafiza-karti','Taşınabilir ses kayıt cihazı':'ses-kayit-cihazi'};
function Contents({slug}:{slug:string}){
 switch(slug){
 case 'rehberler':return <><Directory/><details className="nd-panel"><summary>Konularına göre {upgraded.length} ayrıntılı seçim rehberi</summary>{[...new Set(upgraded.map(x=>x.tag))].map(t=><details key={t} className="pl-4 py-2"><summary>{t}</summary>{upgraded.filter(x=>x.tag===t).map(x=><Link key={x.href} prefetch={false} className="block py-1 underline" href={x.href}>{x.title}</Link>)}</details>)}</details></>;
 case 'yeni-rehberler':return <Directory fresh={slug==='yeni-rehberler'}/>;
 case 'karsilastir':return <><Suspense fallback={<p>Karşılaştırma hazırlanıyor…</p>}><Compare/></Suspense><h2>İhtiyaca göre karşılaştırmalar</h2><div className="nd-grid">{POSTS.filter(p=>/ (mi|mı|mu|mü) /i.test(p.title)).map(p=><Link key={p.slug} className="nd-panel" href={postUrl(p)}>{p.title}</Link>)}</div></>;
 case 'gizlilik':return <><p>Güncelleme · 21 Aralık 2026</p>{privacy.map(([title,body])=><section className="nd-panel space-y-3" key={title}><h2>{title}</h2><p>{body}</p></section>)}<Link href="/iletisim/" className="nd-go">İletişim formunu aç</Link></>;
 case 'sik-sorulan-sorular':return <>{info.map(([title,body,link])=><details key={title} className="nd-panel space-y-3"><summary>{title}</summary><p>{body}</p><Link className="underline" href={'/'+link+'/'}>İlgili sayfaya git →</Link></details>)}</>;
 case 'en-cok-arastirilanlar':return <Popular/>;
 case 'rehber-talep-et':return <><aside className="nd-note">Örneğin “Evde sessiz prova için elektronik davul bakıyorum. Pedal sesi ve katlama alanını nasıl kıyaslarım?” diye yazabilirsin.</aside><ContactForm initial="rehber-talebi"/></>;
 case 'sozluk':return <Finder cards={terms.map(([title,body,tag])=>({title,body,tag}))}/>;
 case 'guncellenen-rehberler':return <Finder cards={[...upgraded.map(c=>({...c,tag:"14.12.2026"})),...[...published].sort((a,b)=>b.lastUpdated.localeCompare(a.lastUpdated)).map(g=>({title:g.title,body:g.description,href:href(g),tag:g.lastUpdated.split('-').reverse().join('.')}))]}/>;
 case 'bunu-biliyor-muydun':return <Finder cards={[...upgraded,...published.flatMap(g=>g.redFlags.slice(0,4).map(f=>({title:f.title,body:f.explanation,href:href(g)+'#riskler',tag:g.shortTitle}))),...Object.entries(topics).map(([tag,[title,body]])=>({tag,title,body,href:'/rehberler/?konu='+encodeURIComponent(tag)}))]}/>;
 case 'hesaplamalar':return <><Expense/><Finder cards={[...TOOLS.map(t=>({title:t.title,body:t.description,href:t.href,tag:'Karar aracı'})),...POSTS.filter(p=>articleMath[p.slug]).map(p=>({title:p.title,body:p.description,tag:p.topic,href:postUrl(p)+'#hesap'}))]}/></>;
 case 'hediye-rehberi':return <><Link className="nd-panel" href="/yilbasi-hediye-rehberi/">Yılbaşı için hediye seçiyorsan özel listeye göz at →</Link><nav className="flex gap-4 flex-wrap">{GIFT_GROUPS.map(g=><a className="underline" href={'#'+g.id} key={g.id}>{g.title}</a>)}</nav>
 {GIFT_GROUPS.map(g=><section key={g.id} className="scroll-mt-24" id={g.id}><h2>{g.title}</h2><p className="my-3">{g.intro}</p>
 <Finder gifts cards={g.ideas.map(i=>{
 const full=published.find(x=>x.slug===i.guideSlug);
 const mini=quick.find(x=>x.slug===known[i.name]||x.name.toLocaleLowerCase('tr')===i.name.toLocaleLowerCase('tr'));
 return {title:i.name,body:i.why,tag:i.topic,tip:i.checkTip,href:full?href(full):mini?.href}
 })}/></section>)}</>;
 }
}
export function meta(slug:string){
 const [,title,description]=library.find(x=>x[0]===slug)!;
 const url='/'+slug+'/';
 return {title,description,alternates:{canonical:url},openGraph:{title,description,url,images:['/og/kategoriler.png']}};
}
export default function Library({slug}:{slug:string}){
 const {title,description}=meta(slug);
 return <div className="nd-library"><header className="nd-banner"><Link href="/">Nelere Dikkat</Link> / Kütüphane<h1>{title}</h1><p>{description}</p></header><Contents slug={slug}/></div>
}
