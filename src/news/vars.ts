/** What fills the holes: names, times, places and amounts, taken from beliefs or from events that may be known. */
import { CRAFTS } from '../engine/crafts.ts';
import { objectKind } from '../engine/objects.ts';
import type { Claim, Custom, Figure, Id, Moral, TrueEvent } from '../engine/types.ts';
import { signName } from '../report/marvels.ts';
import { customName as nameOf, moralText, storyClause, tell } from '../report/tell.ts';
import { craftName } from '../report/words.ts';
import { readingAs } from '../report/things.ts';
import { storyOfThing, type Village } from './known.ts';
import { familyName, figure, hash, mark, plainName as plainOf, type Vars } from './write.ts';

const ONES = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
/** Numbers in words, as a newspaper prints them. */
export const num = (n: number): string => n < 20 ? ONES[n]! : n < 100 ? `${TENS[Math.floor(n / 10)]}${n % 10 ? `-${ONES[n % 10]}` : ''}`
  : `${n < 200 ? 'a' : ONES[Math.floor(n / 100)]} hundred${n % 100 ? ` and ${num(n % 100)}` : ''}`;
/**
 * What can be said about a craft: some are things to borrow and drop, some are eaten, and some are only known.
 * These fill holes in lines that would be wrong about the others.
 */
const TOOL = ['nets', 'jars', 'plough', 'knots', 'keel'], KEPT = ['nets', 'jars', 'knots'], EATEN = ['acorns', 'salting'];
export function craftWords(id: string | undefined): Vars {
  const c = CRAFTS.find((x) => x.id === id), one = id === 'nets' || id === 'jars' || id === 'knots' || id === 'keel' ? 'one' : 'it';
  if (!c) return {};
  return {
    ...(TOOL.includes(c.id) ? { tool: one } : {}), ...(KEPT.includes(c.id) ? { handy: one === 'one' ? 'it' : one } : {}),
    ...(['hunger', 'field'].includes(c.need) ? { less: 'less' } : {}), ...(EATEN.includes(c.id) || c.id === 'jars' ? { two: 'two' } : {}), ...(EATEN.includes(c.id) ? { face: 'face' } : {}),
  };
}
/** The words are for lines that speak of today: "{ahere} says". Nobody says anything once dead or gone. */
const alive = (v: Village, id: Id): boolean => v.w.people[id]!.died === null && v.w.people[id]!.left === null;
const here = (v: Village, f: Figure | null | undefined): string | undefined =>
  f && (f.person !== undefined ? alive(v, f.person) : f.family !== undefined && v.adults.some((p) => p.family === f.family)) ? figure(v, f)! : undefined;
export const people = (n: number): string => (n === 1 ? 'one person' : `${num(n)} people`);

const SEASON = ['spring', 'summer', 'autumn', 'winter'];
const ORIGIN: Record<string, string> = {
  wreck: 'off a ship that had come apart on the rocks', war: 'away from a war', banished: 'after being told to leave somewhere else',
  hunger: 'out of a country with nothing left to eat', drifted: 'after eleven days adrift', debt: 'some way ahead of their debts',
};
const CRIME: Record<string, string> = { murder: 'a killing', theft: 'theft', arson: 'burning a house', 'deadly-arson': 'a deadly fire', beating: 'a beating' };
const HOW: Record<string, string> = { frost: 'frost', drought: 'drought', rain: 'rain', blight: 'blight' };
const BLOW: Record<string, string> = { plague: 'the sickness', storm: 'the storm', famine: 'the hunger', 'boat-lost': 'the lost boat' };
export const SLUR: Record<string, string> = {
  hoard: 'is hiding food', bribe: 'takes gifts for favors', kin: 'only ever judges for the family', mad: 'has begun talking to the furniture', well: 'has fouled the spring',
};

/** "in the spring of year 63", or "last spring" when it is that recent. */
export const when = (v: Village, e: { year: number; season: number }): string =>
  e.year === v.year ? `this ${SEASON[e.season]}` : e.year === v.year - 1 ? `last ${SEASON[e.season]}` : `in the ${SEASON[e.season]} of year ${e.year}`;

