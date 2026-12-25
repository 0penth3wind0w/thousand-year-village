/** Making people, households and families, and everything that follows a death. */
import { CRAFTS } from './crafts.ts';
import {
  ADULT, addGrudge, adults, age, because, clamp, condition, customOf, emit, grown, has, home, homes, isAdult,
  isHere, living, membersOf, nearKin, openItems, person, placesOf, rnd, roll, trait, wants,
} from './core.ts';
import { claimName, newName } from './names.ts';
import { pick, weighted } from './rng.ts';
import { revealSecret } from './systems/secrets.ts';
import {
  TRAITS, type Cause, type Household, type Id, type Person, type Trait, type TrueEvent, type WantKind, type WorldState,
} from './types.ts';

const OPPOSITES: [Trait, Trait][] = [
  ['bold', 'fearful'], ['greedy', 'generous'], ['proud', 'humble'], ['wrathful', 'patient'], ['honest', 'sly'], ['loyal', 'restless'],
];
const clash = (a: Trait, b: Trait): boolean =>
  a === b || OPPOSITES.some(([x, y]) => (x === a && y === b) || (x === b && y === a));

function makeTraits(w: WorldState, parents: Person[]): [Trait, Trait, Trait] {
  const out: Trait[] = [];
  while (out.length < 3) {
    const t = parents.length > 0 && roll(w, 0.45) ? pick(w.rng, pick(w.rng, parents).traits) : pick(w.rng, TRAITS);
    if (!out.some((o) => clash(o, t))) out.push(t);
  }
  return out as [Trait, Trait, Trait];
}

/** A want that suits the person's traits and situation. */
export function chooseWant(w: WorldState, p: Person): void {
  const h = w.households[p.household];
  const grudge = p.grudges.find((g) => g.weight >= 5);
  const kinds: WantKind[] = ['land', 'wealth', 'love', 'revenge', 'lead', 'children', 'knowledge', 'leave', 'remembered', 'peace'];
  const kind = weighted(w.rng, kinds, (k) => {
    switch (k) {
      case 'land': return h && h.plots < h.members.length * 0.6 ? 2.5 : 0.6;
      case 'wealth': return has(p, 'greedy') ? 2.5 : 0.7;
      case 'love': return p.spouse === null && age(w, p) < 40 ? 2 : 0;
      case 'revenge': return grudge ? (has(p, 'wrathful') ? 5 : has(p, 'patient') ? 0.5 : 2) : 0;
      case 'lead': return (has(p, 'proud') || has(p, 'bold') ? 1.6 : 0.4);
      case 'children': return age(w, p) < 40 ? 1.2 : 0;
      case 'knowledge': return has(p, 'curious') ? 3 : 0.4;
      case 'leave': return has(p, 'restless') ? 1.6 : 0.1;
      case 'remembered': return has(p, 'boastful') || has(p, 'proud') ? 1.3 : 0.3;
      case 'peace': return w.feuds.length > 0 || has(p, 'patient') ? 1 : 0.2;
    }
  }) ?? 'land';
  p.want = { kind, since: w.year };
  if (kind === 'revenge') p.want.person = grudge!.against;
  if (kind === 'love') {
    const other = sweetheart(w, p);
    if (other) p.want.person = other.id; else p.want = { kind: 'children', since: w.year };
  }
}

export const suits = (a: Person, b: Person): boolean =>
  a.id !== b.id && a.likesSame === b.likesSame && (a.sex === b.sex) === a.likesSame;

export function sweetheart(w: WorldState, p: Person): Person | null {
  const near = adults(w).filter((o) => suits(p, o) && o.spouse === null && Math.abs(age(w, o) - age(w, p)) < 14);
  return weighted(w.rng, near, (o) => (tooClose(w, p, o) ? 0 : 1 / (3 + Math.abs(o.born - p.born))));
}

/** Siblings, half-siblings, parents, aunts and uncles are forbidden. Cousins are allowed. */
export function tooClose(w: WorldState, a: Person, b: Person): boolean {
  const up = (p: Person): Id[] => {
    const out: Id[] = [];
    for (const x of [p.mother, p.father, p.reputedFather]) if (x !== null && !out.includes(x)) out.push(x);
    return out;
  };
  const pa = up(a), pb = up(b);
  if (pa.includes(b.id) || pb.includes(a.id) || pa.some((x) => pb.includes(x))) return true;
  const ga = pa.flatMap((x) => up(person(w, x))), gb = pb.flatMap((x) => up(person(w, x)));
  return ga.includes(b.id) || gb.includes(a.id) || ga.some((x) => pb.includes(x)) || gb.some((x) => pa.includes(x));
}

