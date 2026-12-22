'use client';

import Link from 'next/link';
import { useState } from 'react';
import { House, Baby, Gift, Lightbulb, ArrowUpRight, ArrowRight, Scale } from 'lucide-react';
import { GIFT_GROUPS } from '@/data/giftGuide';
import { GUIDES } from '@/data/guides';
import { PRODUCTS } from '@/data/products';

const pairs = [
  {name:'Laptop / Tablet', products:[2,6], advice:['Uzun yazılar yazıyor veya masaüstü uygulamaları kullanıyorsan klavye ve yazılım uyumunu öne al.', 'Hareket hâlinde çizim ve okuma için ağırlığı ve kalem desteğini karşılaştır.']},
  {name:'Robot / Klasik süpürge', products:[7,8], advice:['Açık zeminlerde günlük temizlik için eşik yüksekliğini ve istasyon yerini ölç.', 'Koltuk ve merdivenlerde temizlik için başlıkları ve kablonun erişimini kontrol et.']}
];
function path(slug:string) {
  const g = GUIDES.find(g=>g.slug===slug && g.status==='published');
  return g ? '/'+g.categorySlug+'/'+slug+'/' : '/arama/?q='+encodeURIComponent(slug.replaceAll('-',' '));
}
const tips = [
  [ 'Telefonun güncelleme süresi', 'Destek süresi satın aldığın gün başlamayabilir. Modelin kalan güncelleme süresini kontrol et.',0 ],
  [ 'Makine için ne kadar yer var?', 'Gövde derinliğine ek olarak arkadaki hortum ve öndeki kapak için de boşluk bırak.',1 ],
  [ 'Kalem kutudan çıkıyor mu?', 'Tablet kalemi ayrı satılabilir. Uyumlu kalemin fiyatını da toplam bütçeye ekle.',6 ]
] as const;
export default function Discover() {
  const [pair,setPair] = useState(0);
  const [group,setGroup] = useState(0);
  const [tip,next] = useState(0);
  const selected = pairs[pair];
  const [title,body,tile] = tips[tip];
  return <section className="space-y-5 scroll-mt-24" id="kesfet">
    <h2 className="text-3xl tracking-tight font-extrabold">Nereden başlasam?</h2>
    <div className="grid sm:grid-cols-3 gap-3">
      <Link className="plan bg-emerald-100" href="/yolculuklar/yeni-evimi-kuruyorum/"><House/>Yeni ev kuruyorum <ArrowUpRight/></Link>
      <Link className="plan bg-indigo-100" href="/yolculuklar/bebek-geliyor/"><Baby/>Bebeğim olacak <ArrowUpRight/></Link>
      <a className="plan bg-rose-100" href="#hediye"><Gift/>Hediye arıyorum <ArrowUpRight/></a>
    </div>
    <div className="grid lg:grid-cols-[1.8fr_1fr] gap-5">
      <div className="rounded-3xl bg-white dark:bg-slate-800 p-5 sm:p-7 space-y-4 border border-slate-200 dark:border-slate-700">
        <h3 className="font-bold text-xl flex gap-2"><Scale/>Hangisini almalıyım?</h3>
        <div className="flex flex-wrap gap-2">{pairs.map((p,i)=><button key={p.name} className="nd-choice" aria-pressed={pair===i} onClick={()=>setPair(i)}>{p.name}</button>)}</div>
        <div className="grid sm:grid-cols-2 gap-3" aria-live="polite">{selected.products.map((id,i)=>{
          const p=PRODUCTS[id];
          return <Link href={path(p.slug)} key={id} className="block p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 hover:ring-2 ring-emerald-500">
            <div className="font-bold flex items-center gap-2">{p.title}<ArrowUpRight size={16}/></div>
            <p className="mt-2 text-sm leading-relaxed">{selected.advice[i]}</p>
          </Link>})}</div>
      </div>
      <div className="bg-amber-100 text-amber-950 rounded-3xl p-6 sm:p-8 flex flex-col gap-4">
        <h3 className="flex gap-2 font-bold"><Lightbulb/> Bunu biliyor muydun?</h3>
        <div className="flex-1" aria-live="polite"><Link className="font-extrabold text-2xl tracking-tight hover:underline" href={path(PRODUCTS[tile].slug)}>{title}</Link><p className="mt-2 leading-relaxed">{body}</p></div>
        <button className="font-bold text-sm flex gap-2 items-center" onClick={()=>next((tip+1)%tips.length)}>Başka bir ipucu <ArrowRight size={16}/></button><Link href="/bunu-biliyor-muydun/" className="underline text-sm">Bilgi kütüphanesini aç</Link>
      </div>
    </div>
    <div id="hediye" className="scroll-mt-24 bg-rose-50 text-slate-900 rounded-3xl p-5 sm:p-7 space-y-5">
      <h3 className="text-xl font-bold flex items-center gap-2"><Gift/>Kime hediye alıyorsun?</h3>
      <div className="flex flex-wrap gap-2">{GIFT_GROUPS.map((g,i)=><button key={g.id} aria-pressed={i===group} onClick={()=>setGroup(i)} className="nd-choice">{g.title}</button>)}</div>
      <div className="grid md:grid-cols-3 gap-3" aria-live="polite">{GIFT_GROUPS[group].ideas.filter(idea=>idea.guideSlug).slice(0,3).map(idea=>
        <Link href={path(idea.guideSlug!)} key={idea.name} className="bg-white p-4 rounded-2xl hover:ring-2 ring-rose-300">
          <strong className="flex gap-2 items-center">{idea.name}<ArrowUpRight size={16}/></strong><p className="text-sm mt-2">{idea.checkTip}</p>
        </Link>)}</div>
      <Link href={`/hediye-rehberi/#${GIFT_GROUPS[group].id}`} className="text-sm underline font-bold">{GIFT_GROUPS[group].ideas.length > 3 ? `Bu gruptaki ${GIFT_GROUPS[group].ideas.length} fikri gör` : "Tüm hediye fikirlerini gör"}</Link>
    </div>
  </section>
}
