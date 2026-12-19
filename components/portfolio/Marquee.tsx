import { Fragment, type CSSProperties, type ReactNode } from 'react';

const COPIES = 5;

interface Props {
  /** One set of items; it is repeated to fill the row. */
  items: [label: string, width: number][];
  /** Drawn after every item, with the same gap. */
  separator?: ReactNode;
  /** Seconds for one full loop. */
  duration: number;
  gap: number;
  reverse?: boolean;
  className?: string;
}

/** Seamless horizontal loop. */
export default function Marquee({ items, separator, duration, gap, reverse, className = '' }: Props) {
  const style = { '--dur': `${duration}s`, '--gap': `${gap}px`, '--copies': COPIES } as CSSProperties;
  return (
    <div data-nosnippet className={`pf-marquee ${className}`} style={style}>
      <div className={`pf-marquee-track pf-loop${reverse ? ' is-reverse' : ''}`}>
        {Array.from({ length: COPIES }, (_, i) => (
          <div key={i} className="pf-marquee-set" aria-hidden={i > 0}>
            {items.map(([label, width]) => (
              <Fragment key={label}>
                <span style={{ '--w': width } as CSSProperties}>{label}</span>
                {separator}
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
