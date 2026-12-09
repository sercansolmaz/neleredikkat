'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingCart, ExternalLink } from 'lucide-react';
import { amazonSearchUrl, AMAZON_DISCLOSURE } from '@/lib/amazon';

interface AmazonSearchBoxProps {
  guideSlug: string;
  shortTitle: string;
  searches: { label: string; query: string }[];
}

type SaEvent = (name: string, metadata?: Record<string, string>) => void;

export default function AmazonSearchBox({ guideSlug, shortTitle, searches }: AmazonSearchBoxProps) {
  if (!searches || searches.length === 0) return null;

  const track = (label: string) => {
    const sa = (window as unknown as { sa_event?: SaEvent }).sa_event;
    if (typeof sa === 'function') {
      try {
        sa('affiliate_click', { guide: guideSlug, label });
      } catch {
        // analitik hatası kullanıcıyı etkilemesin
      }
    }
  };

  return (
    <div
      className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 sm:p-7 space-y-4"
      aria-label={`${shortTitle} için satın alma bağlantıları`}
    >
      <div className="space-y-1.5">
        <p className="text-[10px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
          <ShoppingCart className="w-3.5 h-3.5" />
          Satın alma bağlantısı
        </p>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Kontrol listen hazırsa seçeneklere bak</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Aşağıdaki bağlantılar Amazon.com.tr&apos;de arama sonuçlarını açar; listedeki kriterleri ürün sayfasında tek tek kontrol et.
        </p>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {searches.map(item => (
          <a
            key={item.query}
            href={amazonSearchUrl(item.query)}
            target="_blank"
            rel="sponsored nofollow noopener"
            onClick={() => track(item.label)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-700 text-white text-sm font-bold hover:bg-slate-800 dark:hover:bg-slate-600 transition-colors"
          >
            Amazon&apos;da {item.label} ara
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        ))}
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        {AMAZON_DISCLOSURE}{' '}
        <Link href="/baglanti-aciklamasi/" className="font-bold underline hover:text-emerald-600">Ayrıntılar</Link>
      </p>
    </div>
  );
}
