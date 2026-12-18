'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { pixel, playPixels, type Pixel } from './pixelField';

const layer = { alt: '', width: 1600, height: 1600, sizes: '(max-height: 900px) 900px, 1080px', quality: 90 } as const;

/** The portrait is a 104 by 104 grid. Each cell is ten units wide in the field. */
const GRID = 104;
const CELL = 10;
const SPAN = GRID * CELL;
/** Room around the portrait for pixels to fly into, as a share of its width. */
const MARGIN = 0.16;

const canvasOf = (width: number, height = width) => Object.assign(document.createElement('canvas'), { width, height });

/** Colour of every cell, read by shrinking the picture to one pixel per cell. */
function sample(img: HTMLImageElement) {
  const ctx = canvasOf(GRID).getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, GRID, GRID);
  return ctx.getImageData(0, 0, GRID, GRID).data;
}

/**
 * While someone plays, a canvas stands in for the images. It is drawn from the
 * same pictures at the same size, so the swap cannot be seen.
 */
function play(portrait: HTMLElement, canvas: HTMLCanvasElement) {
  const area = portrait.closest('section');
  const fine = portrait.querySelector<HTMLElement>('.pf-portrait-fine');
  const [a, b] = Array.from(portrait.querySelectorAll<HTMLImageElement>('.pf-portrait-fine img'));
  const ctx = canvas.getContext('2d');
  if (!area || !fine || !a || !b || !ctx) return;

  const pixels: Pixel[] = [];
  const cells: { c: number; r: number; shimmers: boolean }[] = [];
  const filled = new Uint8Array(GRID * GRID);
  let sheets: HTMLCanvasElement[] = [];
  let side = 0;
  let pad = 0;
  let ready = false;

  const prepare = () => {
    if (!a.complete || !b.complete || !a.naturalWidth || !b.naturalWidth) return false;
    if (!pixels.length) {
      const one = sample(a);
      const two = sample(b);
      if (!one || !two) return false;
      for (let i = 0; i < GRID * GRID; i++) {
        if (one[i * 4 + 3] < 3 && two[i * 4 + 3] < 3) continue;
        const c = i % GRID;
        const r = Math.floor(i / GRID);
        filled[i] = 1;
        pixels.push(pixel((c + 0.5) * CELL, (r + 0.5) * CELL, 0.7));
        cells.push({ c, r, shimmers: [0, 1, 2, 3].some((k) => Math.abs(one[i * 4 + k] - two[i * 4 + k]) > 2) });
      }
    }
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const { width } = portrait.getBoundingClientRect();
    if (side !== Math.round(width * dpr)) {
      side = Math.round(width * dpr);
      const gap = Math.round(width * MARGIN);
      pad = gap * dpr;
      canvas.width = canvas.height = side + pad * 2;
      Object.assign(canvas.style, { left: `${-gap}px`, top: `${-gap}px`, width: `${canvas.width / dpr}px` });
      sheets = [a, b].map((img) => {
        const sheet = canvasOf(side);
        const sheetCtx = sheet.getContext('2d');
        if (sheetCtx) {
          // Whichever matches the browser's own scaling of the image at this density.
          sheetCtx.imageSmoothingQuality = dpr > 1 ? 'medium' : 'high';
          sheetCtx.drawImage(img, 0, 0, side, side);
        }
        return sheet;
      });
    }
    // Nothing to play with until the intro has brought in the fine grid.
    return Number(getComputedStyle(fine).opacity) > 0.99;
  };

  const draw = () => {
    const unit = side / SPAN;
    const cell = CELL * unit;
    const share = [a, b].map((img) => Number(getComputedStyle(img).opacity));
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(1, 0, 0, 1, pad, pad);

    // Everything at rest goes down in one piece, then the moving cells are lifted out of it.
    ctx.globalCompositeOperation = 'lighter';
    sheets.forEach((sheet, k) => {
      ctx.globalAlpha = share[k];
      if (share[k] > 0) ctx.drawImage(sheet, 0, 0);
    });
    ctx.globalAlpha = 1;
    pixels.forEach((p, i) => {
      if (p.still) return;
      const x = Math.round(cells[i].c * cell);
      const y = Math.round(cells[i].r * cell);
      ctx.clearRect(x, y, Math.round((cells[i].c + 1) * cell) - x, Math.round((cells[i].r + 1) * cell) - y);
    });
    pixels.forEach((p, i) => {
      if (p.still) return;
      const { c, r, shimmers } = cells[i];
      const size = cell * p.size;
      const x = (p.hx + p.x) * unit - size / 2;
      const y = (p.hy + p.y) * unit - size / 2;
      const put = (sheet: HTMLCanvasElement, alpha: number) => {
        if (alpha < 0.01) return;
        ctx.globalAlpha = alpha;
        ctx.drawImage(sheet, c * cell, r * cell, cell, cell, x, y, size, size);
      };
      if (shimmers) {
        put(sheets[0], share[0]);
        put(sheets[1], share[1]);
      } else {
        put(sheets[0], 1);
      }
      // Light from the cursor, added on top.
      put(sheets[0], p.heat * 0.8);
    });
    portrait.dataset.playing = '';
  };

  const stop = playPixels({
    area,
    pixels,
    reach: 150,
    push: 34,
    waveSpeed: 1500,
    waveReach: 800,
    toLocal: ({ x, y }) => {
      const box = portrait.getBoundingClientRect();
      const scale = box.width / SPAN;
      return { x: (x - box.left) / scale, y: (y - box.top) / scale };
    },
    contains: ({ x, y }, reach) => {
      if (!ready && !(ready = prepare())) return false;
      const span = Math.round(reach / CELL) + 1;
      const c = Math.floor(x / CELL);
      const r = Math.floor(y / CELL);
      for (let j = Math.max(0, r - span); j <= Math.min(GRID - 1, r + span); j++)
        for (let i = Math.max(0, c - span); i <= Math.min(GRID - 1, c + span); i++) if (filled[j * GRID + i]) return true;
      return false;
    },
    draw,
    rest: () => {
      delete portrait.dataset.playing;
    },
  });

  // A new size needs new sheets. They are made the next time the cursor comes near.
  const ro = new ResizeObserver(() => {
    ready = false;
  });
  ro.observe(portrait);
  return () => {
    ro.disconnect();
    stop();
    delete portrait.dataset.playing;
  };
}

export default function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!ref.current || !canvasRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    return play(ref.current, canvasRef.current);
  }, []);

  return (
    <div ref={ref} className="pf-portrait" role="img" aria-label="Pixel portrait of Pelumi Isola">
      <Image {...layer} className="pf-portrait-coarse" src="/images/portfolio/portrait-coarse.png" loading="eager" fetchPriority="high" />
      <div className="pf-portrait-fine">
        <Image {...layer} className="is-a pf-loop" src="/images/portfolio/portrait-fine-a.png" loading="eager" />
        <Image {...layer} className="is-b pf-loop" src="/images/portfolio/portrait-fine-b.png" loading="eager" />
      </div>
      <canvas ref={canvasRef} aria-hidden />
    </div>
  );
}