/** The same, told from another event nearby: "that same autumn", "four years later". */
export function whenFrom(v: Village, from: TrueEvent, e: TrueEvent, again = false): string {
  const gap = e.year - from.year, years = Math.abs(gap);
  if (again && gap === 0) return e.season === from.season ? 'before that season was out' : `by ${SEASON[e.season]}`;
  if (again && gap > 1 && years <= 20 && e.id % 2 === 0) return `${num(years)} years after that`;
  if (gap === 0) return e.season === from.season ? `that same ${SEASON[e.season]}` : gap === 0 && e.season < from.season ? 'earlier that year' : `that ${SEASON[e.season]}`;
  if (years === 1) return gap > 0 ? `the next ${SEASON[e.season]}` : 'the year before';
  if (years <= 20) return `${num(years)} years ${gap > 0 ? 'later' : 'earlier'}`;
  return when(v, e);
}
export function longAgo(years: number): string {
  if (years < 100) return 'before most of us were born';
  if (years < 140) return 'more than a hundred years ago';
  if (years < 190) return 'a hundred and fifty years ago or more';
  if (years < 280) return 'some two hundred years ago';
  if (years < 380) return 'some three hundred years ago';
  if (years < 500) return 'four hundred years ago or more';
  return 'longer ago than anyone can count';
}
export function longSpan(years: number): string {
  if (years < 100) return 'most of a hundred years';
  if (years < 140) return 'more than a hundred years';
  if (years < 190) return 'a hundred and fifty years';
  if (years < 280) return 'two hundred years';
  if (years < 380) return 'three hundred years';
  if (years < 500) return 'four hundred years';
  return 'hundreds of years';
}

const famOf = (v: Village, f: Figure | null | undefined): string | undefined => {
  const id = f?.family ?? (f?.person !== undefined ? v.w.people[f.person]!.family : undefined);
  return id === undefined ? undefined : familyName(v, id);
};
/** he, him and his for one person; they for a family. */
function pronouns(v: Village, f: Figure | null | undefined, name: string): Vars {
  if (!f || (f.person === undefined && f.family === undefined)) return {};
  const sex = f.person === undefined ? 'n' : v.w.people[f.person]!.sex;
  return {
    [`${name}he`]: sex === 'f' ? 'she' : sex === 'm' ? 'he' : 'they',
    [`${name}him`]: sex === 'f' ? 'her' : sex === 'm' ? 'him' : 'them',
    [`${name}his`]: sex === 'f' ? 'her' : sex === 'm' ? 'his' : 'their',
  };
}
const place = (v: Village, id: Id | null): Vars => {
  if (id === null) return {};
  const p = v.w.places[id]!;
  if (p.kind === 'stone') return { ground: v.w.places[p.size]!.name };
  return { place: p.name, ...(['cove', 'reef'].includes(p.kind) ? { sea: p.name } : { land: p.name }) };
};

/** What an object is called and held to be. `pre` keeps two readings apart. */
export const readingVars = (v: Village, thing: Id, key: string, pre = ''): Vars => {
  const r = readingAs(v.w, thing, key);
  return { [`${pre}name`]: r.name, [`${pre}gloss`]: r.gloss };
};

/**
 * Words that only fit things of a certain size, for the holes in lines like "under {ahis} {arm}". What does not
 * fit has no value, and a line with an empty hole is not used. Nobody keeps a cart wheel behind the flour.
 */
const HANDY = ['shelf', 'arm', 'bundle', 'stone'], SMALL = ['flour', 'coat', 'cupboard', 'nest', 'basket', 'bucket'];
export function sizeVars(v: Village, thing: Id): Vars {
  const size = objectKind(v.w.things[thing]!.kind)!.size;
  return Object.fromEntries([...(size === 'tall' ? [] : HANDY), ...(size === undefined ? SMALL : [])].map((x) => [x, x]));
}

