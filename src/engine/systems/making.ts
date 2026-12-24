/** Crafts found, taught and lost; heirlooms; standing stones; people who come and go. */
import { CRAFTS, type Need } from '../crafts.ts';
import {
  ADULT, addGrudge, adults, age, because, condition, customOf, emit, has, home, homes, isHere, living, person, placesOf, rnd, roll, somewhere, stores, trait, wants,
} from '../core.ts';
import { itemName } from '../names.ts';
import { chooseWant, freePlots, leave, makePerson, newFamily, newHousehold } from '../people.ts';
import { int, pick, weighted } from '../rng.ts';
import type { Cause, Id, Person, WorldState } from '../types.ts';

const within = (w: WorldState, id: Id | null, years: number): boolean => id !== null && w.year - w.events[id]!.year <= years;

/** Trouble makes people look for answers, so crafts tend to follow the need for them. */
export function discover(w: WorldState): void {
  const spur: Partial<Record<Need, Id>> = {};
  if (within(w, w.lastFamine, 12)) spur.hunger = w.lastFamine!;
  if (within(w, w.lastBoat, 12)) spur.sea = w.lastBoat!;
  if (within(w, w.lastPlague, 12)) spur.sickness = w.lastPlague!;
  if (within(w, w.lastFailure, 8)) spur.field = w.lastFailure!;
  if (!roll(w, 0.02 + Object.keys(spur).length * 0.006)) return;
  const def = weighted(w.rng, CRAFTS.filter((c) => !w.crafts[c.id] && (w.lostCrafts[c.id] === undefined || w.year - w.events[w.lostCrafts[c.id]!]!.year >= 20)), (c) => (spur[c.need] !== undefined ? 5 : 0.6) * (w.lostCrafts[c.id] !== undefined ? 0.6 : 1));
  if (!def) return;
  const p = weighted(w.rng, adults(w), (x) => (has(x, 'curious') ? 5 : 0.5) * (age(w, x) < 45 ? 1 : 0.35) * (x.want.kind === 'knowledge' ? 3 : 1));
  if (!p) return;
  const lost = w.lostCrafts[def.id];
  const reasons: Cause[] = [...because(spur[def.need]), ...because(lost), ...trait(p, 'curious'), ...wants(p, 'knowledge')];
  const ev = emit(w, {
    type: 'discovery', weight: lost !== undefined ? 3.6 : 4.5, who: [[p, 'finder']], causes: reasons.length > 0 ? reasons : [condition('accident', p)],
    effects: [{ kind: 'skill', tech: def.id, gained: true }], data: { craft: def.id, again: lost !== undefined ? 1 : 0 },
  });
  delete w.lostCrafts[def.id];
  w.crafts[def.id] = { event: ev.id, knowers: [p.id] };
  p.standing += 3;
  if (p.want.kind === 'knowledge') chooseWant(w, p);
}

/** A craft lives only in the heads of a few people. */
export function teach(w: WorldState): void {
  for (const def of CRAFTS) {
    const c = w.crafts[def.id];
    if (!c || c.knowers.length >= 5) continue;
    for (const k of c.knowers.slice()) {
      const p = person(w, k);
      if (!roll(w, (has(p, 'greedy') || has(p, 'sly') ? 0.04 : 0.09) * (has(p, 'generous') ? 1.6 : 1))) continue;
      const pupil = weighted(w.rng, adults(w), (x) => (c.knowers.includes(x.id) || age(w, x) > 40 ? 0
        : (x.household === p.household || p.children.includes(x.id) ? 8 : 1) * (has(x, 'curious') ? 2 : 1)));
      if (pupil) c.knowers.push(pupil.id);
    }
  }
}

export function makeThings(w: WorldState): void {
  if (roll(w, 0.018)) {
    const rich = weighted(w.rng, homes(w), (h) => (h.items.length >= 2 ? 0 : stores(w, h) - 1));
    if (rich) {
      const maker = weighted(w.rng, rich.members.map((m) => person(w, m)).filter((p) => age(w, p) >= ADULT), (p) => (has(p, 'curious') ? 3 : 1));
      if (maker) {
        const item = { id: w.nextItem++, name: itemName(w.rng), maker: maker.id, made: w.year, event: w.events.length };
        emit(w, { type: 'heirloom', weight: 1.4, who: [[maker, 'maker']], causes: [condition('plenty', maker)], effects: [{ kind: 'item', household: rich.id, item: item.id }], data: { item: item.name } });
        rich.items.push(item);
      }
    }
  }
  if (w.year - w.lastMonument > 35 && roll(w, 0.03)) raiseStone(w);
}

/** A stone is raised for the dead, or by someone who wants to be remembered. */
function raiseStone(w: WorldState): void {
  const deaths = [w.lastPlague, w.lastFamine, w.lastStorm, w.lastBoat].filter((id): id is Id => within(w, id, 6) && Number(w.events[id!]!.data['deaths'] ?? 0) >= 4);
  const vain = adults(w).filter((p) => p.want.kind === 'remembered');
  const cause = deaths[0];
  const p = cause !== undefined ? pick(w.rng, adults(w)) : vain.length > 0 ? pick(w.rng, vain) : null;
  if (!p) return;
  const base = pick(w.rng, w.places.filter((x) => x.kind !== 'stone'));
  const old = w.places.find((x) => x.kind === 'stone' && x.size === base.id);
  if (old) return;
  const place = w.places.length;
  w.places.push({ id: place, name: `the stone at ${base.name}`, kind: 'stone', size: base.id, stock: 0, event: w.events.length });
  emit(w, {
    type: 'monument', weight: 4, place, who: [[p, 'raiser']],
    causes: cause !== undefined ? because(cause) : [...wants(p, 'remembered'), ...trait(p, 'proud', 'boastful')], data: { why: cause !== undefined ? 'dead' : 'self' },
  });
  w.lastMonument = w.year;
  p.standing += 1;
  if (p.want.kind === 'remembered') chooseWant(w, p);
}

