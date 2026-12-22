import BuyingQuestions from '@/components/BuyingQuestions';
import DecisionPad from '@/components/DecisionPad';
import Correction from '@/components/Correction';
import { SaveGuide } from '@/components/ReadingList';
import { BlogLinks } from '@/components/BlogCards';
import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { getGuideBySlug, GUIDES, getGuideById } from '@/data/guides';
import { PRODUCTS } from '@/data/products';
import { getCategoryBySlug } from '@/data/categories';
import { getJourneyBySlug } from '@/data/journeys';
import { getNeedChain } from '@/data/needChains';
import { getHubsForGuide } from '@/data/hubs';
import InteractiveChecklist from '@/components/InteractiveChecklist';
import RedFlags from '@/components/RedFlags';
import ShareRedFlags from '@/components/ShareRedFlags';
import SellerQuestions from '@/components/SellerQuestions';
import AmazonSearchBox from '@/components/AmazonSearchBox';
import { getAmazonSearches } from '@/data/amazonSearches';
import { getSeoOverride } from '@/data/seoOverrides';
import { getGuideFaqs } from '@/data/guideFaqs';
import GuideCard from '@/components/GuideCard';
import ScenarioContainer from './ScenarioContainer';
import { ChevronRight, Clock, CheckSquare, Calendar, ShieldCheck, Compass, Calculator } from 'lucide-react';

/**
 * Rehber ↔ araç eşlemesi: ilgili rehberin üstünde ölçüm aracını öne çıkarır.
 * Yeni araç eklendikçe bu harita genişler; Guide veri modeli değişmez.
 */
const TOOLS_FOR_GUIDE: Record<string, { href: string; title: string; desc: string }> = {
  'klima-alirken': {
    href: '/araclar/klima-btu-hesaplama/',
    title: 'Klima BTU Hesaplama Aracı',
    desc: 'Odanın m²sine ve koşullarına göre gereken kapasiteyi 30 saniyede hesapla.'
  },
  'ev-kiralarken': {
    href: '/araclar/ev-kira-maliyeti/',
    title: 'Ev Kira Maliyeti Hesaplama Aracı',
    desc: 'Kira + aidat + depozito + komisyon: gerçek aylık maliyeti ve ilk ay çıkışını gör.'
  },
  'mikrofon-alirken': {
    href: '/araclar/podcast-mikrofonu-secici/',
    title: 'Podcast Mikrofonu Seçici',
    desc: 'Odan ve kullanımına göre USB/XLR ve dinamik/kondenser yönünü 4 soruda belirle.'
  },
  'ikinci-el-araba-alirken': {
    href: '/araclar/arac-sahip-olma-maliyeti/',
    title: 'Araç Sahip Olma Maliyeti Hesaplama',
    desc: 'Yakıt + MTV + kasko + bakım + değer kaybı: aracın aylık gerçek maliyetini gör.'
  },
  'televizyon-alirken': {
    href: '/araclar/tv-ekran-boyutu-hesaplama/',
    title: 'TV Ekran Boyutu Hesaplama',
    desc: 'Oturma mesafene göre kaç inç TV alman gerektiğini hesapla.'
  },
  'bulasik-makinesi-alirken': {
    href: '/araclar/bulasik-makinesi-kapasite-hesaplama/',
    title: 'Bulaşık Makinesi Kapasite Hesaplama',
    desc: 'Hanene göre kaç kurset ve 45 mi 60 cm mi olduğunu gör.'
  },
  'espresso-makinesi-alirken': {
    href: '/araclar/espresso-makinesi-secici/',
    title: 'Espresso Makinesi Seçici',
    desc: 'Alışkanlıklarına göre makine tipini 4 soruda belirle.'
  }
};

interface GuidePageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

