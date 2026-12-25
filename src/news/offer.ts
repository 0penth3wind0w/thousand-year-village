/**
 * What the player may leave after an issue: three objects and four places, picked by the seed.
 * A game never offers the same object twice. Choices live in the page's address, so they are
 * written as short text here.
 */
import { OBJECTS, objectKind, type ObjectKind } from '../engine/objects.ts';
import type { Id, Place, PlaceKind, PlayerInput, WorldState } from '../engine/types.ts';
import { HINTS } from './bank/objects/hints.ts';
import { hash } from './write.ts';

/** What was left after one issue. Null means nothing. */
export type Choice = { object: string; place: Id } | null;
export interface Offer { objects: ObjectKind[]; places: Place[] }

const SORTS: PlaceKind[][] = [['cove', 'reef'], ['field'], ['spring'], ['wood', 'hill', 'marsh', 'cliff']];
const byHash = <T>(xs: readonly T[], seed: number, key: (x: T) => string | number): T[] =>
  [...xs].sort((a, b) => hash(`${seed}|${key(a)}`) - hash(`${seed}|${key(b)}`) || (key(a) < key(b) ? -1 : 1));

export function offer(w: WorldState, issue: number): Offer {
  const objects = byHash(OBJECTS, w.seed, (o) => o.id).slice((issue - 1) * 3, issue * 3);
  const places = SORTS.flatMap((kinds) => byHash(w.places.filter((p) => kinds.includes(p.kind)), w.seed + issue * 977, (p) => p.id).slice(0, 1));
  return { objects, places };
}

export const hint = (o: ObjectKind): string => HINTS[o.id]!;
const SPOT: Record<PlaceKind, string> = {
  cove: 'The tide line. Somebody walks it most mornings.', reef: 'Rocks, nets and mussels. The sea may move it.', field: 'It will be dug up sooner or later.', spring: 'Everybody comes here. It will not lie long.',
  wood: 'Firewood and stray goats. It could take years.', hill: 'Few people pass. It could take years.', marsh: 'It could lie there for a generation.', cliff: 'Only birds, and people after eggs. It could take a generation.', stone: 'Among the graves.',
};
export const spot = (p: Pick<Place, 'kind'>): string => SPOT[p.kind];

/** An object is left on the first day after an issue. */
export const inputFor = (issue: number, c: Choice): PlayerInput | null =>
  c === null ? null : { year: issue * 100 + 1, kind: 'object', object: c.object, place: c.place };

/** What the seed itself would choose. For reports and tests: about one time in nine it leaves nothing. */
export function seedChoice(w: WorldState, issue: number): Choice {
  const o = offer(w, issue), n = hash(`choice|${w.seed}|${issue}`);
  if (n % 9 === 0) return null;
  return { object: o.objects[n % 3]!.id, place: o.places[(n >>> 5) % o.places.length]!.id };
}

// ---------- the address ----------

/** "umbrella.3,-,clock.7": one entry for each issue already answered. */
export const writeChoices = (choices: readonly Choice[]): string => choices.map((c) => (c === null ? '-' : `${c.object}.${c.place}`)).join(',');

/** Reads as far as the text makes sense, and no further. */
export function readChoices(text: string, most: number): Choice[] {
  const out: Choice[] = [];
  for (const part of text === '' ? [] : text.split(',')) {
    if (out.length === most) break;
    if (part === '-') { out.push(null); continue; }
    const m = /^([a-z]+)\.(\d{1,2})$/.exec(part);
    if (!m || !objectKind(m[1]!)) break;
    out.push({ object: m[1]!, place: Number(m[2]) });
  }
  return out;
}
