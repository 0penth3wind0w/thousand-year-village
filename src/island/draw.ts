/** The island in pen lines: what to draw, as plain data. The page turns it into SVG. */
import type { Id, PlaceKind } from '../engine/types.ts';
import { HEIGHT, islandOf, nameLines, WIDTH, type Ground, type Island, type Point } from './shape.ts';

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

/** Each kind of place, drawn around 0,0 and about 60 wide. */
const SIGNS: Record<Exclude<PlaceKind, 'stone'>, string> = {
  cove: 'M-30 6q8 -9 15 0t15 0t15 0t15 0M-20 -8q7 -8 13 0t13 0t13 0M-2 -20v-14l14 10z',
  reef: 'M-28 6l8 -15l9 15zM-6 8l11 -24l12 24zM18 6l6 -11l7 11zM-34 13h70',
  field: 'M-32 8q32 -12 64 0M-30 -1q30 -12 60 0M-27 -10q27 -11 54 0M-23 -19q23 -9 46 0',
  wood: 'M-22 8v-10m0 0l-10 0l10 -20l10 20zM2 8v-12m0 0l-12 0l12 -24l12 24zM24 8v-9m0 0l-9 0l9 -18l9 18z',
  spring: 'M0 -26q14 18 0 24q-14 -6 0 -24zM-18 4q18 9 36 0M-26 11q26 11 52 0',
  hill: 'M-34 8q14 -36 32 -34q20 0 36 34M-6 -18l-5 12M6 -18l3 14M16 -10l5 12',
  marsh: 'M-26 8h52M-18 2v-20M-24 2q0 -10 -4 -14M-12 2q0 -10 4 -14M12 2v-24M6 2q0 -12 -4 -16M18 2q0 -12 4 -16',
  cliff: 'M-32 -16h20l6 6h18l8 -6h12M-28 -10v16M-18 -10v22M-8 -4v18M2 -4v24M12 -4v16M22 -10v20M30 -10v10',
};
const HOUSES = 'M-34 4v-12l10 -9l10 9v12zM-8 4v-16l12 -10l12 10v16zM22 4v-11l9 -8l9 8v11z';

export interface MapOptions {
  marks?: readonly Mark[];
  /** Places that can be chosen, and get a ring like the ones in the list, and a wide area to press. */
  offered?: readonly Id[];
}
/** `box` is the part of the plane to show. It begins a little above the sea, for the discs of the northernmost place. */
export interface Drawing { island: Island; shapes: Shape[]; width: number; height: number; box: string }
const ABOVE = 16;

export function drawIsland(seed: number, places: readonly Ground[], village: string, options: MapOptions = {}): Drawing {
  const island = islandOf(seed, places, village), offered = new Set(options.offered ?? []);
  const shapes: Shape[] = [
    path(round(island.coast, 34), 'swell far'), path(round(island.coast, 17), 'swell'), path(round(island.coast), 'coast'),
    { tag: 'g', attrs: { class: 'home', transform: `translate(${island.village.x} ${island.village.y})` }, kids: [path(HOUSES), text(0, 38, village, 'name')] },
  ];
  for (const s of island.spots) {
    const p = places[s.place]!, [one, two] = nameLines(p.name), can = offered.has(s.place), kids: Shape[] = [];
    if (can) {
      // As wide as the name, and never over the edge of the page. The ring changes sides there.
      const half = Math.max(74, Math.max(one.length, two.length) * 9.5), left = Math.max(-half, 4 - s.x), right = Math.min(half, WIDTH - 4 - s.x), cx = String(right < 72 ? -56 : 56);
      kids.push({ tag: 'rect', attrs: { class: 'press', x: String(left), y: '-62', width: String(right - left), height: '152', rx: '14' } }, { tag: 'circle', attrs: { class: 'ring', cx, cy: '-6', r: '13' } }, { tag: 'circle', attrs: { class: 'dot', cx, cy: '-6', r: '7' } });
    }
    kids.push(path(SIGNS[p.kind as Exclude<PlaceKind, 'stone'>]), text(0, 42, one, 'name'), text(0, 74, two, 'name'));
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
