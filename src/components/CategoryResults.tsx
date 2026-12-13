'use client';

import { Fragment, useState, type ReactNode } from 'react';
import { Search, X } from 'lucide-react';
import { normalizeTurkish } from '@/lib/search';

type Entry = {slug: string; terms: string; card: ReactNode};

export default function CategoryResults({ name, entries }: { name: string; entries: Entry[] }) {
  const [query, setQuery] = useState('');
  const words = normalizeTurkish(query).split(' ').filter(Boolean);
  const matches = entries.filter(entry => words.every(word => entry.terms.includes(word)));
  return (
    <section className="space-y-5">
      <div className="flex flex-wrap gap-4 justify-between items-center">
        <h2 aria-live="polite" className="text-xl font-bold">{matches.length} rehber</h2>
        <div className="relative w-full sm:max-w-sm">
          <Search aria-hidden size={18} className="absolute left-4 top-4 text-emerald-600" />
          <input value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => { if (e.key === 'Escape') setQuery(''); }}
            aria-label={name + ' kategorisinde ara'} placeholder="Bu kategoride ara"
            className="w-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl py-3 px-11 focus:outline-emerald-600" />
          {query && <button className="absolute right-1 top-1 p-3" aria-label="Aramayı temizle" onClick={() => setQuery('')}><X size={18}/></button>}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {matches.map(item => <Fragment key={item.slug}>{item.card}</Fragment>)}
      </div>
      {!matches.length && <p>Bu kategoride eşleşme yok. <a className="underline text-emerald-700 dark:text-emerald-300" href={'/arama/?q=' + encodeURIComponent(query.trim())}>Tüm sitede ara</a></p>}
    </section>
  );
}
