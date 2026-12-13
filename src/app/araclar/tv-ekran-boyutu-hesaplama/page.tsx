import { getAmazonSearches } from '@/data/amazonSearches';
import type { Metadata } from 'next';
import Link from 'next/link';
import TvSizeCalculator from '@/components/TvSizeCalculator';
import { Calculator, ChevronRight, Info, FileText, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'TV Ekran Boyutu Hesaplama: Kaç İnç Televizyon Almalıyım?',
  description: 'Oturma mesafeni, çözünürlüğü ve kullanımını seç; görüş açısı önerilerine göre uygun TV köşegenini ve piyasadaki standart boyu hesapla.',
  alternates: { canonical: '/araclar/tv-ekran-boyutu-hesaplama/' },
  openGraph: {
    title: 'TV Ekran Boyutu Hesaplama: Kaç İnç Televizyon Almalıyım?',
    description: 'Oturma mesafene göre uygun TV boyutunu ve standart inç aralığını hesapla.',
    url: 'https://neleredikkat.com/araclar/tv-ekran-boyutu-hesaplama/',
    images: [{ url: '/og/teknoloji/televizyon-alirken.png', width: 1200, height: 630, alt: 'TV Ekran Boyutu Hesaplama' }]
  }
};

const FAQ = [
  {
    q: '2,5 metreden kaç inç TV izlenir?',
    a: '2,5 metre oturma mesafesinde karışık kullanım için (30° görüş açısı) yaklaşık 61 inç hesaplanır; piyasadaki standart boylarla 55–65 inç aralığı uygundur. Film ağırlıklı sinematik izleme (40°, yalnızca 4K) için yaklaşık 82 inç, yani 75–85 inç bandı çıkar.'
  },
  {
    q: '4K’nın farkı hangi mesafede anlaşılır?',
    a: 'Gözün ayırt edebildiği en küçük ayrıntı yaklaşık 1 ark dakikasıdır. Full HD’nin piksel ayrıntısı ekran yüksekliğinin yaklaşık 3 katından uzakta seçilemez; 4K piksel ayrıntısının tamamı ise yaklaşık 1,5 katından yakında ayırt edilir. Pratikte 65 inç bir ekranda (yükseklik yaklaşık 81 cm) 4K farkı yaklaşık 2,4 metre ve daha yakında görünmeye başlar.'
  },
  {
    q: 'Büyük TV gözü yorar mı?',
    a: 'Ekranın boyutu tek başına gözü yormaz; asıl etkenler parlaklık, oda ışığı ve ekrana bakış süresidir. Çok yakından büyük ekrana bakmak ise başı ve gözü sürekli hareket ettirmeyi gerektirir. Önerilen görüş açılarının (30–40°) içinde kalmak ve karanlık odada ekranı çok parlak tutmamak rahatlığı artırır.'
  }
];

export default function TvSizePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'TV Ekran Boyutu Hesaplama Aracı',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Web',
    url: 'https://neleredikkat.com/araclar/tv-ekran-boyutu-hesaplama/',
    description: 'Oturma mesafesi, çözünürlük ve kullanıma göre uygun TV ekran boyutunu hesaplayan ücretsiz araç.',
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
      { '@type': 'ListItem', position: 3, name: 'TV Ekran Boyutu Hesaplama', item: 'https://neleredikkat.com/araclar/tv-ekran-boyutu-hesaplama/' }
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
        <span className="text-slate-900 dark:text-white font-semibold">TV Ekran Boyutu Hesaplama</span>
      </nav>

      <header className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 p-6 sm:p-10 space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold">
          <Calculator className="w-3.5 h-3.5 text-emerald-600" />
          <span>Ücretsiz Karar Aracı</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
          TV Ekran Boyutu Hesaplama: Kaç İnç Televizyon Almalıyım?
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Çok küçük TV filmin etkisini kaçırır, çok büyük TV ise yakın mesafede ayrıntıyı kaybettirir. Oturma mesafeni ve kullanımını seç;
          araç sana uygun köşegeni ve piyasadaki standart boyu göstersin.
        </p>
      </header>

      <TvSizeCalculator affiliateEnabled={getAmazonSearches('televizyon-alirken').length > 0} />

      {/* Nasıl hesaplanır */}
      <section className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 p-6 sm:p-8 space-y-5">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Info className="w-5 h-5 text-emerald-600" />
          Nasıl hesaplanır?
        </h2>
        <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            Hesap, ekranın gözünde kapladığı <strong>görüş açısına</strong> dayanır. Sinema deneyimi için THX yaklaşık <strong>40°</strong>, günlük karışık izleme için SMPTE yaklaşık <strong>30°</strong> önerir.
            Ekran genişliği, mesafe ve açıdan <em>genişlik = 2 × mesafe × tan(açı / 2)</em> ile bulunur; 16:9 bir ekranda köşegen ise genişliğin 0,8716’ya bölünmesiyle elde edilir.
          </p>
          <p>
            Sinematik açı yalnızca 4K’da önerilir: Full HD’de bu kadar büyük görüntüde pikseller seçilir, bu yüzden Full HD seçildiğinde araç karışık açıya döner.
            Oyun ve masa başı kullanımda ekrana daha yakın oturulduğu için 4K’da 45°, Full HD’de 30° kullanılır.
          </p>
          <p>
            Çıkan değer en yakın tam inç’e yuvarlanır ve piyasadaki standart boylara (32, 40, 43, 50, 55, 65, 75, 85, 98) oturtulur: hesaplanan değerin altındaki ve üstündeki boy önerilen aralığı oluşturur.
            Sonuç tavsiye niteliğindedir; oda ışığı, duvar yerleşimi ve kişisel tercih değiştirebilir.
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
          href="/teknoloji/televizyon-alirken/"
          className="group bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 hover:border-emerald-400 transition-colors"
        >
          <FileText className="w-5 h-5 text-emerald-600 mb-2" />
          <div className="text-sm font-bold text-slate-900 dark:text-white">Televizyon Alırken Rehberi</div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Boyutun dışındaki kriterler: panel tipi, yenileme hızı, HDR, akıllı sistem ve kontrol listesi.</div>
        </Link>
      </section>

      <p className="text-[11px] text-slate-400 dark:text-slate-500 leading-relaxed">
        Bu araç THX/SMPTE görüş açısı önerilerine dayanan genel bir tavsiye üretir. Oda ışığı, oturma düzeni ve kişisel tercih sonucu değiştirebilir; mümkünse mağazada benzer boyutu mesafeden deneyin.
      </p>
    </div>
  );
}
