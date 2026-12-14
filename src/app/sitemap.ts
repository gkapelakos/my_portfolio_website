import { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [siteUrl, `${siteUrl}/el`].map((url) => ({ url, changeFrequency: 'monthly', priority: 1 }));
}
