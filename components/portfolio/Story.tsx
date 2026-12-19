'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { MILESTONES } from '@/app/data/portfolio';

const HOLD = 2200;
const MOVE = 800;

/** On narrow screens every step carries its own block, at this share of the stack's size. */
const NODE = 0.42;

/** Size, top and radius of each block in the stack, and the length of its link line. */
const BLOCKS = [
  { size: 96, top: 0, radius: 23, line: 114 },
  { size: 132, top: 72, radius: 32, line: 96 },
  { size: 168, top: 180, radius: 40, line: 78 },
  { size: 124, top: 324, radius: 30, line: 100 },
  { size: 196, top: 424, radius: 47, line: 64 },
];

export default function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [step, setStep] = useState(0);
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 900px)');
    const update = () => setNarrow(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!live) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(BLOCKS.length - 1);
      return;
    }
    if (narrow) return;
    const id = setTimeout(() => setStep((s) => (s + 1) % BLOCKS.length), HOLD + MOVE);
    return () => clearTimeout(id);
  }, [live, step, narrow]);

  // On narrow screens the steps fill more than a phone, so the reader drives:
  // each wire fills as it scrolls up the page, and a full one lights the next step.
  useEffect(() => {
    const el = ref.current;
    if (!el || !live || !narrow) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wires = Array.from(el.querySelectorAll<HTMLElement>('.pf-wire'));
    const follow = () => {
      const reading = still ? Infinity : window.innerHeight * 0.6;
      const fills = wires.map((wire) => {
        const { top, height } = wire.getBoundingClientRect();
        return Math.max(0, Math.min(1, (reading - top) / height));
      });
      wires.forEach((wire, i) => wire.parentElement?.style.setProperty('--fill', String(fills[i])));
      setStep(fills.filter((fill) => fill === 1).length);
    };
    follow();
    window.addEventListener('scroll', follow, { passive: true });
    window.addEventListener('resize', follow);
    return () => {
      window.removeEventListener('scroll', follow);
      window.removeEventListener('resize', follow);
    };
  }, [live, narrow]);

  const state = (i: number) => (i === step ? 'now' : i < step ? 'done' : 'next');
  const current = BLOCKS[step];

  return (
    <div ref={ref} className="pf-story">
      <div aria-hidden className="pf-story-stack">
        {BLOCKS.map((b, i) => (
          <div
            key={i}
            className="pf-block"
            data-state={state(i)}
            style={{ width: b.size, height: b.size, top: b.top, borderRadius: b.radius }}
          />
        ))}
        <div className="pf-packet" style={{ transform: `translateY(${current.top + current.size / 2 - 5}px)` }} />
      </div>
      <ol>
        {MILESTONES.map((m, i) => {
          const b = BLOCKS[i];
          const style = {
            '--mid': `${b.top + b.size / 2}px`,
            '--line': `${b.line}px`,
            '--node': `${b.size * NODE}px`,
          } as CSSProperties;
          return (
            <li key={m.title} className={`pf-milestone ${i % 2 ? 'is-right' : 'is-left'}`} data-state={state(i)} style={style}>
              <span aria-hidden className="pf-node" />
              <p className="pf-milestone-label">{m.label}</p>
              <h3>{m.title}</h3>
              <p className="pf-milestone-desc">{m.desc}</p>
              {i < BLOCKS.length - 1 && <span aria-hidden className="pf-wire" />}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
