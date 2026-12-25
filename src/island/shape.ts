/**
 * The shape of the island, and where its places lie. The engine only knows that places have names and
 * kinds, so all of this is worked out from the seed, outside the engine and without its generator: a history
 * is the same whether anybody ever looks at the map or not.
 */
import type { Id, Place, PlaceKind } from '../engine/types.ts';

export const WIDTH = 1000, HEIGHT = 980;
const CX = 500, CY = 480, RX = 385, RY = 345;
/** All that the map needs to know of a place. */
export type Ground = Pick<Place, 'id' | 'name' | 'kind'>;
export type Point = [x: number, y: number];
export interface Spot { place: Id; x: number; y: number }
export interface Island { coast: Point[]; spots: Spot[]; village: { x: number; y: number }; /** Where a place lies, by place, for those who do not look at the map. */ lies: Record<Id, Lie> }
/** Out at sea, on the shore, inland or in the middle, and in which of eight directions, from the east clockwise. */
export interface Lie { where: 'reef' | 'shore' | 'inland' | 'middle'; wind: number }

/** A small generator of its own (mulberry32), started from the seed. */
export function dice(seed: number): () => number {
  let a = Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), a | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SHORE: ReadonlySet<PlaceKind> = new Set<PlaceKind>(['cove', 'reef', 'cliff']);
export const onShore = (k: PlaceKind): boolean => SHORE.has(k);
/** How far from the coast line, outward, a place on the shore is drawn. */
const OUT: Partial<Record<PlaceKind, number>> = { cove: 4, reef: 62, cliff: -26 };
const TURN = Math.PI * 2;
/** The shorter way around between two directions. */
const apart = (a: number, b: number): number => { const d = Math.abs(a - b) % TURN; return Math.min(d, TURN - d); };

/**
 * Everything here goes by the names as the engine has them, so that the same island looks the same in every language.
 * Room a name takes on a phone, where letters are largest: the mark, and its name in two lines below it.
 */
const LETTER = 21, HALF = 74;
const words = (name: string): [string, string] => { const i = name.lastIndexOf(' '); return i < 0 ? [name, ''] : [name.slice(0, i), name.slice(i + 1)]; };
const halfWidth = (name: string): number => Math.max(44, (Math.max(...words(name).map((x) => x.length)) * LETTER) / 2);

interface Body { place: Id; kind: PlaceKind | 'village'; half: number; shore: boolean; /** Direction, for the shore. */ at: number; x: number; y: number }

export function islandOf(seed: number, all: readonly Ground[], village = 'The village'): Island {
  const r = dice(seed), places = all.filter((p) => p.kind !== 'stone');
  // The coast: a circle that has been leaned on in a few places.
  const bumps = [2, 3, 4, 5, 7].map((k) => ({ k, by: (0.11 * (0.5 + r())) / Math.sqrt(k), turn: r() * TURN }));
  const reach = (a: number): number => 1 + bumps.reduce((n, b) => n + b.by * Math.cos(b.k * a + b.turn), 0);
  const point = (a: number, out: number): Point => { const m = reach(a); return [CX + (RX * m + out) * Math.cos(a), CY + (RY * m + out) * Math.sin(a)]; };

  const settle = (b: Body): void => { if (b.shore) [b.x, b.y] = point(b.at, OUT[b.kind as PlaceKind]!); };
  const inland = (b: Body): void => { const a = r() * TURN, d = Math.sqrt(r()) * 0.74, m = reach(a); b.at = a; b.x = CX + RX * m * d * Math.cos(a); b.y = CY + RY * m * d * Math.sin(a) - 12; };
  const shore = places.filter((p) => onShore(p.kind)), first = r() * TURN;
  const bodies: Body[] = places.map((p) => {
    const b: Body = { place: p.id, kind: p.kind, half: halfWidth(p.name), shore: onShore(p.kind), at: 0, x: 0, y: 0 };
    if (b.shore) { b.at = (first + (shore.indexOf(p) / shore.length) * TURN) % TURN; settle(b); } else inland(b);
    return b;
  });
  const home: Body = { place: -1, kind: 'village', half: Math.max(60, village.length * 13), shore: false, at: 0, x: CX, y: CY };
  bodies.push(home);

  /** How badly one place sits: on top of another, or over the edge of the page. */
  const trouble = (b: Body): number => {
    let n = 0;
    for (const o of bodies) {
      if (o === b) continue;
      const dx = b.half + o.half + 8 - Math.abs(b.x - o.x), dy = HALF * 2 - Math.abs(b.y - o.y);
      if (dx > 0 && dy > 0) n += dx * dy;
      if (b.shore && o.shore) n += Math.max(0, 0.62 - apart(b.at, o.at)) * 9000;
    }
    n += (Math.max(0, b.half + 6 - b.x) + Math.max(0, b.x + b.half + 6 - WIDTH)) * 90 + (Math.max(0, 52 - b.y) + Math.max(0, b.y + 104 - HEIGHT)) * 90;
    return n;
  };
  // Everybody shuffles about until nobody stands on anybody's name.
  for (let i = 0; i < 7000; i++) {
    const b = bodies[i % bodies.length]!, was = trouble(b);
    if (was === 0) continue;
    const { at, x, y } = b;
    if (b.shore) { b.at = (b.at + (r() - 0.5) * (i < 3500 ? 1.6 : 0.4) + TURN) % TURN; settle(b); } else inland(b);
    if (trouble(b) > was) { b.at = at; b.x = x; b.y = y; }
  }

  // Bays where there are coves, headlands where there are cliffs.
  const dents = bodies.filter((b) => b.kind === 'cove' || b.kind === 'cliff').map((b) => ({ at: b.at, by: b.kind === 'cove' ? -52 : 20, wide: b.kind === 'cove' ? 0.17 : 0.13 }));
  const coast: Point[] = Array.from({ length: 96 }, (_, i) => {
    const a = (i / 96) * TURN, rough = (r() - 0.5) * 7;
    return point(a, rough + dents.reduce((n, d) => n + d.by * Math.exp(-((apart(a, d.at) / d.wide) ** 2)), 0));
  });
  const whole = (n: number): number => Math.round(n);
  return {
    coast: coast.map(([x, y]) => [whole(x), whole(y)]), village: { x: whole(home.x), y: whole(home.y) },
    spots: bodies.filter((b) => b !== home).map((b) => ({ place: b.place, x: whole(b.x), y: whole(b.y) })).sort((a, b) => a.place - b.place),
    lies: Object.fromEntries(bodies.filter((b) => b !== home).map((b) => [b.place, lieOf(b)])),
  };
}

function lieOf(b: Body): Lie {
  const dx = b.x - CX, dy = b.y - CY, wind = Math.round(((Math.atan2(dy, dx) + TURN) % TURN) / (TURN / 8)) % 8;
  return { wind, where: b.kind === 'reef' ? 'reef' : b.shore ? 'shore' : Math.hypot(dx / RX, dy / RY) < 0.24 ? 'middle' : 'inland' };
}

/** Whether a point is on land. */
export function onLand(i: Island, x: number, y: number): boolean {
  let inside = false;
  for (let a = 0, b = i.coast.length - 1; a < i.coast.length; b = a++) {
    const [ax, ay] = i.coast[a]!, [bx, by] = i.coast[b]!;
    if ((ay > y) !== (by > y) && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
  }
  return inside;
}
