'use client';

import { useEffect, useRef } from 'react';

const DURATION = 1600;

/** A number that counts up the first time it is scrolled to. The page is served with the final value. */
export default function CountUp({ from, to }: { from: number; to: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    let frame = 0;
    const write = (n: number) => {
      el.textContent = String(n);
    };
    const run = (start: number) => {
      const tick = (now: number) => {
        const p = Math.min(1, Math.max(0, (now - start) / DURATION));
        write(Math.round(from + (to - from) * (1 - (1 - p) ** 4)));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        run(performance.now());
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    write(from);
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      write(to);
    };
  }, [from, to]);

  return <span ref={ref}>{to}</span>;
}
