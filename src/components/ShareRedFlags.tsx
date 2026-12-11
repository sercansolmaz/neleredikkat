'use client';

import React, { useState, useSyncExternalStore } from 'react';
import { Share2, Link2, Download, MessageCircle } from 'lucide-react';

interface ShareRedFlagsProps {
  title: string;
  url: string;
  imagePath: string | null;
}

function track(method: string) {
  try {
    const w = window as unknown as { sa_event?: (name: string, data?: Record<string, string>) => void };
    w.sa_event?.('share_click', { method });
  } catch {
    // analitik hatası paylaşımı engellememeli
  }
}

export default function ShareRedFlags({ title, url, imagePath }: ShareRedFlagsProps) {
  const [copied, setCopied] = useState(false);
  // Sunucuda false, tarayıcıda Web Share desteğine göre: hidrasyon uyumlu.
  const canShare = useSyncExternalStore(
    () => () => {},
    () => typeof navigator.share === 'function',
    () => false
  );

  const handleShare = async () => {
    track('native');
    try {
      await navigator.share({ title, url });
    } catch {
      // kullanıcı iptal etti
    }
  };

  const handleCopy = async () => {
    track('copy');
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // panoya erişim yok
    }
  };

  const btn =
    'inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-100 hover:border-emerald-400 transition-colors';

  return (
    <aside
      aria-label="Bu rehberi paylaş"
      className="flex flex-col sm:flex-row gap-5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-800/80 p-5"
    >
      {imagePath && (
        <div className="flex-shrink-0 space-y-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imagePath}
            width={135}
            height={169}
            loading="lazy"
            alt={`${title} kırmızı bayraklar görseli`}
            className="rounded-xl border border-slate-200 dark:border-slate-700"
          />
        </div>
      )}
      <div className="space-y-3">
        <div className="text-sm font-extrabold text-slate-900 dark:text-white">Bu rehberi paylaş</div>
        <div className="flex flex-wrap gap-2">
          {canShare && (
            <button type="button" onClick={handleShare} className={btn}>
              <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              Paylaş
            </button>
          )}
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`}
            target="_blank"
            rel="noopener"
            onClick={() => track('whatsapp')}
            className={btn}
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            WhatsApp
          </a>
          <button type="button" onClick={handleCopy} className={btn}>
            <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            Bağlantıyı kopyala
          </button>
          {imagePath && (
            <a href={imagePath} download onClick={() => track('image')} className={btn}>
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Görseli indir
            </a>
          )}
        </div>
        <span aria-live="polite" className="block text-xs font-semibold text-emerald-700 dark:text-emerald-400 min-h-4">
          {copied ? 'Kopyalandı' : ''}
        </span>
      </div>
    </aside>
  );
}
