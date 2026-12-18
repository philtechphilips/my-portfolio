'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { MARK_BLOCKS, MARK_DOTS } from './pixels';

const CELLS = [...MARK_DOTS.map((p) => ({ p, block: false })), ...MARK_BLOCKS.map((p) => ({ p, block: true }))];

const WIDTH = 340;
const HEIGHT = 364;
const TILT = (10 * Math.PI) / 180;
const COS = Math.cos(TILT);
const SIN = Math.sin(TILT);

/** How far the cursor reaches, in the mark's own pixels. */
const REACH = 135;
const SPRING = 170;
const DAMPING = 12;
/** Furthest a neighbour is pushed while the cursor rests on the mark. */
const PUSH = 26;
const WAVE_SPEED = 900;
/** Seconds of holding until the mark is fully gathered. */
const GATHER = 0.7;

interface Wave {
  x: number;
  y: number;
  radius: number;
  power: number;
}

/** Gives every pixel a small spring body: it parts for the cursor, gathers on hold and bursts on release. */
function play(mark: HTMLElement) {
  const area = mark.closest('section');
  if (!area) return;

  const spans = mark.querySelectorAll<HTMLElement>(':scope > span');
  const cells = CELLS.map(({ p: [c, r], block }, i) => ({
    el: spans[i],
    block,
    hx: c * 38 + 16,
    hy: r * 38 + 16,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    heat: 0,
    flash: 0,
    size: 1,
  }));

  let client: { x: number; y: number } | null = null;
  let pointer = { x: 0, y: 0 };
  let speed = { x: 0, y: 0 };
  let held = 0;
  let holding = false;
  let waves: Wave[] = [];
  let frame = 0;
  let last = 0;

  /** Screen position to the mark's own tilted, possibly scaled, coordinates. */
  const toLocal = ({ x, y }: { x: number; y: number }) => {
    const box = mark.getBoundingClientRect();
    const scale = box.width / (WIDTH * COS + HEIGHT * SIN);
    const dx = (x - box.left) / scale - HEIGHT * SIN;
    const dy = (y - box.top) / scale;
    return { x: dx * COS + dy * SIN, y: dy * COS - dx * SIN };
  };
  const within = ({ x, y }: { x: number; y: number }, pad: number) => x > -pad && y > -pad && x < WIDTH + pad && y < HEIGHT + pad;
  const isLink = (e: Event) => (e.target as Element).closest('a, button') !== null;

  const step = (now: number) => {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    if (client) {
      const next = toLocal(client);
      const mix = 0.5;
      const cap = (v: number) => Math.max(-2600, Math.min(2600, v));
      speed.x += (cap((next.x - pointer.x) / dt) - speed.x) * mix;
      speed.y += (cap((next.y - pointer.y) / dt) - speed.y) * mix;
      pointer = next;
    }
    held = holding ? Math.min(1, held + dt / GATHER) : 0;
    const pull = held * held * (3 - 2 * held);

    let energy = 0;
    for (const cell of cells) {
      const dx = cell.hx - pointer.x;
      const dy = cell.hy - pointer.y;
      const distance = Math.hypot(dx, dy) || 1;
      const near = client ? Math.max(0, 1 - distance / REACH) : 0;

      // The pixel under the cursor stays put and its neighbours part around it.
      const q = 1 - near;
      const push = near && !holding ? PUSH * 6.75 * q * near * near : 0;
      const tx = (dx / distance) * push - dx * 0.66 * pull;
      const ty = (dy / distance) * push - dy * 0.66 * pull;

      let ax = (tx - cell.x) * SPRING - cell.vx * DAMPING;
      let ay = (ty - cell.y) * SPRING - cell.vy * DAMPING;
      if (near && !holding) {
        ax += speed.x * near * 5;
        ay += speed.y * near * 5;
      }
      if (pull) {
        // A slow swirl keeps the gathered pixels alive.
        ax += -dy * 14 * pull;
        ay += dx * 14 * pull;
      }
      cell.vx += ax * dt;
      cell.vy += ay * dt;

      for (const wave of waves) {
        const wx = cell.hx - wave.x;
        const wy = cell.hy - wave.y;
        const d = Math.hypot(wx, wy) || 1;
        if (d < wave.radius || d >= wave.radius + WAVE_SPEED * dt) continue;
        const force = wave.power * Math.max(0.15, 1 - d / 460);
        cell.vx += (wx / d) * force;
        cell.vy += (wy / d) * force;
        cell.flash = 1;
      }

      cell.x += cell.vx * dt;
      cell.y += cell.vy * dt;
      cell.flash *= Math.exp(-dt * 5);
      const glow = Math.max(near * near, cell.flash, pull * 0.85);
      cell.heat += (glow - cell.heat) * Math.min(1, dt * 14);

      // Gathered pixels shrink with the grid, so a tiny mark sits under the cursor.
      const size = (1 + cell.heat * (cell.block ? 0.22 : 0.9)) * (1 - pull) + 0.36 * pull;
      cell.size += (size - cell.size) * Math.min(1, dt * 16);

      const moving = Math.abs(cell.x) + Math.abs(cell.y) + (Math.abs(cell.vx) + Math.abs(cell.vy)) * 0.05 + (cell.heat + Math.abs(cell.size - 1)) * 20;
      energy = Math.max(energy, moving);
      const { style } = cell.el;
      if (moving < 0.05) {
        style.removeProperty('translate');
        style.removeProperty('rotate');
        style.removeProperty('scale');
        style.removeProperty('--heat');
      } else {
        style.translate = `${cell.x.toFixed(2)}px ${cell.y.toFixed(2)}px`;
        style.rotate = `${(Math.max(-60, Math.min(60, cell.x * 0.5)) * (1 - pull)).toFixed(2)}deg`;
        style.scale = cell.size.toFixed(3);
        style.setProperty('--heat', cell.heat.toFixed(3));
      }
    }

    waves = waves.map((w) => ({ ...w, radius: w.radius + WAVE_SPEED * dt })).filter((w) => w.radius < 600);
    frame = client || waves.length || energy >= 0.05 ? requestAnimationFrame(step) : 0;
  };

  const wake = () => {
    if (frame) return;
    last = performance.now() - 16;
    frame = requestAnimationFrame(step);
  };

  const move = (e: PointerEvent) => {
    const spot = { x: e.clientX, y: e.clientY };
    const local = toLocal(spot);
    if (!holding && !within(local, REACH)) {
      leave();
      return;
    }
    if (!client) {
      pointer = local;
      speed = { x: 0, y: 0 };
    }
    client = spot;
    area.dataset.play = holding ? 'hold' : within(local, 0) ? 'near' : '';
    wake();
  };
  const leave = () => {
    client = null;
    holding = false;
    delete area.dataset.play;
  };
  const press = (e: PointerEvent) => {
    if (e.button !== 0 || isLink(e) || !within(toLocal({ x: e.clientX, y: e.clientY }), 20)) return;
    move(e);
    holding = true;
    area.dataset.play = 'hold';
  };
  const release = (e: PointerEvent) => {
    if (!holding) return;
    waves.push({ ...pointer, radius: 0, power: 420 + 900 * held });
    holding = false;
    if (e.pointerType === 'mouse') area.dataset.play = 'near';
    else leave();
    wake();
  };
  // A drag over the mark should not select the heading beneath it.
  const keepSelection = (e: MouseEvent) => {
    if (!isLink(e) && within(toLocal({ x: e.clientX, y: e.clientY }), 20)) e.preventDefault();
  };

  area.addEventListener('pointermove', move);
  area.addEventListener('pointerleave', leave);
  area.addEventListener('pointerdown', press);
  area.addEventListener('mousedown', keepSelection);
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', leave);
  return () => {
    cancelAnimationFrame(frame);
    area.removeEventListener('pointermove', move);
    area.removeEventListener('pointerleave', leave);
    area.removeEventListener('pointerdown', press);
    area.removeEventListener('mousedown', keepSelection);
    window.removeEventListener('pointerup', release);
    window.removeEventListener('pointercancel', leave);
  };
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
