import { MetadataRoute } from 'next';
import { CASE_STUDIES } from './data/case-studies';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://pelumiisola.dev',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...CASE_STUDIES.map(({ slug }) => ({
      url: `https://pelumiisola.dev/work/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ];
}