export function claimVars(v: Village, c: Claim, root: TrueEvent): Vars {
  const n = c.count, w = v.w, thing = c.thing ?? '';
  const isNew = root.year >= v.from;
  return {
    a: figure(v, c.who), b: figure(v, c.to), ahere: here(v, c.who), bhere: here(v, c.to), afam: famOf(v, c.who), bfam: famOf(v, c.to) === famOf(v, c.who) ? undefined : famOf(v, c.to),
    ...pronouns(v, c.who, 'a'), ...pronouns(v, c.to, 'b'), ...place(v, c.place),
    ...(n === null ? {} : { n: num(n), people: people(n), others: n - 1 === 1 ? 'one other' : `${num(Math.max(1, n - 1))} others` }),
    when: isNew ? when(v, root) : undefined, year: isNew ? String(root.year) : undefined,
    longago: longAgo(v.year - root.year), longspan: longSpan(v.year - root.year),
    thing, goods: thing === 'food' ? 'food' : thing === 'land' ? 'a strip of land' : thing ? `the ${thing}` : undefined,
    ...(c.act === 'taught' ? craftWords(thing) : {}), craft: craftName(thing), first: CRAFTS.find((x) => x.id === thing)?.first, sick: c.act === 'plague' ? thing : undefined,
    how: HOW[thing], crime: CRIME[thing] ?? 'a crime', origin: ORIGIN[thing], stranger: c.act === 'arrived' && !c.to ? 'stranger' : undefined, blow: BLOW[thing], blowword: BLOW[thing]?.replace('the ', ''),
    ...(['sign', 'ashore', 'feat'].includes(c.act) ? { sign: tell(w, { ...c, because: null, moral: null, marvel: null, to: null }).replace(/\.$/, '') } : {}),
    ...(c.because ? { f: figure(v, c.because.who), ...pronouns(v, c.because.who, 'f'), fcraft: c.because.craft ? craftName(c.because.craft) : undefined, omen: signName(c.because.sign), ...(c.because.thing === undefined ? {} : { thingname: readingAs(w, c.because.thing, c.because.reading!).name }) } : {}),
    ...(c.lore ? readingVars(v, c.lore.thing, c.lore.reading) : {}),
  };
}
/** The story as a clause. Names keep their capital, other first words lose it, and numbers are spelled out. */
export function storyOf(v: Village, c: Claim): string {
  // The full account of an object runs to several sentences. This is the short of it.
  if (c.lore && !c.marvel) return `${c.who?.person !== undefined ? plainOf(v, c.who.person) : c.who?.family !== undefined ? `the ${familyName(v, c.who.family)} family` : 'somebody'} found the ${readingAs(v.w, c.lore.thing, c.lore.reading).name}${c.place === null ? '' : ` at ${v.w.places[c.place]!.name}`}`;
  const text = storyClause(v.w, { ...c, because: null }).replace(/\b\d+\b/g, (n) => num(Number(n)));
  const names = [c.who, c.to].flatMap((f) => (f?.person !== undefined ? [v.w.people[f.person]!.name] : [])).concat(c.place === null ? [] : [v.w.places[c.place]!.name.split(' ')[0]!]);
  return names.includes(text.split(' ')[0]!) ? text : text.charAt(0).toLowerCase() + text.slice(1);
}

export function moralVars(v: Village, m: Moral, name?: string): Vars {
  const t = m.thing === undefined ? undefined : v.w.things[m.thing]!, act = m.kind === 'thing-feast' ? m.act : actOf(v, m, name);
  return {
    ...place(v, m.place ?? null), food: m.food, act,
    // "Take off their own hat to it: it is the rule now" leaves a reader asking whose.
    plainact: /\bthe(y|ir)\b/.test(act ?? '') ? undefined : act,
    // It can only be carried round while there is something to carry.
    carried: t && t.hidden === null && t.place === null && ['held', 'common'].includes(t.state) ? 'carried' : undefined,
    doit: m.act, fullact: actOf(v, m, name), ...(m.thing === undefined ? {} : { name: name ?? ruleName(v, m) }), fig: figure(v, m.figure), figfam: famOf(v, m.figure), ...pronouns(v, m.figure, 'fig'),
  };
}
/** An object's usual name at the moment. */
export const thingCalled = (v: Village, thing: Id): string => {
  const l = storyOfThing(v, thing)?.version.claim.lore;
  return readingAs(v.w, thing, l?.reading ?? v.w.things[thing]!.reading).name;
};
/**
 * What must or must not be done, with the object named: "leave room beside the One-Footed Guest", where the rule
 * itself only says "it". Readers have not all been to the meeting. A rule keeps the name the thing had when it was
 * made, unless the story it is told in uses another.
 */
function actOf(v: Village, m: Moral, name = ruleName(v, m)): string | undefined {
  // Here "it" is the hole, the blowing, or the village itself.
  if (m.thing === undefined || /\banything\b|\bhole without\b|\bpeople it\b|\buntil it hurts\b|\bwhere it stands\b/.test(m.act ?? '')) return m.act;
  return m.act?.replace(/\b(it|them|him)\b/, `the ${name}`);
}
function ruleName(v: Village, m: Moral): string | undefined {
  if (m.thing === undefined) return undefined;
  return objectKind(v.w.things[m.thing]!.kind)!.readings.find((r) => [r.ban, r.duty, r.feast?.act].includes(m.act))?.name ?? thingCalled(v, m.thing);
}
const spelled = (v: Village, m: Moral, text: string, name?: string): string => (m.act === undefined ? text : text.replace(m.act, actOf(v, m, name)!));
export const moralWords = (v: Village, m: Moral): string => spelled(v, m, moralText(v.w, m));
/** What a custom was called in a year, and today if none is given. */
export const customCalled = (v: Village, c: Custom, year = 9999999, name?: string): string => spelled(v, c.was.find((x) => year <= x.until)?.moral ?? c.moral, nameOf(v.w, c, year), name);

