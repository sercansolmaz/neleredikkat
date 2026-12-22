'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Plus, Pause, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import SearchBar from './SearchBar';
import ShoppingQuiz from './ShoppingQuiz';

import { scenes } from './heroScenes';

const intervalMs = 7000;

type Product = {slug:string; href:string; tile:number};

export default function ShoppingHero({count,categories,products}:{
  count:number; categories:number; products:Product[];
}) {
  const [index,setIndex]=useState(0);
  const [paused,setPaused]=useState(false);
  const [reading,setReading]=useState(false);
  const [focused,setFocused]=useState(false);
  const [visible,setVisible]=useState(false);
  const hero=useRef<HTMLElement>(null);
  const scene=scenes[index];
  const items=scene.items.map(item=>({
    ...item, ...products.find(p=>p.slug===item.slug)!
  }));
  function step(delta:number) {
    setIndex(current=>(current+delta+scenes.length)%scenes.length);
    setPaused(true);
  }
  const running=visible && !paused && !reading && !focused;

  useEffect(()=>{
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    const preference=()=>setPaused(motion.matches);
    preference();
    motion.addEventListener('change',preference);
    let inView=false;
    const update=()=>setVisible(inView && !document.hidden);
    const observer=new IntersectionObserver(([entry])=>{
      inView=entry.isIntersecting;
      update();
    });
    observer.observe(hero.current!);
    document.addEventListener('visibilitychange',update);
    return ()=>{
      motion.removeEventListener('change',preference);
      document.removeEventListener('visibilitychange',update);
      observer.disconnect();
    };
  },[]);

  useEffect(()=>{
    if(!running)return;
    const timer=window.setTimeout(()=>setIndex((index+1)%scenes.length),intervalMs);
    return ()=>window.clearTimeout(timer);
  },[running,index]);

  return (
    <section ref={hero} className="shop-hero" aria-label="Alışveriş rehberleri"
      data-running={running}
      onFocus={e=>setFocused(!e.target.closest('.scene-controls'))}
      onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.18fr_1fr] gap-4 items-center py-8 sm:py-11 lg:py-10">
          <div className="relative z-10 min-w-0">
            <p className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-300 mb-4">
              <ShieldCheck size={18} /> {count.toLocaleString('tr-TR')} seçim rehberi · <Link href="/kategoriler/" className="hover:underline">{categories} kategori</Link>
            </p>
            <h1 className="text-[clamp(3rem,5.4vw,4.85rem)] font-extrabold leading-[1.08] tracking-[-0.052em]">
              <span className="hero-copy" key={index}>{scene.first}<br/><span className="relative text-emerald-700 dark:text-emerald-400">{scene.last}
                <svg aria-hidden="true" className="absolute w-full -bottom-1 left-0 text-emerald-400" viewBox="0 0 380 16" fill="none"><path d="M4 13 Q152 -4 375 9" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/></svg>
              </span></span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 mt-6 mb-5 max-w-lg">
              Doğru ürünü seç, gereksiz masraflardan kaçın.
            </p>
            <SearchBar size="large" placeholder="Telefon, klima, araba…" />
            <ShoppingQuiz/>
            <Link href="/ne-almaliyim/" className="inline-block font-semibold text-sm underline mt-3">İhtiyacını anlat, kontrol listeni oluştur →</Link>
          </div>
          <div className="hero-showcase">
            <div className="hero-display" data-scene={index}
              onMouseEnter={()=>setReading(true)} onMouseLeave={()=>setReading(false)}>
              <svg aria-hidden="true" width="0" height="0" className="absolute">
                <defs>
                  <filter id="hero-paper" colorInterpolationFilters="sRGB">
                    <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -6 -6 -6 17.75 0"/>
                  </filter>
                </defs>
              </svg>
              <div className="orbit"/>
              <div key={index} className="scene-art" aria-hidden>
                {index===0 ? <div className="hero-products"/> :
                  [1,0,2].map(i=>{
                    const tile=items[i].tile;
                    return <div className={'product-photo object-'+i} key={i} data-tile={tile}
                      style={{backgroundPosition:(tile%4*100/3)+'% '+Math.floor(tile/4)*50+'%'}}/>;
                  })}
              </div>
              {items.map(({slug,href,label,tip},i)=>
                <Link key={slug} href={href}
                  className={'hero-pin '+['pin-phone','pin-laptop','pin-audio'][i]}>
                  <Plus size={17} strokeWidth={2.5}/>{label}<span className="nd-tip">{tip}</span>
                </Link>)}
            </div>
            <div className="scene-controls" role="group" aria-label="Vitrin geçişleri">
              <button aria-label="Önceki ürün grubu" onClick={()=>step(-1)}><ChevronLeft size={18}/></button>
              <span className="text-sm font-medium tabular-nums min-w-14 text-center">{index+1} / {scenes.length}</span>
              <button aria-label="Sonraki ürün grubu" onClick={()=>step(1)}><ChevronRight size={18}/></button>
              <button aria-label={paused?'Otomatik geçişi başlat':'Otomatik geçişi durdur'}
                onClick={()=>setPaused(!paused)}>{paused?<Play size={15}/>:<Pause size={15}/>}</button>
            </div>
          </div>
        </div>
    </section>
  );
}
