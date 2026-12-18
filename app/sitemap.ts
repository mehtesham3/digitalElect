import type { MetadataRoute } from 'next';
import { BUSINESS } from '@/config/business';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = BUSINESS.siteUrl.replace(/\/+$/, '');
  const now = new Date();

  return [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${base}/products/`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/services/`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/contact/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ];
}
