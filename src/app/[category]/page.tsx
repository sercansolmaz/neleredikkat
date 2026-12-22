import {quick,sections} from '@/lib/catalog';
import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { getCategoryBySlug, CATEGORIES } from '@/data/categories';
import { getGuidesByCategory } from '@/data/guides';
import GuideCard from '@/components/GuideCard';
import CategoryResults from '@/components/CategoryResults';
import { normalizeTurkish } from '@/lib/search';
import SponsorSlot from '@/components/SponsorSlot';
import { ChevronRight, Layers } from 'lucide-react';

interface CategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

// Generate static params for all categories
export async function generateStaticParams() {
  return CATEGORIES.map(c => ({
    category: c.slug
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const cat = getCategoryBySlug(categorySlug);
  if (!cat) return {};

  return {
    title: `${cat.name} Rehberleri - Nelere Dikkat Edilmeli?`,
    description: `${cat.name} kategorisinde bir seçim yapmadan önce kontrol etmeniz gereken kriterler, kırmızı bayraklar ve kontrol listeleri.`,
    alternates: { canonical: `/${categorySlug}/` },
    openGraph: {
      title: `${cat.name} Rehberleri - Nelere Dikkat Edilmeli?`,
      description: `${cat.name} kategorisinde bir seçim yapmadan önce kontrol etmeniz gereken kriterler, kırmızı bayraklar ve kontrol listeleri.`,
      url: `https://neleredikkat.com/${categorySlug}/`,
      images: [{ url: `/og/${categorySlug}/_kategori.png`, width: 1200, height: 630, alt: `${cat.name} Rehberleri` }]
    }
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const guides = getGuidesByCategory(category.slug);
  const baseUrl = 'https://neleredikkat.com';
  const categoryUrl = `${baseUrl}/${category.slug}/`;
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${baseUrl}/` },
      { '@type': 'ListItem', position: 2, name: category.name, item: categoryUrl }
    ]
  };
  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${category.name} Rehberleri ve Kontrol Listeleri`,
    description: category.description,
    url: categoryUrl,
    isPartOf: { '@type': 'WebSite', name: 'Nelere Dikkat', url: `${baseUrl}/` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: guides.length,
      itemListElement: guides.map((guide, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: guide.title,
        url: `${baseUrl}/${guide.categorySlug}/${guide.slug}/`
      }))
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }} />
      
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs font-medium text-slate-500">
        <Link href="/" className="hover:text-emerald-600 transition-colors">
          Ana Sayfa
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 dark:text-white font-semibold">
          {category.name}
        </span>
      </nav>

      {/* Sponsor / Reklam Alanı */}
      <SponsorSlot categorySlug={category.slug} categoryName={category.name} />

      {/* Category Header */}
      <div className="shop-hero rounded-3xl border border-slate-200/80 dark:border-slate-700/80 p-6 sm:p-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
              <Layers className="w-3.5 h-3.5 text-emerald-600" />
              <span>{category.name} Kategorisi</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
              {category.name} Rehberleri ve Kontrol Listeleri
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {category.description}
            </p>
          </div>

        </div>
      </div>
      <CategoryResults name={category.name} entries={guides.map(guide => ({
        slug: guide.slug,
        terms: normalizeTurkish([guide.title, ...guide.keywords, ...guide.aliases].join(' ')),
        card: <GuideCard key={guide.slug} guide={guide} />
      }))} />
      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-bold">Konulara göre seçim rehberleri</h2>
        {Object.entries(sections).map(([id,label])=>{
          const parent:Record<string,string>={'mutfak-gida':'ev-yasam','mobilya-dekorasyon':'ev-yasam','yapi-bahce':'ev-yasam','hizmet-secimi':'dijital-hizmetler'};
          if((parent[id]??id)!==category.slug)return null;
          const items=quick.filter(q=>q.section===id&&(q.written||q.expanded));
          if(!items.length)return null;
          return <div key={id} className="space-y-2">
            <h3 className="text-lg font-semibold">{label}</h3>
            {[...new Set(items.map(q=>q.topic))].map(topic=>{
              const group=items.filter(q=>q.topic===topic);
              return <details key={topic} className="nd-panel">
                <summary className="cursor-pointer font-semibold">{topic} · {group.length} rehber</summary>
                <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-4 mt-3">{group.map(q=><li key={q.slug}><Link prefetch={false} className="block py-2 underline underline-offset-4" href={q.href}>{q.name}</Link></li>)}</ul>
              </details>
            })}
          </div>
        })}
      </section>
    </div>
  );
}