export interface NewPerson {
  sex?: 'f' | 'm'; born: number; mother?: Id | null; father?: Id | null; reputedFather?: Id | null;
  family: Id; household: Id; origin: Person['origin'];
}
export function makePerson(w: WorldState, n: NewPerson): Person {
  const sex = n.sex ?? (roll(w, 0.5) ? 'f' : 'm');
  const mother = n.mother ?? null, father = n.father ?? null;
  const parents = [mother, father].filter((x): x is Id => x !== null).map((x) => person(w, x));
  // Some children are named after a dead forebear, which later helps names get confused.
  let named: { name: string; ord: number } | null = null;
  if (n.origin === 'born' && roll(w, 0.18)) {
    const dead = parents.flatMap((p) => [p.mother, p.father]).filter((x): x is Id => x !== null)
      .map((x) => person(w, x)).filter((g) => g.died !== null && g.sex === sex && !customOf(w, 'unname', (c) => c.moral.figure?.person === g.id) && w.people.every((q) => q.name !== g.name || !isHere(q)));
    if (dead.length > 0) named = claimName(w, pick(w.rng, dead).name);
  }
  named ??= newName(w, sex, living(w).map((p) => p.name));
  const p: Person = {
    id: w.people.length, name: named.name, ord: named.ord, sex, born: n.born, died: null, left: null, origin: n.origin,
    mother, father, reputedFather: n.reputedFather === undefined ? father : n.reputedFather,
    children: [], family: n.family, household: n.household, spouse: null, likesSame: roll(w, 0.04),
    traits: makeTraits(w, parents), want: { kind: 'children', since: w.year },
    secret: { kind: 'fear', place: pick(w.rng, w.places).id },
    grudges: [], debts: [], standing: 1, immune: [], memory: [],
  };
  w.people.push(p);
  w.alive.push(p.id);
  for (const par of new Set([mother, father, p.reputedFather])) if (par !== null) person(w, par).children.push(p.id);
  w.households[n.household]?.members.push(p.id);
  if (w.year - n.born >= ADULT) comeOfAge(w, p);
  return p;
}

/** At adulthood a person settles on a want and a grown-up secret. */
export function comeOfAge(w: WorldState, p: Person): void {
  chooseWant(w, p);
  if (p.secret.kind !== 'fear') return;
  const r = rnd(w);
  if (r < 0.3) {
    const s = sweetheart(w, p);
    if (s) p.secret = { kind: 'love', person: s.id };
  } else if (r < 0.45) p.secret = { kind: 'doubt' };
}

// ---------- households ----------

export function newHousehold(w: WorldState, family: Id, head: Person, plots: number, field?: Id): Household {
  const id = w.nextHousehold++;
  const h: Household = {
    id, family, head: head.id, members: [], food: 0, plots,
    field: field ?? pick(w.rng, placesOf(w, 'field')).id, items: [], hunger: 0,
  };
  w.households[id] = h;
  return h;
}

export function move(w: WorldState, p: Person, to: Household): void {
  const from = w.households[p.household];
  if (from && from.id === to.id) return;
  if (from) from.members = from.members.filter((m) => m !== p.id);
  p.household = to.id;
  to.members.push(p.id);
  if (from && from.head === p.id) settleHousehold(w, from, p, null);
}

export function freePlots(w: WorldState, field: Id): number {
  let used = 0;
  for (const h of homes(w)) if (h.field === field) used += h.plots;
  return Math.max(0, w.places[field]!.size - used);
}

const heirOf = (w: WorldState, h: Household, old: Person): Person | null => {
  const here = grown(w, h);
  const byAge = (a: Person, b: Person): number => a.born - b.born || a.id - b.id;
  return here.find((p) => p.id === old.spouse) ?? here.filter((p) => old.children.includes(p.id)).sort(byAge)[0]
    ?? here.sort(byAge)[0] ?? null;
};

