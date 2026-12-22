'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Sparkles, X } from 'lucide-react';
import {quick} from '@/lib/catalog';
import {normalizeTurkish} from '@/lib/search';
import { GUIDES } from '@/data/guides';
import { PRODUCTS } from '@/data/products';
import { getAmazonSearches } from '@/data/amazonSearches';
import { AMAZON_DISCLOSURE } from '@/lib/amazon';
import AffiliateLink from './AffiliateLink';
import { useChecks, SaveGuide } from './ReadingList';

const options = GUIDES.filter(g => g.status === 'published' && g.slug.endsWith('-alirken') && g.checklistItems.length)
  .sort((a,b) => Number(PRODUCTS.some(p=>p.slug===b.slug)) - Number(PRODUCTS.some(p=>p.slug===a.slug)));
const choice = 'rounded-xl p-3 text-left border border-slate-200 dark:border-slate-600 hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950 text-sm font-semibold';
const action = 'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-bold text-sm bg-emerald-700 hover:bg-emerald-800 text-white';

export default function ShoppingQuiz() {
  const modal = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const [filter, setFilter] = useState('');
  const [guide, select] = useState(options[0]);
  const [limit, setLimit] = useState('');
  const [priority, choose] = useState('');
  const {checked,toggle} = useChecks(guide.slug);
  const matches = options.filter(g => [g.shortTitle,...g.aliases,...g.keywords].some(t =>
    t.toLocaleLowerCase('tr').includes(filter.trim().toLocaleLowerCase('tr'))));
  const extra=filter.trim()?quick.filter(g=>g.expanded&&normalizeTurkish(g.name).includes(normalizeTurkish(filter))).slice(0,8):[];
  const checks = [...guide.checklistItems].sort((a,b) => Number(b.id===priority)-Number(a.id===priority) ||
    Number(b.importance==='critical')-Number(a.importance==='critical'));
  const keyword = (value:string) => value.toLocaleLowerCase('tr').split(/[^a-zığüşöç0-9]+/).filter(w=>w.length>=4);
  const priorityWords = keyword(checks[0].text);
  const relevance = (query:string) => keyword(query).filter(w=>priorityWords.some(p=>p.startsWith(w.slice(0,4)))).length;
  const searches = [...getAmazonSearches(guide.slug)].sort((a,b)=>relevance(b.query)-relevance(a.query));
  function move(n:number) {
    setStep(n);
    modal.current?.scrollTo(0,0);
    heading.current?.focus();
  }
  return <>
    <button className="quiz-start" aria-haspopup="dialog" onClick={()=>modal.current?.showModal()}>
      <Sparkles size={18}/> 3 soruda listeni oluştur <ArrowRight size={17}/>
    </button>
    <dialog ref={modal} aria-label="Alışveriş asistanı" className="nd-modal" onClick={e=>{if(e.target===modal.current)modal.current.close()}}>
      <div className="p-5 sm:p-7 space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-300">
          {step>0 && <button aria-label="Geri" onClick={()=>move(step-1)}><ArrowLeft size={20}/></button>}
          Alışveriş asistanı · {step<3 ? (step+1)+'/3' : 'Sonuç'}
          <button className="ml-auto p-2" aria-label="Kapat" onClick={()=>modal.current?.close()}><X size={20}/></button>
        </div>
        <div className="h-1 rounded-full bg-slate-200"><div className="h-full bg-emerald-500 rounded-full motion-safe:transition-all" style={{width:Math.min(100,(step+1)*100/3)+'%'}}/></div>
        <h2 ref={heading} tabIndex={-1} className="text-2xl font-extrabold tracking-tight outline-none" aria-live="polite">
          {['Ne almak istiyorsun?', 'Bütçen ne kadar?', 'En önemli kontrolün hangisi?', 'Sana özel kontrol listesi'][step]}
        </h2>
        {step>0 && <p className="font-semibold text-sm">{guide.shortTitle}</p>}
        {step===0 && <>
          <input type="search" placeholder="Ürün ara…" aria-label="Ürün ara" className="w-full border rounded-xl p-3" value={filter} onChange={e=>setFilter(e.target.value)}/>
          <div className="grid grid-cols-2 gap-2 max-h-[40dvh] overflow-y-auto">
            {matches.map(g=><button className={choice} key={g.slug} onClick={()=>{select(g); choose('');move(1)}}>{g.shortTitle.replace(/ Alırken.*$/i,'')}</button>)}
          </div>
          {!!extra.length&&<div className="space-y-2"><p>Doğrudan karar listesine git</p>{extra.map(g=><Link onClick={()=>modal.current?.close()} key={g.slug} href={g.href} className="block underline">{g.name} →</Link>)}</div>}
          {!extra.length&&!matches.length && <p>Ürün bulunamadı. Daha kısa bir ad dene.</p>}
          <Link href="/ne-almaliyim/" className="block underline text-sm">Diğer karar rehberlerini keşfet</Link>
        </>}
        {step===1 && <form className="grid gap-4" onSubmit={e=>{e.preventDefault();move(2)}}>
          <label>Toplam üst sınır (TL)
            <input className="mt-2 border rounded-xl w-full p-3" type="number" min="1" max="999999999" step="1" required placeholder="Örn. 15000" value={limit} onChange={e=>setLimit(e.target.value)}/>
          </label>
          <button className={action}>Devam et <ArrowRight size={16}/></button>
          <button type="button" className="text-sm underline" onClick={()=>{setLimit('');move(2)}}>Henüz belirlemedim</button>
        </form>}
        {step===2 && <div className="grid gap-2">{guide.checklistItems.map(x=>
          <button key={x.id} className={choice} onClick={()=>{choose(x.id);move(3)}}>{x.text}</button>)}</div>}
        {step===3 && <>
          <div className="p-4 bg-emerald-50 text-emerald-950 text-sm rounded-xl">
            {limit ? <>Ek giderler için %10 ayırırsan ürün için en fazla <strong>{Math.floor(Number(limit)*.9).toLocaleString('tr')} TL</strong> kalır. Toplam sınırın {Number(limit).toLocaleString('tr')} TL.</> : 'İki teklif al ve ek giderleri de hesaba katarak toplam tutarları karşılaştır.'}
          </div>
          {checks.slice(0,3).map((x,i)=><label key={x.id} className={choice+' flex gap-3 cursor-pointer'}>
            <input type="checkbox" className="size-5 shrink-0 accent-emerald-700" checked={!!checked[x.id]} onChange={()=>toggle(x.id)}/>
            <span>{!i && <strong className="block text-emerald-700 dark:text-emerald-300">Önceliğin</strong>}{x.text}</span>
          </label>)}
          <div className="flex flex-wrap gap-2"><Link className={action} href={'/'+guide.categorySlug+'/'+guide.slug+'/#checklist'} onClick={()=>modal.current?.close()}>Tüm listeyi aç</Link><SaveGuide title={guide.shortTitle} slug={guide.slug}/></div>
          {!!searches.length && <div className="space-y-2 text-xs">
            <p>Seçenekleri karşılaştır. Güncel fiyatı ve özellikleri mağazada kontrol et.</p>
            {searches.map(s=><AffiliateLink key={s.query} item={s} placement="assistant" guide={guide.slug} className="inline-block font-bold underline mr-3">Amazon’da {s.label} ara</AffiliateLink>)}
            <p>{AMAZON_DISCLOSURE}</p>
          </div>}
          <button className="text-sm underline" onClick={()=>{setFilter('');setLimit('');move(0)}}>Baştan başla</button>
        </>}
      </div>
    </dialog>
  </>;
}
