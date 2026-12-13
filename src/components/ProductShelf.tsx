'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ListChecks, ChevronDown, ChevronUp } from 'lucide-react';

type Item = { slug: string; title: string; hint: string; href: string; count: number; group: string; tile: number };

export default function ProductShelf({ items }: { items: Item[] }) {
  const [group, setGroup] = useState('Tümü');
  const [expanded, setExpanded] = useState(false);
  const filtered = group === 'Tümü' ? items : items.filter(item => item.group === group);
  const visible = expanded ? filtered : filtered.slice(0, 8);
  return (
    <section id="urunler" className="scroll-mt-24">
      <div className="flex flex-wrap gap-4 justify-between items-center mb-6">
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
      <div aria-live="polite" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {visible.map(item => (
          <Link key={item.slug} href={item.href} className="group rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2 sm:p-3 flex flex-col hover:border-emerald-500 hover:shadow-lg transition-shadow">
            <div className="product-stage relative rounded-xl sm:rounded-2xl overflow-hidden flex justify-center items-center" data-tone={item.tile % 4}>
              <span className="product-photo motion-safe:transition-transform motion-safe:group-hover:scale-105" aria-hidden style={{ backgroundPosition: ((item.tile % 4) * 100 / 3) + '% ' + Math.floor(item.tile / 4) * 50 + '%' }} />
              <ArrowUpRight className="absolute top-2 right-2 sm:top-3 sm:right-3 w-6 h-6 sm:w-8 sm:h-8 rounded-full p-1 sm:p-1.5 bg-white text-slate-700 group-hover:bg-emerald-700 group-hover:text-white" />
            </div>
            <div className="flex flex-1 flex-col px-1 sm:px-2 pt-3 sm:pt-4 pb-2">
              <h3 className="font-bold tracking-tight text-base sm:text-xl leading-tight">{item.title}</h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300 mb-4">{item.hint}</p>
              <span className="mt-auto flex gap-1.5 items-center text-xs font-semibold text-emerald-800 dark:text-emerald-300"><ListChecks size={16}/>{item.count} maddelik liste</span>
            </div>
          </Link>
        ))}
      </div>
      {filtered.length > 8 && <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 mx-auto mt-5 text-sm font-semibold py-3 px-5 rounded-full border border-slate-300 hover:border-emerald-600 dark:border-slate-600">
        {expanded ? <>Daha az göster <ChevronUp size={16}/></> : <>Diğer {filtered.length - 8} ürünü göster <ChevronDown size={16}/></>}
      </button>}
    </section>
  );
}
