'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { pixel, playPixels } from './pixelField';
import { MARK_BLOCKS, MARK_DOTS } from './pixels';

const CELLS = [...MARK_DOTS.map((p) => ({ p, block: false })), ...MARK_BLOCKS.map((p) => ({ p, block: true }))];

const WIDTH = 340;
const HEIGHT = 364;
const COS = Math.cos((10 * Math.PI) / 180);
const SIN = Math.sin((10 * Math.PI) / 180);

function play(mark: HTMLElement) {
  const area = mark.closest('section');
  if (!area) return;
  const spans = mark.querySelectorAll<HTMLElement>(':scope > span');
  const pixels = CELLS.map(({ p: [c, r], block }) => pixel(c * 38 + 16, r * 38 + 16, block ? 0.22 : 0.9));

  return playPixels({
    area,
    pixels,
    reach: 135,
    push: 26,
    waveSpeed: 900,
    waveReach: 460,
    // The mark is tilted ten degrees, and smaller on phones.
    toLocal: ({ x, y }) => {
      const box = mark.getBoundingClientRect();
      const scale = box.width / (WIDTH * COS + HEIGHT * SIN);
      const dx = (x - box.left) / scale - HEIGHT * SIN;
      const dy = (y - box.top) / scale;
      return { x: dx * COS + dy * SIN, y: dy * COS - dx * SIN };
    },
    contains: ({ x, y }, pad) => x > -pad && y > -pad && x < WIDTH + pad && y < HEIGHT + pad,
    draw: (pull) => {
      pixels.forEach((p, i) => {
        const { style } = spans[i];
        if (p.still) {
          if (!style.translate) return;
          for (const name of ['translate', 'rotate', 'scale', '--heat']) style.removeProperty(name);
          return;
        }
        style.translate = `${p.x.toFixed(2)}px ${p.y.toFixed(2)}px`;
        style.rotate = `${(Math.max(-60, Math.min(60, p.x * 0.5)) * (1 - pull)).toFixed(2)}deg`;
        style.scale = p.size.toFixed(3);
        style.setProperty('--heat', p.heat.toFixed(3));
      });
    },
  });
}

/** The large mark in the contact section: three frames of per-pixel shimmer, and a toy for the cursor. */
export default function PixelMark() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    return play(ref.current);
  }, []);

  return (
    <div ref={ref} aria-hidden className="pf-mark">
      {/* A still, blurred copy stands in for the glow so it is only rasterised once. */}
      <div className="pf-mark-glow">
        {CELLS.map(({ p: [c, r], block }) => (
          <span key={`${c}-${r}`} className={block ? 'pf-mark-block' : 'pf-mark-dot'} style={{ '--c': c, '--r': r } as CSSProperties} />
        ))}
      </div>
      {CELLS.map(({ p: [c, r, a, b, d], block }) => (
        <span
          key={`${c}-${r}`}
          className={`${block ? 'pf-mark-block' : 'pf-mark-dot'}${a === b && b === d ? '' : ' pf-mark-live pf-loop'}`}
          style={{ '--c': c, '--r': r, '--a': a, '--b': b, '--d': d } as CSSProperties}
        />
      ))}
    </div>
  );
}
