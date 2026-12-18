'use client';

import { useState, type ReactNode } from 'react';

interface Props {
  className: string;
  /** Row that is lit while nothing is hovered, as in the design. */
  resting: number;
  rows: { key: string; href?: string; content: ReactNode }[];
}

/** A ruled list where one row at a time is lit. */
export default function Rows({ className, resting, rows }: Props) {
  const [active, setActive] = useState(resting);
  return (
    <ul className={`pf-rows ${className}`} onMouseLeave={() => setActive(resting)}>
      {rows.map(({ key, href, content }, i) => {
        const light = { onMouseEnter: () => setActive(i), onFocus: () => setActive(i), onBlur: () => setActive(resting) };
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
