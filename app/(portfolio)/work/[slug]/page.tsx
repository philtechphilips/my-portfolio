import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { CSSProperties } from 'react';
import { CASE_STUDIES } from '@/app/data/case-studies';
import { caseSchema } from '@/app/data/schema';
import { NAME, SITE_URL, UPDATED } from '@/app/data/site';
import DissolveLink, { BackToWork } from '@/components/portfolio/DissolveLink';
import JsonLd from '@/components/portfolio/JsonLd';
import Nav from '@/components/portfolio/Nav';
import Reveals from '@/components/portfolio/Reveals';
import { Eyebrow, Grain } from '@/components/portfolio/primitives';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) return {};
  const { title, description } = study.seo;
  const [width, height] = study.hero.size;
  const images = [{ url: study.hero.src, width, height, alt: `${study.name}, the finished design` }];
  return {
    title,
    description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      type: 'article',
      url: `/work/${slug}`,
      siteName: NAME,
      locale: 'en_US',
      title,
      description,
      images,
      publishedTime: study.published,
      modifiedTime: UPDATED,
      authors: [SITE_URL],
    },
    twitter: { card: 'summary_large_image', site: '@softwareengng', creator: '@softwareengng', title, description, images },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = CASE_STUDIES.findIndex((c) => c.slug === slug);
  if (index < 0) notFound();
  const study = CASE_STUDIES[index];
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];

  return (
    <>
      <JsonLd data={caseSchema(study)} />
      <Nav />
      <Reveals key={`${slug}-reveals`} />
      <main key={slug} className="pf-case pf-dark">
        <Grain multiply />
        <header>
          <BackToWork className="pf-case-back" />
          <Eyebrow>CASE STUDY · {study.number}</Eyebrow>
          <h1>
            <span className="pf-line">
              <span>{study.title[0]}</span>
            </span>{' '}
            <span className="pf-line pf-dim">
              <span>{study.title[1]}</span>
            </span>
          </h1>
          <div className="pf-case-intro">
            <p>{study.intro}</p>
            <dl>
              {study.meta.map(({ label, value, width, href }) => (
                <div key={label} style={{ '--w': `${width}px` } as CSSProperties}>
                  <dt className="pf-eyebrow">{label}</dt>
                  <dd>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </header>
        <div className="pf-case-hero">
          <Image
            src={study.hero.src}
            alt={`${study.name}, the finished design`}
            width={study.hero.size[0]}
            height={study.hero.size[1]}
            sizes="(max-width: 1280px) 96vw, 1224px"
            quality={90}
            priority
            style={study.hero.top ? { objectPosition: 'top' } : undefined}
          />
        </div>
        <div className="pf-case-story">
          {study.story.map(({ title, body }, i) => (
            <section key={title}>
              <div>
                <span>0{i + 1}</span>
                <h2>{title}</h2>
              </div>
              <p>{body}</p>
            </section>
          ))}
        </div>
        <div className="pf-case-gallery">
          {study.gallery.map(({ caption, src, size }, i) => {
            const large = i === 0 || i === 3;
            return (
              <figure key={caption} className={large ? 'is-large' : undefined}>
                <div className="pf-case-shot">
                  <Image src={src} alt={`${study.name}: ${caption}`} width={size[0]} height={size[1]} sizes={large ? '(max-width: 900px) 96vw, 1040px' : '(max-width: 900px) 96vw, 560px'} quality={90} />
                </div>
                <figcaption>{caption}</figcaption>
              </figure>
            );
          })}
        </div>
        <div className="pf-case-next">
          <Eyebrow>NEXT CASE STUDY</Eyebrow>
          <DissolveLink href={`/work/${next.slug}`}>
            {next.name}
            <span aria-hidden>→</span>
          </DissolveLink>
        </div>
      </main>
    </>
  );
}
