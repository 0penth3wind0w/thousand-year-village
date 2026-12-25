/**
 * Woodcuts as plain data: ink, and what has been cut away from it. No greys.
 * `k` solid ink, `o` cut away, `p` cut away with an ink edge, `l` an ink line, `b` a thick ink line, `h` a thin one,
 * `w` a line cut into the ink, `v` a thin one.
 */
export type Tool = 'k' | 'o' | 'p' | 'l' | 'b' | 'h' | 'w' | 'v';
export type Cut = readonly (readonly [tool: Tool, d: string])[];

const n = (x: number): string => String(Math.round(x * 10) / 10);
/** Circle, or ellipse. */
export const dot = (x: number, y: number, rx: number, ry = rx): string => `M${n(x - rx)} ${n(y)}a${n(rx)} ${n(ry)} 0 1 0 ${n(rx * 2)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-rx * 2)} 0Z`;
export const box = (x: number, y: number, w: number, h: number): string => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`;
export const each = (count: number, one: (i: number) => string): string => Array.from({ length: count }, (_, i) => one(i)).join('');
/** Lines side by side, each a little shorter or longer than the last, as a knife would leave them. */
export const hatch = (count: number, x: number, y: number, dx: number, dy: number, lx: number, ly: number): string =>
  each(count, (i) => { const cut = [1, 0.82, 0.93, 0.74, 0.97, 0.86][i % 6]!; return `M${n(x + dx * i)} ${n(y + dy * i)}l${n(lx * cut)} ${n(ly * cut)}`; });
/** Rays around a point, from one distance to another. */
export const rays = (count: number, x: number, y: number, from: number, to: number, start = 0, turn = 360): string =>
  each(count, (i) => { const a = ((start + (turn / count) * i) * Math.PI) / 180, far = i % 2 ? to : from + (to - from) * 0.66; return `M${n(x + from * Math.cos(a))} ${n(y + from * Math.sin(a))}L${n(x + far * Math.cos(a))} ${n(y + far * Math.sin(a))}`; });
/** One long wave. */
export const wave = (x: number, y: number, count: number, wide: number, high: number): string => `M${n(x)} ${n(y)}${each(count, () => `q${n(wide / 4)} ${n(-high)} ${n(wide / 2)} 0t${n(wide / 2)} 0`)}`;
