import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { AMAZON_DISCLOSURE } from '@/lib/amazon';

export const metadata: Metadata = {
  title: 'Bağlantı Açıklaması — Amazon Affiliate Bağlantıları',
  description: 'Nelere Dikkat rehberlerindeki Amazon.com.tr bağlantılarının affiliate bağlantısı olduğu, okuyucuya ek maliyeti olmadığı ve içeriği etkilemediği açıklanır.',
  alternates: { canonical: '/baglanti-aciklamasi/' },
  openGraph: {
    title: 'Bağlantı Açıklaması',
    description: 'Amazon.com.tr bağlantıları ve komisyon politikamız.',
    url: 'https://neleredikkat.com/baglanti-aciklamasi/',
    images: [{ url: '/og/teknoloji/default.png', width: 1200, height: 630, alt: 'Nelere Dikkat Bağlantı Açıklaması' }]
  }
};

const ITEMS = [
  "Ürün rehberlerinde, hediye önerilerinde, karar asistanında ve bazı hesaplama araçlarında Amazon.com.tr'ye giden bağlantılar affiliate (iş ortaklığı) bağlantısıdır.",
  'Bu bağlantılardan yapılan uygun satın alımlarda Nelere Dikkat komisyon kazanabilir. Size ek bir maliyeti yoktur; fiyat aynı kalır.',
  'Bağlantılar bir arama sonucuna gider; belirli bir ürün, marka veya model önerisi değildir.',
  'Rehber içeriği ve kriterler komisyondan bağımsız yazılır. Bir ürün için bağlantı olup olmaması rehberin kararını değiştirmez.',
  'Komisyon geliri sitenin işletme masraflarının karşılanması için kullanılır.'
];

export default function BaglantiAciklamasiPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Bağlantı Açıklaması',
    url: 'https://neleredikkat.com/baglanti-aciklamasi/'
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="flex items-center gap-2 text-xs font-medium text-slate-500">
        <Link href="/" className="hover:text-emerald-600 transition-colors">Ana Sayfa</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-900 dark:text-white font-semibold">Bağlantı Açıklaması</span>
      </nav>

      <header className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
          Bağlantı Açıklaması
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{AMAZON_DISCLOSURE}</p>
      </header>

      <section className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Bunun anlamı</h2>
        <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed list-disc pl-5">
          {ITEMS.map(i => <li key={i}>{i}</li>)}
        </ul>
      </section>

      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
        Sorularınız için{' '}
        <Link href="/iletisim/" className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline">iletişim sayfasından</Link>{' '}
        bize ulaşabilirsiniz.
      </p>
    </div>
  );
}
