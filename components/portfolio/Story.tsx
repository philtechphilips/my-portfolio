'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { MILESTONES } from '@/app/data/portfolio';
import { createTile, type Tile, type TileState } from './storyTiles';

/** Seconds a step stays lit, and the packet's ride to the next one. */
const HOLD = 2.8;
const MOVE = 0.7;

const LAST = MILESTONES.length - 1;

const stateOf = (i: number, step: number): TileState => (i === step ? 'now' : i < step ? 'done' : 'next');
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const easeInOut = (p: number) => (p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2);

/** The pipeline: a packet runs down the wire and brings each step's picture to life. */
export default function Story() {
  const ref = useRef<HTMLOListElement>(null);
  const tiles = useRef<Tile[]>([]);
  /** Where the pipeline is: the lit step, seconds spent on it, and the step being hovered. */
  const run = useRef<{ step: number; spent: number; held: number | null }>({ step: 0, spent: 0, held: null });
  const [step, setStep] = useState(0);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const items = Array.from(list.children) as HTMLElement[];
    const wires = items.slice(0, LAST).map((item) => item.querySelector<HTMLElement>('.pf-wire'));
    tiles.current = Array.from(list.querySelectorAll('canvas'), createTile);

    const narrow = window.matchMedia('(max-width: 900px)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = 0;

    const go = (next: number) => {
      const now = run.current;
      if (now.step === next) return;
      now.step = next;
      now.spent = 0;
      setStep(next);
    };

    const tick = (time: number) => {
      const now = run.current;
      const dt = Math.min(0.05, (time - last) / 1000);
      last = time;
      let fills: number[];

      if (calm.matches) {
        fills = wires.map(() => 1);
        go(LAST);
      } else if (narrow.matches) {
        // The steps fill more than a phone, so there the reader drives: each wire
        // fills as it scrolls up the page, and a full one lights the next step.
        fills = wires.map((wire) => {
          const { top, height } = wire!.getBoundingClientRect();
          return clamp((window.innerHeight * 0.6 - top) / height);
        });
        go(fills.filter((fill) => fill === 1).length);
      } else {
        if (now.held !== null) go(now.held);
        else now.spent += dt;
        if (now.spent >= HOLD + MOVE) go(now.step === LAST ? 0 : now.step + 1);
        const ride = easeInOut(clamp((now.spent - HOLD) / MOVE));
        fills = wires.map((_, i) => (i < now.step ? 1 : i === now.step ? ride : 0));
      }

      fills.forEach((fill, i) => items[i].style.setProperty('--fill', fill.toFixed(3)));
      tiles.current.forEach((tile, i) => tile.paint(stateOf(i, now.step), dt, calm.matches));
      frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    io.observe(list);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const hold = (i: number | null) => (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    run.current.held = i;
    run.current.spent = 0;
  };

  const warm = (i: number) => (e: PointerEvent<HTMLElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    tiles.current[i]?.warm((e.clientX - left) / width, (e.clientY - top) / height);
  };

  return (
    <ol ref={ref} className="pf-story">
      {MILESTONES.map((m, i) => (
        <li key={m.title} className={`pf-milestone ${i % 2 ? 'is-right' : 'is-left'}`} data-state={stateOf(i, step)}>
          <div aria-hidden className="pf-node" onPointerEnter={hold(i)} onPointerLeave={hold(null)} onPointerMove={warm(i)}>
            <canvas />
          </div>
          <div className="pf-milestone-copy" onPointerEnter={hold(i)} onPointerLeave={hold(null)}>
            <p className="pf-milestone-label">{m.label}</p>
            <h3>{m.title}</h3>
            <p className="pf-milestone-desc">{m.desc}</p>
          </div>
          {i < LAST && <span aria-hidden className="pf-wire" />}
        </li>
      ))}
    </ol>
  );
}
