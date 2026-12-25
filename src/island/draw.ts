/** The island as a woodcut: what to draw, as plain data. The page turns it into SVG. */
import { dot, each, type Cut } from '../art/cut.ts';
import type { Id, PlaceKind } from '../engine/types.ts';
import type { Language } from '../lang/language.ts';
import { width } from '../lang/width.ts';
import { dice, HEIGHT, islandOf, onLand, WIDTH, type Ground, type Island, type Point } from './shape.ts';

export interface Shape { tag: 'path' | 'circle' | 'text' | 'g' | 'rect'; attrs: Record<string, string>; text?: string; kids?: Shape[] }
/** A small numbered disc at a place. */
export interface Mark { place: Id; label: string; /** Hollow discs are for where a thing is now. */ hollow?: boolean }

const path = (d: string, cls = ''): Shape => ({ tag: 'path', attrs: { d, ...(cls ? { class: cls } : {}) } });
const text = (x: number, y: number, s: string, cls: string): Shape => ({ tag: 'text', attrs: { x: String(x), y: String(y), class: cls }, text: s });

/** A closed line through the points, rounded at each. */
function round(points: Point[], grow = 0): string {
  const cx = WIDTH / 2, cy = HEIGHT / 2;
  const ps = points.map(([x, y]): Point => { const d = Math.hypot(x - cx, y - cy) || 1; return [x + ((x - cx) / d) * grow, y + ((y - cy) / d) * grow]; });
  const mid = (a: Point, b: Point): string => `${Math.round((a[0] + b[0]) / 2)} ${Math.round((a[1] + b[1]) / 2)}`;
  return `M${mid(ps.at(-1)!, ps[0]!)}${ps.map((p, i) => `Q${Math.round(p[0])} ${Math.round(p[1])} ${mid(p, ps[(i + 1) % ps.length]!)}`).join('')}Z`;
}

/** The coast without its small bays, for the lines out at sea: they would run into each other there. Never inside the coast itself. */
const calm = (points: Point[], by: number): Point[] => {
  const cx = WIDTH / 2, cy = HEIGHT / 2, far = points.map(([x, y]) => Math.hypot(x - cx, y - cy)), n = points.length;
  // The furthest nearby point, and then the mean of those, never less than the coast.
  const wide = far.map((_, i) => Math.max(...Array.from({ length: by * 2 + 1 }, (_, k) => far[(i + k - by + n) % n]!)));
  return points.map(([x, y], i) => {
    let sum = 0;
    for (let k = -by; k <= by; k++) sum += wide[(i + k + n) % n]!;
    const m = Math.max(far[i]!, sum / (by * 2 + 1)) / (far[i]! || 1);
    return [cx + (x - cx) * m, cy + (y - cy) * m];
  });
};

