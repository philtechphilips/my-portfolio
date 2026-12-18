'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { CASE_CARDS, MORE_WORK, WORK, type WorkItem } from '@/app/data/portfolio';
import DissolveLink from './DissolveLink';
import LiveSection from './LiveSection';
import { Arrow, Eyebrow, Grain } from './primitives';

function Card({ item }: { item: WorkItem }) {
  const [x, y, w, h] = item.at;
  const style = { '--x': x, '--y': y, '--w': w, '--h': h } as CSSProperties;
  const body = (
    <>
      <div className="pf-tile">
        <Image className="pf-shot" src={item.src} alt="" width={1920} height={1200} sizes={`(max-width: 700px) 80vw, ${Math.ceil(w * 0.86)}px`} />
        <Grain />
      </div>
      <div className="pf-caption">
        <div>
          <h3>{item.name}</h3>
          <p>{item.stack}</p>
        </div>
        <Arrow />
      </div>
    </>
  );
  if (item.href.startsWith('/')) {
    return (
      <DissolveLink className="pf-project" style={style} href={item.href}>
        {body}
      </DissolveLink>
    );
  }
  return (
    <a className="pf-project" style={style} href={item.href} target="_blank" rel="noopener noreferrer">
      {body}
    </a>
  );
}

export default function Work() {
  const [all, setAll] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const total = WORK.length + MORE_WORK.length;

  useEffect(() => {
    if (all) moreRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [all]);

  // Cards still out of sight wait behind their frames and open as they scroll in.
  // Anything already on screen stays as it is, so coming back from a case study is calm.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.reveal = 'in';
          io.unobserve(target);
        }
      },
      { rootMargin: '0px 0px -14% 0px' },
    );
    // Leaves the browser time to restore the scroll position first.
    const id = setTimeout(() => {
      ref.current?.querySelectorAll<HTMLElement>('.pf-project').forEach((card) => {
        const { top, bottom, height } = card.getBoundingClientRect();
        if (height && top < window.innerHeight && bottom > 0) return;
        card.dataset.reveal = 'wait';
        io.observe(card);
      });
    }, 300);
    return () => {
      clearTimeout(id);
      io.disconnect();
    };
  }, []);

  return (
    <section ref={ref} id="work" className="pf-work pf-light">
      <Grain multiply />
      <div className="pf-shell">
        <LiveSection as="header">
          <Eyebrow>SELECTED WORK</Eyebrow>
          <h2 className="pf-h2">
            <span className="pf-line">
              <span className="pf-loop is-1">A look at what</span>
            </span>{' '}
            <span className="pf-line pf-dim">
              <span className="pf-loop is-2">I’ve shipped</span>
            </span>
          </h2>
          <button type="button" className="pf-pill" aria-expanded={all} aria-controls="pf-more-work" onClick={() => setAll((v) => !v)}>
            {all ? 'Show fewer' : `All ${total} projects`}
          </button>
        </LiveSection>
        <div className="pf-projects">
          <div className="pf-projects-canvas" style={{ '--rows': 2757 } as CSSProperties}>
            {[...CASE_CARDS, ...WORK].map((item) => (
              <Card key={item.name} item={item} />
            ))}
          </div>
        </div>
        <div id="pf-more-work" ref={moreRef} className="pf-projects is-more" hidden={!all}>
          <div className="pf-projects-canvas" style={{ '--rows': 1250 } as CSSProperties}>
            {MORE_WORK.map((item) => (
              <Card key={item.name} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
