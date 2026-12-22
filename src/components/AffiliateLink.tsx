'use client';

import type { ReactNode } from 'react';
import type { AmazonSearch } from '@/data/amazonSearches';
import { amazonSearchUrl } from '@/lib/amazon';

type Props = {
  guide: string;
  placement: 'checklist' | 'assistant' | 'gift' | 'tool' | 'blog' | 'field';
  item: AmazonSearch;
  className: string;
  children: ReactNode;
};

export default function AffiliateLink({ guide, placement, item, className, children }: Props) {
  return (
    <a href={amazonSearchUrl(item.query)} target="_blank" rel="sponsored nofollow noopener"
      data-affiliate={placement} data-guide={guide} className={className}
    >
      {children}
    </a>
  );
}