/** Give a household a new head, or close it and pass on what it owned. */
export function settleHousehold(w: WorldState, h: Household, old: Person, ev: TrueEvent | null): void {
  const heir = heirOf(w, h, old);
  if (heir) {
    h.head = heir.id;
    if (ev && (h.plots > 0 || h.items.length > 0)) quarrelOverInheritance(w, h, old, heir, ev);
    return;
  }
  const orphans = membersOf(w, h);
  const kin = nearKin(w, old).filter((k) => k.household !== h.id && isAdult(w, k));
  const taker = kin[0] ?? (orphans[0] && nearKin(w, orphans[0]).find((k) => k.household !== h.id && isAdult(w, k)))
    ?? null;
  const others = homes(w).filter((o) => o.id !== h.id && grown(w, o).length > 0);
  const target = taker ? home(w, taker) : orphans.length > 0
    ? weighted(w.rng, others, (o) => (has(person(w, o.head), 'generous') ? 4 : 1) / (1 + o.hunger * 4)) : null;
  if (!target && orphans.length > 0) {
    // Only children are left in the village. The eldest carries on alone.
    h.head = orphans.slice().sort((a, b) => a.born - b.born || a.id - b.id)[0]!.id;
    return;
  }
  delete w.households[h.id];
  if (!target) return;
  if (orphans.length > 0) {
    for (const o of orphans) { o.household = target.id; target.members.push(o.id); }
    emit(w, {
      type: 'adoption', weight: 1 + Math.min(2, orphans.length * 0.4), causes: ev ? because(ev.id) : [condition('kinship')],
      who: [[target.head, 'guardian'], ...orphans.map((o): [Person, string] => [o, 'orphan'])],
    });
  }
  if (taker) {
    target.food += h.food;
    const room = Math.min(h.plots, 14 - target.plots);
    if (room > 0) target.plots += room;
    target.items.push(...h.items);
    if (ev) {
      emit(w, {
        type: 'inheritance', weight: 0.8, causes: [...because(ev.id), condition('kinship')],
        who: [[old, 'dead'], [target.head, 'heir']],
        effects: [{ kind: 'land', household: target.id, plots: Math.max(0, room) }],
      });
    }
  }
}

function quarrelOverInheritance(w: WorldState, h: Household, old: Person, heir: Person, ev: TrueEvent): void {
  const rivals = old.children.map((c) => person(w, c)).filter((c) => isHere(c) && isAdult(w, c) && c.id !== heir.id);
  const effects = openItems(w, h).slice(0, 1).map((i) => ({ kind: 'item' as const, household: h.id, item: i.id }));
  const inh = emit(w, {
    type: 'inheritance', weight: 0.6, causes: because(ev.id), who: [[old, 'dead'], [heir, 'heir']], effects,
    data: { plots: Math.round(h.plots), ...(openItems(w, h)[0] ? { item: openItems(w, h)[0]!.name } : {}) },
  });
  const angry = weighted(w.rng, rivals, (c) => (has(c, 'greedy') ? 2 : 0) + (has(c, 'proud') ? 1.5 : 0) + (has(c, 'wrathful') ? 1 : 0)
    + (c.want.kind === 'land' ? 2 : 0) + (home(w, c).hunger > 0.2 ? 1 : 0));
  if (!angry || !roll(w, 0.16)) return;
  const q = emit(w, {
    type: 'inheritance-quarrel', weight: 3, who: [[angry, 'claimant'], [heir, 'heir'], [old, 'dead']],
    causes: [...because(inh.id), ...trait(angry, 'greedy', 'proud', 'wrathful'), ...wants(angry, 'land')],
    data: { plots: Math.round(h.plots), ...(openItems(w, h)[0] ? { item: openItems(w, h)[0]!.name } : {}) },
  });
  addGrudge(w, angry, heir, 4.5, q);
  addGrudge(w, heir, angry, 2.5, q);
  if (angry.household === h.id && h.plots >= 4) splitHouse(w, h, angry, q);
}

/** An angry heir leaves with part of the land. In a large family this starts a new one. */
function splitHouse(w: WorldState, h: Household, leaver: Person, cause: TrueEvent): void {
  const share = Math.floor(h.plots / 3);
  h.plots -= share;
  let family = h.family;
  const kin = living(w).filter((p) => p.family === leaver.family);
  const branches = kin.length >= 16 || (w.families.filter((f) => f.ended === null).length <= 4 && kin.length >= 9);
  if (branches) family = newFamily(w, leaver, leaver.family);
  const nh = newHousehold(w, family, leaver, share, h.field);
  nh.food = h.food * 0.3; h.food *= 0.7;
  const group = [leaver, ...membersOf(w, h).filter((p) => p.id === leaver.spouse
    || (leaver.children.includes(p.id) && !isAdult(w, p)))];
  for (const p of group) {
    if (branches && p.id !== leaver.spouse) p.family = family;
    move(w, p, nh);
  }
  if (branches) {
    emit(w, {
      type: 'house-split', weight: 4.5, causes: because(cause.id), who: [[leaver, 'founder']],
      effects: [{ kind: 'family', family }], data: { from: w.families[h.family]!.name, name: w.families[family]!.name },
    });
  }
}

export function newFamily(w: WorldState, founder: Person | null, parent: Id | null): Id {
  const id = w.families.length;
  w.families.push({ id, name: newName(w, 'family', w.families.filter((f) => f.ended === null).map((f) => f.name)).name, founder: founder ? founder.id : -1, parent, founded: w.year, ended: null, lore: [] });
  return id;
}

// ---------- death and leaving ----------

