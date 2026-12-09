'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, ChevronLeft, ChevronRight, Laptop, Car, Home, Baby, Shirt, Mic, ShieldAlert } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type HookCarouselCard = {
  href: string;
  headline: string;
  teaser: string;
  categorySlug: string;
  categoryName: string;
};

const GRADIENTS: Record<string, string> = {
  teknoloji: 'from-indigo-500 to-indigo-700 dark:from-indigo-700 dark:to-indigo-900',
  'otomobil-motosiklet': 'from-sky-500 to-sky-700 dark:from-sky-700 dark:to-sky-900',
  'ev-yasam': 'from-emerald-500 to-emerald-700 dark:from-emerald-700 dark:to-emerald-900',
  'anne-bebek': 'from-rose-500 to-rose-700 dark:from-rose-700 dark:to-rose-900',
  'giyim-aksesuar': 'from-amber-500 to-amber-700 dark:from-amber-600 dark:to-amber-800',
  'ses-muzik-creator': 'from-violet-500 to-violet-700 dark:from-violet-700 dark:to-violet-900'
};
const DEFAULT_GRADIENT = 'from-slate-500 to-slate-700 dark:from-slate-600 dark:to-slate-800';

const ICONS: Record<string, LucideIcon> = {
  teknoloji: Laptop,
  'otomobil-motosiklet': Car,
  'ev-yasam': Home,
  'anne-bebek': Baby,
  'giyim-aksesuar': Shirt,
  'ses-muzik-creator': Mic
};

export default function HookCarousel({ cards }: { cards: HookCarouselCard[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  // Kaydırma sınırlarını oklara yansıt (olay işleyicisinde güncellenir).
  const updateEdges = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  };

  const scrollByCard = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const gap = 16;
    const step = first ? first.getBoundingClientRect().width + gap : el.clientWidth * 0.85;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * step, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  if (cards.length === 0) return null;

  return (
    <div className="relative">
      <div className="hidden md:flex absolute -top-12 right-0 gap-2">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          disabled={atStart}
          aria-label="Önceki kartlar"
          className="disabled:opacity-40 disabled:cursor-not-allowed w-9 h-9 inline-flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors motion-reduce:transition-none"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          disabled={atEnd}
          aria-label="Sonraki kartlar"
          className="disabled:opacity-40 disabled:cursor-not-allowed w-9 h-9 inline-flex items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors motion-reduce:transition-none"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div
        ref={scrollerRef}
        onScroll={updateEdges}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {cards.map(card => {
          const Icon = ICONS[card.categorySlug] ?? ShieldAlert;
          const gradient = GRADIENTS[card.categorySlug] ?? DEFAULT_GRADIENT;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="group snap-start shrink-0 basis-[85%] sm:basis-[45%] lg:basis-[calc((100%-2rem)/3)] flex flex-col bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden transition-all duration-200 motion-reduce:transition-none hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:shadow-lg"
            >
              <div className={`relative h-40 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/90 text-rose-700 text-[11px] font-bold">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Kırmızı bayrak
                </span>
                <Icon className="w-16 h-16 text-white/80" aria-hidden="true" />
                <span className="absolute bottom-3 right-3 text-[11px] font-semibold text-white/90 bg-black/20 px-2 py-0.5 rounded-md">
                  {card.categoryName}
                </span>
              </div>
              <div className="flex flex-col flex-1 p-4 space-y-2">
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug line-clamp-2">
                  {card.headline}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3">{card.teaser}</p>
                <div className="pt-1 mt-auto text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  Rehberi aç →
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
