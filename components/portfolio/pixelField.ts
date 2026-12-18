/**
 * Spring physics shared by the portrait and the π mark. Pixels part for the
 * cursor, scatter when it swipes, gather around it while the button is held
 * and burst when it is let go, then settle back exactly where they were.
 */

export interface Point {
  x: number;
  y: number;
}

export interface Pixel {
  /** Resting centre, in the field's own units. */
  hx: number;
  hy: number;
  /** Current offset from it, and speed. */
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** 0 to 1: how strongly the cursor is lighting this pixel. */
  heat: number;
  flash: number;
  size: number;
  /** How much a fully lit pixel grows. */
  swell: number;
  still: boolean;
}

export const pixel = (hx: number, hy: number, swell: number): Pixel => ({
  hx, hy, swell, x: 0, y: 0, vx: 0, vy: 0, heat: 0, flash: 0, size: 1, still: true,
});

interface Field {
  /** Element that receives the pointer. */
  area: HTMLElement;
  pixels: Pixel[];
  /** How far the cursor reaches, and how far it pushes. */
  reach: number;
  push: number;
  waveSpeed: number;
  waveReach: number;
  toLocal: (screen: Point) => Point;
  /** Whether a point is on the artwork, give or take `pad`. */
  contains: (local: Point, pad: number) => boolean;
  /** Called every frame while anything moves. `pull` is how gathered the field is, 0 to 1. */
  draw: (pull: number) => void;
  /** Called once when everything is back in place. */
  rest?: () => void;
}

interface Wave extends Point {
  radius: number;
  power: number;
}

const SPRING = 170;
const DAMPING = 12;
/** Seconds of holding until the field is fully gathered, and the size it shrinks to. */
const GATHER = 0.7;
const GATHERED = 0.34;
const TOP_SPEED = 2600;

const clamp = (v: number, limit: number) => Math.max(-limit, Math.min(limit, v));

export function playPixels({ area, pixels, reach, push, waveSpeed, waveReach, toLocal, contains, draw, rest }: Field) {
  let screen: Point | null = null;
  let pointer: Point = { x: 0, y: 0 };
  const speed: Point = { x: 0, y: 0 };
  let held = 0;
  let holding = false;
  let waves: Wave[] = [];
  let frame = 0;
  let last = 0;

  const step = (now: number) => {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    if (screen) {
      const next = toLocal(screen);
      speed.x += (clamp((next.x - pointer.x) / dt, TOP_SPEED) - speed.x) * 0.5;
      speed.y += (clamp((next.y - pointer.y) / dt, TOP_SPEED) - speed.y) * 0.5;
      pointer = next;
    }
    held = holding ? Math.min(1, held + dt / GATHER) : 0;
    const pull = held * held * (3 - 2 * held);

    let resting = true;
    for (const p of pixels) {
      const dx = p.hx - pointer.x;
      const dy = p.hy - pointer.y;
      const distance = Math.hypot(dx, dy) || 1;
      const near = screen ? Math.max(0, 1 - distance / reach) : 0;
      if (p.still && !near && !pull && !waves.length) continue;

      // The pixel under the cursor stays put and its neighbours part around it.
      const part = near && !holding ? push * 6.75 * (1 - near) * near * near : 0;
      const tx = (dx / distance) * part - dx * (1 - GATHERED) * pull;
      const ty = (dy / distance) * part - dy * (1 - GATHERED) * pull;
      let ax = (tx - p.x) * SPRING - p.vx * DAMPING;
      let ay = (ty - p.y) * SPRING - p.vy * DAMPING;
      if (near && !holding) {
        ax += speed.x * near * 5;
        ay += speed.y * near * 5;
      }
      // A slight twist while gathering.
      ax -= dy * 14 * pull;
      ay += dx * 14 * pull;
      p.vx += ax * dt;
      p.vy += ay * dt;

      for (const wave of waves) {
        const wx = p.hx - wave.x;
        const wy = p.hy - wave.y;
        const d = Math.hypot(wx, wy) || 1;
        if (d < wave.radius || d >= wave.radius + waveSpeed * dt) continue;
        const force = wave.power * Math.max(0.15, 1 - d / waveReach);
        p.vx += (wx / d) * force;
        p.vy += (wy / d) * force;
        p.flash = 1;
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.flash *= Math.exp(-dt * 5);
      const glow = Math.max(near * near, p.flash, pull * 0.85);
      p.heat += (glow - p.heat) * Math.min(1, dt * 14);
      // Gathered pixels shrink with the grid, so a tiny copy sits under the cursor.
      const size = (1 + p.heat * p.swell) * (1 - pull) + (GATHERED + 0.02) * pull;
      p.size += (size - p.size) * Math.min(1, dt * 16);

      p.still =
        Math.abs(p.x) + Math.abs(p.y) + (Math.abs(p.vx) + Math.abs(p.vy)) * 0.05 + (p.heat + Math.abs(p.size - 1)) * 20 < 0.05;
      if (p.still) Object.assign(p, { x: 0, y: 0, vx: 0, vy: 0, heat: 0, flash: 0, size: 1 });
      else resting = false;
    }

    waves = waves.map((w) => ({ ...w, radius: w.radius + waveSpeed * dt })).filter((w) => w.radius < waveReach * 1.5);
    draw(pull);
    if (screen || waves.length || !resting) {
      frame = requestAnimationFrame(step);
    } else {
      frame = 0;
      rest?.();
    }
  };

  const wake = () => {
    if (frame) return;
    last = performance.now() - 16;
    frame = requestAnimationFrame(step);
  };

  const at = (e: MouseEvent): Point => ({ x: e.clientX, y: e.clientY });
  const onText = (e: Event) => (e.target as Element).closest('a, button, h1, h2') !== null;

  const leave = () => {
    screen = null;
    holding = false;
    delete area.dataset.play;
  };
  const move = (e: PointerEvent) => {
    const local = toLocal(at(e));
    if (!holding && !contains(local, reach)) {
      leave();
      return;
    }
    if (!screen) {
      pointer = local;
      speed.x = 0;
      speed.y = 0;
    }
    screen = at(e);
    area.dataset.play = holding ? 'hold' : contains(local, 0) ? 'near' : '';
    wake();
  };
  const press = (e: PointerEvent) => {
    if (e.button !== 0 || onText(e) || !contains(toLocal(at(e)), 20)) return;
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
  // Dragging the artwork should not select the text around it.
  const keepSelection = (e: MouseEvent) => {
    if (!onText(e) && contains(toLocal(at(e)), 20)) e.preventDefault();
  };

  area.addEventListener('pointermove', move);
  area.addEventListener('pointerleave', leave);
  area.addEventListener('pointerdown', press);
  area.addEventListener('mousedown', keepSelection);
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', leave);
  return () => {
    cancelAnimationFrame(frame);
    leave();
    area.removeEventListener('pointermove', move);
    area.removeEventListener('pointerleave', leave);
    area.removeEventListener('pointerdown', press);
    area.removeEventListener('mousedown', keepSelection);
    window.removeEventListener('pointerup', release);
    window.removeEventListener('pointercancel', leave);
  };
}
