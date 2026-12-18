import { useId, type ReactNode } from 'react';
import { LOGO_PIXELS } from './pixels';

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
      <span className="pf-line">
        <span>{lead}</span>
      </span>{' '}
      <span className="pf-line pf-dim">
        <span>{rest}</span>
      </span>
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
