'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import {quick,sections} from '@/lib/catalog';
import {normalizeTurkish} from '@/lib/search';
import AffiliateLink from '@/components/AffiliateLink';
import { AMAZON_DISCLOSURE } from '@/lib/amazon';

export interface PurchaseGuideIndexItem {
  slug: string;
  categorySlug: string;
  title: string;
  shortTitle: string;
  description: string;
  keywords: string[];
  criticalCount: number;
  amazonQueries: { label: string; query: string }[];
}

export interface PurchaseCategoryIndexItem {
  slug: string;
  name: string;
  description?: string;
}

interface PurchaseAssistantProps {
  guides: PurchaseGuideIndexItem[];
  categories: PurchaseCategoryIndexItem[];
}

type Situation = 'first' | 'replace' | 'budget';
const SITUATIONS: { value: Situation; label: string }[] = [
  { value: 'first', label: 'İlk kez alıyorum' },
  { value: 'replace', label: 'Eskisini yeniliyorum' },
  { value: 'budget', label: 'Bütçem kısıtlı' }
];

const cardClass = 'text-left p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-emerald-500 dark:hover:border-emerald-400 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600';
const gridClass = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3';

export default function PurchaseAssistant({ guides, categories }: PurchaseAssistantProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [categorySlug, setCategorySlug] = useState<string | null>(null);
  const [guideSlug, setGuideSlug] = useState<string | null>(null);
  const [filter, setFilter] = useState('');
  const [situation, setSituation] = useState<Situation | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const guide = guides.find(item => item.slug === guideSlug && item.categorySlug === categorySlug);
  const query = normalizeTurkish(filter);
  const tokens=query.split(' ').filter(Boolean);
  const match=(s:string)=>{const text=normalizeTurkish(s);return tokens.every(t=>text.includes(t))};
  const filteredGuides=guides.filter(item=>item.categorySlug===categorySlug&&match([item.shortTitle,...item.keywords].join(' ')));
  const short=step===2?quick.filter(x=>x.section===categorySlug&&match(x.name+' '+x.topic)):[];
  const result = situation !== null && guide !== undefined;
  const heading = result ? guide.title : step === 1 ? 'Ne için bakıyorsun?' : step === 2 ? 'Hangisi?' : 'Durumun ne?';

  // İlk yüklemede odağı çalma; yalnız kullanıcı adım değiştirdiğinde başlığa taşı.
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, situation]);

  function goBack() {
    if (situation !== null) {
      setSituation(null);
    } else if (step === 3) {
      setStep(2);
    } else {
      setStep(1);
    }
  }

  function restart() {
    setStep(1);
    setCategorySlug(null);
    setGuideSlug(null);
    setFilter('');
    setSituation(null);
  }

  function showResult(value: Situation) {
    if (!guide) return;
    setSituation(value);
    const analyticsWindow = window as Window & {
      sa_event?: (event: string, data: { guide: string }) => void;
    };
    analyticsWindow.sa_event?.('assistant_result', { guide: guide.slug });
  }

  return (
    <section aria-labelledby="assistant-heading" className="bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 sm:p-7 space-y-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <p role="status" aria-live="polite" aria-atomic="true" className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
          {result ? 'Sonuç hazır' : `Adım ${step}/3`} — {heading}
        </p>
        {step > 1 && (
          <button type="button" onClick={goBack} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-emerald-600">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Geri
          </button>
        )}
      </div>
      <h2 id="assistant-heading" ref={headingRef} tabIndex={-1} className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white rounded-lg focus-visible:outline-2 focus-visible:outline-emerald-600">
        {heading}
      </h2>

      {!result && step === 1 && (
        <div className={gridClass}>
          {Object.entries(sections).filter(([slug])=>!categories.some(c=>c.slug===slug)).map(([slug,name])=><Link prefetch={false} className={cardClass} href={'/rehberler/?bolum='+slug} key={slug}><strong>{name}</strong><small className="block">Kısa rehberlere git →</small></Link>)}
          {categories.map(category => (
            <button key={category.slug} type="button" className={cardClass} onClick={() => {
              setCategorySlug(category.slug);
              setGuideSlug(null);
              setSituation(null);
              setFilter('');
              setStep(2);
            }}>
              <span className="block font-bold text-slate-900 dark:text-white">{category.name}</span>
              {category.description && <span className="block mt-2 text-sm text-slate-500 dark:text-slate-400">{category.description}</span>}
            </button>
          ))}
        </div>
      )}

      {!result && step === 2 && (
        <div className="space-y-4">
          <div className="max-w-sm space-y-1.5">
            <label htmlFor="assistant-filter" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">Rehberleri filtrele</label>
            <input id="assistant-filter" type="search" value={filter} onChange={event => setFilter(event.target.value)} placeholder="Ürün veya anahtar kelime…" className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white focus-visible:outline-2 focus-visible:outline-emerald-600" />
          </div>
          <div className={gridClass}>
            {filteredGuides.map(item => (
              <button key={item.slug} type="button" className={cardClass} onClick={() => {
                setGuideSlug(item.slug);
                setStep(3);
              }}>
                <span className="font-bold text-slate-900 dark:text-white">{item.shortTitle}</span>
              </button>
            ))}
          </div>
          {!!short.length&&<section className="space-y-3"><h3 className="font-bold">Seçim rehberleri · {short.length}</h3>
          <div className={gridClass}>{short.slice(0,6).map(q=><Link prefetch={false} className={cardClass} key={q.slug} href={q.href}>{q.name} →</Link>)}</div>
          {short.length>6&&<Link href={'/rehberler/?bolum='+categorySlug+'&q='+encodeURIComponent(filter)} className="underline">Tüm eşleşmeleri gör</Link>}</section>}
          {filteredGuides.length === 0 && !short.length && <p role="status" className="text-sm text-slate-500 dark:text-slate-400">Rehber bulunamadı. Filtreyi temizleyebilir veya başka bir kategori seçebilirsin.</p>}
        </div>
      )}

      {!result && step === 3 && (
        <div className={gridClass}>
          {SITUATIONS.map(option => (
            <button key={option.value} type="button" className={cardClass} onClick={() => showResult(option.value)}>
              <span className="font-bold text-slate-900 dark:text-white">{option.label}</span>
            </button>
          ))}
        </div>
      )}

      {result && (
        <div className="space-y-5">
          <p className="text-sm text-slate-600 dark:text-slate-300">{guide.description}</p>
          <p className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 p-4 text-sm font-medium text-emerald-900 dark:text-emerald-200">
            {situation === 'first'
              ? guide.criticalCount > 0
                ? `Önce kritik ${guide.criticalCount} kriteri oku, sonra kontrol listesini işaretle.`
                : 'Önce en önemli kriterleri oku, sonra kontrol listesini işaretle.'
              : situation === 'replace'
                ? 'Eskisinde seni rahatsız eden şeyi kriterler arasında bul ve ona öncelik ver.'
                : 'Kırmızı bayraklar bölümü, ucuz modellerde en sık görülen tuzakları gösterir.'}
          </p>
          <Link href={`/${guide.categorySlug}/${guide.slug}/`} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-3 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600">
            Rehberi ve kontrol listesini aç <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          {guide.amazonQueries.length > 0 && (
            <div className="space-y-2">
              <div className="flex flex-wrap gap-x-4 gap-y-2">
                {guide.amazonQueries.map(search => (
                  <AffiliateLink key={search.query} guide={guide.slug} item={search} placement="assistant" className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 underline underline-offset-4">
                    Amazon’da {search.label} ara
                  </AffiliateLink>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{AMAZON_DISCLOSURE}</p>
            </div>
          )}
          <button type="button" onClick={restart} className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-emerald-600">
            <RotateCcw className="w-4 h-4" aria-hidden="true" /> Baştan başla
          </button>
        </div>
      )}
    </section>
  );
}
