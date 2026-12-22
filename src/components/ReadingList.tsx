'use client';

import { useRef, useState, useSyncExternalStore } from 'react';
import { Bookmark, X, ArrowUpRight, ListChecks } from 'lucide-react';
import Link from 'next/link';
import type { Guide } from '@/types/guide';

const savedKey = 'nd-saved-v1';
const checklistKey = (slug: string) => 'neleredikkat_checklist_' + slug;
const change = 'nd-library-change';

function subscribe(callback: () => void) {
  window.addEventListener(change, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(change, callback);
    window.removeEventListener('storage', callback);
  };
}

function read(key: string) {
  try { return localStorage.getItem(key) ?? ''; } catch { return ''; }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(change));
  } catch {
    window.alert('Tarayıcın bu cihazda kaydetmeye izin vermedi.');
  }
}

function saved(raw: string): string[] {
  try {
    const ids = JSON.parse(raw || '[]');
    return Array.isArray(ids) ? ids.filter(x => typeof x === 'string') : [];
  } catch { return []; }
}

function flags(raw: string): Record<string, boolean> {
  try { return JSON.parse(raw || '{}') || {}; } catch { return {}; }
}

function useSaved() {
  return saved(useSyncExternalStore(subscribe, () => read(savedKey), () => ''));
}

export function useChecks(slug: string) {
  const key = checklistKey(slug);
  const checked = flags(useSyncExternalStore(subscribe, () => read(key), () => ''));
  return { checked, toggle: (id: string) => write(key, { ...flags(read(key)), [id]: !checked[id] }) };
}

export function SaveGuide({ slug, title, compact = false }: {slug: string; title: string; compact?: boolean}) {
  const active = useSaved().includes(slug);
  return (
    <button type="button" aria-label={title + (active ? ' kaydını kaldır' : ' rehberini kaydet')}
      title={active ? 'Kaydı kaldır' : 'Kaydet'} aria-pressed={active}
      onClick={() => {
        const ids = saved(read(savedKey));
        write(savedKey, active ? ids.filter(s => s !== slug) : [slug, ...ids]);
      }}
      className={'save-guide inline-flex items-center justify-center gap-2 ' + (compact ? 'round-save' : 'px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold')}>
      <Bookmark size={18} fill={active ? 'currentColor' : 'none'} aria-hidden />
      {!compact && (active ? 'Kaydedildi' : 'Kaydet')}
    </button>
  );
}

export function ReadingList({ guides, mobile = false }: {guides: Guide[]; mobile?: boolean}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const ids = useSaved();
  const [counts, setCounts] = useState<Record<string, number>>({});
  const order = new Map(ids.map((slug, i) => [slug, i]));
  const entries = guides.filter(g => g.status === 'published' && (order.has(g.slug) || counts[g.slug]))
    .sort((a,b) => (order.get(a.slug) ?? ids.length) - (order.get(b.slug) ?? ids.length));
  function open() {
    const progress: Record<string, number> = {};
    let keys: string[] = [];
    try { keys = Object.keys(window.localStorage); } catch { /* Depolama kapalı. */ }
    const bySlug = new Map(guides.map(g => [g.slug, g]));
    for (const key of keys) {
      if (!key.startsWith(checklistKey(''))) continue;
      const slug = key.slice(checklistKey('').length);
      const values = flags(read(key));
      progress[slug] = bySlug.get(slug)?.checklistItems.filter(it => values[it.id]).length ?? 0;
    }
    setCounts(progress);
    dialog.current?.showModal();
  }
  return <>
    <button type="button" onClick={open} aria-label="Listem" aria-haspopup="dialog"
      className="relative inline-flex gap-1.5 items-center rounded-full p-2 text-sm font-semibold hover:bg-emerald-50 dark:hover:bg-slate-700">
      <Bookmark size={19} />{!mobile && 'Listem'}
      {ids.length > 0 && <span className="absolute -right-1 -top-1 text-[10px] rounded-full bg-emerald-700 text-white min-w-4 leading-4">{ids.length}</span>}
    </button>
    <dialog ref={dialog} className="nd-modal" aria-label="Listem" onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
      <div className="p-5 sm:p-7">
        <div className="flex justify-between items-center">
          <h2 className="flex items-center gap-2 text-2xl font-bold"><ListChecks className="text-emerald-600"/> Listem</h2>
          <button type="button" aria-label="Kapat" onClick={() => dialog.current?.close()} className="p-2"><X size={21}/></button>
        </div>
        <p className="mt-2 mb-5 text-sm text-slate-600 dark:text-slate-300">Kaydettiğin rehberler ve başladığın listeler bu tarayıcıda tutulur.</p>
        {entries.length === 0 && <div className="rounded-2xl bg-emerald-50 text-emerald-950 p-5">
          <p className="font-bold">İlk rehberini seç</p>
          <p className="mt-2 text-sm">Ürün kartındaki yer imine dokun. Kontrol listesinde işaretlediğin maddeler de burada görünür.</p>
          <Link href="/#urunler" onClick={() => dialog.current?.close()} className="mt-4 inline-flex gap-1 text-sm font-bold">Ürünleri keşfet <ArrowUpRight size={17}/></Link>
        </div>}
        {entries.map(g => {
          const done = counts[g.slug] || 0;
          const total = g.checklistItems.length;
          return <div key={g.slug} className="flex gap-3 items-center py-4 border-t border-slate-200 dark:border-slate-700">
            <Link className="flex-1" href={`/${g.categorySlug}/${g.slug}/${done ? '#checklist' : ''}`} onClick={() => dialog.current?.close()}>
              <span className="font-semibold text-base">{g.shortTitle}</span>
              <span className="block text-xs mt-1 text-slate-600 dark:text-slate-300">{done}/{total} kontrol · {done === total ? 'Tamamlandı' : done ? 'Devam et' : 'Rehberi aç'}</span>
              <progress className="block mt-2 h-1.5 w-full accent-emerald-600" max={total} value={done} />
            </Link>
            <SaveGuide slug={g.slug} title={g.shortTitle} compact />
          </div>;
        })}
      </div>
    </dialog>
  </>;
}

function progressSnapshot() {
  try {
    return JSON.stringify(Object.keys(localStorage).filter(key=>key.startsWith(checklistKey('')))
      .map(key=>[key.slice(checklistKey('').length),read(key)]));
  } catch { return '[]'; }
}

export function Resume({guides}:{guides:Guide[]}) {
  const raw = useSyncExternalStore(subscribe,progressSnapshot,()=> '[]');
  const progress: [string,string][] = JSON.parse(raw);
  const partial = progress.flatMap(([slug,value])=>{
    const guide=guides.find(g=>g.slug===slug && g.status==='published');
    if(!guide)return [];
    const checked=flags(value);
    const done=guide.checklistItems.filter(x=>checked[x.id]).length;
    return done && done<guide.checklistItems.length ? [{guide,done}]:[];
  });
  if(!partial.length)return null;
  return <section className="mb-8">
    <h2 className="text-xl font-bold mb-3">Kaldığın yerden devam et</h2>
    <div className="flex gap-3 overflow-x-auto pb-2">{partial.map(({guide:g,done})=>
      <Link key={g.slug} href={'/'+g.categorySlug+'/'+g.slug+'/#checklist'} className="shrink-0 w-64 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-emerald-500">
        <strong className="text-sm block truncate">{g.shortTitle}</strong>
        <span className="text-xs">{done}/{g.checklistItems.length} kontrol tamam</span>
        <progress className="w-full block mt-2 h-2 accent-emerald-600" max={g.checklistItems.length} value={done}/>
      </Link>)}</div>
  </section>
}
