'use client';
import {useState,useEffect} from 'react';
export default function ShortChecks({slug,checks,temporary=false}:{slug:string;checks:string[];temporary?:boolean}) {
 const [bits,setBits]=useState(0);
 const key='nd-mini-'+slug;
 useEffect(()=>{if(temporary)return;try{const n=Number(localStorage.getItem(key)); if(n)queueMicrotask(()=>setBits(n))}catch{}},[key,temporary]);
 function change(n:number){setBits(n);if(temporary)return;try{if(n)localStorage.setItem(key,String(n));else localStorage.removeItem(key)}catch{}}
 const count=checks.filter((_,i)=>bits&(1<<i)).length;
 return <section id="checklist" className="nd-panel space-y-4 scroll-mt-24">
 <div className="flex flex-wrap gap-3 justify-between"><h2>Karar listem</h2><span aria-live="polite">{count} / {checks.length}</span></div>
 <progress aria-label="Tamamlanan kontroller" className="w-full accent-emerald-700 h-2" value={count} max={checks.length}/>
 {checks.map((x,i)=><label key={i} className="flex gap-3 items-start cursor-pointer"><input type="checkbox" className="mt-1 size-5 shrink-0 accent-emerald-700" checked={!!(bits&(1<<i))} onChange={()=>change(bits^(1<<i))}/>{x}</label>)}
 <button className="text-sm underline" onClick={()=>change(0)}>Listeyi sıfırla</button>
 </section>
}
