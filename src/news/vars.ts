/** What may fill the holes: people, times, places and amounts, taken from beliefs or from events that may be known. Facts, not words. */
import { CRAFTS } from '../engine/crafts.ts';
import { objectKind } from '../engine/objects.ts';
import type { Claim, Custom, Figure, Id, Moral, Person, TrueEvent } from '../engine/types.ts';
import type { Called, Fact, FactOf, Facts, Moment } from '../lang/facts.ts';
import { storyOfThing, type Village } from './known.ts';
import type { Printed } from './types.ts';
import { type Desk, type Draft, hash } from './write.ts';

export const person = (id: Id): FactOf<'person'> => ({ is: 'person', id });
export const surname = (v: Village, family: Id): FactOf<'surname'> => ({ is: 'surname', name: v.w.families[family]!.name });
export const figure = (f: Figure | null | undefined): Fact | undefined =>
  f?.person !== undefined ? person(f.person) : f?.family !== undefined ? { is: 'family', id: f.family } : undefined;
export const count = (n: number): FactOf<'number'> => ({ is: 'number', n });
export const ageOf = (v: Village, p: Person): FactOf<'age'> => ({ is: 'age', n: v.year - p.born });
export const year = (n: number): FactOf<'year'> => ({ is: 'year', n });
export const years = (n: number): FactOf<'years'> => ({ is: 'years', n });
export const headline = (text: string, bare = false): FactOf<'headline'> => ({ is: 'headline', text, bare });
export const only = <T>(x: T, when: unknown): T | undefined => (when ? x : undefined);

/**
 * What can be said about a craft: some are things to borrow and drop, some are eaten, and some are only known.
 * These fill holes in lines that would be wrong about the others.
 */
const TOOL = ['nets', 'jars', 'plough', 'knots', 'keel'], KEPT = ['nets', 'jars', 'knots'], EATEN = ['acorns', 'salting'];
export function craftFacts(id: string | undefined): Facts {
  const c = CRAFTS.find((x) => x.id === id);
  if (!c) return {};
  return {
    toolcraft: only({ is: 'craft', id: c.id }, TOOL.includes(c.id)), handy: only(true, KEPT.includes(c.id)),
    less: only(true, ['hunger', 'field'].includes(c.need)), two: only(true, EATEN.includes(c.id) || c.id === 'jars'), face: only(true, EATEN.includes(c.id)),
  };
}
/** The words are for lines that speak of today: "{ahere} says". Nobody says anything once dead or gone. */
const alive = (v: Village, id: Id): boolean => v.w.people[id]!.died === null && v.w.people[id]!.left === null;
const here = (v: Village, f: Figure | null | undefined): Fact | undefined =>
  f && (f.person !== undefined ? alive(v, f.person) : f.family !== undefined && v.adults.some((p) => p.family === f.family)) ? figure(f) : undefined;

/** What the engine calls these. Whatever else it may have there has no words of its own. */
const ORIGINS = ['wreck', 'war', 'banished', 'hunger', 'drifted', 'debt'], HARVESTS = ['frost', 'drought', 'rain', 'blight'], BLOWS = ['plague', 'storm', 'famine', 'boat-lost'];

export const when = (v: Village, e: { year: number; season: number }): FactOf<'when'> => ({ is: 'when', at: { year: e.year, season: e.season }, now: v.year });
/** The same, told from another event nearby. */
const whenFrom = (v: Village, from: TrueEvent, e: TrueEvent, again: boolean): FactOf<'when-from'> => {
  const at = (x: TrueEvent): Moment => ({ year: x.year, season: x.season });
  return { is: 'when-from', at: at(e), now: v.year, from: at(from), again, odd: e.id % 2 !== 0 };
};

const familyOf = (v: Village, f: Figure | null | undefined): Id | undefined => f?.family ?? (f?.person !== undefined ? v.w.people[f.person]!.family : undefined);
const surnameOf = (v: Village, f: Figure | null | undefined): Fact | undefined => { const id = familyOf(v, f); return id === undefined ? undefined : surname(v, id); };
const place = (v: Village, id: Id | null): Facts => {
  if (id === null) return {};
  const p = v.w.places[id]!, it: Fact = { is: 'place', id };
  if (p.kind === 'stone') return { ground: { is: 'place', id: p.size } };
  return { place: it, ...(['cove', 'reef'].includes(p.kind) ? { sea: it } : { land: it }) };
};

