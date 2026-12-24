/** Shared helpers: looking people up, recording events, handling grudges and stores. */
import { chance, pick, random } from './rng.ts';
import type {
  Cause, Consequence, EventType, Household, Id, Item, Participant, Person, Trait, TrueEvent, WantKind, WorldState,
} from './types.ts';

export const ENGINE_VERSION = '0.11.0';
export const ADULT = 15;

export const roll = (w: WorldState, p: number): boolean => chance(w.rng, p);
export const rnd = (w: WorldState): number => random(w.rng);
export const clamp = (x: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, x));

export const person = (w: WorldState, id: Id): Person => w.people[id]!;
export const event = (w: WorldState, id: Id): TrueEvent => w.events[id]!;
export const age = (w: WorldState, p: Person): number => w.year - p.born;
export const isHere = (p: Person): boolean => p.died === null && p.left === null;
export const isAdult = (w: WorldState, p: Person): boolean => w.year - p.born >= ADULT;
export const has = (p: Person, t: Trait): boolean => p.traits[0] === t || p.traits[1] === t || p.traits[2] === t;
export const living = (w: WorldState): Person[] => w.alive.map((id) => w.people[id]!);
export const adults = (w: WorldState): Person[] => living(w).filter((p) => isAdult(w, p));
export const home = (w: WorldState, p: Person): Household => w.households[p.household]!;
export const homes = (w: WorldState): Household[] => Object.values(w.households);
export const membersOf = (w: WorldState, h: Household): Person[] => h.members.map((id) => w.people[id]!);
export const grown = (w: WorldState, h: Household): Person[] => membersOf(w, h).filter((p) => isAdult(w, p));

export const because = (eventId: Id | null | undefined): Cause[] =>
  eventId === null || eventId === undefined ? [] : [{ kind: 'event', event: eventId }];
export const trait = (p: Person, ...ts: Trait[]): Cause[] =>
  p.traits.filter((t) => ts.includes(t)).slice(0, 1).map((t) => ({ kind: 'condition', is: 'trait', person: p.id, trait: t }));
export const wants = (p: Person, k: WantKind): Cause[] =>
  p.want.kind === k ? [{ kind: 'condition', is: 'want', person: p.id, want: k }] : [];
export const condition = (is: Extract<Cause, { kind: 'condition' }>['is'], p?: Person): Cause =>
  p ? { kind: 'condition', is, person: p.id } : { kind: 'condition', is };

export interface NewEvent {
  type: EventType;
  who?: [Person | Id, string][];
  place?: Id | null;
  causes?: Cause[];
  effects?: Consequence[];
  data?: Record<string, number | string>;
  weight: number;
}

/** Record a true event and link it to the earlier events that caused it. */
export function emit(w: WorldState, e: NewEvent): TrueEvent {
  const id = w.events.length;
  const who: Participant[] = (e.who ?? []).map(([p, role]) => ({ person: typeof p === 'number' ? p : p.id, role }));
  const causes: Cause[] = [];
  const seen = new Set<string>();
  for (const c of e.causes ?? []) {
    const key = JSON.stringify(c);
    if (!seen.has(key)) { seen.add(key); causes.push(c); }
  }
  const made: TrueEvent = {
    id, year: w.year, season: w.season, type: e.type, who, place: e.place ?? null,
    causes, consequences: e.effects ?? [], data: e.data ?? {}, weight: e.weight,
  };
  w.events.push(made);
  for (const c of causes) {
    if (c.kind === 'event') w.events[c.event]!.consequences.push({ kind: 'event', event: id });
  }
  return made;
}

// ---------- kinship ----------

/** Parents, children, siblings and spouse who are still here. */
export function nearKin(w: WorldState, p: Person): Person[] {
  const ids = new Set<Id>();
  if (p.spouse !== null) ids.add(p.spouse);
  for (const c of p.children) ids.add(c);
  for (const par of [p.mother, p.reputedFather]) {
    if (par === null) continue;
    ids.add(par);
    for (const s of person(w, par).children) ids.add(s);
  }
  ids.delete(p.id);
  return [...ids].map((id) => person(w, id)).filter(isHere);
}

