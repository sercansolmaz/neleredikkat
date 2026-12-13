'use client';

import type { ReactNode } from 'react';
import type { AmazonSearch } from '@/data/amazonSearches';
import { amazonSearchUrl } from '@/lib/amazon';

type Props = {
  guide: string;
  placement: 'checklist' | 'assistant' | 'gift' | 'tool';
  item: AmazonSearch;
  className: string;
  children: ReactNode;
};

export default function AffiliateLink({ guide, placement, item, className, children }: Props) {
  function track() {
    try {
      const analytics = window as Window & {
        sa_event?: (name: string, metadata: Record<string, string>) => void;
      };
      analytics.sa_event?.('affiliate_click', {
        guide, placement, label: item.label, merchant: 'amazon_tr'
      });
    } catch {
      // Analitik engellense bile bağlantı çalışır.
    }
  }

  return (
    <a href={amazonSearchUrl(item.query)} target="_blank" rel="sponsored nofollow noopener"
      data-affiliate={placement} data-guide={guide} className={className}
      onClick={track} onAuxClick={e => { if (e.button === 1) track(); }}>
      {children}
    </a>
  );
}
