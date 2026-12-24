/**
 * What truly happens to the things a player leaves: found, kept, wanted, broken, thrown away, found again.
 * With nothing left on the island this does nothing and uses no random numbers. What people make of
 * it all is up to src/engine/memory.
 */
import {
  addGrudge, adults, age, because, emit, grown, grudgeAgainst, has, home, homes, isAdult, isHere, living, membersOf, nearKin, person, roll, trait, wants,
} from '../core.ts';
import { objectKind, readingOf, type Mood, type ObjectKind, type Reading } from '../objects.ts';
import { int, pick, weighted } from '../rng.ts';
import type { Cause, Household, Id, Person, PlaceKind, PlayerInput, Thing, Trait, TrueEvent, WorldState } from '../types.ts';
import { closed } from './land.ts';
import { maybeFeud, steal } from './conflict.ts';

/** Chance each year that somebody comes across a thing lying in such a place. */
const FIND: Record<PlaceKind, number> = { spring: 0.1, field: 0.05, cove: 0.08, stone: 0.06, wood: 0.035, hill: 0.035, reef: 0.04, marsh: 0.025, cliff: 0.025 };
/** What a finder was doing there. */
const ERRAND: Record<PlaceKind, string[]> = {
  spring: ['water', 'washing'], field: ['plough', 'hoeing'], cove: ['tide', 'net'], stone: ['visit'], wood: ['firewood', 'goat'], hill: ['goat', 'shortcut'],
  reef: ['net', 'mussels'], marsh: ['reeds', 'stuck'], cliff: ['eggs', 'dare'],
};
/** How each temper leans when it meets something it cannot explain. */
const LEAN: Partial<Record<Trait, Partial<Record<Mood, number>>>> = {
  pious: { awe: 2 }, loyal: { awe: 0.5 }, fearful: { dread: 2.2 }, stern: { dread: 0.6 }, curious: { delight: 0.8, use: 0.6 }, bold: { use: 0.6, delight: 0.5 },
  greedy: { use: 1.2 }, patient: { use: 0.8 }, boastful: { delight: 1 }, restless: { delight: 0.8 }, proud: { awe: 0.7 },
};

/** An object enters the world. It lies there until somebody finds it. */
export function leaveThing(w: WorldState, input: PlayerInput, ev: TrueEvent): void {
  if (!objectKind(input.object)) return;
  const place = input.place !== undefined && w.places[input.place] ? input.place : pick(w.rng, w.places.filter((p) => p.kind === 'cove')).id;
  ev.place = place;
  const id = w.things.length;
  ev.data['thing'] = id;
  w.things.push({ id, kind: input.object, left: ev.id, found: null, last: null, state: 'lying', place, holder: null, thread: null, reading: '', use: null, works: true, copies: 0, hidden: null, since: null, silent: null, fought: null, heard: null, years: { use: 0, awe: 0, dread: 0, delight: 0 } });
}

export function things(w: WorldState): void {
  if (w.things.length === 0) return;
  for (const t of w.things) {
    if (w.season === 3 && told(w, t)) t.heard = w.year;
    if (t.state === 'gone') continue;
    if (t.state === 'held') locate(w, t);
    const people = adults(w);
    if (people.length === 0) return;
    if (t.state === 'lying' || t.state === 'buried' || t.state === 'sunk') seek(w, t);
    else live(w, t, people);
  }
}

const kindOf = (t: Thing): ObjectKind => objectKind(t.kind)!;
const itemOf = (h: Household, t: Thing) => h.items.find((i) => i.thing === t.id);

/** Thefts, debts and inheritance move belongings. Follow this one to where it went. */
function locate(w: WorldState, t: Thing): void {
  const h = homes(w).find((x) => itemOf(x, t));
  if (h) { t.holder = h.id; return; }
  // Its house stands empty.
  t.state = 'lying'; t.holder = null; t.hidden = null;
  t.place = pick(w.rng, w.places.filter((p) => p.kind === 'field')).id;
}

// ---------- finding ----------

/** Is anybody still telling the story of this thing? */
export const told = (w: WorldState, t: Thing): boolean => t.thread !== null && living(w).some((p) => p.memory.some((m) => m.thread === t.thread));

