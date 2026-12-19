'use client';

import { useState, type CSSProperties } from 'react';
import { Grain, Logo } from './primitives';
import { visit } from './transition';

/** Counter values in the design. Each one starts 0.3s after the last. */
const STEPS = [0, 9, 23, 38, 52, 67, 79, 90, 100];

/** Radius and starting angle of each ring, inside the 520px square. */
const RINGS = [
  { r: 110, turn: -90 },
  { r: 170, turn: -38.434 },
  { r: 240, turn: 13.132 },
];

/** Opening counter. It plays on a full page load only, then hands over to the hero intro. */
export default function Loader() {
  const [skip] = useState(() => visit.path !== null && visit.path !== '/');

  if (skip) return <div hidden className="pf-loader-skipped" />;

  return (
    <div aria-hidden data-nosnippet className="pf-loader">
      <Grain multiply />
      <svg className="pf-loader-rings" viewBox="0 0 520 520" fill="none">
        {RINGS.map(({ r, turn }, i) => (
          <g key={r} className={`is-${i + 1}`}>
            <circle cx="260" cy="260" r={r - 0.5} stroke="#fff" strokeOpacity=".07" />
            <circle cx="260" cy="260" r={r - 0.6} strokeWidth="1.2" pathLength="1" strokeDasharray="1 1" transform={`rotate(${turn} 260 260)`} />
          </g>
        ))}
      </svg>
      <div className="pf-loader-mark">
        <Logo />
      </div>
      <div className="pf-loader-count">
        {STEPS.map((n, i) => (
          <span key={n} style={{ '--in': `${i * 0.3}s`, '--out': `${(i + 1) * 0.3}s` } as CSSProperties}>
            {n}%
          </span>
        ))}
      </div>
      <p className="pf-loader-label">PELUMI ISOLA</p>
      <p className="pf-loader-label">END-TO-END SOFTWARE ENGINEER</p>
      <div className="pf-loader-lock" tabIndex={-1} />
    </div>
  );
}
