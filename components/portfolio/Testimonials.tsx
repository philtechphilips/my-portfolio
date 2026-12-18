'use client';

import { useEffect, useRef, useState } from 'react';
import { TESTIMONIALS } from '@/app/data/portfolio';
import { Eyebrow, Grain, Heading } from './primitives';

const HOLD = 6000;
const AUTO_FADE = 600;
const CLICK_FADE = 400;

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [tab, setTab] = useState({ now: 0, from: -1, fade: 0 });

  const show = (now: number, fade: number) =>
    setTab((t) => (t.now === now ? t : { now, from: t.now, fade }));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!live || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setTimeout(() => show((tab.now + 1) % TESTIMONIALS.length, AUTO_FADE), HOLD + tab.fade);
    return () => clearTimeout(id);
  }, [live, tab]);

  return (
    <section id="testimonials" className="pf-testimonials pf-dark">
      <Grain />
      <div className="pf-shell">
        <header>
          <Eyebrow>TESTIMONIALS</Eyebrow>
          <Heading lead="In their" rest="own words" />
        </header>
        <div ref={ref} className="pf-testimonial">
          {TESTIMONIALS.map((t, i) => {
            const state = i === tab.now ? 'in' : i === tab.from ? 'out' : 'off';
            return (
              <figure
                key={t.person}
                className="pf-quote"
                data-state={state}
                aria-hidden={i !== tab.now}
                style={{ animationDuration: `${tab.fade}ms` }}
              >
                <div aria-hidden className={`pf-hill pf-quote-hill is-${i + 1}`} />
                <div aria-hidden className="pf-quote-mark">“</div>
                <Grain />
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  {t.person}, {t.role}
                </figcaption>
              </figure>
            );
          })}
          <div className="pf-chips">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.person}
                type="button"
                className="pf-chip"
                aria-pressed={i === tab.now}
                onClick={() => show(i, CLICK_FADE)}
              >
                <span className="pf-avatar">{t.initials}</span>
                <span className="pf-chip-name">
                  <span>{t.person}</span>
                  <span>{t.role}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
