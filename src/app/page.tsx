import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import SearchBar from '@/components/SearchBar';
import GuideCard from '@/components/GuideCard';
import CategoryCard from '@/components/CategoryCard';
import JourneyCard from '@/components/JourneyCard';
import HookCarousel from '@/components/HookCarousel';
import SeasonalPicks from '@/components/SeasonalPicks';
import { GUIDES, getPopularGuides, getLatestGuides } from '@/data/guides';
import { CATEGORIES, getCategoryBySlug } from '@/data/categories';
import { HOOK_CARDS, SEASONS, EXAMPLE_SEARCHES, getSeasonForMonth } from '@/data/homeHighlights';
import type { SeasonKey } from '@/data/homeHighlights';
import { DECISION_JOURNEYS } from '@/data/journeys';
import { ShieldCheck, Compass, Sparkles, Layers, ArrowRight, Calculator } from 'lucide-react';
import { DECISION_HUBS } from '@/data/hubs';

export const metadata: Metadata = {
  alternates: { canonical: '/' }
};

// Slug ile rehber bul (getGuideBySlug kategori slug'ı da ister; burada yalnız slug var).
const findGuide = (slug: string) => GUIDES.find(g => g.slug === slug && g.status === 'published');
const guideHref = (g: { categorySlug: string; slug: string }) => `/${g.categorySlug}/${g.slug}/`;

export default function HomePage() {
  const popularGuides = getPopularGuides(6);
  const latestGuides = getLatestGuides(6);

  const hookCards = HOOK_CARDS.flatMap(card => {
    const guide = findGuide(card.guideSlug);
    if (!guide) return [];
    return [{
      href: guideHref(guide),
      headline: card.headline,
      teaser: card.teaser,
      categorySlug: guide.categorySlug,
      categoryName: getCategoryBySlug(guide.categorySlug)?.name ?? guide.categorySlug
    }];
  });

  const seasonData = (Object.keys(SEASONS) as SeasonKey[]).reduce((acc, key) => {
    acc[key] = {
      title: SEASONS[key].title,
      guides: SEASONS[key].guideSlugs.flatMap(slug => {
        const guide = findGuide(slug);
        return guide ? [{ href: guideHref(guide), title: guide.shortTitle }] : [];
      })
    };
    return acc;
  }, {} as Record<SeasonKey, { title: string; guides: { href: string; title: string }[] }>);
  const buildSeason = getSeasonForMonth(new Date().getMonth());

  const exampleSearches = EXAMPLE_SEARCHES.flatMap(item => {
    const guide = findGuide(item.guideSlug);
    return guide ? [{ label: item.label, href: guideHref(guide) }] : [];
  });
  const siteJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://neleredikkat.com/#website',
        url: 'https://neleredikkat.com/',
        name: 'NelerDikkat.com',
        description: 'Karar vermeden önce kontrol listeleri, riskler ve doğru sorular.',
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://neleredikkat.com/arama/?q={search_term_string}',
          'query-input': 'required name=search_term_string'
        }
      },
      {
        '@type': 'Organization',
        '@id': 'https://neleredikkat.com/#organization',
        name: 'NelerDikkat.com',
        url: 'https://neleredikkat.com/'
      }
    ]
  };

  return (
    <div className="space-y-16 pb-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/80 via-white to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 py-16 sm:py-24 border-b border-slate-200/60 dark:border-slate-800">
        
        {/* Background Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs font-semibold border border-emerald-200 dark:border-emerald-800 animate-in fade-in">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Karar vermeden önce kontrol et</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
              Neye dikkat etmelisin?
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal max-w-xl mx-auto">
              Bir ürün, hizmet veya karar yaz. Kontrol etmen gerekenleri kısa rehberler ve interaktif kontrol listeleriyle hemen gör.
            </p>
          </div>

          {/* Large Hero Search Bar */}
          <div className="pt-2">
            <SearchBar size="large" autoFocus />
          </div>

          <div className="flex flex-wrap justify-center items-center gap-2 text-xs">
            <span className="text-slate-500 dark:text-slate-400">Örnek aramalar:</span>
            {exampleSearches.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="px-2.5 py-1 rounded-full border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors motion-reduce:transition-none"
              >
                {item.label}
              </Link>
            ))}
          </div>

        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

        {/* Almadan önce bil: kırmızı bayrak kartları */}
        <section id="almadan-once-bil" className="space-y-6 scroll-mt-24">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Almadan önce bil
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Rehberlerimizdeki en sık atlanan kırmızı bayraklar.
            </p>
          </div>
          <HookCarousel cards={hookCards} />
        </section>

        <SeasonalPicks seasons={seasonData} buildSeason={buildSeason} />

        {/* Section 0: Karar Merkezleri */}
        <section id="karar-merkezleri" className="space-y-6 scroll-mt-24">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Calculator className="w-5 h-5 text-emerald-600" />
              Karar Merkezleri
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Büyük kararları aşamalara bölen, hesaplama araçlarıyla desteklenen kapsamlı rehber çatıları.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {DECISION_HUBS.map(hub => (
              <Link
                key={hub.slug}
                href={`/konu/${hub.slug}/`}
                className="group bg-gradient-to-br from-white to-emerald-50/50 dark:from-slate-800 dark:to-slate-800/60 rounded-2xl border-2 border-emerald-100 dark:border-emerald-900/50 p-5 hover:border-emerald-400 dark:hover:border-emerald-600 transition-colors"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-2">
                  <Compass className="w-4 h-4" />
                  <span>Karar Merkezi</span>
                </div>
                <div className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors leading-snug">
                  {hub.title}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">{hub.description}</p>
                <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-3 flex items-center gap-1">
                  Aşamaları gör <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Section 1: Popüler Rehberler */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                Popüler Rehberler
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Kullanıcıların karar vermeden önce en çok kontrol ettiği konular.
              </p>
            </div>
            <Link
              href="/arama"
              className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              Tümünü Gör
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularGuides.map(guide => (
              <GuideCard key={guide.id} guide={guide} />
            ))}
          </div>
        </section>

        {/* Section 2: Karar Yolculukları */}
        <section className="bg-gradient-to-r from-amber-500/10 via-slate-100/50 to-emerald-500/10 dark:from-amber-950/30 dark:via-slate-800/40 dark:to-emerald-950/30 rounded-3xl p-6 sm:p-8 border border-amber-200/50 dark:border-amber-900/40 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500 text-white text-[11px] font-bold uppercase tracking-wider mb-2">
                <Compass className="w-3.5 h-3.5" />
                Popüler Karar Yolculukları
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Karmaşık Kararları Adım Adım Tamamlayın
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Birden fazla ürün ve karar gerektiren durumlar için hazırlanmış sıralı rehber rotaları.
              </p>
            </div>

            <Link
              href="/yolculuklar"
              className="inline-flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-200 bg-amber-200/70 dark:bg-amber-900/60 hover:bg-amber-300 px-4 py-2.5 rounded-xl transition-colors self-start sm:self-auto"
            >
              Tüm Yolculukları İncele
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {DECISION_JOURNEYS.map(journey => (
              <JourneyCard key={journey.id} journey={journey} />
            ))}
          </div>
        </section>

        {/* Section 3: Kategoriler */}
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-600" />
              Kategoriler
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Teknolojiden ev kiralama ve çocuk bakımına kadar tüm tüketici karar alanları.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map(category => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>

        {/* Section 4: Son Eklenen Rehberler */}
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Son Güncellenen Rehberler
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Sisteme en son eklenen ve revize edilen güncel kontrol listeleri.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {latestGuides.map(guide => (
              <GuideCard key={guide.id} guide={guide} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
