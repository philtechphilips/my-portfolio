'use client';

import { useEffect } from 'react';

/** What moves in as the page scrolls, and how. The motion itself is in portfolio.css. */
const MOTIONS: [kind: string, selector: string][] = [
  ['lines', '.pf-testimonials .pf-h2, .pf-credentials .pf-h2, .pf-devops .pf-h2, .pf-experience .pf-h2, .pf-h3, .pf-call h2'],
  ['open', '.pf-project, .pf-testimonial, .pf-ops-card, .pf-case-gallery figure'],
  ['row', '.pf-row, .pf-case-story section'],
  ['card', '.pf-cert, .pf-edu'],
  [
    'rise',
    '.pf-eyebrow, .pf-statement, .pf-lead, .pf-about .pf-pill, .pf-work header .pf-pill, .pf-split > .pf-pill, .pf-call .pf-pill, .pf-stats dd, .pf-case-next a',
  ],
  ['edge', '.pf-footer-nav > *, .pf-footer-small > *, .pf-wordmark'],
];
/** These already have their own entrance. */
const SKIP = '.pf-case > header *, .pf-milestone *';

const STAGGER = 90;
/** Longest motion including its stagger, after which an element returns to its ordinary styles. */
const DONE = 3600;

/**
 * Elements still out of sight wait in their starting pose and move in as they
 * are scrolled to. Anything already on screen stays as it is, so coming back
 * from a case study is calm, and nothing is hidden if scripts do not run.
 */
export default function Reveals() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const waiting = new Set<HTMLElement>();

    const show = (els: HTMLElement[]) => {
      els.forEach((el, i) => {
        waiting.delete(el);
        for (const io of observers) io.unobserve(el);
        el.style.setProperty('--wait', `${Math.min(i, 6) * STAGGER}ms`);
        el.dataset.reveal = 'in';
        timers.push(
          setTimeout(() => {
            el.style.removeProperty('--wait');
            delete el.dataset.reveal;
            delete el.dataset.motion;
          }, DONE),
        );
      });
    };
    const onSight = (entries: IntersectionObserverEntry[]) =>
      show(entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement));
    const inner = new IntersectionObserver(onSight, { rootMargin: '0px 0px -12% 0px' });
    // The foot of the page can never climb past a margin.
    const edge = new IntersectionObserver(onSight);
    const observers = [inner, edge];

    const atEnd = () => {
      if (waiting.size && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        show(Array.from(waiting).filter((el) => el.getBoundingClientRect().top < window.innerHeight && el.offsetParent));
      }
    };

    // Leaves the browser time to restore the scroll position first.
    timers.push(
      setTimeout(() => {
        for (const [kind, selector] of MOTIONS) {
          document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
            if (el.matches(SKIP)) return;
            const { top, bottom, height } = el.getBoundingClientRect();
            if (height && top < window.innerHeight && bottom > 0) return;
            el.dataset.motion = kind;
            el.dataset.reveal = 'wait';
            waiting.add(el);
            (kind === 'edge' ? edge : inner).observe(el);
          });
        }
        window.addEventListener('scroll', atEnd, { passive: true });
      }, 300),
    );

    return () => {
      timers.forEach(clearTimeout);
      observers.forEach((io) => io.disconnect());
      window.removeEventListener('scroll', atEnd);
    };
  }, []);

  return null;
}
