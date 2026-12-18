import { useId, type CSSProperties, type ReactNode } from 'react';
import { LOGO_PIXELS, MARK_BLOCKS, MARK_DOTS } from './pixels';

export function Grain({ multiply = false }: { multiply?: boolean }) {
  return <div aria-hidden className={`pf-grain${multiply ? ' is-multiply' : ''}`} />;
}

export function Arrow({ size = 12 }: { size?: number }) {
  return (
    <svg aria-hidden className="pf-arrow" width={size} height={size} viewBox="0 0 12 12" fill="none">
      <path d="M0 12 12 0M3 0h9v9" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Heading({ lead, rest, as: Tag = 'h2', className = 'pf-h2' }: {
  lead: string;
  rest: string;
  as?: 'h2' | 'h3';
  className?: string;
}) {
  return (
    <Tag className={className}>
      {lead}
      <br />
      <span className="pf-dim">{rest}</span>
    </Tag>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="pf-eyebrow">{children}</p>;
}

/** The small static logo. */
export function Logo() {
  const id = useId();
  return (
    <svg aria-hidden className="pf-logo" width="34" height="34" viewBox="0 0 34 34">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2=".714" y2=".714">
          <stop offset="0" stopColor="#ffbd8f" />
          <stop offset=".5" stopColor="#e8542a" />
          <stop offset="1" stopColor="#8f2a12" />
        </linearGradient>
      </defs>
      <g transform="matrix(.98481 .17365 -.17365 .98481 3.2103 -2.6938)">
        {LOGO_PIXELS.map(([c, r, o]) => (
          <rect key={`${c}-${r}`} x={0.379 + c * 4.857} y={0.379 + r * 4.857} width="4.1" height="4.1" rx="1" fill={`url(#${id})`} opacity={o} />
        ))}
      </g>
    </svg>
  );
}

/** The large mark in the contact section: three frames of per-pixel shimmer. */
export function PixelMark() {
  const cells = [
    ...MARK_DOTS.map((p) => ({ p, cls: 'pf-mark-dot' })),
    ...MARK_BLOCKS.map((p) => ({ p, cls: 'pf-mark-block' })),
  ].map(({ p: [c, r, a, b, d], cls }) => {
    const steady = a === b && b === d;
    const style = { '--c': c, '--r': r, '--a': a, '--b': b, '--d': d } as CSSProperties;
    return <span key={`${c}-${r}`} className={`${cls}${steady ? '' : ' pf-mark-live pf-loop'}`} style={style} />;
  });
  return (
    <div aria-hidden className="pf-mark">
      {/* A still, blurred copy stands in for the glow so it is only rasterised once. */}
      <div className="pf-mark-glow">
        {[...MARK_DOTS, ...MARK_BLOCKS].map(([c, r], i) => (
          <span
            key={`${c}-${r}`}
            className={i < MARK_DOTS.length ? 'pf-mark-dot' : 'pf-mark-block'}
            style={{ '--c': c, '--r': r } as CSSProperties}
          />
        ))}
      </div>
      {cells}
    </div>
  );
}
