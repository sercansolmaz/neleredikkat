import { getAmazonSearches } from '@/data/amazonSearches';
import type { Metadata } from 'next';
import Link from 'next/link';
import EspressoSelector from '@/components/EspressoSelector';
import { Calculator, ChevronRight, FileText, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Espresso Makinesi Seçici: Hangi Tip Sana Uygun?',
  description: 'Günlük kahve sayın, süt kullanımın, uğraşma isteğin ve bütçene göre tam otomatik, yarı otomatik, kapsüllü ya da manuel espresso makinesi tipini 4 soruda belirle.',
  alternates: { canonical: '/araclar/espresso-makinesi-secici/' },
  openGraph: {
    title: 'Espresso Makinesi Seçici: Hangi Tip Sana Uygun?',
    description: 'Alışkanlıklarına göre espresso makinesi tipini ve kontrol maddelerini 4 soruda belirle.',
    url: 'https://neleredikkat.com/araclar/espresso-makinesi-secici/',
    images: [{ url: '/og/ev-yasam/espresso-makinesi-alirken.png', width: 1200, height: 630, alt: 'Espresso Makinesi Seçici' }]
  }
};

const FAQ = [
  {
    q: 'Espresso makinesi kaç bar olmalı?',
    a: 'Espresso ekstraksiyonu için standart 9 bar basınçtır; iyi bir espresso için bu değer yeterlidir. 15–20 bar yazısı pompanın ulaşabildiği en yüksek basıncı gösterir ve çoğunlukla pazarlama amaçlıdır; kahve grubuna uygulanan basınç yine yaklaşık 9 bara düşürülür. Kaliteyi bar sayısından çok basıncın stabilitesi, su sıcaklığı ve öğütme inceliği belirler.'
  },
  {
    q: 'Kapsüllü makine mi tam otomatik mi?',
    a: 'Kapsüllü makine daha ucuza alınır, hızlıdır ve temizliği kolaydır; ancak kapsül başı maliyet uzun vadede yüksektir ve çeşit kapsül ekosistemine bağlıdır. Tam otomatik makine başta daha pahalıdır, taze çekirdekle çalışır ve kahve başına maliyeti düşüktür; karşılığında düzenli temizlik ister. Günde 1–2 kahve içen ve tek tuş isteyen kişi için kapsül, daha fazla içen ya da taze çekirdek isteyen için tam otomatik genellikle daha mantıklıdır.'
  }
];

export default function EspressoPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Espresso Makinesi Seçici',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: 'https://neleredikkat.com/araclar/espresso-makinesi-secici/',
    description: 'Kullanım alışkanlıklarına göre espresso makinesi tipini belirleyen ücretsiz seçici.',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' }
  };
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://neleredikkat.com/' },
      { '@type': 'ListItem', position: 2, name: 'Araçlar', item: 'https://neleredikkat.com/araclar/' },
      { '@type': 'ListItem', position: 3, name: 'Espresso Makinesi Seçici', item: 'https://neleredikkat.com/araclar/espresso-makinesi-secici/' }
    ]
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <nav className="flex items-center gap-2 text-xs font-medium text-slate-500">
        <Link href="/" className="hover:text-emerald-600 transition-colors">Ana Sayfa</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <Link href="/araclar/" className="hover:text-emerald-600 transition-colors">Araçlar</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 dark:text-white font-semibold">Espresso Makinesi Seçici</span>
      </nav>

      <header className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 p-6 sm:p-10 space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
          <Calculator className="w-3.5 h-3.5 text-emerald-600" />
          <span>Ücretsiz Karar Aracı</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
          Espresso Makinesi Seçici — Hangi Tip Sana Uygun?
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Espresso makinesi kararında en pahalı hata yanlış tipi seçmektir: kullanmadığın bir özelliğe para vermek ya da her gün uğraşmak istemediğin bir cihazı almak.
          Dört soruyu yanıtla; araç aranacak makine tipini, nedenini ve almadan önce kontrol edeceğin üç maddeyi versin.
        </p>
      </header>

      <EspressoSelector affiliateEnabled={getAmazonSearches('espresso-makinesi-alirken').length > 0} />

      {/* SSS */}
      <section className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-6 sm:p-8 space-y-5">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          Sık Sorulan Sorular
        </h2>
        <div className="space-y-5">
          {FAQ.map(f => (
            <div key={f.q} className="space-y-1.5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{f.q}</h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sonraki adımlar */}
      <section className="grid grid-cols-1 gap-4">
        <Link
          href="/ev-yasam/espresso-makinesi-alirken/"
          className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 hover:border-emerald-400 transition-colors"
        >
          <FileText className="w-5 h-5 text-emerald-600 mb-2" />
          <div className="text-sm font-bold text-slate-900 dark:text-white">Espresso Makinesi Alırken Rehberi</div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Tip kararından sonra bakılacak kriterler: ısıtıcı, basınç stabilitesi, temizlik, bakım ve kontrol listesi.</div>
        </Link>
      </section>

      <p className="text-[11px] text-slate-400 dark:text-slate-500 leading-relaxed">
        Bu seçici kural tabanlı ve genel bir tavsiye üretir; marka ya da model önermez. Karar öncesi kullanıcı yorumlarını ve servis/yedek parça durumunu mutlaka kontrol edin.
      </p>
    </div>
  );
}