function seek(w: WorldState, t: Thing): void {
  const o = kindOf(t), place = w.places[t.place!]!;
  const rate = t.state === 'buried' ? 0.02 : t.state === 'sunk' ? (o.floats ? 0.04 : 0.015) : FIND[place.kind];
  const people = living(w).filter((p) => age(w, p) >= 8);
  const p = rate / 4 * Math.min(1, people.length / 40) * (t.state === 'lying' && (o.shines || o.loud) ? 1.4 : 1) * (closed(w, place) ? 0.2 : 1);
  if (!roll(w, p)) return;
  const finder = weighted(w.rng, people, (x) => (age(w, x) > 65 ? 0.4 : age(w, x) < 14 ? 0.7 : 1) * (has(x, 'curious') ? 2 : 1) * (has(x, 'bold') ? 1.4 : 1)
    * (closed(w, place) && has(x, 'pious') ? 0.1 : 1) * (place.kind === 'field' && home(w, x).field === place.id ? 2 : 1));
  if (!finder) return;
  const why = t.state === 'buried' ? 'digging' : t.state === 'sunk' ? (o.floats ? 'tide' : 'net') : age(w, finder) < 14 && roll(w, 0.5) ? 'playing' : pick(w.rng, ERRAND[place.kind]);
  find(w, t, finder, why, place.id, []);
}

/** The moment somebody picks it up, decides what it is, and does something about it. */
function find(w: WorldState, t: Thing, finder: Person, why: string, place: Id | null, causes: Cause[]): void {
  const o = kindOf(t), known = told(w, t), before = t.last;
  const r = known && t.reading !== '' ? readingOf(t.kind, t.reading) : read(w, o, finder);
  const fate = decide(w, t, o, r, finder);
  const ev = emit(w, {
    type: 'find', weight: 4.4, place, who: [[finder, 'finder']],
    causes: [...because(before ?? t.left), ...causes, ...trait(finder, 'curious', 'bold')],
    data: { thing: t.id, why, reading: r.key, again: t.found === null ? 0 : 1, known: known ? 1 : 0, then: fate, age: age(w, finder) },
  });
  if (t.since === null) t.since = w.year;
  t.found = ev.id; t.last = ev.id; t.reading = r.key; t.hidden = null; t.silent = null;
  if (!known) t.thread = null;
  t.use = r.mood === 'use' ? int(w.rng, 0, o.uses.length - 1) : null;
  settle(w, t, fate, finder, place);
}

export function read(w: WorldState, o: ObjectKind, p: Person): Reading {
  const trouble = [w.lastPlague, w.lastStorm, w.lastFamine].some((id) => id !== null && w.year - w.events[id]!.year <= 3);
  return weighted(w.rng, o.readings, (r) => 1 + p.traits.reduce((n, x) => n + (r.fits.includes(x) ? 1.6 : 0) + (LEAN[x]?.[r.mood] ?? 0), 0)
    + (trouble && r.mood === 'dread' ? 1.5 : 0) + (age(w, p) < 14 && r.mood === 'delight' ? 2.5 : 0))!;
}

function decide(w: WorldState, t: Thing, o: ObjectKind, r: Reading, p: Person): string {
  const opts: [string, number][] = [['kept', r.mood === 'dread' ? 0.7 + (has(p, 'curious') || has(p, 'sly') ? 1.5 : 0) : r.mood === 'awe' ? 1.2 + (has(p, 'proud') || has(p, 'greedy') ? 1.5 : 0) : 4]];
  if (r.mood === 'awe') opts.push(['given', 2], ['left', o.heavy ? 1.6 : 0.3]);
  if (r.mood === 'dread') opts.push(['buried', o.heavy ? 0.4 : 1], ['sunk', 0.9], ['left', o.heavy ? 1.6 : 0.7]);
  if (r.mood === 'delight') opts.push(['given', 0.6]);
  // What was already dug up or washed back is not thrown away again at once.
  return weighted(w.rng, opts.filter(([k]) => t.found === null || (k !== 'buried' && k !== 'sunk')), ([, n]) => n)![0];
}

function settle(w: WorldState, t: Thing, fate: string, p: Person, place: Id | null): void {
  drop(w, t);
  if (fate === 'kept') { hand(w, t, home(w, p), p.id); return; }
  if (fate === 'given') { t.state = 'common'; t.place = null; return; }
  if (fate === 'left' && place !== null) { t.state = 'common'; t.place = place; return; }
  if (fate === 'sunk') { t.state = 'sunk'; t.place = pick(w.rng, w.places.filter((x) => x.kind === 'cove' || x.kind === 'reef')).id; return; }
  t.state = 'buried'; t.place = place ?? pick(w.rng, w.places.filter((x) => x.kind !== 'stone')).id;
}

