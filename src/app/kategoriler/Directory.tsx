'use client';
import { type ReactNode, useState } from 'react';
import Link from 'next/link';
import { Search, ArrowUpRight } from 'lucide-react';
import { normalizeTurkish, searchDecisionContent } from '@/lib/search';

type Department = {name:string; id:string; groups:{
  title:string; guides:{name:string; slug:string; href:string; terms:string}[]
}[]};

export default function Directory({catalog,children}:{catalog:Department[];children:ReactNode}){
  const [query,setQuery]=useState('');
  const terms=normalizeTurkish(query).split(' ').filter(Boolean);
  const mini=terms.length?searchDecisionContent(query,40).filter(x=>x.href.startsWith('/rehberler/')&&x.type==='guide').slice(0,12):[];
  const results=catalog.map(d=>({...d,groups:d.groups.map(group=>({...group,
    guides:group.guides.filter(g=>{
      const text=normalizeTurkish([d.name,group.title,g.name,g.slug,g.terms].join(' '));
      return terms.every(term=>text.includes(term));
    })
  })).filter(g=>g.guides.length)})).filter(d=>d.groups.length);
  return <>
    <div className="flex gap-3 p-4 items-center rounded-2xl bg-white dark:bg-slate-800 border border-emerald-500">
      <Search size={20} className="text-emerald-600"/>
      <input type="search" value={query} onChange={e=>setQuery(e.target.value)} aria-label="Kategorilerde ara"
        placeholder="Kitap, kedi, ajanda…" className="min-w-0 flex-1"/>
      {query && <button onClick={()=>setQuery('')} className="text-sm underline">Temizle</button>}
    </div>
    {!terms.length ? children : <p role="status">{results.length ? results.flatMap(d=>d.groups.flatMap(g=>g.guides)).length+' ayrıntılı rehber bulundu':mini.length?'Rehberler bulundu':'Sonuç bulunamadı. Daha kısa bir ürün adı dene.'}</p>}
    {!!mini.length&&<section className="space-y-3"><h2 className="text-xl font-bold">Seçim rehberleri</h2>
    <div className="nd-grid">{mini.map(x=><Link key={x.href} href={x.href} prefetch={false} className="nd-panel">{x.title} ↗</Link>)}</div>
    <Link className="underline" href={'/rehberler/?q='+encodeURIComponent(query)}>Dizinde ara</Link></section>}
    {results.map(d=><section key={d.id} id={d.id} className="scroll-mt-24 space-y-4 pt-4">
      <h2 className="font-bold text-2xl tracking-tight">{d.name}</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {d.groups.map(group=><div key={group.title} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 px-5 py-4">
          <h3 className="font-bold text-emerald-800 dark:text-emerald-300 mb-2">{group.title}</h3>
          {group.guides.map(g=><Link key={g.slug} prefetch={false} href={g.href} className="flex justify-between gap-2 items-center text-sm py-3 border-b border-slate-100 dark:border-slate-700 last:border-0 hover:underline">
            {g.name}<ArrowUpRight size={16} className="shrink-0"/>
          </Link>)}
        </div>)}
      </div>
    </section>)}
  </>;
}
