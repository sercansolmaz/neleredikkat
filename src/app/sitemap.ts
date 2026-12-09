import { MetadataRoute } from 'next';
import { GUIDES } from '@/data/guides';
import { CATEGORIES } from '@/data/categories';
import { DECISION_JOURNEYS } from '@/data/journeys';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://neleredikkat.com';

  // Base routes
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0
    },
    {
      url: `${baseUrl}/yolculuklar/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8
    },
    {
      url: `${baseUrl}/araclar/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7
    },
    {
      url: `${baseUrl}/araclar/klima-btu-hesaplama/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8
    },
    {
      url: `${baseUrl}/araclar/ev-kira-maliyeti/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8
    },
    {
      url: `${baseUrl}/araclar/podcast-mikrofonu-secici/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8
    },
    {
      url: `${baseUrl}/araclar/arac-sahip-olma-maliyeti/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8
    },
    // Konu merkezleri (decision hubs)
    {
      url: `${baseUrl}/konu/ikinci-el-arac/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9
    },
    {
      url: `${baseUrl}/konu/ev-kiralama/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9
    },
    {
      url: `${baseUrl}/konu/klima/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9
    },
    {
      url: `${baseUrl}/konu/podcast-kurulumu/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9
    },
    // Güven katmanı (E-E-A-T)
    {
      url: `${baseUrl}/hakkimizda/`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.5
    },
    {
      url: `${baseUrl}/metodoloji/`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.5
    },
    {
      url: `${baseUrl}/editorial-ekip/`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.5
    },
    // /arama/ dahili arama sayfası: noindex,follow — sitemap'e girmez.
    {
      url: `${baseUrl}/iletisim/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5
    },
    {
      url: `${baseUrl}/baglanti-aciklamasi/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3
    }
  ];

  // Categories routes
  CATEGORIES.forEach(cat => {
    routes.push({
      url: `${baseUrl}/${cat.slug}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9
    });
  });

  // Guides routes
  GUIDES.forEach(guide => {
    routes.push({
      url: `${baseUrl}/${guide.categorySlug}/${guide.slug}/`,
      lastModified: new Date(guide.lastUpdated),
      changeFrequency: 'monthly',
      priority: 0.9
    });
  });

  // Decision Journeys routes
  DECISION_JOURNEYS.forEach(journey => {
    routes.push({
      url: `${baseUrl}/yolculuklar/${journey.slug}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8
    });
  });

  return routes;
}