/** What an object is called, taken as this. */
export const called = (v: Village, thing: Id, reading: string): FactOf<'reading'> => ({ is: 'reading', kind: v.w.things[thing]!.kind, reading });
/** What an object is called and held to be. `pre` keeps two readings apart. */
export const readingFacts = (v: Village, thing: Id, reading: string, pre = ''): Facts => {
  const name = called(v, thing, reading);
  return { [`${pre}name`]: name, [`${pre}gloss`]: { ...name, is: 'gloss' } };
};

/**
 * Words that only fit things of a certain size, for the holes in lines like "under {ahis} {arm}". What does not
 * fit has no value, and a line with an empty hole is not used. Nobody keeps a cart wheel behind the flour.
 */
const HANDY = ['shelf', 'arm', 'bundle', 'stone'], SMALL = ['flour', 'coat', 'cupboard', 'nest', 'basket', 'bucket'];
export function sizeFacts(v: Village, thing: Id): Facts {
  const size = objectKind(v.w.things[thing]!.kind)!.size;
  return Object.fromEntries([...(size === 'tall' ? [] : HANDY), ...(size === undefined ? SMALL : [])].map((x) => [x, true]));
}

/** What the engine notes beside a deed: a thing, a family, two families, a craft or a sickness. */
function aboutOf(c: Claim): Fact | undefined {
  if (!c.thing) return undefined;
  if (c.act === 'made-peace') return { is: 'surnames', names: c.thing.split(' and ') };
  if (c.act === 'split') return { is: 'surname', name: c.thing };
  return c.act === 'plague' ? { is: 'sickness', name: c.thing } : c.act === 'taught' ? { is: 'craft', id: c.thing } : { is: 'item', name: c.thing };
}

export function claimFacts(v: Village, c: Claim, root: TrueEvent): Facts {
  const n = c.count, thing = c.thing ?? '', isNew = root.year >= v.from, craft = CRAFTS.some((x) => x.id === thing), ago = v.year - root.year;
  return {
    a: figure(c.who), b: figure(c.to), ahere: here(v, c.who), bhere: here(v, c.to), afam: surnameOf(v, c.who), bfam: only(surnameOf(v, c.to), familyOf(v, c.to) !== familyOf(v, c.who)),
    ...place(v, c.place),
    ...(n === null ? {} : { n: count(n), people: { is: 'people', n }, others: { is: 'others', n: n - 1 } }),
    when: only(when(v, root), isNew), year: only(year(root.year), isNew), longago: { is: 'ago', n: ago }, longspan: { is: 'span', n: ago },
    thing: aboutOf(c), goods: only({ is: 'goods', what: thing }, thing),
    ...(c.act === 'taught' ? craftFacts(thing) : {}), craft: only({ is: 'craft', id: thing }, craft), first: only({ is: 'invention', id: thing }, craft), sick: only({ is: 'sickness', name: thing }, c.act === 'plague' && thing),
    how: only({ is: 'harvest', of: thing }, HARVESTS.includes(thing)), crime: { is: 'crime', of: thing }, origin: only({ is: 'origin', of: thing }, ORIGINS.includes(thing)), stranger: only(true, c.act === 'arrived' && !c.to), blow: only({ is: 'blow', of: thing }, BLOWS.includes(thing)),
    signs: only({ is: 'deed', claim: { ...c, because: null, moral: null, marvel: null, to: null }, person: -1 }, ['sign', 'ashore', 'feat'].includes(c.act)),
    ...(c.because ? { f: figure(c.because.who), fcraft: only({ is: 'craft', id: c.because.craft! }, c.because.craft), omen: { is: 'omen', of: c.because.sign ?? '' }, thingname: c.because.thing === undefined ? undefined : called(v, c.because.thing, c.because.reading!) } : {}),
    ...(c.lore ? readingFacts(v, c.lore.thing, c.lore.reading) : {}),
  };
}

