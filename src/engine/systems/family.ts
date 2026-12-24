/** Courtship, marriage, births, affairs and changing wants. */
import {
  ADULT, addGrudge, adults, age, because, clamp, condition, customOf, emit, feudBetween, giveSecret, has, home, isAdult, isHere,
  knows, living, membersOf, person, rnd, roll, stores, trait,
} from '../core.ts';
import { chooseWant, comeOfAge, freePlots, kill, makePerson, move, newFamily, newHousehold, suits, tooClose } from '../people.ts';
import { shuffle, weighted } from '../rng.ts';
import { seen } from './conflict.ts';
import type { Cause, Household, Id, Person, WorldState } from '../types.ts';

/** A taboo against marrying into someone's family. */
const shunned = (w: WorldState, a: Person, b: Person) =>
  customOf(w, 'shun-family', (c) => {
    const f = c.moral.figure?.family;
    return f !== undefined && (f === a.family) !== (f === b.family);
  });

export function courtship(w: WorldState): void {
  // With few people to choose from, a wide age gap matters less.
  const gap = w.alive.length < 40 ? 24 : 16;
  for (const p of shuffle(w.rng, adults(w))) {
    const a = age(w, p);
    if (p.spouse !== null || !isHere(p) || a > 55) continue;
    if (!roll(w, a < 18 ? 0.12 : a < 40 ? 0.42 : 0.12)) continue;
    const match = weighted(w.rng, adults(w), (o) => {
      if (o.spouse !== null || !suits(p, o) || Math.abs(age(w, o) - a) > gap || tooClose(w, p, o)) return 0;
      if (p.grudges.some((g) => g.against === o.id && g.weight > 3)) return 0;
      const love = (p.want.kind === 'love' && p.want.person === o.id ? 12 : 0) + (o.want.kind === 'love' && o.want.person === p.id ? 6 : 0)
        + (p.secret.kind === 'love' && p.secret.person === o.id ? 6 : 0);
      let q = 1 + love;
      const feud = feudBetween(w, p.family, o.family);
      if (feud) q *= love > 0 ? 0.5 : 0.04;
      if (shunned(w, p, o)) q *= love > 0 ? 0.25 : 0.02;
      return q / (1 + Math.abs(o.born - p.born) * 0.12);
    });
    if (match) marry(w, p, match);
  }
}

function marry(w: WorldState, a: Person, b: Person): void {
  const feud = feudBetween(w, a.family, b.family);
  const ban = shunned(w, a, b);
  const lover = (x: Person, y: Person): boolean => (x.want.kind === 'love' && x.want.person === y.id) || (x.secret.kind === 'love' && x.secret.person === y.id);
  const love: Cause[] = lover(a, b) || lover(b, a) ? [condition('desire', lover(a, b) ? a : b)] : [];
  const defiant = feud !== null || ban !== null;
  const ev = emit(w, {
    type: defiant ? 'elopement' : 'marriage', weight: defiant ? 3.4 : 0.8, who: [[a, 'spouse'], [b, 'spouse']],
    causes: [...love, ...(feud ? because(feud.event) : []), ...(ban ? [{ kind: 'custom', custom: ban.id } as Cause] : [])],
  });
  a.spouse = b.id; b.spouse = a.id;
  for (const [x, y] of [[a, b], [b, a]] as const) {
    if (x.secret.kind === 'love') x.secret = roll(w, 0.5) && x.secret.person !== y.id ? x.secret : { kind: 'doubt' };
    if (x.want.kind === 'love') x.want = { kind: 'children', since: w.year };
  }
  setHouse(w, a, b);
  // Those who wanted one of them take it badly.
  for (const o of adults(w)) {
    if (o.id === a.id || o.id === b.id || o.want.kind !== 'love') continue;
    const lost = o.want.person === a.id ? a : o.want.person === b.id ? b : null;
    if (!lost) continue;
    const rival = lost === a ? b : a;
    if (roll(w, has(o, 'proud') || has(o, 'wrathful') ? 0.6 : 0.22)) {
      const j = emit(w, {
        type: 'jilted', weight: 2, who: [[o, 'jilted'], [lost, 'loved'], [rival, 'rival']],
        causes: [...because(ev.id), ...trait(o, 'proud', 'wrathful')],
      });
      addGrudge(w, o, rival, 3.5, j);
    }
    chooseWant(w, o);
  }
  if (defiant) {
    for (const [x, y] of [[a, b], [b, a]] as const) {
      const elder = [x.mother, x.reputedFather].map((i) => (i === null ? null : person(w, i))).find((p) => p && isHere(p));
      if (elder) addGrudge(w, elder, y, 3, ev);
    }
  }
}

