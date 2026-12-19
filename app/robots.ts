import { MetadataRoute } from 'next';
import { SITE_URL } from './data/site';

/** "*" already lets these in. Naming them keeps it true if "*" is ever tightened. */
const AI_CRAWLERS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot', 'Applebot-Extended',
  'meta-externalagent', 'Amazonbot', 'DuckAssistBot', 'MistralAI-User', 'CCBot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: ['*', ...AI_CRAWLERS], allow: '/', disallow: '/api/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
