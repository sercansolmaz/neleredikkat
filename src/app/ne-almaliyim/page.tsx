import Advisor from '@/components/Advisor';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Compass } from 'lucide-react';
import PurchaseAssistant from '@/components/PurchaseAssistant';
import type { PurchaseCategoryIndexItem, PurchaseGuideIndexItem } from '@/components/PurchaseAssistant';
import { GUIDES } from '@/data/guides';
import { CATEGORIES } from '@/data/categories';
import { getAmazonSearches } from '@/data/amazonSearches';

const title = 'Ne Almalıyım? 3 Soruda Doğru Rehberi Bul';
const description = 'Kategori, ürün ve durumunu seç; 3 soruda ihtiyacına uygun satın alma rehberini ve kontrol listesini bul. Kritik kriterleri öğren, kararını kolaylaştır.';
const url = 'https://neleredikkat.com/ne-almaliyim/';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title, description, url, type: 'website', locale: 'tr_TR',
    images: [{ url: '/og/teknoloji/default.png', width: 1200, height: 630, alt: title }]
  }
};

export default function PurchaseAssistantPage() {
  const guides: PurchaseGuideIndexItem[] = GUIDES
    .filter(guide => guide.status === 'published')
    .map(guide => ({
      slug: guide.slug,
      categorySlug: guide.categorySlug,
      title: guide.title,
      shortTitle: guide.shortTitle,
      description: guide.description.slice(0, 140),
      keywords: guide.keywords,
      criticalCount: guide.importanceItems.filter(item => item.importance === 'critical').length,
      amazonQueries: getAmazonSearches(guide.slug).slice(0, 2).map(({ label, query }) => ({ label, query }))
    }));
  const categories: PurchaseCategoryIndexItem[] = CATEGORIES.map(({ slug, name, description }) => ({ slug, name, description }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Ne Almalıyım? Karar Asistanı',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: 'https://neleredikkat.com/ne-almaliyim/',
    description: metadata.description,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' }
  };
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://neleredikkat.com/' },
      { '@type': 'ListItem', position: 2, name: 'Ne Almalıyım?', item: 'https://neleredikkat.com/ne-almaliyim/' }
    ]
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <nav aria-label="İçerik yolu" className="flex items-center gap-2 text-xs font-medium text-slate-500">
        <Link href="/" className="hover:text-emerald-600 transition-colors">Ana Sayfa</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
        <span aria-current="page" className="text-slate-900 dark:text-white font-semibold">Ne Almalıyım?</span>
      </nav>
      <header className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 p-6 sm:p-10 space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
          <Compass className="w-3.5 h-3.5" aria-hidden="true" /> Ücretsiz Karar Asistanı
        </div>
        <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">Ne Almalıyım? 3 Soruda Doğru Rehberi Bul</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">Kategorini, ilgilendiğin ürünü ve durumunu seç. Karar verirken bakman gereken kriterlere ve satın alma öncesi kontrol listene ulaş.</p>
      </header>
      <Advisor/>
      <PurchaseAssistant guides={guides} categories={categories} />
    </div>
  );
}
