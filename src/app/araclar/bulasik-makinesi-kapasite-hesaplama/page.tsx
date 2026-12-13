import { getAmazonSearches } from '@/data/amazonSearches';
import type { Metadata } from 'next';
import Link from 'next/link';
import DishwasherCapacityCalculator from '@/components/DishwasherCapacityCalculator';
import { Calculator, ChevronRight, Info, FileText, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Bulaşık Makinesi Kapasite Hesaplama: Kaç Kurset, 45 mi 60 cm mi?',
  description: 'Hane kişi sayısı, günlük yemek sayısı ve tencere-tava kullanımına göre gereken bulaşık makinesi kapasitesini ve genişliğini hesapla.',
  alternates: { canonical: '/araclar/bulasik-makinesi-kapasite-hesaplama/' },
  openGraph: {
    title: 'Bulaşık Makinesi Kapasite Hesaplama: Kaç Kurset, 45 mi 60 cm mi?',
    description: 'Hanene göre gereken kurset sayısını ve makine genişliğini hesapla.',
    url: 'https://neleredikkat.com/araclar/bulasik-makinesi-kapasite-hesaplama/',
    images: [{ url: '/og/ev-yasam/bulasik-makinesi-alirken.png', width: 1200, height: 630, alt: 'Bulaşık Makinesi Kapasite Hesaplama' }]
  }
};

const FAQ = [
  {
    q: '4 kişilik aileye kaç kurset bulaşık makinesi?',
    a: 'Günde 2 öğün evde yemek yenen 4 kişilik bir ailede günlük ihtiyaç yaklaşık 8 kurset eder; makine her gün çalıştırılacaksa 45 cm, 9–10 kurset bir model yeterlidir. Tencere-tava da makinede yıkanacaksa ihtiyaç yaklaşık 10,4 kurseti bulur ve 60 cm, 12–14 kurset daha rahat olur.'
  },
  {
    q: '45 cm mi 60 cm mi?',
    a: 'Mutfakta yer kısıtlıysa ve günlük ihtiyaç yaklaşık 10 kurseti geçmiyorsa 45 cm yeterlidir. Büyük tencere-tava, tepsi ya da kalabalık hane için 60 cm daha esnektir; iç hacim büyük olduğu için aynı yükte yerleştirme de kolaylaşır. Hesaplayıcı ihtiyacı kurset olarak verir; 10 üzerine çıkıldığında 60 cm’e geçilir.'
  },
  {
    q: 'Kurset sayısı neden abartılır?',
    a: 'Etiketteki kurset sayısı standart ölçümde küçük tabaklar ve ince bardaklarla yerleştirilerek bulunur. Gerçek hayatta büyük yemek tabakları, kaseler ve tencereler sepete aynı yoğunlukta sığmaz; bu yüzden pratik kapasite çoğu zaman etiketteki sayının biraz altındadır. Seçerken kurset sayısına tek başına güvenmeyip sepet düzenini ve yükseklik ayarını da incele.'
  }
];

export default function DishwasherCapacityPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Bulaşık Makinesi Kapasite Hesaplama Aracı',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: 'https://neleredikkat.com/araclar/bulasik-makinesi-kapasite-hesaplama/',
    description: 'Hane büyüklüğü ve yemek alışkanlığına göre gereken bulaşık makinesi kapasitesini hesaplayan ücretsiz araç.',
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
      { '@type': 'ListItem', position: 3, name: 'Bulaşık Makinesi Kapasite Hesaplama', item: 'https://neleredikkat.com/araclar/bulasik-makinesi-kapasite-hesaplama/' }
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
        <span className="text-slate-900 dark:text-white font-semibold">Bulaşık Makinesi Kapasite Hesaplama</span>
      </nav>

      <header className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 p-6 sm:p-10 space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
          <Calculator className="w-3.5 h-3.5 text-emerald-600" />
          <span>Ücretsiz Karar Aracı</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
          Bulaşık Makinesi Kapasite Hesaplama — Kaç Kurset Gerekir?
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Küçük makine günde iki kez çalışıp elektrik ve su harcatır, gereğinden büyük makine ise yarım dolu çalışıp yer kaplar.
          Kişi sayını ve yemek alışkanlığını seç; araç ihtiyacını kurset olarak hesaplayıp uygun genişliği önersin.
        </p>
      </header>

      <DishwasherCapacityCalculator affiliateEnabled={getAmazonSearches('bulasik-makinesi-alirken').length > 0} />

      {/* Nasıl hesaplanır */}
      <section className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-6 sm:p-8 space-y-5">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Info className="w-5 h-5 text-emerald-600" />
          Nasıl hesaplanır?
        </h2>
        <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            <strong>1 kurset</strong>, bir kişinin bir öğünlük tabak-bardak-çatal takımıdır. Günlük ihtiyaç; kişi sayısı × evde yenen öğün sayısı olarak bulunur.
          </p>
          <ul className="space-y-2 list-disc pl-5">
            <li><strong>Tencere-tava makinede yıkanacaksa:</strong> sepet hacmi çok yer kaplar, ihtiyaç ×1,3</li>
            <li><strong>İki günde bir çalıştırılacaksa:</strong> bulaşık iki günlük birikir, ihtiyaç ×2</li>
          </ul>
          <p>
            Sonuç ≤6 kurset ise kompakt, ≤10 ise 45 cm, ≤14 ise 60 cm model uygun görülür; 15–16 kurset için kapasitesi yeterli geniş bir model, 16 kurset üzerinde ise birden fazla yıkama önerilir.
          </p>
        </div>
      </section>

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
          href="/ev-yasam/bulasik-makinesi-alirken/"
          className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 hover:border-emerald-400 transition-colors"
        >
          <FileText className="w-5 h-5 text-emerald-600 mb-2" />
          <div className="text-sm font-bold text-slate-900 dark:text-white">Bulaşık Makinesi Alırken Rehberi</div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Kapasite dışındaki kriterler: enerji sınıfı, ses seviyesi, sepet düzeni, kurutma ve kontrol listesi.</div>
        </Link>
      </section>

      <p className="text-[11px] text-slate-400 dark:text-slate-500 leading-relaxed">
        Bu araç ortalama kullanım için tavsiye üretir. Gerçek kapasite tabak ve kap boyutlarına göre değişir; mümkünse mağazada sepet düzenini inceleyin.
      </p>
    </div>
  );
}
