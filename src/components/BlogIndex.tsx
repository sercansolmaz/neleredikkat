'use client';
import { useState } from 'react';
import { Search, Calculator } from 'lucide-react';
import { POSTS } from '@/data/posts';
import { normalizeTurkish } from '@/lib/search';
import { Cards } from './BlogCards';

const topics=['Tümü',...new Set(POSTS.map(p=>p.topic))];
const indexed=[...POSTS].sort((a,b)=>b.updated.localeCompare(a.updated)).map(p=>({post:p,terms:normalizeTurkish([p.title,p.description,p.topic,...p.guides].join(' '))}));

export default function BlogIndex({tools}:{tools:string[]}){
  const [topic,select]=useState('Tümü');
  const [query,setQuery]=useState('');
  const [calculators,showTools]=useState(false);
  const words=normalizeTurkish(query).split(' ').filter(Boolean);
  const matches=indexed.filter(({post,terms})=>(!calculators||tools.includes(post.slug))&&words.every(w=>terms.includes(w))).map(x=>x.post);
  const posts=matches.filter(p=>topic==='Tümü'||p.topic===topic);
  function reset(){setQuery('');select('Tümü');showTools(false);}
  return <section className="space-y-5">
    <div className="flex flex-wrap items-center gap-3">
      <label className="flex flex-auto items-center gap-3 px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 focus-within:ring-2 ring-emerald-500 rounded-2xl">
        <Search size={19} className="text-emerald-600 shrink-0"/>
        <input className="min-w-0 w-full outline-none" type="search" aria-label="Blogda ara" placeholder="Konu veya ürün ara…" value={query} onChange={e=>setQuery(e.target.value)}/>
      </label>
      <button className="nd-choice inline-flex gap-2 items-center" aria-pressed={calculators} onClick={()=>showTools(!calculators)}><Calculator size={16}/>Hesaplama içerenler</button>
    </div>
    <div className="flex flex-wrap gap-2" role="group" aria-label="Blog konuları">
      {topics.map(t=><button key={t} className="nd-choice dark:border-emerald-600" onClick={()=>select(t)} aria-pressed={topic===t}>{t}</button>)}
    </div>
    <div className="flex justify-between gap-3 items-center">
      <h2 className="text-xl font-bold" aria-live="polite">{topic==='Tümü'?'Yazılar':topic} · {posts.length}</h2>
      {(query||calculators||topic!=='Tümü')&&<button className="text-sm underline" onClick={reset}>Filtreleri temizle</button>}
    </div>
    {posts.length?<Cards posts={posts} tools={tools}/>:<p>Bu seçimle eşleşen yazı yok. Daha kısa bir kelime dene veya filtreleri temizle.</p>}
    {posts.length>12&&<a href="#blog" className="block text-center underline py-3">Blog başına dön ↑</a>}
  </section>;
}
