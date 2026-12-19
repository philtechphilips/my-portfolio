'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface Props {
  className: string;
  /** Row that is lit while nothing is hovered, as in the design. */
  resting: number;
  rows: { key: string; href?: string; content: ReactNode }[];
}

/** A ruled list where one row at a time is lit. */
export default function Rows({ className, resting, rows }: Props) {
  const ref = useRef<HTMLUListElement>(null);
  const rest = useRef(resting);
  const [active, setActive] = useState(resting);
  const settle = () => setActive(rest.current);

  // Nothing hovers on a touch screen, so there the row mid-screen is the lit one.
  useEffect(() => {
    const list = ref.current;
    if (!list || !window.matchMedia('(hover: none), (max-width: 900px)').matches) return;
    const items = Array.from(list.children);
    const io = new IntersectionObserver(
      (entries) => {
        const row = entries.find((entry) => entry.isIntersecting);
        if (!row) return;
        rest.current = items.indexOf(row.target);
        setActive(rest.current);
      },
      { rootMargin: '-50% 0px' },
    );
    items.forEach((item) => io.observe(item));
    return () => io.disconnect();
  }, []);

  return (
    <ul ref={ref} className={`pf-rows ${className}`} onMouseLeave={settle}>
      {rows.map(({ key, href, content }, i) => {
        const light = { onMouseEnter: () => setActive(i), onFocus: () => setActive(i), onBlur: settle };
        return (
          <li key={key} className="pf-row" data-active={i === active} {...light}>
            {href ? (
              <a className="pf-row-body" href={href} target="_blank" rel="noopener noreferrer">
                {content}
              </a>
            ) : (
              <div className="pf-row-body">{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