/** Shared by death and departure: the person is no longer part of village life. */
function remove(w: WorldState, p: Person, ev: TrueEvent): void {
  w.alive = w.alive.filter((id) => id !== p.id);
  const h = home(w, p);
  h.members = h.members.filter((m) => m !== p.id);
  if (p.spouse !== null) person(w, p.spouse).spouse = null;
  // Debts and grudges pass to the closest grown child, or a spouse.
  const heir = nearKin(w, p).filter((k) => isAdult(w, k))
    .sort((a, b) => Number(p.children.includes(b.id)) - Number(p.children.includes(a.id)) || a.born - b.born || a.id - b.id)[0];
  if (heir) {
    for (const g of p.grudges) if (g.weight >= 3 && g.against !== heir.id) inheritGrudge(w, heir, g.against, g.weight * 0.6, g.event, p.id);
    for (const d of p.debts) if (d.to !== heir.id) heir.debts.push({ ...d, inheritedFrom: p.id });
  }
  for (const o of living(w)) {
    o.debts = o.debts.filter((d) => d.to !== p.id || (heir !== undefined && heir.id !== o.id));
    for (const d of o.debts) if (d.to === p.id) d.to = heir!.id;
    const g = o.grudges.find((x) => x.against === p.id);
    if (g) {
      o.grudges = o.grudges.filter((x) => x !== g);
      if (heir && g.weight >= 4 && heir.id !== o.id && heir.family !== o.family) inheritGrudge(w, o, heir.id, g.weight * 0.5, g.event);
    }
  }
  if (h.head === p.id) settleHousehold(w, h, p, ev);
  else if (grown(w, h).length === 0) settleHousehold(w, h, p, ev);
  if (w.elder === p.id) w.elder = null;
  for (const def of CRAFTS) {
    const c = w.crafts[def.id];
    if (!c || !c.knowers.includes(p.id)) continue;
    c.knowers = c.knowers.filter((k) => k !== p.id);
    if (c.knowers.length === 0) {
      delete w.crafts[def.id];
      const lost = emit(w, {
        type: 'lost-craft', weight: 2.4 + Math.min(2.2, (w.year - w.events[c.event]!.year) / 35), who: [[p, 'last-knower']], causes: [...because(ev.id), ...because(c.event)],
        effects: [{ kind: 'skill', tech: def.id, gained: false }], data: { craft: def.id },
      });
      w.lostCrafts[def.id] = lost.id;
    }
  }
  const fam = w.families[p.family]!;
  if (fam.ended === null && !w.alive.some((id) => person(w, id).family === p.family)) {
    fam.ended = w.year;
    emit(w, { type: 'family-end', weight: 3.5, who: [[p, 'last']], causes: because(ev.id), data: { name: fam.name, years: w.year - fam.founded } });
  }
  p.grudges = []; p.debts = [];
}

function inheritGrudge(w: WorldState, heir: Person, against: Id, weight: number, ev: Id, from?: Id): void {
  if (!isHere(person(w, against)) || against === heir.id) return;
  const old = heir.grudges.find((g) => g.against === against);
  if (old) { old.weight = Math.max(old.weight, weight); return; }
  if (heir.grudges.length >= 5) return;
  heir.grudges.push(from === undefined ? { against, weight, event: ev, year: w.year } : { against, weight, event: ev, year: w.year, inheritedFrom: from });
}

export type DeathHow = 'age' | 'illness' | 'hunger' | 'childbirth' | 'drowned' | 'killed' | 'storm' | 'plague' | 'fire' | 'accident' | 'infant' | 'executed';
export function kill(w: WorldState, p: Person, how: DeathHow, causes: Cause[]): TrueEvent | null {
  if (!isHere(p)) return null;
  const known = w.elder === p.id ? 2 : clamp(p.standing / 4, 0, 1.5);
  const cause = causes.find((c) => c.kind === 'event');
  const ev = emit(w, {
    type: 'death', weight: how === 'infant' ? 0.1 : 0.4 + known, who: [[p, 'dead']], causes,
    effects: [{ kind: 'death', person: p.id }], data: { how, age: age(w, p) },
  });
  if (cause && cause.kind === 'event') w.events[cause.event]!.consequences.push({ kind: 'death', person: p.id });
  if ((how === 'age' || how === 'illness' || how === 'plague') && isAdult(w, p) && roll(w, has(p, 'honest') || has(p, 'pious') ? 0.3 : 0.12)) {
    revealSecret(w, p, 'deathbed', ev);
  }
  p.died = w.year;
  remove(w, p, ev);
  return ev;
}

export function leave(w: WorldState, p: Person, ev: TrueEvent): void {
  if (!isHere(p)) return;
  p.left = w.year;
  ev.consequences.push({ kind: 'left', person: p.id });
  remove(w, p, ev);
}