function setHouse(w: WorldState, a: Person, b: Person): void {
  const ha = home(w, a), hb = home(w, b);
  const headA = ha.head === a.id, headB = hb.head === b.id;
  const bring = (p: Person, to: typeof ha): void => {
    const kids = membersOf(w, home(w, p)).filter((c) => !isAdult(w, c) && p.children.includes(c.id));
    move(w, p, to);
    for (const c of kids) move(w, c, to);
  };
  if (ha.id === hb.id) return;
  if (headA && headB) { if (ha.plots >= hb.plots) bring(b, ha); else bring(a, hb); return; }
  if (headA) return bring(b, ha);
  if (headB) return bring(a, hb);
  const best = ha.plots / ha.members.length >= hb.plots / hb.members.length ? ha : hb;
  const free = w.places.filter((p) => p.kind === 'field').map((p) => ({ id: p.id, n: freePlots(w, p.id) })).sort((x, y) => y.n - x.n || x.id - y.id)[0]!;
  if (best.members.length < 6 && free.n < 3) { if (best === ha) bring(b, ha); else bring(a, hb); return; }
  // Start a new house with free land, or with a share of the richer parents' land.
  const own = best === ha ? a : b, other = best === ha ? b : a;
  let plots = Math.min(3, free.n), field = free.id;
  if (plots < 2 && best.plots >= 4) { plots = Math.floor(best.plots / 3); best.plots -= plots; field = best.field; }
  const namer = keepsName(w, a, b);
  const h = newHousehold(w, namer.family, own, plots, field);
  h.food = best.food * 0.15; best.food *= 0.85;
  bring(own, h); bring(other, h);
  branchOut(w, namer, h);
}

const kinOf = (w: WorldState, family: Id): number => living(w).filter((x) => x.family === family).length;

/** A couple setting up on their own tend to pass on the rarer of their two names. */
function keepsName(w: WorldState, a: Person, b: Person): Person {
  if (a.family === b.family) return a;
  const ka = kinOf(w, a.family), kb = kinOf(w, b.family);
  return roll(w, kb / (ka + kb)) ? a : b;
}

/** When one family fills the village, ambitious young couples take a new name. */
function branchOut(w: WorldState, p: Person, h: Household): void {
  const kin = kinOf(w, p.family);
  const share = kin / w.alive.length;
  if (kin < 9 || h.family !== p.family || p.children.length > 0) return;
  const drive = (has(p, 'proud') || has(p, 'restless') || has(p, 'bold') ? 0.3 : 0.06) + (p.want.kind === 'lead' || p.want.kind === 'remembered' ? 0.15 : 0);
  if (!roll(w, drive * share * (share > 0.3 ? 2.5 : 1))) return;
  const from = w.families[p.family]!.name;
  h.family = newFamily(w, p, p.family);
  p.family = h.family;
  emit(w, {
    type: 'house-split', weight: 2.4, who: [[p, 'founder']], effects: [{ kind: 'family', family: h.family }],
    causes: [condition('crowding'), ...trait(p, 'proud', 'restless', 'bold')], data: { from, name: w.families[h.family]!.name, calm: 1 },
  });
}

/** In a tiny village with no free man left to marry, some women have children outside marriage, and nobody hides it. */
function openFather(w: WorldState, m: Person): Person | null {
  const men = adults(w).filter((o) => o.sex === 'm' && isHere(o) && age(w, o) >= 20 && age(w, o) <= 58 && !tooClose(w, m, o));
  if (men.some((o) => o.spouse === null && suits(m, o))) return null;
  return weighted(w.rng, men, (o) => (m.grudges.some((g) => g.against === o.id && g.weight > 3) ? 0.1 : 1) / (1 + Math.abs(o.born - m.born) * 0.12));
}

