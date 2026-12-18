'use client';

import { useEffect, useRef, useState, type HTMLAttributes } from 'react';

/** A section (or other tag) whose looping animations only run while it is near the viewport. */
export default function LiveSection({ as: Tag = 'section', ...props }: HTMLAttributes<HTMLElement> & { as?: 'section' | 'header' }) {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), {
      rootMargin: '80px 0px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <Tag ref={ref} data-live={live} {...props} />;
}