function drop(w: WorldState, t: Thing): void {
  for (const h of homes(w)) if (itemOf(h, t)) h.items = h.items.filter((i) => i.thing !== t.id);
  t.holder = null;
}
/** It goes on top of everything else a house owns, where thieves and lenders see it first. */
function hand(w: WorldState, t: Thing, h: Household, by: Id): void {
  t.state = 'held'; t.holder = h.id; t.place = null;
  h.items.unshift({ id: w.nextItem++, name: readingOf(t.kind, t.reading).name, maker: by, made: w.year, event: t.last!, thing: t.id });
}

// ---------- living with it ----------

function live(w: WorldState, t: Thing, people: Person[]): void {
  const o = kindOf(t);
  if (w.season === 3) {
    const known = told(w, t);
    t.years[readingOf(t.kind, t.reading).mood]++;
    t.silent = known || t.thread === null ? null : t.silent ?? w.year;
    // Kept so long that nobody knows why, until somebody looks at it properly.
    if (t.silent !== null && w.year - t.silent >= 10 && roll(w, 0.05)) {
      const near = t.state === 'held' ? membersOf(w, w.households[t.holder!]!).filter((p) => age(w, p) >= 8) : people;
      if (near.length > 0) { find(w, t, pick(w.rng, near), t.state === 'held' ? 'rafters' : 'visit', t.place, []); return; }
    }
  }
  const h = t.state === 'held' ? w.households[t.holder!]! : null;
  const keeper = h ? person(w, h.head) : w.elder !== null ? person(w, w.elder) : null;
  const year = (p: number): boolean => roll(w, p / 4);
  if (!keeper || !isHere(keeper)) return;
  if (t.hidden !== null) { uncover(w, t, h, keeper, people); return; }
  const r = readingOf(t.kind, t.reading);

  if (cast(w, t, r, keeper, people)) return;
  if (t.works && o.wakes && year(o.wakes)) wake(w, t, o, keeper);
  if (t.works && o.runs && t.since !== null && w.year - t.since > o.runs && year(0.2)) {
    t.works = false;
    happen(w, t, 'thing-end', 3.2, 'stopped', [[keeper, 'keeper']], []);
  }
  if (o.breaks && year(o.breaks * 0.6)) { smash(w, t, keeper, h, people); return; }
  if (o.lasts && t.since !== null && w.year - t.since > o.lasts * 0.6 && year(1.6 / o.lasts)) { end(w, t, 'worn', [[keeper, 'keeper']], []); return; }
  // After a theft or a quarrel people keep their hands off it for a generation.
  const calm = t.fought === null || w.year - t.fought >= 30;
  if (calm && year(0.022)) { quarrel(w, t, keeper, people); return; }
  if (h && calm && year(0.012)) {
    const thief = weighted(w.rng, people, (p) => (p.family === h.family || home(w, p).hunger > 0.1 || has(p, 'honest') ? 0 : (has(p, 'sly') ? 3 : 0) + (has(p, 'greedy') ? 3 : 0) + (has(p, 'curious') ? 1 : 0) + grudgeAgainst(p, keeper.id) * 0.4));
    if (thief) {
      const mine = itemOf(h, t)!;
      h.items = [mine, ...h.items.filter((i) => i !== mine)];
      steal(w, thief, keeper.id, []);
      locate(w, t);
      return;
    }
  }
  if (h && r.mood !== 'use' && r.mood !== 'dread' && year(0.014)) {
    drop(w, t);
    t.state = 'common'; t.place = null;
    const ev = happen(w, t, 'thing-given', 3.4, 'given', [[keeper, 'giver'], ...(w.elder !== null && w.elder !== keeper.id ? [[w.elder, 'elder'] as [Id, string]] : [])], []);
    const heir = grown(w, h).find((p) => p.id !== keeper.id && (has(p, 'greedy') || has(p, 'proud')));
    if (heir) addGrudge(w, heir, keeper, 2, ev);
    return;
  }
  if (r.mood !== 'dread' && t.copies < 2 && year(0.005)) {
    const maker = weighted(w.rng, people, (p) => (has(p, 'curious') ? 3 : 1) * (age(w, p) > 18 ? 1 : 0.2));
    if (maker) { t.copies++; happen(w, t, 'thing-copied', 3.2, 'copied', [[maker, 'maker']], trait(maker, 'curious')); }
  }
  if (h && year(0.006)) {
    const child = membersOf(w, h).find((p) => age(w, p) >= 5 && age(w, p) < 15) ?? membersOf(w, h).find((p) => has(p, 'forgetful'));
    if (child) {
      drop(w, t);
      t.state = 'lying'; t.place = pick(w.rng, w.places.filter((p) => p.kind !== 'stone')).id;
      happen(w, t, 'thing-end', 3, 'lost', [[child, 'loser'], [keeper, 'keeper']], []);
    }
  }
}

