/** The site described for search engines and AI assistants, built from the same data as the pages. */
import type { CaseStudy } from './case-studies';
import { CERTIFICATIONS, EMAIL, MORE_WORK, ROLES, SOCIALS, STAGES, WORK } from './portfolio';
import { DESCRIPTION, NAME, SITE_URL, TITLE, UPDATED } from './site';

const PERSON = `${SITE_URL}/#person`;
const WEBSITE = `${SITE_URL}/#website`;
const YABATECH = { '@type': 'CollegeOrUniversity', name: 'Yaba College of Technology' };

const person = {
  '@type': 'Person',
  '@id': PERSON,
  name: NAME,
  url: SITE_URL,
  image: `${SITE_URL}/images/my-image.jpeg`,
  jobTitle: 'Full-Stack Software Engineer',
  description: DESCRIPTION,
  email: EMAIL,
  sameAs: [...SOCIALS.map(({ href }) => href), 'https://www.instagram.com/philipstheprogrammer/'],
};

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE,
  url: SITE_URL,
  name: NAME,
  alternateName: 'pelumiisola.tech',
  description: DESCRIPTION,
  inLanguage: 'en',
  publisher: { '@id': PERSON },
};

export const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#page`,
      url: SITE_URL,
      name: TITLE,
      dateModified: UPDATED,
      isPartOf: { '@id': WEBSITE },
      mainEntity: { '@id': PERSON },
    },
    website,
    {
      ...person,
      worksFor: { '@type': 'Organization', name: ROLES[0].company },
      address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
      alumniOf: YABATECH,
      award: 'Best graduating student, Computer Engineering, Yaba College of Technology',
      knowsAbout: STAGES.flatMap(({ name, tools }) => [name, ...tools.split(', ')]),
      hasCredential: CERTIFICATIONS.map(({ name, issuer, href }) => {
        const [level, organisation] = issuer.split(', ');
        return {
          '@type': 'EducationalOccupationalCredential',
          name: `${name}, ${level}`,
          credentialCategory: 'certification',
          recognizedBy: { '@type': 'Organization', name: organisation },
          url: href,
        };
      }),
    },
    {
      '@type': 'ItemList',
      name: `Projects ${NAME} has worked on`,
      itemListElement: [...WORK, ...MORE_WORK].map(({ name, stack, src, href }, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'CreativeWork',
          name,
          url: href,
          image: SITE_URL + src,
          keywords: stack,
          contributor: { '@id': PERSON },
        },
      })),
    },
  ],
};

export function caseSchema(study: CaseStudy) {
  const url = `${SITE_URL}/work/${study.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: study.seo.title,
        description: study.seo.description,
        url,
        mainEntityOfPage: url,
        image: [study.hero, ...study.gallery].map(({ src }) => SITE_URL + src),
        datePublished: study.published,
        dateModified: UPDATED,
        inLanguage: 'en',
        author: { '@id': PERSON },
        publisher: { '@id': PERSON },
        isPartOf: { '@id': WEBSITE },
        articleBody: [study.intro, ...study.story.map(({ title, body }) => `${title}: ${body}`)].join('\n'),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: NAME, item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: study.seo.title, item: url },
        ],
      },
      website,
      person,
    ],
  };
}
