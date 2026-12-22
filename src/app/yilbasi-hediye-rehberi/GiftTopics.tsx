'use client';

import { Children, useState, type ReactNode } from 'react';

export default function GiftTopics({topics,children}:{topics:string[]; children:ReactNode}) {
  const [selected,setSelected] = useState<string | null>(topics[0]);
  return <>
    <div className="flex flex-wrap gap-2" role="group" aria-label="Kullanım amacına göre hediye seç">
      {[...topics,null].map(topic=><button key={topic ?? 'all'} type="button"
        aria-pressed={selected===topic} onClick={()=>setSelected(topic)}
        className="rounded-full border border-slate-300 dark:border-slate-600 px-3 py-2 text-sm font-semibold hover:border-emerald-600 aria-pressed:bg-emerald-700 aria-pressed:text-white aria-pressed:border-emerald-700">
        {topic ?? 'Tümünü göster'}
      </button>)}
    </div>
    {Children.map(children,(child,i)=><div hidden={selected!==null && selected!==topics[i]}>{child}</div>)}
  </>;
}