function happen(w: WorldState, t: Thing, type: 'thing-woke' | 'thing-quarrel' | 'thing-given' | 'thing-copied' | 'thing-end', weight: number, how: string, who: [Person | Id, string][], causes: Cause[]): TrueEvent {
  const ev = emit(w, { type, weight, who, place: t.place, causes: [...because(t.last ?? t.left), ...causes], data: { thing: t.id, how, reading: t.reading } });
  t.last = ev.id;
  return ev;
}
function end(w: WorldState, t: Thing, how: string, who: [Person | Id, string][], causes: Cause[]): TrueEvent {
  const ev = happen(w, t, 'thing-end', 3.6, how, who, causes);
  drop(w, t);
  t.state = 'gone';
  return ev;
}

/** It rings, opens, lights up. Mostly it frightens whoever is nearest. */
function wake(w: WorldState, t: Thing, o: ObjectKind, keeper: Person): void {
  const near = w.events[t.last ?? t.left]!;
  if (near.type === 'thing-woke' && w.year - near.year < 12) return;
  const by = pick(w.rng, t.state === 'held' ? membersOf(w, w.households[t.holder!]!) : adults(w));
  happen(w, t, 'thing-woke', o.loud ? 3.2 : 2.8, 'woke', [[by, 'witness'], ...(by.id === keeper.id ? [] : [[keeper, 'keeper'] as [Person, string]])], []);
}

/** Broken by a child of the house, or by a visitor, who will hear about it. */
function smash(w: WorldState, t: Thing, keeper: Person, h: Household | null, people: Person[]): void {
  const guests = people.filter((p) => p.household !== keeper.household);
  const inside = h ? membersOf(w, h).filter((p) => age(w, p) >= 4) : [];
  const by = h && (guests.length === 0 || roll(w, 0.55)) ? pick(w.rng, inside.length > 0 ? inside : [keeper])
    : weighted(w.rng, guests, (p) => 1 + (has(p, 'restless') ? 1 : 0) + (has(p, 'curious') ? 1 : 0) + grudgeAgainst(p, keeper.id) * 0.3) ?? keeper;
  const ev = end(w, t, 'broke', [[by, 'culprit'], ...(by.id === keeper.id ? [] : [[keeper, 'keeper'] as [Person, string]])], []);
  if (by.household === keeper.household) return;
  addGrudge(w, keeper, by, 5, ev);
  if (isAdult(w, by)) maybeFeud(w, keeper, by, ev);
}

/** Two houses want one thing. */
function quarrel(w: WorldState, t: Thing, keeper: Person, people: Person[]): void {
  const found = w.events[t.found!]!, finder = person(w, found.who[0]!.person);
  const claim = weighted(w.rng, people, (p) => (p.family === keeper.family ? 0 : (has(p, 'greedy') ? 2 : 0) + (has(p, 'proud') ? 1.5 : 0) + (p.want.kind === 'wealth' ? 1.5 : 0) + (p.family === finder.family ? 3 : 0)
    + (found.place !== null && home(w, p).field === found.place ? 2 : 0) + grudgeAgainst(p, keeper.id) * 0.4 + 0.1));
  if (!claim) return;
  const over = claim.family === finder.family ? 'kin' : found.place !== null && home(w, claim).field === found.place ? 'field' : pick(w.rng, ['promise', 'turn', 'better']);
  const won = roll(w, over === 'kin' ? 0.4 : 0.2);
  const ev = happen(w, t, 'thing-quarrel', 3.7, 'quarrel', [[claim, 'claimant'], [keeper, 'keeper']], [...trait(claim, 'greedy', 'proud'), ...wants(claim, 'wealth')]);
  t.fought = w.year;
  ev.data['over'] = over; ev.data['won'] = won ? 1 : 0;
  addGrudge(w, claim, keeper, won ? 2.5 : 5, ev);
  addGrudge(w, keeper, claim, won ? 6 : 3.5, ev);
  if (won) { drop(w, t); hand(w, t, home(w, claim), claim.id); }
  maybeFeud(w, claim, keeper, ev);
}