// ---------- grudges ----------

export function addGrudge(w: WorldState, p: Person, against: Person, weight: number, ev: TrueEvent, from?: Id): void {
  if (p.id === against.id || !isHere(p)) return;
  const scaled = weight * (has(p, 'wrathful') ? 1.4 : has(p, 'patient') ? 0.6 : 1);
  const old = p.grudges.find((g) => g.against === against.id);
  if (old) {
    old.weight = Math.min(10, old.weight + scaled * 0.7);
    if (scaled >= 2) { old.event = ev.id; old.year = w.year; delete old.inheritedFrom; }
  } else {
    p.grudges.push(from === undefined
      ? { against: against.id, weight: Math.min(10, scaled), event: ev.id, year: w.year }
      : { against: against.id, weight: Math.min(10, scaled), event: ev.id, year: w.year, inheritedFrom: from });
    if (p.grudges.length > 5) {
      let least = 0;
      p.grudges.forEach((g, i) => { if (g.weight < p.grudges[least]!.weight) least = i; });
      p.grudges.splice(least, 1);
    }
  }
  ev.consequences.push({ kind: 'grudge', person: p.id, against: against.id });
}

export const strongestGrudge = (p: Person): Person['grudges'][number] | null =>
  p.grudges.reduce<Person['grudges'][number] | null>((best, g) => (!best || g.weight > best.weight ? g : best), null);

export const grudgeAgainst = (p: Person, id: Id): number => p.grudges.find((g) => g.against === id)?.weight ?? 0;

export const feudBetween = (w: WorldState, a: Id, b: Id) =>
  w.feuds.find((f) => (f.a === a && f.b === b) || (f.a === b && f.b === a)) ?? null;

// ---------- stores ----------

export const need = (w: WorldState, h: Household): number => {
  let n = 0;
  for (const p of membersOf(w, h)) n += w.year - p.born < 12 ? 0.6 : 1;
  return n;
};
/** Seasons of food in store. */
export const stores = (w: WorldState, h: Household): number => {
  const n = need(w, h);
  return n > 0 ? h.food / (n / 4) : 0;
};

/** The latest event of these kinds within some years, if any. */
export function latest(w: WorldState, years: number, ...types: EventType[]): TrueEvent | null {
  for (let i = w.events.length - 1; i >= 0; i--) {
    const e = w.events[i]!;
    if (e.year < w.year - years) return null;
    if (types.includes(e.type)) return e;
  }
  return null;
}

export const knows = (w: WorldState, tech: string): boolean => w.crafts[tech] !== undefined;

/** Replace a secret only with a heavier one. */
const SECRET_WEIGHT = { fear: 0, love: 0, doubt: 0, saw: 1, hoard: 2, coward: 2, theft: 2, affair: 3, child: 4, murder: 5 } as const;
export function giveSecret(p: Person, s: Person['secret']): void {
  if (SECRET_WEIGHT[s.kind] >= SECRET_WEIGHT[p.secret.kind]) p.secret = s;
}

export const placesOf = (w: WorldState, ...kinds: string[]) => w.places.filter((p) => kinds.includes(p.kind));
/** Any natural place, leaving out raised stones. */
export const outdoors = (w: WorldState): Id => pick(w.rng, w.places.filter((p) => p.kind !== 'stone')).id;
export const somewhere = (w: WorldState, ...kinds: string[]): Id => pick(w.rng, placesOf(w, ...kinds)).id;

/** Is there a living taboo or law of this sort? */
export const customOf = (w: WorldState, kind: string, test?: (c: WorldState['customs'][number]) => boolean) =>
  w.customs.find((c) => c.ended === null && c.kind !== 'religion' && c.moral.kind === kind && (!test || test(c))) ?? null;

/** What a house owns openly. Something stolen and hidden is not shown to lenders, heirs or neighbors. */
export const openItems = (w: WorldState, h: Household): Item[] => h.items.filter((i) => i.thing === undefined || w.things[i.thing]!.hidden === null);
