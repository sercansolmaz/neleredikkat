export const AMAZON_TR_TAG = process.env.NEXT_PUBLIC_AMAZON_TR_TAG?.trim() || 'neleredikkat-21';

export function amazonSearchUrl(query: string): string {
  return `https://www.amazon.com.tr/s?k=${encodeURIComponent(query).replaceAll("'", "%27")}&tag=${encodeURIComponent(AMAZON_TR_TAG)}`;
}

export const AMAZON_DISCLOSURE = 'Amazon İş Ortağı olarak, uygun nitelikteki satın alımlardan kazanç sağlıyoruz.';