export function departures(w: WorldState): void {
  for (const p of adults(w)) {
    if (p.want.kind !== 'leave' || !isHere(p) || p.children.some((c) => isHere(person(w, c)) && age(w, person(w, c)) < ADULT)) continue;
    const g = p.grudges.find((x) => x.weight > 3);
    if (!roll(w, 0.02 * (g ? 2 : 1) * (home(w, p).hunger > 0.2 ? 2 : 1))) continue;
    const ev = emit(w, {
      type: 'departure', weight: 2.6, who: [[p, 'leaver']], place: somewhere(w, 'cove'),
      causes: [...wants(p, 'leave'), ...trait(p, 'restless'), ...because(g?.event), ...(home(w, p).hunger > 0.2 ? [condition('hunger', p)] : [])],
    });
    leave(w, p, ev);
  }
}

/** The arrival rate is fixed. It never rises because the village is in trouble. */
export const ARRIVALS_PER_YEAR = 0.016;
export function arrivals(w: WorldState): { person: Person; event: Id } | null {
  if (!roll(w, ARRIVALS_PER_YEAR)) return null;
  const land = somewhere(w, 'cove');
  // Sometimes the stranger is the child of someone who left.
  const gone = w.people.filter((p) => p.left !== null && w.year - p.left >= 18 && w.year - p.left <= 55 && p.left - p.born < 36);
  const parent = gone.length > 0 && roll(w, 0.5) ? pick(w.rng, gone) : null;
  if (parent) {
    const last = Math.min(w.year - 17, parent.born + 42), first = Math.max(parent.left! + 1, parent.born + 18, w.year - 40);
    if (first <= last) {
      const h = lodge(w, parent.family);
      const p = makePerson(w, {
        born: int(w.rng, first, last), family: parent.family, household: h, origin: 'returner',
        mother: parent.sex === 'f' ? parent.id : null, father: parent.sex === 'm' ? parent.id : null,
      });
      const why = [...w.events].reverse().find((e) => e.who.some((x) => x.person === parent.id && ((e.type === 'exile' && x.role === 'guilty') || (e.type === 'scapegoat' && x.role === 'blamed') || (e.type === 'departure' && x.role === 'leaver'))));
      const ev = emit(w, {
        type: 'return', weight: 4.5, place: land, who: [[p, 'returner'], [parent, 'parent']], causes: because(why?.id),
        effects: [{ kind: 'arrived', person: p.id }], data: { exile: why?.type === 'exile' ? 1 : why?.type === 'scapegoat' ? 2 : 0, years: w.year - parent.left! },
      });
      if (why && why.type !== 'departure') {
        // The child was raised on one side of the story.
        const wronged = why.who.find((x) => x.role === 'wronged' || x.role === 'elder' || x.role === 'accuser');
        const heir = wronged ? living(w).find((x) => age(w, x) >= ADULT && x.family === person(w, wronged.person).family && x.family !== p.family) : undefined;
        if (heir) addGrudge(w, p, heir, 5, ev);
      }
      return { person: p, event: ev.id };
    }
  }
  const shut = customOf(w, 'close-doors');
  if (shut && roll(w, 0.85)) {
    const loud = weighted(w.rng, adults(w), (p) => (has(p, 'fearful') || has(p, 'pious') || has(p, 'stern') ? 4 : 1));
    if (loud) emit(w, { type: 'turned-away', weight: 4, place: land, who: [[loud, 'gatekeeper']], causes: [{ kind: 'custom', custom: shut.id }, ...trait(loud, 'fearful', 'pious', 'stern')], data: { count: int(w.rng, 1, 4) } });
    return null;
  }
  const n = roll(w, 0.4) ? 2 : 1;
  const family = newFamily(w, null, null);
  const h = lodge(w, family);
  const first = makePerson(w, { born: w.year - int(w.rng, 17, 32), family, household: h, origin: 'castaway' });
  w.families[family]!.founder = first.id;
  const who: [Person, string][] = [[first, 'castaway']];
  if (n === 2) who.push([makePerson(w, { born: w.year - int(w.rng, 16, 34), family, household: h, origin: 'castaway' }), 'castaway']);
  if (rnd(w) < 0.3) w.households[h]!.items.push({ id: w.nextItem++, name: itemName(w.rng), maker: first.id, made: w.year, event: w.events.length });
  const causes: Cause[] = within(w, w.lastStorm, 0) ? because(w.lastStorm) : [condition('chance-weather')];
  const ev = emit(w, {
    type: 'castaway', weight: 3.8, place: land, who, causes, data: { count: n, name: w.families[family]!.name },
    effects: who.map(([p]) => ({ kind: 'arrived', person: p.id })),
  });
  return { person: first, event: ev.id };
}

/** Newcomers get their own hut, and spare land if there is any. */
function lodge(w: WorldState, family: Id): Id {
  const field = placesOf(w, 'field').map((f) => ({ f, n: freePlots(w, f.id) })).sort((a, b) => b.n - a.n || a.f.id - b.f.id)[0]!;
  const h = newHousehold(w, family, { id: w.people.length } as Person, Math.min(3, field.n), field.f.id);
  h.food = 0.8;
  return h.id;
}
