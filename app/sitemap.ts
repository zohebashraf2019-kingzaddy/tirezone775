import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const alt = { languages: { en: `${SITE.url}/`, es: `${SITE.url}/es` } };
  return [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: 'weekly', priority: 1, alternates: alt },
    { url: `${SITE.url}/es`, lastModified: now, changeFrequency: 'weekly', priority: 0.9, alternates: alt },
    { url: `${SITE.url}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITE.url}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
