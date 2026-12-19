import type { MetadataRoute } from 'next';
import { CHURCH } from '@/lib/content';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/about', '/pastors', '/ministries', '/ministries/family-life-affairs', '/ministries/light-impact-academy', '/ministries/kings-daughters', '/sermons', '/events', '/visit', '/give', '/contact'].map((p) => ({
    url: `${CHURCH.url}${p}`,
    lastModified: new Date(),
    changeFrequency: p === '' || p === '/events' || p === '/sermons' ? 'weekly' : 'monthly',
    priority: p === '' ? 1 : 0.7,
  }));
}
