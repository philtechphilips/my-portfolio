'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { AnchorHTMLAttributes, MouseEvent } from 'react';

const DURATION = 1000;

/** cubic-bezier(0.42, 0, 0.58, 1): Figma's "ease in and out", solved by bisection. */
function easeInOut(x: number) {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 20; i++) {
    const t = (lo + hi) / 2;
    const bx = 3 * (1 - t) ** 2 * t * 0.42 + 3 * (1 - t) * t ** 2 * 0.58 + t ** 3;
    if (bx < x) lo = t;
    else hi = t;
  }
  const t = (lo + hi) / 2;
  return 3 * (1 - t) * t ** 2 + t ** 3;
}

function scrollToSection(el: HTMLElement) {
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const from = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const to = Math.max(0, Math.min(max, from + el.getBoundingClientRect().top - margin));

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, to);
    return;
  }

  let frame = 0;
  const start = performance.now();
  // The visitor's own scrolling always wins over the animation.
  const stop = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('wheel', stop);
    window.removeEventListener('touchstart', stop);
  };
  const tick = (now: number) => {
    const p = Math.min(1, (now - start) / DURATION);
    window.scrollTo(0, from + (to - from) * easeInOut(p));
    if (p < 1) frame = requestAnimationFrame(tick);
    else stop();
  };
  window.addEventListener('wheel', stop, { passive: true });
  window.addEventListener('touchstart', stop, { passive: true });
  frame = requestAnimationFrame(tick);
}

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

/** Link to a home page section, with the prototype's one second eased scroll when already there. */
export default function JumpLink({ to, onClick, ...rest }: Props) {
  const home = usePathname() === '/';
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const el = document.getElementById(to);
    if (!el) return;
    e.preventDefault();
    scrollToSection(el);
    window.history.pushState(null, '', `#${to}`);
  };
  if (!home) return <Link href={to === 'top' ? '/' : `/#${to}`} onClick={onClick} {...rest} />;
  return <a href={`#${to}`} onClick={handleClick} {...rest} />;
}