/** After a disaster, or a burial, a thing can go into the sea or the ground. */
function cast(w: WorldState, t: Thing, r: Reading, keeper: Person, people: Person[]): boolean {
  if (w.season !== 3) return false;
  const blow = [w.lastPlague, w.lastStorm, w.lastFamine, w.lastBoat].filter((id): id is Id => id !== null && w.year - w.events[id]!.year <= 1 && Number(w.events[id]!.data['deaths'] ?? 0) >= 3)
    .map((id) => w.events[id]!).sort((a, b) => b.weight - a.weight || a.id - b.id)[0];
  if (blow && r.mood === 'dread' && roll(w, 0.3)) {
    const by = weighted(w.rng, people, (p) => (has(p, 'pious') ? 2 : 0) + (has(p, 'fearful') ? 2 : 0) + (has(p, 'stern') ? 1 : 0) + 0.2)!;
    const how = kindOf(t).burns && roll(w, 0.35) ? 'burned' : roll(w, 0.5) ? 'sunk' : 'buried';
    const who: [Person, string][] = [[by, 'caster'], ...(by.id === keeper.id ? [] : [[keeper, 'keeper'] as [Person, string]])];
    const ev = how === 'burned' ? end(w, t, how, who, because(blow.id)) : happen(w, t, 'thing-end', 3.8, how, who, because(blow.id));
    if (how !== 'burned') settle(w, t, how, by, t.place);
    if (by.household !== keeper.household && t.holder === null) addGrudge(w, keeper, by, 3.5, ev);
    return true;
  }
  if (t.state !== 'held') return false;
  // Someone who loved it takes it with them.
  const dead = w.events.slice(-60).reverse().find((e) => e.year === w.year && e.type === 'death' && person(w, e.who[0]!.person).household === t.holder && e.who[0]!.person !== keeper.id && w.year - person(w, e.who[0]!.person).born > 40);
  if (!dead || !roll(w, r.mood === 'use' ? 0.02 : 0.06)) return false;
  const who = person(w, dead.who[0]!.person);
  happen(w, t, 'thing-end', 3.4, 'grave', [[who, 'dead'], [keeper, 'keeper']], because(dead.id));
  settle(w, t, 'buried', who, null);
  return true;
}

/** A stolen thing has to be hidden, and sooner or later a visitor looks up. */
function uncover(w: WorldState, t: Thing, h: Household | null, keeper: Person, people: Person[]): void {
  if (!h || !roll(w, 0.06 / 4)) return;
  const theft = w.events[t.hidden!]!, victim = person(w, theft.who.find((x) => x.role === 'victim')!.person);
  const guest = weighted(w.rng, people, (p) => (p.household === h.id ? 0 : p.family === victim.family ? 3 : 1));
  if (!guest) return;
  const ev = emit(w, {
    type: 'find', weight: 4.2, who: [[guest, 'finder'], [keeper, 'keeper']], causes: [...because(theft.id), ...trait(guest, 'curious')],
    data: { thing: t.id, why: 'visiting', reading: t.reading, again: 1, known: told(w, t) ? 1 : 0, then: 'returned', age: age(w, guest) },
  });
  t.last = ev.id; t.hidden = null;
  if (!ev.data['known']) { t.thread = null; t.found = ev.id; }
  const heir = isHere(victim) ? victim : nearKin(w, victim).find((k) => isAdult(w, k)) ?? people.find((p) => p.family === victim.family) ?? null;
  if (heir && heir.household !== h.id) {
    drop(w, t);
    hand(w, t, home(w, heir), heir.id);
    addGrudge(w, heir, keeper, 5, ev);
    maybeFeud(w, heir, keeper, ev);
  } else ev.data['then'] = 'kept';
}

/** Those who live with it are reminded of its story, and call it what they believe it is. */
export function keepStory(w: WorldState, tell: (p: Person, thread: Id) => void): void {
  for (const t of w.things) {
    if (t.thread === null || t.hidden !== null || (t.state !== 'held' && t.state !== 'common')) continue;
    const h = t.state === 'held' ? w.households[t.holder!] : undefined;
    if (t.state === 'held' && !h) continue;
    const fade = 1 / (1 + (w.year - (t.since ?? w.year)) / 100);
    const near = h ? membersOf(w, h).filter((p) => isAdult(w, p)) : adults(w);
    for (const p of near) if (roll(w, (h ? 0.3 : 0.07) * fade)) tell(p, t.thread);
    // The keeper's view becomes the working one.
    const head = h ? person(w, h.head) : w.elder !== null ? person(w, w.elder) : null;
    const m = head?.memory.find((x) => x.thread === t.thread);
    const key = m ? w.versions[m.version]!.claim.lore?.reading : undefined;
    if (key !== undefined && key !== t.reading) {
      t.reading = key;
      const o = objectKind(t.kind)!;
      t.use = readingOf(t.kind, key).mood === 'use' ? t.use ?? w.year % o.uses.length : null;
      const item = h?.items.find((i) => i.thing === t.id);
      if (item) item.name = readingOf(t.kind, key).name;
    }
  }
}