/** Each kind of place, drawn around 0,0 and about 70 wide. */
const tree = (x: number, y: number, h: number): string => `M${x - 2} ${y}v-6h4v6zM${x - h * 0.42} ${y - 5}L${x} ${y - h * 0.62}L${x + h * 0.42} ${y - 5}zM${x - h * 0.32} ${y - h * 0.4}L${x} ${y - h}L${x + h * 0.32} ${y - h * 0.4}z`;
const SIGNS: Record<Exclude<PlaceKind, 'stone'>, Cut> = {
  cove: [['k', 'M-24 -3H26L18 8H-16ZM-4 -6V-30Q-20 -20 -22 -6Z'], ['p', 'M1 -32Q20 -22 22 -7H1Z'], ['l', 'M-34 13q8.5 -8 17 0t17 0t17 0t17 0']],
  reef: [['k', 'M-34 8L-24 -10L-17 -5L-12 8ZM-13 8L0 -26L9 -14L15 8ZM14 8L23 -13L33 8Z'], ['v', 'M-24 -4L-27 4M0 -18L-5 2M5 -10L8 4M23 -6L20 3'], ['l', 'M-38 13q9 -7 19 0t19 0t19 0t19 0']],
  field: [['p', 'M-24 -20H22L36 12H-36Z'], ['h', 'M-17 -18L-26 10M-9 -18L-14 10M0 -18V10M8 -18L14 10M15 -18L26 10'], ['k', each(5, (i) => `M${-20 + i * 10} -20q-5 -5 -1 -11q5 5 1 11z`)]],
  wood: [['k', `${tree(-21, 12, 30)}${tree(22, 12, 28)}${tree(0, 14, 42)}`], ['v', 'M-21 -8L-26 2M0 -18L-6 -6M0 -4L-8 6M22 -6L17 3']],
  spring: [['k', 'M0 -32Q16 -12 0 -4Q-16 -12 0 -32Z'], ['v', 'M-4 -14q1 5 5 6'], ['l', `${dot(0, 4, 18, 5)}${dot(0, 4, 33, 10)}`]],
  hill: [['k', 'M-38 12Q-24 -24 -6 -26Q6 -26 14 -12Q20 -18 26 -12Q34 -4 38 12Z'], ['v', 'M-8 -20Q-18 -10 -22 6M-2 -20Q-8 -6 -10 8M6 -16Q4 -4 4 8M20 -8Q17 0 18 8M27 -6Q29 0 30 8']],
  marsh: [['l', 'M-22 10V-14M-8 10V-22M8 10V-12M22 10V-18'], ['k', `${dot(-22, -14, 4, 8)}${dot(-8, -22, 4, 8)}${dot(8, -12, 4, 8)}${dot(22, -18, 4, 8)}`], ['h', 'M-16 10Q-14 -4 -16 -10M14 10Q17 0 15 -6M-28 10Q-30 0 -33 -4M28 10Q30 0 34 -4'], ['l', 'M-36 12h30M2 12h34']],
  cliff: [['k', 'M-36 -20L-14 -24L4 -18L34 -22L30 -2L34 12H-32L-28 0Z'], ['v', 'M-26 -14L-23 8M-16 -16V2M-6 -14L-8 10M4 -11V6M14 -14L12 9M24 -15L22 4']],
};
const HOUSES: Cut = [['k', 'M-42 6V-10L-28 -22L-14 -10V6ZM14 6V-8L27 -20L40 -8V6ZM-14 8V-16L1 -31L16 -16V8Z'], ['o', 'M-31 6v-9h6v9zM24 6v-8h6v8zM-3 8v-12h8v12z'], ['v', 'M-38 -11L-28 -19L-18 -11M18 -9L27 -17L36 -9M-10 -17L1 -28L12 -17M-14 -8V6M16 -6V6']];
const cut = (c: Cut): Shape[] => c.map(([tool, d]) => path(d, tool));

/**
 * Trees, grass and waves where there is room for them, and which way is north. Ornament: it says nothing about the
 * village. It has its own generator, so that the places lie where they always did.
 */
function ornament(seed: number, i: Island, north: string): Shape[] {
  const r = dice(seed ^ 0x5bd1e995), trees: string[] = [], grass: string[] = [], waves: string[] = [], spots = [...i.spots, i.village];
  const free = (x: number, y: number, half: number): boolean => spots.every((s) => Math.abs(s.x - x) > 118 + half || y < s.y - 52 || y > s.y + 112);
  const land = (x: number, y: number, by: number): number => [[-by, 0], [by, 0], [0, -by], [0, by]].filter(([dx, dy]) => onLand(i, x + dx!, y + dy!)).length;
  for (let gy = 0; gy < 19; gy++) for (let gx = 0; gx < 17; gx++) {
    const x = Math.round(36 + gx * 58 + (gy % 2) * 26 + (r() - 0.5) * 26), y = Math.round(40 + gy * 50 + (r() - 0.5) * 20), what = r();
    if (x > WIDTH - 34 || y > HEIGHT - 26 || !free(x, y, 22)) continue;
    if (land(x, y, 34) === 4) {
      if (what < 0.34) trees.push(tree(x, y, 24) + (what < 0.2 ? tree(x + 15, y + 4, 19) : ''));
      else if (what < 0.8) grass.push(`M${x - 5} ${y}l-3 -7M${x} ${y}v-10M${x + 5} ${y}l3 -7`);
    } else if (land(x, y, 88) === 0 && what < 0.62) waves.push(`M${x - 18} ${y}q9 -9 18 0t18 0`);
  }
  // In the corner with the most room.
  const [cx, cy] = ([[58, 66], [WIDTH - 58, 66], [58, HEIGHT - 66], [WIDTH - 58, HEIGHT - 66]] as Point[]).map((c) => ({ c, room: Math.min(...spots.map((s) => Math.max(Math.abs(s.x - c[0]) / 1.3, Math.abs(s.y - c[1])))) })).reduce((a, b) => (b.room > a.room ? b : a)).c;
  const near = (d: string): boolean => { const [, x, y] = /M(\S+) (\S+?)[a-z]/.exec(d)!; return Math.abs(Number(x) - cx) < 74 && Math.abs(Number(y) - cy) < 74; };
  return [path(waves.filter((d) => !near(d)).join(''), 'h wash'), path(grass.join(''), 'h'), path(trees.join(''), 'k'),
    { tag: 'g', attrs: { class: 'north', transform: `translate(${cx} ${cy})` }, kids: [path('M0 -22L11 24L0 15Z', 'k'), path('M0 -22L-11 24L0 15Z', 'p'), text(0, -30, north, 'letter')] }];
}

