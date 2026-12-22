'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { TrendingUp, ArrowUpRight, Search } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { GUIDES } from '@/data/guides';

export function ResultPhoto({href}:{href:string}) {
  const p = PRODUCTS.find(p=>href.endsWith('/'+p.slug+'/'));
  return <span aria-hidden className="size-10 shrink-0 mr-2 rounded-xl bg-slate-100 text-emerald-800 grid place-items-center">
    {p ? <span className="product-photo size-9" style={{backgroundPosition:(p.tile%4*100/3)+'% '+Math.floor(p.tile/4)*50+'%'}}/> : <Search size={17}/>}
  </span>
}

export function useWeekly() {
  const [top,setTop] = useState<string[]>([]);
  useEffect(()=>{
    const controller = new AbortController();
    fetch('/api/weekly',{signal:controller.signal}).then(r=>r.ok?r.json():[]).then(data=>{
      if(Array.isArray(data)) setTop(data.filter(s=>PRODUCTS.some(p=>p.slug===s)).slice(0,3));
    }).catch(()=>{});
    return ()=>controller.abort();
  },[]);
  return top;
}

export function Picks({top}:{top:string[]}) {
  const picks = top.length ? top.map(s=>PRODUCTS.find(p=>p.slug===s)!) : [PRODUCTS[7],PRODUCTS[2],PRODUCTS[1]];
  return <div className="picks">
    <span className="inline-flex gap-1.5 items-center"><TrendingUp size={17}/>{top.length?'Vitrinde bu hafta en çok incelenenler':'Editörün seçimi'}</span>
    {picks.map(p=>{
      const g=GUIDES.find(g=>g.slug===p.slug)!;
      return <Link key={p.slug} href={'/'+g.categorySlug+'/'+g.slug+'/'}>{p.title}<ArrowUpRight size={13}/></Link>
    })}
  </div>
}