// Generate static params for SSG compilation of all seed guides
export async function generateStaticParams() {
  return GUIDES.map(g => ({
    category: g.categorySlug,
    slug: g.slug
  }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { category: categorySlug, slug } = await params;
  const guide = getGuideBySlug(categorySlug, slug);
  if (!guide) return {};

  const url = `https://neleredikkat.com/${guide.categorySlug}/${guide.slug}`;
  const ogImage = `/og/${guide.categorySlug}/${guide.slug}.png`;
  const seo = getSeoOverride(guide.slug);
  const seoTitle = seo?.title ?? guide.title;
  const seoDescription = seo?.description ?? guide.description;

  return {
    title: seoTitle,
    description: seoDescription,
    keywords: guide.keywords,
    alternates: {
      canonical: url
    },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url,
      type: 'article',
      publishedTime: guide.lastUpdated,
      images: [{ url: ogImage, width: 1200, height: 630, alt: guide.title }]
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: seoDescription,
      images: [ogImage]
    }
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { category: categorySlug, slug } = await params;
  const guide = getGuideBySlug(categorySlug, slug);

  if (!guide) {
    notFound();
  }

  const amazonSearches = getAmazonSearches(guide.slug);
  const product = PRODUCTS.find(item => item.slug === guide.slug);
  const category = getCategoryBySlug(guide.categorySlug);
  const guideHubs = getHubsForGuide(guide.id);

  // İhtiyaç zinciri: önce → birlikte → ikinci el → sonraki adım
  const needChain = getNeedChain(guide, GUIDES);
  const chainGroups = [
    { key: 'before', label: 'Öncesinde Seçilir', ids: needChain.before },
    { key: 'together', label: 'Birlikte Gerekebilir', ids: needChain.together },
    { key: 'secondHand', label: 'İkinci El Seçeneği', ids: needChain.secondHand },
    { key: 'next', label: 'Sonraki Adım', ids: needChain.next }
  ]
    .map(group => ({
      ...group,
      guides: group.ids.map(id => getGuideById(id)).filter((g): g is NonNullable<typeof g> => g !== undefined)
    }))
    .filter(group => group.guides.length > 0);

  // Fetch related decision journey if any
  const journey = guide.journeyIds && guide.journeyIds.length > 0
    ? getJourneyBySlug(guide.journeyIds[0])
    : undefined;

  // Build JSON-LD Structured Data
  const breadcrumbListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Ana Sayfa',
        item: 'https://neleredikkat.com'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: category?.name || guide.categorySlug,
        item: `https://neleredikkat.com/${guide.categorySlug}`
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: guide.shortTitle,
        item: `https://neleredikkat.com/${guide.categorySlug}/${guide.slug}`
      }
    ]
  };

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.description,
    dateModified: guide.lastUpdated,
    author: guide.reviewedBy
      ? { '@type': 'Person', name: guide.reviewedBy, url: 'https://neleredikkat.com/editorial-ekip/' }
      : { '@type': 'Organization', name: 'Nelere Dikkat' },
    ...(guide.reviewedBy && {
      reviewedBy: { '@type': 'Person', name: guide.reviewedBy, url: 'https://neleredikkat.com/editorial-ekip/' },
      dateModified: guide.reviewedAt || guide.lastUpdated
    }),
    publisher: {
      '@type': 'Organization',
      name: 'Nelere Dikkat',
      logo: {
        '@type': 'ImageObject',
        url: 'https://neleredikkat.com/logo.png'
      }
    }
  };

  const faqs = getGuideFaqs(guide.slug);
  const faqJsonLd = faqs.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    : null;

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Schema.org Structured Data Scripts */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs font-medium text-slate-500">
        <Link href="/" className="hover:text-emerald-600 transition-colors">
          Ana Sayfa
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <Link href={`/${guide.categorySlug}`} className="hover:text-emerald-600 transition-colors">
          {category?.name || guide.categorySlug}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 dark:text-white font-semibold truncate">
          {guide.shortTitle}
        </span>
      </nav>

      {/* Guide Header Banner */}
      <header className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 p-6 sm:p-10 space-y-5">
        
        {/* Top Metadata Badges */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <Link
            href={`/${guide.categorySlug}`}
            className="font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800"
          >
            {category?.name || guide.categorySlug}
          </Link>

          <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-lg">
            <CheckSquare className="w-3.5 h-3.5 text-emerald-600" />
            {guide.checklistItems.length} kontrol maddesi
          </span>

          <span className="flex items-center gap-1 font-medium text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-700/50 px-3 py-1 rounded-lg">
            <Clock className="w-3.5 h-3.5" />
            {guide.estimatedReadTimeMinutes} dakika okuma
          </span>

          <span className="flex items-center gap-1 font-medium text-slate-400 ml-auto hidden sm:flex">
            <Calendar className="w-3.5 h-3.5" />
            Güncelleme: {guide.lastUpdated}
          </span>
        </div>

        <div className="flex items-center gap-4 sm:gap-8">
          <div className="flex-1 space-y-3">
            {product && <div className="sm:hidden rounded-xl w-24 bg-emerald-50"><div aria-hidden className="product-photo" style={{ backgroundPosition: (product.tile % 4 * 100 / 3) + '% ' + Math.floor(product.tile / 4) * 50 + '%' }}/></div>}
        <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
          {guide.title}
        </h1>

        <nav aria-label="Rehber kısayolları" className="flex gap-2 flex-wrap text-sm font-semibold">
          <a href="#checklist" className="rounded-xl inline-flex gap-2 items-center bg-emerald-700 px-4 py-3 text-white hover:bg-emerald-800"><CheckSquare size={17}/>Kontrol listesine git</a>
          <SaveGuide slug={guide.slug} title={guide.shortTitle} />
          {guide.redFlags.length > 0 && <a href="#riskler" className="rounded-xl px-4 py-3 border border-slate-300 hover:border-rose-500">Riskleri gör</a>}
        </nav>

          </div>
          {product && <div className="hidden sm:block bg-emerald-50 rounded-3xl w-44 p-3">
            <div aria-hidden className="product-photo" style={{ backgroundPosition: (product.tile % 4 * 100 / 3) + '% ' + Math.floor(product.tile / 4) * 50 + '%' }}/>
          </div>}
        </div>

        <BuyingQuestions slug={guide.slug}/>
        {/* Güven bandı (E-E-A-T): gözden geçiren + uzmanlık kaynağı */}
        {(guide.reviewedBy || guide.expertiseArea) && (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 rounded-xl px-3.5 py-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
            {guide.reviewedBy && (
              <span>
                Gözden geçiren:{' '}
                <Link href="/editorial-ekip/" className="font-bold text-slate-700 dark:text-slate-200 hover:text-emerald-700 dark:hover:text-emerald-400">
                  {guide.reviewedBy}
                </Link>
                {guide.reviewedAt ? ` (${guide.reviewedAt})` : ''}
              </span>
            )}
            {guide.expertiseArea && (
              <span className="text-slate-400">· Kaynak: {guide.expertiseArea}</span>
            )}
            <Link href="/metodoloji/" className="text-emerald-700 dark:text-emerald-400 font-bold hover:underline ml-auto">
              Metodoloji →
            </Link>
          </div>
        )}

        {/* Decision Journey Context Alert if present */}
        {journey && (
          <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-3.5 rounded-2xl flex items-center justify-between text-xs gap-3">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-amber-600 flex-shrink-0" />
              <span className="text-slate-700 dark:text-slate-200">
                Bu rehber <strong>"{journey.title}"</strong> Karar Yolculuğu'nun parçasıdır.
              </span>
            </div>
            <Link
              href={`/yolculuklar/${journey.slug}`}
              className="font-bold text-amber-700 dark:text-amber-400 hover:underline flex-shrink-0"
            >
              Tüm Rotayı Gör →
            </Link>
          </div>
        )}
      </header>

      {/* Rehber ↔ Araç köprüsü: ilgili rehberlerde ölçüm aracını öne çıkar */}
      {TOOLS_FOR_GUIDE[guide.slug] && (
        <Link
          href={TOOLS_FOR_GUIDE[guide.slug].href}
          className="flex items-center justify-between gap-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl px-5 sm:px-6 py-4 hover:from-emerald-700 hover:to-teal-700 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <Calculator className="w-6 h-6 flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-sm font-extrabold">{TOOLS_FOR_GUIDE[guide.slug].title}</div>
              <div className="text-xs text-emerald-50/90 truncate">{TOOLS_FOR_GUIDE[guide.slug].desc}</div>
            </div>
          </div>
          <span className="text-xs font-bold bg-white/20 rounded-lg px-3 py-1.5 flex-shrink-0">Hesapla →</span>
        </Link>
      )}

      {/* Rehber ↔ Konu merkezi köprüsü: hub verisinden otomatik geri bağlantılar */}
      {guideHubs.map(hub => (
        <Link
          key={hub.slug}
          href={`/konu/${hub.slug}/`}
          className="flex items-center justify-between gap-4 bg-white dark:bg-slate-800 border-2 border-blue-200 dark:border-blue-900 rounded-2xl px-5 sm:px-6 py-3.5 hover:border-blue-400 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <Compass className="w-5 h-5 text-blue-600 flex-shrink-0" />
            <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
              Bu rehber <span className="text-blue-700 dark:text-blue-400">{hub.title}</span> karar merkezinin parçasıdır — tüm aşamaları tek çatıda gör.
            </div>
          </div>
          <span className="text-[11px] font-bold text-blue-700 dark:text-blue-400 flex-shrink-0">Merkeze git →</span>
        </Link>
      ))}

      {/* Bölüm 1: Kısa Cevap / Giriş Özet */}
      <section className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-6 sm:p-8 space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4" />
          Nereden başlamalı?
        </h2>
        <div className="space-y-3 text-slate-700 dark:text-slate-300 text-base leading-relaxed font-normal">
          {guide.intro.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Bölüm 2 & 3: Senaryolar ve En Önemli Kriterler */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            En Önemli {guide.importanceItems.length} Kriter
          </h2>
        </div>

        {/* Scenario container & Criteria items list */}
        <ScenarioContainer
          scenarios={guide.scenarios || []}
          importanceItems={guide.importanceItems}
        />
      </section>

      {/* Bölüm 4: İnteraktif Checklist */}
      <section className="scroll-mt-20">
        <InteractiveChecklist
          guideSlug={guide.slug}
          guideTitle={guide.title}
          categorySlug={guide.categorySlug}
          items={guide.checklistItems}
        />
      </section>

      {/* Bölüm 5: Kırmızı Bayraklar 🚩 */}
      <section>
        <div id="riskler"><RedFlags flags={guide.redFlags} /></div>
      </section>

      {/* Amazon arama bağlantıları (yalnız kapsamdaki ürün rehberleri) */}
      {amazonSearches.length > 0 && (
        <section>
          <AmazonSearchBox
            guideSlug={guide.slug}
            shortTitle={guide.shortTitle}
            searches={amazonSearches}
          />
        </section>
      )}

      {/* Paylaşım: kırmızı bayrak görseli + bağlantı butonları */}
      <ShareRedFlags
        title={guide.title}
        url={`https://neleredikkat.com/${guide.categorySlug}/${guide.slug}/`}
        imagePath={
          fs.existsSync(path.join(process.cwd(), 'public', 'paylas', guide.categorySlug, `${guide.slug}.png`))
            ? `/paylas/${guide.categorySlug}/${guide.slug}.png`
            : null
        }
      />

      {/* Bölüm 6: Satıcıya Sorulacak Sorular */}
      {guide.questions && guide.questions.length > 0 && (
        <section>
          <SellerQuestions questions={guide.questions} />
        </section>
      )}

      {/* Sık sorulanlar (Search Console soru aramalarından) */}
      {faqs.length > 0 && (
        <section id="sik-sorulanlar" className="space-y-4 scroll-mt-20">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Sık Sorulanlar</h2>
          <div className="divide-y divide-slate-200 dark:divide-slate-700 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80">
            {faqs.map((faq, i) => (
              <details key={i} className="group p-5" {...(i === 0 ? { open: true } : {})}>
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-bold text-slate-900 dark:text-white">
                  <h3 className="text-base leading-snug">{faq.q}</h3>
                  <ChevronRight className="w-5 h-5 flex-shrink-0 text-slate-400 transition-transform group-open:rotate-90 motion-reduce:transition-none" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Yazar hakkında: yalnız doğrudan uzmanlıkla gözden geçirilen rehberlerde */}
      {guide.reviewedBy === 'Sercan Solmaz' && (
        <aside aria-label="Yazar hakkında" className="flex gap-4 rounded-2xl border border-emerald-200/70 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-950/20 p-5">
          <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5">
            <div className="text-sm font-extrabold text-slate-900 dark:text-white">Bu rehberi Sercan Solmaz gözden geçirdi</div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              20 yıldır ses ve müzik teknolojileri alanında çalışıyor: 15 yıl profesyonel ses teknolojileri yönetimi,
              kendi prodüksiyon ve danışmanlık şirketi ve ses kaydı odaklı bir YouTube kanalı. Bu kategorideki
              kriterler birinci elden saha deneyimine dayanır.
            </p>
            <Link href="/editorial-ekip/" className="inline-block text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
              Editoryal ekip ve uzmanlık alanları →
            </Link>
          </div>
        </aside>
      )}

      <div className="nd-library !p-0"><DecisionPad key={guide.slug} slug={guide.slug} name={guide.shortTitle} focus={guide.importanceItems[0]?.title||guide.shortTitle} cost="aksesuar, teslimat veya hizmet bedeli" questions={[...(guide.questions??[]).filter(q=>q.target!=='self').map(q=>q.question),'Hangi ek ücretleri ayrıca ödemem gerekiyor?','Teklifi yazılı paylaşabilir misiniz?'].slice(0,3)}/></div>
      <Correction title={guide.title} url={`https://neleredikkat.com/${guide.categorySlug}/${guide.slug}/`}/>
      {/* Bölüm 7: İhtiyaç Zinciri */}
      {chainGroups.length > 0 && (
        <section className="space-y-7 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              İhtiyaç Zinciri
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Bu karardan önce, beraberinde veya sonrasında değerlendirmen gerekebilecek adımlar.
            </p>
          </div>

          {chainGroups.map(group => (
            <div key={group.key} className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                <h3 className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {group.label}
                </h3>
                <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.guides.map(rel => (
                  <GuideCard key={`${group.key}-${rel.id}`} guide={rel} />
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      <BlogLinks guide={guide.slug}/>
    </article>
  );
}