/** What a rule asks for. A rule keeps the name the thing had when it was made, unless the story it is told in uses another. */
export function ruleFact(v: Village, moral: Moral, as: Called | null = null): FactOf<'rule'> {
  if (moral.thing === undefined) return { is: 'rule', moral, kind: null, reading: null };
  // The story may be about another thing by now, and then the rule goes by that one's name.
  if (as) return { is: 'rule', moral, ...as };
  const { kind } = v.w.things[moral.thing]!;
  return { is: 'rule', moral, kind, reading: objectKind(kind)!.readings.find((r) => [r.ban, r.duty, r.feast?.act].includes(moral.act))?.key ?? thingRead(v, moral.thing) };
}
export function moralFacts(v: Village, m: Moral, as: Called | null = null): Facts {
  const t = m.thing === undefined ? undefined : v.w.things[m.thing]!, rule = ruleFact(v, m, as);
  return {
    ...place(v, m.place ?? null), food: only({ is: 'food', name: m.food! }, m.food), rule,
    // It can only be carried round while there is something to carry.
    carried: only(true, t && t.hidden === null && t.place === null && ['held', 'common'].includes(t.state)),
    ...(m.thing === undefined ? {} : { name: { is: 'reading' as const, kind: rule.kind!, reading: rule.reading! } }), fig: figure(m.figure), figfam: surnameOf(v, m.figure),
  };
}
/** What an object is usually taken for at the moment. */
const thingRead = (v: Village, thing: Id): string => storyOfThing(v, thing)?.version.claim.lore?.reading ?? v.w.things[thing]!.reading!;
export const thingCalled = (v: Village, thing: Id): FactOf<'reading'> => called(v, thing, thingRead(v, thing));
/** What a custom was called in a year, and today if none is given. */
export const customFact = (c: Custom, at: number | null = null, as: Called | null = null): FactOf<'custom'> => ({ is: 'custom', id: c.id, year: at, as });

/** Two living families, chosen by the seed, for turns and duties. */
function twoFamilies(v: Village, salt: string): Facts {
  const size = new Map<Id, number>();
  for (const p of v.adults) size.set(p.family, (size.get(p.family) ?? 0) + 1);
  const [one, two] = [...size].filter(([, n]) => n > 1).map(([id]) => id).sort((a, b) => hash(v.w.seed, v.year, salt, a) - hash(v.w.seed, v.year, salt, b));
  return { famone: one === undefined ? undefined : surname(v, one), famtwo: two === undefined ? undefined : surname(v, two) };
}

export function customFacts(v: Village, c: Custom, as: Called | null = null): Facts {
  const start = v.w.events[c.event]!;
  const by = start.who.find((x) => x.role === 'champion' || x.role === 'prophet')?.person;
  return {
    ...twoFamilies(v, `custom${c.id}`), ...moralFacts(v, c.moral, as), custom: customFact(c, null, as), born: count((c.ended ?? v.year) - c.begun),
    when: only(when(v, start), c.begun >= v.from), champion: by === undefined ? undefined : person(by), keeper: c.keeper === null ? undefined : person(c.keeper),
  };
}

/** The bank key for a known event, or null if it has no wording. Unsolved killings stay unsolved. */
export function eventKey(e: TrueEvent): string | null {
  const d = e.data;
  switch (e.type) {
    case 'murder': return d['hidden'] ? 'ev.murder-unknown' : 'ev.murder';
    case 'moved-stones': return 'ev.stones';
    case 'theft': return d['thing'] === undefined ? 'ev.theft' : 'ev.theft-thing';
    case 'find': return d['why'] === 'visiting' ? (d['then'] === 'returned' ? 'ev.find-returned' : null) : 'ev.find';
    case 'thing-quarrel': return `ev.thing-quarrel-${d['over']}`;
    case 'thing-end': return `ev.thing-end-${d['how']}`;
    case 'secret-out': return `ev.secret-${d['secret']}`;
    case 'feud-end': return `ev.feud-end-${d['how']}`;
    case 'famine': case 'plague': case 'storm': return Number(d['deaths'] ?? 0) > 0 ? `ev.${e.type}-dead` : `ev.${e.type}`;
    case 'religion': case 'custom-end': case 'custom-changed': case 'elder': case 'death': case 'birth': case 'marriage': case 'inheritance': case 'adoption': case 'bounty': case 'famine-end': case 'heirloom': case 'loan':
      return null;
    default: return `ev.${e.type}`;
  }
}

