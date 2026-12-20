/**
 * The five pixel pictures of the DevOps story, drawn on an 11 by 11 grid in the
 * language of the π mark: blocks for what is lit, small dots for what is not.
 */

const GRID = 11;
const PITCH = 8;
const BLOCK = 6.6;
const DOT = 2;
/** Inner width of a tile at full size. Smaller tiles scale the drawing down. */
const SIDE = 111;
const EDGE = (SIDE - (GRID - 1) * PITCH) / 2;

/** Brightness of a cell `t` seconds after its tile lit up: 0 is unlit, 0.6 ember, 1 white hot. */
type Picture = (c: number, r: number, t: number) => number;

/** `+` is the tick that shows once the scan has passed. */
const SHIELD = [
  '....###....',
  '.#########.',
  '.#########.',
  '.######+##.',
  '.#####++##.',
  '.##+#++###.',
  '.##+++####.',
  '..##+####..',
  '..#######..',
  '...#####...',
  '....###....',
];

const TRAFFIC = [3, 3, 4, 6, 8, 9, 8, 6, 5, 5, 6, 7, 7, 5, 4, 3];

/** Order in which the nine containers come up. */
const PODS = [4, 0, 6, 2, 8, 3, 5, 1, 7];

const pulse = (x: number, width: number) => Math.exp(-(x * x) / width);

const PICTURES: Picture[] = [
  // Secure: a scan passes down a shield and leaves a tick behind.
  (c, r, t) => {
    const cell = SHIELD[r][c];
    if (cell === '.') return 0;
    const line = t * 11 - 2;
    const again = ((t * 11 - 2) % 24) - 2;
    const base = cell === '+' && r < line ? 1.05 : 0.46;
    return Math.max(base, 0.46 + 0.6 * pulse(r - again, 1.4));
  },
  // Package: nine containers come up, then get replaced one at a time.
  (c, r, t) => {
    if (c % 4 === 3 || r % 4 === 3) return 0;
    const pod = PODS.indexOf(Math.floor(c / 4) + 3 * Math.floor(r / 4));
    const up = t - pod * 0.14;
    if (up < 0) return 0.06;
    const rolling = t > 1.5 && Math.floor((t - 1.5) / 0.45) % 9 === pod ? ((t - 1.5) % 0.45) / 0.45 : 1;
    return 0.56 * Math.min(1, 0.25 + rolling) + 0.5 * pulse(up, 0.03);
  },
  // Provision: three servers are written out like lines of code, then blink.
  (c, r, t) => {
    if (r % 4 === 3) return 0;
    const row = Math.floor(r / 4);
    const head = (t - row * 0.45) * 22;
    if (c > head) return 0.06;
    const light = r % 4 === 1 && (c === 7 || c === 9);
    if (light) return Math.sin(t * 7 + row * 2 + c) > 0 ? 1 : 0.2;
    return 0.54 + 0.5 * pulse(c - head, 2);
  },
  // Deliver: light climbs an arrow.
  (c, r, t) => {
    const side = Math.abs(c - 5);
    const on = r < 5 ? side <= r : side <= 1;
    return on ? 0.5 + 0.5 * Math.max(0, Math.cos(((r + t * 9) * Math.PI) / 4)) ** 4 : 0;
  },
  // Observe: live traffic moves across a chart.
  (c, r, t) => {
    const top = GRID - TRAFFIC[(c + Math.floor(t * 5)) % TRAFFIC.length];
    if (r < top) return 0;
    return r === top ? 0.74 + c * 0.032 : 0.22;
  },
];

/** The moment each picture is frozen at while its tile is waiting or done. */
const REST = [1.6, 1.45, 2.2, 0.5, 0];

const STOPS: [number, number[]][] = [
  [0, [143, 42, 18]],
  [0.6, [232, 84, 42]],
  [0.9, [255, 199, 158]],
  [1.1, [255, 255, 255]],
];

function tint(v: number) {
  const i = Math.max(1, STOPS.findIndex(([at]) => v <= at));
  const [a, from] = STOPS[i - 1];
  const [b, to] = STOPS[v > 1.1 ? STOPS.length - 1 : i];
  const p = Math.max(0, Math.min(1, (v - a) / (b - a)));
  const [red, green, blue] = from.map((x, k) => Math.round(x + (to[k] - x) * p));
  return `rgb(${red} ${green} ${blue} / ${Math.min(1, 0.22 + v * 1.5)})`;
}

export type TileState = 'now' | 'done' | 'next';

export interface Tile {
  /** Draws one frame. `still` skips the motion and shows the finished picture. */
  paint: (state: TileState, dt: number, still: boolean) => void;
  /** Warms the pixels around a point given as shares of the tile's width and height. */
  warm: (x: number, y: number) => void;
}

export function createTile(canvas: HTMLCanvasElement, step: number): Tile {
  const ctx = canvas.getContext('2d');
  // A slight unevenness from block to block, as in the π mark.
  const grain = Array.from({ length: GRID * GRID }, (_, i) => (Math.sin(i * 12.9898 + step) * 43758.5453) % 1);
  const picture: Picture = (c, r, t) =>
    PICTURES[step](c, r, t) * (0.94 + 0.1 * Math.sin(t * 1.8 + 6 * grain[r * GRID + c]));
  const level = new Float32Array(GRID * GRID);
  const heat = new Float32Array(GRID * GRID);
  let lit = 0;

  return {
    warm(x, y) {
      for (let i = 0; i < heat.length; i++) {
        const dx = EDGE + (i % GRID) * PITCH - x * SIDE;
        const dy = EDGE + Math.floor(i / GRID) * PITCH - y * SIDE;
        heat[i] = Math.max(heat[i], pulse(Math.hypot(dx, dy), 260));
      }
    },
    paint(state, dt, still) {
      const box = canvas.clientWidth;
      if (!ctx || !box) return;
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      const size = Math.round(box * dpr);
      if (canvas.width !== size) canvas.width = canvas.height = size;
      const scale = size / SIDE;
      const snap = (n: number) => Math.round(n * scale);

      lit = state === 'now' ? lit + dt : 0;
      const ease = still ? 1 : 1 - Math.exp(-dt * 13);
      const cool = Math.exp(-dt * 3.2);
      ctx.clearRect(0, 0, size, size);

      for (let i = 0; i < level.length; i++) {
        const c = i % GRID;
        const r = Math.floor(i / GRID);
        let target = picture(c, r, REST[step]) * (state === 'done' ? 0.5 : 0.2);
        if (state === 'now') {
          // The packet lands at the top, and the light spreads out from there.
          const since = lit - Math.hypot(c - 5, r) * 0.028;
          if (still) target = picture(c, r, REST[step]);
          else if (since > 0) target = picture(c, r, since) + 0.55 * Math.exp(-since * 8);
        }
        level[i] += (target - level[i]) * ease;
        heat[i] *= cool;

        const v = level[i] + heat[i] * 0.6;
        const grown = Math.min(1, v / 0.12);
        const side = Math.max(1, snap(DOT + (BLOCK - DOT) * grown));
        const x = snap(EDGE + c * PITCH) - side / 2;
        const y = snap(EDGE + r * PITCH) - side / 2;
        ctx.fillStyle = v < 0.015 ? 'rgb(255 255 255 / 0.13)' : tint(v);
        ctx.beginPath();
        ctx.roundRect(Math.round(x), Math.round(y), side, side, side * 0.2);
        ctx.fill();
      }
    },
  };
}
