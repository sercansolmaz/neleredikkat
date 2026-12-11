'use client';

import React, { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { CalendarDays, Gift, ArrowRight } from 'lucide-react';
import { getSeasonForMonth } from '@/data/homeHighlights';
import type { SeasonKey } from '@/data/homeHighlights';

type Props = {
  seasons: Record<SeasonKey, { title: string; guides: { href: string; title: string }[] }>;
  buildSeason: SeasonKey;
};

// Ay değişimi sayfa açıkken izlenmez; abonelik gerekmiyor.
const subscribe = () => () => {};

/** Hediye rehberi bandı: 15 Kasım – 6 Ocak arası görünür. */
function isGiftSeason(now: Date): boolean {
  const m = now.getMonth();
  const d = now.getDate();
  return (m === 10 && d >= 15) || m === 11 || (m === 0 && d <= 6);
}

export default function SeasonalPicks({ seasons, buildSeason }: Props) {
  // Sunucu/derleme anında buildSeason, tarayıcıda güncel ay: hidrasyon uyumlu.
  const season = useSyncExternalStore<SeasonKey>(
    subscribe,
    () => getSeasonForMonth(new Date().getMonth()),
    () => buildSeason
  );

  const showGift = useSyncExternalStore<boolean>(subscribe, () => isGiftSeason(new Date()), () => false);

  const current = seasons[season];
  if (!current || current.guides.length === 0) return null;

  return (
    <section className="space-y-3">
      {showGift && (
        <Link
          href="/yilbasi-hediye-rehberi/"
          className="group flex items-center gap-3 rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-gradient-to-r from-rose-50 to-amber-50 dark:from-rose-950/40 dark:to-amber-950/30 p-4 hover:border-rose-400 transition-colors motion-reduce:transition-none"
        >
          <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-900/50 flex items-center justify-center">
            <Gift className="w-5 h-5 text-rose-600 dark:text-rose-300" aria-hidden="true" />
          </span>
          <span className="flex-1 min-w-0">
            <span className="block text-sm font-extrabold text-slate-900 dark:text-white">Yılbaşı hediye rehberi</span>
            <span className="block text-xs text-slate-600 dark:text-slate-300">Kime ne alınır, alırken neye dikkat edilir?</span>
          </span>
          <ArrowRight className="w-4 h-4 text-rose-600 dark:text-rose-300 flex-shrink-0" aria-hidden="true" />
        </Link>
      )}
      <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
        <CalendarDays className="w-5 h-5 text-emerald-600" />
        Şu sıralar çok bakılanlar · {current.title}
      </h2>
      <div className="flex flex-wrap gap-2">
        {current.guides.map(g => (
          <Link
            key={g.href}
            href={g.href}
            className="px-3.5 py-1.5 rounded-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm text-slate-700 dark:text-slate-200 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors motion-reduce:transition-none"
          >
            {g.title}
          </Link>
        ))}
      </div>
    </section>
  );
}
