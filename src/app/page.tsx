import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import SearchBar from '@/components/SearchBar';
import GuideCard from '@/components/GuideCard';
import ProductShelf from '@/components/ProductShelf';
import { PRODUCTS } from '@/data/products';
import JourneyCard from '@/components/JourneyCard';
import HookCarousel from '@/components/HookCarousel';
import SeasonalPicks from '@/components/SeasonalPicks';
import { GUIDES, getLatestGuides } from '@/data/guides';
import { CATEGORIES, getCategoryBySlug } from '@/data/categories';
import { HOOK_CARDS, SEASONS, getSeasonForMonth } from '@/data/homeHighlights';
import type { SeasonKey } from '@/data/homeHighlights';
import { DECISION_JOURNEYS } from '@/data/journeys';
import { ShieldCheck, Compass, Plus, ArrowRight, Calculator } from 'lucide-react';
import { DECISION_HUBS } from '@/data/hubs';

export const metadata: Metadata = {
  alternates: { canonical: '/' }
};

// Slug ile rehber bul (getGuideBySlug kategori slug'ı da ister; burada yalnız slug var).
const findGuide = (slug: string) => GUIDES.find(g => g.slug === slug && g.status === 'published');
const guideHref = (g: { categorySlug: string; slug: string }) => `/${g.categorySlug}/${g.slug}/`;

export default function HomePage() {
  const products = PRODUCTS.map(item => {
    const guide = findGuide(item.slug);
    if (!guide) throw new Error('Ürün rehberi bulunamadı: ' + item.slug);
    const checks = [...guide.checklistItems].sort((a,b) => Number(b.importance === 'critical') - Number(a.importance === 'critical'));
    const preview = checks.slice(0, 3).map(({ id, text }) => ({ id, text }));
    return { ...item, href: guideHref(guide), count: checks.length, preview, risk: guide.redFlags[0]?.title };
  });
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

  const siteJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://neleredikkat.com/#website',
        url: 'https://neleredikkat.com/',
        name: 'Nelere Dikkat',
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
        name: 'Nelere Dikkat',
        url: 'https://neleredikkat.com/'
      }
    ]
  };

  return (
    <div className="space-y-9 pb-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
      
      <section className="shop-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.18fr_1fr] gap-4 items-center py-8 sm:py-11 lg:py-10">
          <div className="relative z-10">
            <p className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-300 mb-4">
              <ShieldCheck size={18} /> {GUIDES.filter(g => g.status === 'published').length} rehber · {CATEGORIES.length} kategori
            </p>
            <h1 className="text-[clamp(2rem,5vw,3.8rem)] font-extrabold leading-[1.08] tracking-[-0.052em]">
              Almadan önce<br/><span className="text-emerald-700 dark:text-emerald-400">nelere dikkat etmeli?</span>
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 mt-4 mb-6 max-w-lg">
              Önemli ayrıntıları öğren, riskleri gör ve alışverişte kendi kontrol listeni kullan.
            </p>
            <SearchBar size="large" placeholder="Telefon, klima, araba…" />
            <Link href="/ne-almaliyim/" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 dark:text-emerald-300 mt-5 hover:underline">
              <Compass size={18}/> 3 soruda sana uygun rehberi bul <ArrowRight size={16}/>
            </Link>
          </div>
          <div className="hero-display hidden lg:block">
            <div className="orbit" />
            <div className="hero-products" />
            {[
              ['Telefon', '/teknoloji/akilli-telefon-alirken/', 'pin-phone'],
              ['Laptop', '/teknoloji/laptop-alirken/', 'pin-laptop'],
              ['Kulaklık', '/ses-muzik-creator/kulaklik-alirken/', 'pin-audio']
            ].map(([name, href, cls]) =>
              <Link key={name} href={href} className={'hero-pin ' + cls}>
                <Plus size={17} strokeWidth={2.5}/>{name}
              </Link>)}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <ProductShelf items={products} />
        <nav aria-label="Tüm kategoriler" className="space-y-4 scroll-mt-24" id="kategoriler">
          <h2 className="text-2xl font-bold tracking-tight">Tüm kategoriler</h2>
          <div className="flex flex-wrap gap-2.5">
            {CATEGORIES.map(c => <Link key={c.slug} href={`/${c.slug}/`} className="inline-flex items-center gap-2 rounded-xl bg-white dark:bg-slate-800 px-4 py-3 border border-slate-200 dark:border-slate-700 text-sm font-semibold hover:border-emerald-600">
              {c.name} <span className="text-slate-500 dark:text-slate-400">{GUIDES.filter(g => g.categorySlug === c.slug && g.status === 'published').length}</span>
            </Link>)}
          </div>
        </nav>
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
              Bütçeni hesapla, seçeneklerini daralt ve sıradaki adımı gör.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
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

        {/* Section 2: Karar Yolculukları */}
        <section className="bg-gradient-to-r from-amber-500/10 via-slate-100/50 to-emerald-500/10 dark:from-amber-950/30 dark:via-slate-800/40 dark:to-emerald-950/30 rounded-3xl p-6 sm:p-8 border border-amber-200/50 dark:border-amber-900/40 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500 text-white text-[11px] font-bold uppercase tracking-wider mb-2">
                <Compass className="w-3.5 h-3.5" />
                Karar yolculukları
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                Birden fazla alışverişi birlikte planla
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Yeni bir eve taşınırken veya bebek beklerken ihtiyaçlarını sırayla gözden geçir.
              </p>
            </div>

            <Link
              href="/yolculuklar"
              className="inline-flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-200 bg-amber-200/70 dark:bg-amber-900/60 hover:bg-amber-300 px-4 py-2.5 rounded-xl transition-colors self-start sm:self-auto"
            >
              Tümünü gör
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {DECISION_JOURNEYS.slice(0, 3).map(journey => (
              <JourneyCard key={journey.id} journey={journey} />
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
              Yeni ürünleri ve güncellenen kontrol listelerini keşfet.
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
