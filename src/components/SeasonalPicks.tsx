'use client';

import React, { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { CalendarDays } from 'lucide-react';
import { getSeasonForMonth } from '@/data/homeHighlights';
import type { SeasonKey } from '@/data/homeHighlights';

type Props = {
  seasons: Record<SeasonKey, { title: string; guides: { href: string; title: string }[] }>;
  buildSeason: SeasonKey;
};

// Ay değişimi sayfa açıkken izlenmez; abonelik gerekmiyor.
const subscribe = () => () => {};

export default function SeasonalPicks({ seasons, buildSeason }: Props) {
  // Sunucu/derleme anında buildSeason, tarayıcıda güncel ay: hidrasyon uyumlu.
  const season = useSyncExternalStore<SeasonKey>(
    subscribe,
    () => getSeasonForMonth(new Date().getMonth()),
    () => buildSeason
  );

  const current = seasons[season];
  if (!current || current.guides.length === 0) return null;

  return (
    <section className="space-y-3">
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