export interface MapOptions {
  marks?: readonly Mark[];
  /** Places that can be chosen, and get a ring like the ones in the list, and a wide area to press. */
  offered?: readonly Id[];
}
/** `box` is the part of the plane to show. It begins a little above the sea, for the discs of the northernmost place. */
export interface Drawing { island: Island; shapes: Shape[]; width: number; height: number; box: string }
const ABOVE = 16;

/** The names are the engine's. What is written on the map is up to the language. */
export function drawIsland(seed: number, places: readonly Ground[], village: string, L: Language, options: MapOptions = {}): Drawing {
  const island = islandOf(seed, places, village), offered = new Set(options.offered ?? []), { map } = L.ui;
  const shapes: Shape[] = [
    ...[46, 33, 21, 11].map((far, i) => path(round(calm(island.coast, 4 - i), far), `swell s${i}`)), path(round(island.coast), 'coast'), ...ornament(seed, island, map.north),
    { tag: 'g', attrs: { class: 'home', transform: `translate(${island.village.x} ${island.village.y})` }, kids: [...cut(HOUSES), text(0, 38, L.names.village(village), 'name')] },
  ];
  for (const s of island.spots) {
    const p = places[s.place]!, [one, two] = map.lines(L.names.place(p.name)), can = offered.has(s.place), kids: Shape[] = [];
    if (can) {
      // As wide as the name, and never over the edge of the page. The ring changes sides there.
      const half = Math.max(74, Math.max(width(one), width(two)) * 10.8), left = Math.max(-half, 4 - s.x), right = Math.min(half, WIDTH - 4 - s.x), cx = String(right < 72 ? -56 : 56);
      kids.push({ tag: 'rect', attrs: { class: 'press', x: String(left), y: '-62', width: String(right - left), height: '152', rx: '14' } }, { tag: 'circle', attrs: { class: 'ring', cx, cy: '-6', r: '13' } }, { tag: 'circle', attrs: { class: 'dot', cx, cy: '-6', r: '7' } });
    }
    kids.push(...cut(SIGNS[p.kind as Exclude<PlaceKind, 'stone'>]), text(0, 42, one, 'name'), text(0, 74, two, 'name'));
    shapes.push({ tag: 'g', attrs: { class: can ? 'spot offered' : 'spot', 'data-place': String(s.place), transform: `translate(${s.x} ${s.y})` }, kids });
  }
  // Marks stand in a row above their place, so that a second one never hides the first.
  const at = new Map<Id, Mark[]>();
  for (const m of options.marks ?? []) at.set(m.place, [...(at.get(m.place) ?? []), m]);
  for (const [place, marks] of at) {
    const s = island.spots.find((x) => x.place === place);
    if (!s) continue;
    const each = marks.length > 4 ? 34 : 42;
    const wide = (marks.length - 1) * each, x = Math.max(22, Math.min(WIDTH - 22 - wide, s.x - wide / 2));
    shapes.push({ tag: 'g', attrs: { class: 'marks', transform: `translate(${x} ${s.y - 46})` }, kids: marks.map((m, i): Shape => ({
      tag: 'g', attrs: { class: m.hollow ? 'mark hollow' : 'mark', transform: `translate(${i * each} 0)` },
      kids: [{ tag: 'circle', attrs: { r: '19' } }, text(0, 8, m.label, 'number')],
    })) });
  }
  return { island, shapes, width: WIDTH, height: HEIGHT, box: `0 -${ABOVE} ${WIDTH} ${HEIGHT + ABOVE}` };
}

/** For reports, tests and looking at it without the page. */
export function drawingText(d: Drawing, style = ''): string {
  const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const one = (s: Shape): string => `<${s.tag}${Object.entries(s.attrs).map(([k, v]) => ` ${k}="${esc(v)}"`).join('')}>${s.text === undefined ? '' : esc(s.text)}${(s.kids ?? []).map(one).join('')}</${s.tag}>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${d.box}">${style ? `<style>${style}</style>` : ''}${d.shapes.map(one).join('')}</svg>`;
}
