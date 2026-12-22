import AmazonNodes from './AmazonNodes';
import AffiliateLink from '@/components/AffiliateLink';
import Link from 'next/link';
import { ShoppingCart, ExternalLink } from 'lucide-react';
import { AMAZON_DISCLOSURE } from '@/lib/amazon';

interface AmazonSearchBoxProps {
  guideSlug: string;
  shortTitle: string;
  searches: { label: string; query: string }[];
}

export default function AmazonSearchBox({ guideSlug, shortTitle, searches }: AmazonSearchBoxProps) {
  if (!searches || searches.length === 0) return null;

  return (
    <div
      className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 sm:p-7 space-y-4"
      aria-label={`${shortTitle} için satın alma bağlantıları`}
    >
      <div className="space-y-1.5">
        <p className="text-[10px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
          <ShoppingCart className="w-3.5 h-3.5" />
          Amazon iş ortaklığı
        </p>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Ürünleri karşılaştır</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Aşağıdaki bağlantılar Amazon.com.tr&apos;de arama sonuçlarını açar. Listedeki kriterleri ürün sayfasında tek tek kontrol et.
        </p>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {searches.map(item => (
          <AffiliateLink key={item.query} guide={guideSlug} item={item} placement="checklist"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-700 text-white text-sm font-bold hover:bg-slate-800 dark:hover:bg-slate-600 transition-colors"
          >
            Amazon&apos;da {item.label} ara
            <ExternalLink className="w-3.5 h-3.5" />
          </AffiliateLink>
        ))}
      </div>

      <AmazonNodes key={guideSlug} slug={guideSlug} query={searches[0].query}/>
      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
        {AMAZON_DISCLOSURE}{' '}
        <Link href="/baglanti-aciklamasi/" className="font-bold underline hover:text-emerald-600">Ayrıntılar</Link>
      </p>
    </div>
  );
}
