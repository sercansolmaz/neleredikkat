'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ListChecks, ChevronDown, ChevronUp, X, TriangleAlert } from 'lucide-react';
import { GUIDES } from '@/data/guides';
import { useWeekly, Picks } from './Highlights';
import { Resume, SaveGuide, useChecks } from './ReadingList';

type Item = {
  slug: string; title: string; hint: string; href: string; minutes: number; count: number; group: string; tile: number;
  preview: {id: string; text: string}[]; risk?: string;
};

function Photo({ item }: {item: Item}) {
  return <span className="product-photo motion-safe:transition-transform motion-safe:group-hover:scale-105" aria-hidden
    style={{backgroundPosition: ((item.tile % 4) * 100 / 3) + '% ' + Math.floor(item.tile / 4) * 50 + '%'}} />;
}

function Preview({ item, close }: {item: Item; close: () => void}) {
  const { checked, toggle } = useChecks(item.slug);
  const done = item.preview.filter(x => checked[x.id]).length;
  return <div className="p-5 sm:p-7">
    <div className="flex items-center gap-3">
      <div className="w-16 rounded-2xl bg-emerald-50"><Photo item={item}/></div>
      <div className="flex-1">
        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">Hızlı kontrol</p>
        <h2 className="font-extrabold text-xl sm:text-2xl">{item.title}</h2>
      </div>
      <button aria-label="Kapat" onClick={close} className="p-2"><X size={21}/></button>
    </div>
    <div className="flex justify-between mt-6 mb-3 text-sm font-semibold">
      <span>Önce bunları kontrol et</span><span aria-live="polite">{done} / {item.preview.length}</span>
    </div>
    <div className="h-1.5 bg-slate-200 rounded-full mb-4"><div className="rounded-full h-full bg-emerald-600 motion-safe:transition-all" style={{width:done/item.preview.length*100+'%'}}/></div>
    <div className="space-y-2">
      {item.preview.map(check => <label key={check.id} className="flex items-start gap-3 p-3 rounded-xl cursor-pointer text-sm leading-relaxed border border-slate-200 dark:border-slate-600 has-checked:border-emerald-500 has-checked:bg-emerald-50 dark:has-checked:bg-emerald-950">
        <input type="checkbox" checked={!!checked[check.id]} onChange={() => toggle(check.id)} className="size-5 mt-0.5 shrink-0 accent-emerald-700" />
        {check.text}
      </label>)}
    </div>
    {item.risk && <p className="mt-4 mb-5 text-sm flex gap-2 bg-amber-50 text-amber-950 rounded-xl p-3"><TriangleAlert size={17} className="mt-0.5 shrink-0"/>{item.risk}</p>}
    <div className="flex flex-wrap items-center gap-2 mt-5">
      <Link href={item.href + '#checklist'} onClick={close} className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-sm font-semibold">
        Tüm listeyi aç ({item.count}) <ArrowRight size={16}/>
      </Link>
      <SaveGuide slug={item.slug} title={item.title}/>
    </div>
  </div>;
}

export default function ProductShelf({ items }: { items: Item[] }) {
  const top = useWeekly();
  const [group, setGroup] = useState('Tümü');
  const [expanded, setExpanded] = useState(false);
  const [preview, setPreview] = useState<Item | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const filtered = group === 'Tümü' ? items : items.filter(item => item.group === group);
  const visible = expanded ? filtered : filtered.slice(0, 8);

  return (
    <section id="urunler" className="scroll-mt-24">
      <Picks top={top}/>
      <Resume guides={GUIDES}/>
      <div className="flex flex-wrap gap-4 justify-between items-center mb-5">
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Ürün rehberleri</h2>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Ürünleri filtrele">
          {['Tümü', ...new Set(items.map(item => item.group))].map(label =>
            <button key={label} type="button" aria-pressed={group === label}
              onClick={() => { setGroup(label); setExpanded(false); }}
              className="rounded-full px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold bg-white text-slate-600 border border-slate-200 hover:border-emerald-500 aria-pressed:bg-slate-900 aria-pressed:text-white aria-pressed:border-slate-900 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-200 dark:aria-pressed:bg-emerald-700">
              {label}
            </button>)}
        </div>
      </div>
      <div aria-live="polite" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
        {visible.map(item => (
          <article key={item.slug} className="nd-tile relative rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2 sm:p-3 flex flex-col">
            <Link href={item.href} className="group flex flex-1 flex-col">
              <div className="product-stage relative rounded-xl sm:rounded-2xl overflow-hidden flex justify-center items-center" data-tone={item.tile % 4}>
                <Photo item={item}/>
                {top.includes(item.slug) ? <span className="nd-badge">Popüler</span> :
                  item.tile===1 && <span className="nd-badge">Editörün seçimi</span>}
              </div>
              <div className="px-1 sm:px-2 pt-3 sm:pt-4 pb-3">
                <h3 className="font-bold tracking-tight text-base sm:text-xl leading-tight flex items-center justify-between gap-1 group-hover:text-emerald-700 dark:group-hover:text-emerald-300">
                  {item.title}<ArrowUpRight className="hidden sm:block shrink-0" size={18}/>
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.hint}</p>
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-300 mt-3">{item.count} madde · {item.minutes} dk okuma</p>
              </div>
            </Link>
            <div className="absolute top-3 right-3 sm:top-5 sm:right-5"><SaveGuide slug={item.slug} title={item.title} compact/></div>
            <button type="button" aria-haspopup="dialog" aria-label={item.title + ' hızlı kontrol'}
              onClick={() => { setPreview(item); dialog.current?.showModal(); }}
              className="mx-1 sm:mx-2 flex items-center justify-between py-3 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-300 hover:underline border-t border-slate-100 dark:border-slate-700">
              <span className="flex items-center gap-1.5"><ListChecks size={17}/>Hızlı kontrol</span>
              <ArrowRight size={16}/>
            </button>
          </article>
        ))}
      </div>
      {filtered.length > 8 && <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 mx-auto mt-5 text-sm font-semibold py-3 px-5 rounded-full border border-slate-300 hover:border-emerald-600 dark:border-slate-600">
        {expanded ? <>Daha az göster <ChevronUp size={16}/></> : <>Diğer {filtered.length - 8} ürünü göster <ChevronDown size={16}/></>}
      </button>}
      <dialog className="nd-modal" ref={dialog} aria-label="Hızlı kontrol"
        onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
        {preview && <Preview item={preview} close={() => dialog.current?.close()}/>}
      </dialog>
    </section>
  );
}
