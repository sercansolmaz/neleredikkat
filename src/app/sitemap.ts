import written from '@/data/written.json';
import expanded from '@/data/expanded.json';
import {library} from '@/lib/catalog';
import { POSTS, postUrl } from '@/data/posts';
import { MetadataRoute } from 'next';
import { GUIDES } from '@/data/guides';
import { CATEGORIES } from '@/data/categories';
import { DECISION_JOURNEYS } from '@/data/journeys';
import { DECISION_HUBS } from '@/data/hubs';

export const dynamic = 'force-static';

const baseUrl = 'https://neleredikkat.com';

/**
 * lastModified kuralı (docs/search/google-search-policy.md, kural 7):
 * yalnız içerik gerçekten değiştiğinde ilerler. Derleme anı (`new Date()`)
 * KULLANILMAZ. Statik sayfaların tarihini, sayfa içeriği değiştiğinde
 * aşağıdaki listede elle güncelle.
 */
const STATIC_PAGES: { path: string; updated: string; changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly'; priority: number }[] = [
  { path: '/kategoriler/', updated: '2026-12-14', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/ne-almaliyim/', updated: '2026-12-14', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/yolculuklar/', updated: '2026-09-28', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/araclar/', updated: '2026-12-11', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/araclar/klima-btu-hesaplama/', updated: '2026-12-13', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/araclar/ev-kira-maliyeti/', updated: '2026-09-28', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/araclar/podcast-mikrofonu-secici/', updated: '2026-12-13', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/araclar/arac-sahip-olma-maliyeti/', updated: '2026-09-28', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/araclar/tv-ekran-boyutu-hesaplama/', updated: '2026-12-13', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/araclar/bulasik-makinesi-kapasite-hesaplama/', updated: '2026-12-13', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/araclar/espresso-makinesi-secici/', updated: '2026-12-13', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/hakkimizda/', updated: '2026-09-28', changeFrequency: 'yearly', priority: 0.5 },
  { path: '/metodoloji/', updated: '2026-09-28', changeFrequency: 'yearly', priority: 0.5 },
  { path: '/editorial-ekip/', updated: '2026-09-28', changeFrequency: 'yearly', priority: 0.5 },
  // /arama/ dahili arama sayfası: noindex,follow — sitemap'e girmez.
  { path: '/iletisim/', updated: '2026-09-28', changeFrequency: 'yearly', priority: 0.5 },
  { path: '/baglanti-aciklamasi/', updated: '2026-12-13', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/yilbasi-hediye-rehberi/', updated: '2026-12-13', changeFrequency: 'weekly', priority: 0.8 }
];

/** Verilen tarihlerin en yenisi (ISO yyyy-mm-dd). */
function latest(dates: string[], fallback: string): Date {
  const valid = dates.filter(Boolean).sort();
  return new Date(valid.length ? valid[valid.length - 1] : fallback);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const published = GUIDES.filter(g=>g.status==='published');
  const dates = POSTS.map(p=>p.updated);
  const guideDate = new Map(published.map(g => [g.id, g.lastUpdated]));
  const allGuideDates = published.map(g => g.lastUpdated);

  const routes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      // Ana sayfa: rehberlerin ve ana sayfa düzeninin en son değiştiği gün.
      lastModified: latest([...allGuideDates, ...dates, '2026-12-14'], '2026-12-10'),
      changeFrequency: 'weekly',
      priority: 1.0
    },
    {url:baseUrl+'/blog/',lastModified:latest(dates,'2026-12-14')},
    ...[...expanded,...Object.keys(written)].map(slug=>({url:baseUrl+'/rehberler/'+slug+'/',lastModified:new Date(slug==='motosiklet-yan-cantasi'?'2026-12-21':'2026-12-14')})),
    ...library.map(([slug])=>({url:baseUrl+'/'+slug+'/',lastModified:new Date(slug==='gizlilik'?'2026-12-21':['rehberler','guncellenen-rehberler','bunu-biliyor-muydun','gizlilik','yeni-rehberler','hediye-rehberi','hesaplamalar'].includes(slug)?'2026-12-14':'2026-12-13')})),
    ...POSTS.map(p=>({url:baseUrl+postUrl(p),lastModified:new Date(p.updated)})),
    ...STATIC_PAGES.map(p => ({
      url: `${baseUrl}${p.path}`,
      lastModified: new Date(p.updated),
      changeFrequency: p.changeFrequency,
      priority: p.priority
    }))
  ];

  // Konu merkezleri: bağlı rehberlerin en yeni tarihi (merkez dosyası 28 Eylül'den beri sabit).
  DECISION_HUBS.forEach(hub => {
    const ids = hub.stages.flatMap(stage => stage.guideIds);
    routes.push({
      url: `${baseUrl}/konu/${hub.slug}/`,
      lastModified: latest([...ids.map(id => guideDate.get(id) ?? ''), '2026-09-28'], '2026-09-28'),
      changeFrequency: 'weekly',
      priority: 0.9
    });
  });

  // Kategoriler: içindeki rehberlerin en yeni tarihi.
  CATEGORIES.forEach(cat => {
    routes.push({
      url: `${baseUrl}/${cat.slug}/`,
      lastModified: latest(published.filter(g => g.categorySlug === cat.slug).map(g => g.lastUpdated).concat('2026-12-21'), '2026-09-28'),
      changeFrequency: 'weekly',
      priority: 0.9
    });
  });

  // Rehberler
  published.forEach(guide => {
    routes.push({
      url: `${baseUrl}/${guide.categorySlug}/${guide.slug}/`,
      lastModified: new Date(POSTS.some(p=>p.updated==='2026-12-21' && p.guides.includes(guide.slug)) || ['kulaklik-alirken','televizyon-alirken','motosiklet-topcase-alirken'].includes(guide.slug) ? '2026-12-21' : guide.lastUpdated),
      changeFrequency: 'monthly',
      priority: 0.9
    });
  });

  // Karar yolculukları: dosya 28 Eylül'den beri değişmedi.
  DECISION_JOURNEYS.forEach(journey => {
    routes.push({
      url: `${baseUrl}/yolculuklar/${journey.slug}/`,
      lastModified: new Date('2026-09-28'),
      changeFrequency: 'monthly',
      priority: 0.8
    });
  });

  return routes;
}
