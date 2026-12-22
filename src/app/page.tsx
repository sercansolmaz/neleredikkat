import rows from '@/data/shortIndex.json';
import type { Metadata } from 'next';
import { BlogLinks } from '@/components/BlogCards';
import React from 'react';
import Link from 'next/link';
import ShoppingHero from '@/components/ShoppingHero';
import Discover from '@/components/Discover';
import GuideCard from '@/components/GuideCard';
import ProductShelf from '@/components/ProductShelf';
import { PRODUCTS } from '@/data/products';
import JourneyCard from '@/components/JourneyCard';
import HookCarousel from '@/components/HookCarousel';
import SeasonalPicks from '@/components/SeasonalPicks';
import { GUIDES, getLatestGuides } from '@/data/guides';
import { groupCount, departments } from '@/data/departments';
import DepartmentGrid from '@/components/DepartmentGrid';
import { getCategoryBySlug } from '@/data/categories';
import { HOOK_CARDS, SEASONS, getSeasonForMonth } from '@/data/homeHighlights';
import type { SeasonKey } from '@/data/homeHighlights';
import { DECISION_JOURNEYS } from '@/data/journeys';
import { Compass, ArrowRight, Calculator } from 'lucide-react';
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
    return { ...item, href: guideHref(guide), minutes: guide.estimatedReadTimeMinutes, count: checks.length, preview, risk: guide.redFlags[0]?.title };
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
      
      <ShoppingHero
        count={GUIDES.filter(g=>g.status==='published').length+rows.length}
        categories={groupCount}
        products={products.map(({slug,href,tile})=>({slug,href,tile}))}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <section className="nd-grid" aria-label="Alışveriş kütüphanesi">
          <Link href="/rehberler/" className="nd-panel"><strong>5.000 rehberi keşfet →</strong><p className="text-sm font-normal mt-1">Seçim ölçütleri, kontrol listeleri ve maliyet hesabı</p></Link>
          <Link href="/karsilastir/" className="nd-panel"><strong>İki seçeneği karşılaştır →</strong><p className="text-sm font-normal mt-1">Maliyet ve önceliklerini yan yana gör.</p></Link>
          <Link href="/hediye-rehberi/" className="nd-panel"><strong>Hediye bul →</strong><p className="text-sm font-normal mt-1">İlgi alanına göre seçim yap.</p></Link>
        </section>
        <ProductShelf items={products} />
        <section className="space-y-5 scroll-mt-24" id="kategoriler">
          <div className="flex flex-wrap justify-between gap-2 items-center">
            <h2 className="text-2xl font-bold tracking-tight">{departments.length} bölümde alışveriş rehberleri</h2>
            <Link className="text-sm font-semibold text-emerald-700 dark:text-emerald-300" href="/kategoriler/">Tüm kategoriler ({groupCount}) →</Link>
          </div>
          <DepartmentGrid/>
        </section>
        <Discover/>
        <BlogLinks/>
        {/* Satın alırken sık yapılan hatalar: kırmızı bayrak kartları */}
        <section id="almadan-once-bil" className="space-y-6 scroll-mt-24">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Satın alırken sık yapılan hatalar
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