export function eventFacts(v: Village, e: TrueEvent, from?: TrueEvent, again = false): Facts {
  const d = e.data, out: Facts = { when: from ? whenFrom(v, from, e, again) : when(v, e), year: year(e.year), ...place(v, e.place) };
  const lists: Record<string, Id[]> = {};
  for (const x of e.who) (lists[x.role] ??= []).push(x.person);
  for (const [r, ids] of Object.entries(lists)) {
    if (e.type === 'murder' && d['hidden'] && r === 'killer') continue;
    if (e.type === 'plot' && r === 'schemer') continue;
    // Who a child's real father is comes out with the secret, but the paper is not cruel enough to name him.
    if (e.type === 'secret-out' && r === 'father') continue;
    const role = r === 'side-a' ? 'sidea' : r === 'side-b' ? 'sideb' : r.replace(/\W/g, '');
    out[role] = person(ids[0]!);
    out[`${role}here`] = here(v, { person: ids[0]! });
    if (r === 'spouse' && ids[1] !== undefined) out['spouses'] = { is: 'pair', ids: [ids[0]!, ids[1]] };
  }
  if (e.type === 'castaway') out['newcomer'] = person(e.who[0]!.person);
  const what = d['what'], thing = d['thing'] === undefined ? undefined : Number(d['thing']), craft = d['craft'] === undefined ? undefined : String(d['craft']);
  const dead = v.byRoot.get(e.id)?.version.claim.count ?? Number(d['deaths'] ?? 0), some = d['count'] !== undefined && e.type === 'turned-away' ? Number(d['count']) : dead;
  const custom = d['custom'] === undefined ? undefined : v.w.customs[Number(d['custom'])]!;
  const family = (x: unknown): Fact | undefined => (x === undefined ? undefined : { is: 'surname', name: String(x) });
  return {
    ...out,
    ...(thing === undefined ? {} : sizeFacts(v, thing)),
    name: thing === undefined ? undefined : thingCalled(v, thing),
    // It can be visited only while it is where everybody may go.
    visit: only(true, thing !== undefined && v.w.things[thing]!.hidden === null && v.w.things[thing]!.state === 'common'),
    what: thing !== undefined ? thingCalled(v, thing) : what === undefined ? undefined : { is: 'goods', what: String(what) },
    item: d['item'] === undefined ? undefined : { is: 'item', name: String(d['item']) },
    crime: { is: 'crime', of: String(d['crime']) }, how: only({ is: 'harvest', of: String(d['how']) }, HARVESTS.includes(String(d['how']))), sick: only({ is: 'sickness', name: String(d['name']) }, e.type === 'plague'),
    people: only({ is: 'people', n: some }, some > 0),
    famA: e.type === 'family-end' ? family(d['name']) : e.type === 'slander' ? family(d['family']) : e.type === 'schism' ? undefined : family(d['a']),
    famB: e.type === 'house-split' ? family(d['name']) : e.type === 'schism' ? undefined : family(d['b']),
    years: d['years'] === undefined ? undefined : count(Number(d['years'])), ...craftFacts(craft), craft: craft === undefined ? undefined : { is: 'craft', id: craft },
    blow: only({ is: 'blow', of: String(d['for']) }, BLOWS.includes(String(d['for']))), pest: { is: 'pest', of: what === 'rats' ? 'rats' : 'mould' }, slur: only({ is: 'slur', of: String(d['lie']) }, d['lie']),
    custom: custom && customFact(custom, e.year),
    last: lists['last'] ? person(lists['last'][0]!) : lists['last-knower'] ? person(lists['last-knower'][0]!) : undefined,
  };
}

/** What was said of it before, unless another story in this issue has quoted that. */
export function sameStory(d: Draft, desk: Desk, before: Printed): string | null {
  if (desk.quoted.has(before.headline)) return null;
  desk.quoted.add(before.headline);
  return d.say('link.same', { oldyear: year(before.year), oldhead: headline(before.headline) });
}