/** Two living families, chosen by the seed, for turns and duties. */
export function twoFamilies(v: Village, salt: string): Vars {
  const size = new Map<Id, number>();
  for (const p of v.adults) size.set(p.family, (size.get(p.family) ?? 0) + 1);
  const ids = [...size].filter(([, n]) => n > 1).map(([id]) => id).sort((a, b) => hash(v.w.seed, v.year, salt, a) - hash(v.w.seed, v.year, salt, b));
  return { famone: ids[0] === undefined ? undefined : familyName(v, ids[0]), famtwo: ids[1] === undefined ? undefined : familyName(v, ids[1]) };
}

export function customVars(v: Village, c: Custom, name?: string): Vars {
  const start = v.w.events[c.event]!;
  const by = start.who.find((x) => x.role === 'champion' || x.role === 'prophet')?.person;
  return {
    ...twoFamilies(v, `custom${c.id}`), ...moralVars(v, c.moral, name), custom: customCalled(v, c, undefined, name), born: num((c.ended ?? v.year) - c.begun),
    when: c.begun >= v.from ? when(v, start) : undefined, champion: by === undefined ? undefined : mark(by),
    keeper: c.keeper === null ? undefined : mark(c.keeper),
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

export function eventVars(v: Village, e: TrueEvent, from?: TrueEvent, again = false): Vars {
  const d = e.data, out: Vars = { when: from ? whenFrom(v, from, e, again) : when(v, e), year: String(e.year), ...place(v, e.place) };
  const lists: Record<string, Id[]> = {};
  for (const x of e.who) (lists[x.role] ??= []).push(x.person);
  for (const [r, ids] of Object.entries(lists)) {
    if (e.type === 'murder' && d['hidden'] && r === 'killer') continue;
    if (e.type === 'plot' && r === 'schemer') continue;
    // Who a child's real father is comes out with the secret, but the paper is not cruel enough to name him.
    if (e.type === 'secret-out' && r === 'father') continue;
    const role = r === 'side-a' ? 'sidea' : r === 'side-b' ? 'sideb' : r.replace(/\W/g, '');
    out[role] = mark(ids[0]!);
    out[`${role}here`] = here(v, { person: ids[0]! });
    Object.assign(out, pronouns(v, { person: ids[0]! }, role));
    if (r === 'spouse' && ids[1] !== undefined) out['spouses'] = `${mark(ids[0]!)} and ${mark(ids[1])}`;
  }
  if (e.type === 'castaway') out['newcomer'] = mark(e.who[0]!.person);
  const what = d['what'];
  const belief = v.byRoot.get(e.id)?.version.claim.count;
  const dead = belief ?? Number(d['deaths'] ?? 0);
  const custom = d['custom'] === undefined ? undefined : v.w.customs[Number(d['custom'])]!;
  return {
    ...out,
    ...(d['thing'] === undefined ? {} : sizeVars(v, Number(d['thing']))),
    name: d['thing'] === undefined ? undefined : thingCalled(v, Number(d['thing'])),
    // It can be visited only while it is where everybody may go.
    visit: d['thing'] !== undefined && v.w.things[Number(d['thing'])]!.hidden === null && v.w.things[Number(d['thing'])]!.state === 'common' ? 'visit' : undefined,
    what: d['thing'] !== undefined ? `the ${thingCalled(v, Number(d['thing']))}` : what === 'food' ? 'food' : what === 'land' ? 'land' : what === undefined ? undefined : `the ${what}`,
    item: d['item'] === undefined ? undefined : `the ${d['item']}`,
    crime: CRIME[String(d['crime'])] ?? 'a crime', how: HOW[String(d['how'])], sick: e.type === 'plague' ? String(d['name']) : undefined,
    people: d['count'] !== undefined && e.type === 'turned-away' ? people(Number(d['count'])) : dead > 0 ? people(dead) : undefined,
    famA: e.type === 'family-end' ? String(d['name']) : e.type === 'slander' ? String(d['family']) : d['a'] === undefined || e.type === 'schism' ? undefined : String(d['a']),
    famB: e.type === 'house-split' ? String(d['name']) : d['b'] === undefined || e.type === 'schism' ? undefined : String(d['b']),
    years: d['years'] === undefined ? undefined : num(Number(d['years'])), ...craftWords(d['craft'] === undefined ? undefined : String(d['craft'])), craft: d['craft'] === undefined ? undefined : craftName(String(d['craft'])),
    blow: BLOW[String(d['for'])], pest: what === 'rats' ? 'rats' : 'mould', slur: SLUR[String(d['lie'])],
    custom: custom ? customCalled(v, custom, e.year) : undefined,
    last: lists['last'] ? mark(lists['last'][0]!) : lists['last-knower'] ? mark(lists['last-knower'][0]!) : undefined,
  };
}
