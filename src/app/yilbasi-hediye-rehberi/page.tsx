import GiftTopics from './GiftTopics';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Gift, AlertTriangle, ArrowRight, ExternalLink } from 'lucide-react';
import { GIFT_GROUPS, GIFT_GUIDE_UPDATED, type GiftIdea } from '@/data/giftGuide';
import { GUIDES } from '@/data/guides';
import AffiliateLink from '@/components/AffiliateLink';
import { getGiftSearch } from '@/data/amazonSearches';
import { AMAZON_DISCLOSURE } from '@/lib/amazon';

const PAGE_URL = 'https://neleredikkat.com/yilbasi-hediye-rehberi/';
const TITLE = 'Yılbaşı Hediye Rehberi 2027: Kime Ne Alınır, Nelere Dikkat?';
const DESCRIPTION =
  'Teknoloji meraklısından yeni ebeveyne, gezginden araç sahibine: yılbaşı hediyesi fikirleri ve her hediyeyi alırken kontrol edilecek tek kritik nokta.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/yilbasi-hediye-rehberi/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: 'article',
    images: [{ url: '/og/teknoloji/default.png', width: 1200, height: 630, alt: 'Yılbaşı Hediye Rehberi' }]
  }
};

function guideHref(slug: string): string | null {
  const guide = GUIDES.find(g => g.slug === slug && g.status === 'published');
  return guide ? `/${guide.categorySlug}/${guide.slug}/` : null;
}

function Ideas({ideas}:{ideas:GiftIdea[]}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {ideas.map(idea => {
        const href = idea.guideSlug && guideHref(idea.guideSlug);
        const search = idea.guideSlug && getGiftSearch(idea.guideSlug, idea.amazonQuery);
        return (
        <article
          key={idea.name}
          className="flex flex-col bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-3"
        >
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{idea.name}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{idea.why}</p>
          <div className="flex gap-2 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/50 p-3">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
              <span className="font-bold">Alırken dikkat: </span>
              {idea.checkTip}
            </p>
          </div>
          {href && idea.guideSlug && <div className="mt-auto pt-2 flex flex-wrap items-center gap-3">
            <Link
              href={href}
              className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              Rehberi oku <ArrowRight className="w-4 h-4" />
            </Link>
            {search && (
              <AffiliateLink guide={idea.guideSlug} item={search} placement="gift"
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              >
                Amazon’da ara (iş ortaklığı) <ExternalLink className="w-3.5 h-3.5" />
              </AffiliateLink>
            )}
          </div>}
        </article>
        );
      })}
    </div>
  );
}

export default function GiftGuidePage() {
  const groups = GIFT_GROUPS.map(group => ({
    ...group,
    topics: [...new Set(group.ideas.flatMap(idea=>idea.topic ? [idea.topic] : []))],
    ideas: group.ideas.filter(idea=>!idea.guideSlug || guideHref(idea.guideSlug))
  })).filter(group => group.ideas.length > 0);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: TITLE,
        description: DESCRIPTION,
        url: PAGE_URL,
        dateModified: GIFT_GUIDE_UPDATED,
        publisher: { '@type': 'Organization', name: 'Nelere Dikkat', url: 'https://neleredikkat.com/' }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://neleredikkat.com/' },
          { '@type': 'ListItem', position: 2, name: 'Yılbaşı Hediye Rehberi', item: PAGE_URL }
        ]
      }
    ]
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav aria-label="Konum" className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-emerald-600">Ana Sayfa</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-700 dark:text-slate-200">Yılbaşı Hediye Rehberi</span>
      </nav>

      <header className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-xs font-bold">
          <Gift className="w-4 h-4" />
          Yılbaşı 2027
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
          Yılbaşı hediye rehberi: kime ne alınır, nelere dikkat edilir?
        </h1>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          İyi hediye, alanın gerçekten kullandığı hediyedir. Aşağıdaki fikirleri kişiye göre grupladık; her birinde
          alırken en sık atlanan tek kritik noktayı yazdık. Ayrıntılı rehberi olan hediyelerde kontrol listesine de ulaşabilirsin.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {groups.map(group => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="px-3 py-1.5 rounded-full border border-slate-300 dark:border-slate-600 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400"
            >
              {group.title}
            </a>
          ))}
        </div>
      </header>

      {groups.map(group => (
        <section key={group.id} id={group.id} className="space-y-4 scroll-mt-24">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{group.title}{group.topics.length>0 && <span className="inline-block align-middle rounded-full px-3 py-1 bg-emerald-100 text-emerald-900 text-xs ml-2">{group.ideas.length} fikir</span>}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">{group.intro}</p>
          </div>
          {group.topics.length ? <>
            <a className="inline-flex text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:underline"
              href={group.id==='creator'?'#musician':'#creator'}>
              {group.id==='creator'?'Müzisyen hediyelerine geç ↓':'İçerik üreticisi hediyelerine dön ↑'}
            </a>
            <GiftTopics topics={group.topics}>
              {group.topics.map(topic=><div key={topic} className="space-y-3">
                <h3 className="text-base font-bold">{topic}</h3>
                <Ideas ideas={group.ideas.filter(idea=>idea.topic===topic)}/>
              </div>)}
            </GiftTopics>
          </> : <Ideas ideas={group.ideas}/>}
        </section>
      ))}

      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-200 dark:border-slate-800 pt-4">
        {AMAZON_DISCLOSURE} Bağlantılar Amazon.com.tr arama sonuçlarını açar, belirli bir ürün önerisi değildir.{' '}
        <Link href="/baglanti-aciklamasi/" className="font-bold underline hover:text-emerald-600">Ayrıntılar</Link>
      </p>
    </div>
  );
}
