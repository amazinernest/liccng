import type { MetadataRoute } from 'next';
import { CHURCH } from '@/lib/content';
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: '*', allow: '/' }], sitemap: `${CHURCH.url}/sitemap.xml` };
}