export function births(w: WorldState): void {
  for (const m of shuffle(w.rng, adults(w))) {
    if (m.sex !== 'f' || !isHere(m)) continue;
    const a = age(w, m);
    if (a > 43) continue;
    const spouse = m.spouse !== null ? person(w, m.spouse) : null;
    const lover = m.secret.kind === 'affair' && m.secret.person !== undefined ? person(w, m.secret.person) : null;
    const h = home(w, m);
    const fertile = (a < 18 ? 0.5 : a < 26 ? 1 : a < 33 ? 0.92 : a < 39 ? 0.6 : 0.22);
    const small = m.children.filter((c) => isHere(person(w, c))).length;
    const fed = clamp(1 - h.hunger * 2.2, 0.05, 1) * clamp(0.1 + stores(w, h) * 0.32, 0.1, 1.25);
    const base = 0.33 * fertile * fed * (small >= 6 ? 0.35 : small >= 4 ? 0.7 : 1) * (m.want.kind === 'children' ? 1.15 : 1);
    let father: Person | null = null;
    if (lover && isHere(lover) && lover.sex === 'm' && roll(w, base * 0.35)) father = lover;
    else if (spouse && spouse.sex === 'm' && roll(w, base)) father = spouse;
    else if (!spouse && !lover && a >= 20 && w.alive.length < 40 && roll(w, base * 0.45)) father = openFather(w, m);
    if (!father || !isHere(father)) continue;
    const reputed = spouse && spouse.sex === 'm' ? spouse : null;
    const child = makePerson(w, { born: w.year, mother: m.id, father: father.id, reputedFather: reputed ? reputed.id : father.id, family: h.family, household: h.id, origin: 'born' });
    const ev = emit(w, {
      type: 'birth', weight: 0.1, who: [[child, 'child'], [m, 'mother'], [reputed ?? father, 'father']],
      effects: [{ kind: 'born', person: child.id }], causes: [],
    });
    // The father's wife, if he has one, is not pleased.
    if (!spouse && father.spouse !== null && father.spouse !== m.id) {
      ev.weight = 2; ev.data['unwed'] = 1; ev.causes.push(condition('few-hands'));
      const wife = person(w, father.spouse);
      if (isHere(wife) && roll(w, 0.5)) addGrudge(w, wife, m, 2.5, ev);
    }
    if (reputed && father.id !== reputed.id) {
      ev.weight = 1.5;
      ev.data['hidden'] = 1;
      ev.causes.push(...because(m.secret.event));
      if (m.secret.event !== undefined) w.events[m.secret.event]!.consequences.push({ kind: 'event', event: ev.id });
      giveSecret(m, { kind: 'child', person: child.id, event: ev.id });
    }
    if (roll(w, 0.009 * (knows(w, 'midwife') ? 0.5 : 1))) kill(w, m, 'childbirth', because(ev.id));
  }
}

export function affairs(w: WorldState): void {
  for (const p of shuffle(w.rng, adults(w))) {
    if (p.spouse === null || !isHere(p) || has(p, 'loyal') || age(w, p) > 48) continue;
    const pull = 0.0012 * (has(p, 'restless') ? 3 : 1) * (has(p, 'bold') ? 1.5 : 1) * (p.secret.kind === 'love' ? 4 : 1);
    if (!roll(w, pull)) continue;
    const o = weighted(w.rng, adults(w), (x) => (!suits(p, x) || x.id === p.spouse || tooClose(w, p, x) || Math.abs(x.born - p.born) > 14 ? 0
      : (p.secret.person === x.id ? 10 : 1) * (has(x, 'loyal') ? 0.2 : 1)));
    if (!o) continue;
    const ev = emit(w, { type: 'affair', weight: 2, who: [[p, 'lover'], [o, 'lover']], causes: [condition('desire', p), ...trait(p, 'restless', 'bold')] });
    giveSecret(p, { kind: 'affair', person: o.id, event: ev.id });
    giveSecret(o, { kind: 'affair', person: p.id, event: ev.id });
    seen(w, p, ev, 0.22);
  }
}

/** Children come of age; stale wants give way to new ones. */
export function growUp(w: WorldState): void {
  for (const p of living(w)) {
    if (age(w, p) === ADULT) comeOfAge(w, p);
    else if (isAdult(w, p) && w.year - p.want.since > 12 && rnd(w) < 0.12) chooseWant(w, p);
    if (p.want.kind === 'love' && p.want.person !== undefined && !isHere(person(w, p.want.person))) chooseWant(w, p);
    if (p.want.kind === 'revenge' && p.want.person !== undefined && !p.grudges.some((g) => g.against === p.want.person)) chooseWant(w, p);
    p.standing = Math.max(0, p.standing * 0.97 + (isAdult(w, p) ? 0.05 : 0));
    const slow = has(p, 'wrathful') ? 0.98 : has(p, 'patient') ? 0.88 : 0.94;
    for (const g of p.grudges) g.weight *= slow;
    p.grudges = p.grudges.filter((g) => g.weight > 0.8 && isHere(person(w, g.against)));
  }
}
