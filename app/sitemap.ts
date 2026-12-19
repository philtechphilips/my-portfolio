import { MetadataRoute } from 'next';
import { CASE_STUDIES } from './data/case-studies';
import { SITE_URL } from './data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...CASE_STUDIES.map(({ slug }) => ({
      url: `${SITE_URL}/work/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ];
}
