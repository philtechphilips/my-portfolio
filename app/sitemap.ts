import { MetadataRoute } from 'next';
import { CASE_STUDIES } from './data/case-studies';
import { MORE_WORK, WORK } from './data/portfolio';
import { SITE_URL, UPDATED } from './data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: UPDATED,
      images: [...WORK, ...MORE_WORK].map(({ src }) => SITE_URL + src),
    },
    ...CASE_STUDIES.map(({ slug, hero, gallery }) => ({
      url: `${SITE_URL}/work/${slug}`,
      lastModified: UPDATED,
      images: Array.from(new Set([hero, ...gallery].map(({ src }) => SITE_URL + src))),
    })),
  ];
}
