import AffiliateLink from '@/components/AffiliateLink';
import { AMAZON_DISCLOSURE } from '@/lib/amazon';
import { TOOL_SEARCHES } from '@/data/amazonTools';
import { ExternalLink } from 'lucide-react';

export default function ToolSearch({ guide, option }: {
  guide?: keyof typeof TOOL_SEARCHES;
  option: string | number;
}) {
  if (!guide) return null;
  const choices: Record<string, string> = TOOL_SEARCHES[guide];
  if (!Object.hasOwn(choices, option)) return null;
  const query = choices[option];
  return (
    <aside className="space-y-1.5 border-t border-emerald-600/25 pt-4">
      <AffiliateLink guide={guide} placement="tool" item={{ label: query, query }}
        className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 dark:text-emerald-300 underline underline-offset-4">
        Amazon’da {query} ara <ExternalLink size={15} aria-hidden />
      </AffiliateLink>
      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
        {AMAZON_DISCLOSURE} Arama sonuçlarında ürün özelliklerini ayrıca kontrol et.
      </p>
    </aside>
  );
}
