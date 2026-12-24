/** Storms, lost boats and rescues. */
import { adults, because, condition, customOf, emit, giveSecret, grudgeAgainst, has, homes, knows, outdoors, person, placesOf, rnd, roll } from '../core.ts';
import { kill } from '../people.ts';
import { int, pick, shuffle, weighted } from '../rng.ts';
import type { Person, TrueEvent, WorldState } from '../types.ts';
import { closed, fishers } from './land.ts';

const STORM = [0.02, 0.012, 0.05, 0.065];

/** Fewer people means fewer boats at sea and fewer in harm's way. */
const exposure = (w: WorldState): number => Math.min(1, w.alive.length / 65);

export function storms(w: WorldState): void {
  if (roll(w, STORM[w.season]! * (1 - w.climate * 0.5))) {
    const r = rnd(w);
    const power = r * r;
    if (power > 0.2) storm(w, power);
  }
  const grounds = placesOf(w, 'cove', 'reef').filter((p) => !closed(w, p));
  if (w.season !== 3 && grounds.length > 0 && roll(w, 0.009 * exposure(w) * (knows(w, 'keel') ? 0.5 : 1) * (knows(w, 'stars') ? 0.7 : 1) * (customOf(w, 'keep-fire') ? 0.6 : 1))) boat(w, pick(w.rng, grounds).id);
}

function storm(w: WorldState, power: number): void {
  const ev = emit(w, {
    type: 'storm', weight: 1.5 + power * 3, place: outdoors(w),
    causes: w.climateEvent !== null && w.climate < 0 ? because(w.climateEvent) : [condition('chance-weather')],
  });
  w.lastStorm = ev.id;
  let lost = 0;
  for (const h of homes(w)) {
    if (!roll(w, power * 0.7)) continue;
    const gone = h.food * (0.15 + power * 0.4);
    h.food -= gone; lost += gone;
  }
  ev.consequences.push({ kind: 'food', household: -1, amount: -Math.round(lost) });
  const people = shuffle(w.rng, adults(w));
  const deaths = Math.min(Math.floor(people.length / 8), Math.floor((power * power * 7 * rnd(w) + power * 1.6) * exposure(w)));
  const dead = people.slice(0, deaths);
  for (const p of dead) kill(w, p, 'storm', because(ev.id));
  ev.data['deaths'] = dead.length;
  ev.weight = Math.min(9, ev.weight + dead.length * 0.9);
  ev.who = dead.map((p) => ({ person: p.id, role: 'dead' }));
  rescue(w, ev, adults(w), 0.35 * power);
}

function boat(w: WorldState, place: number): void {
  const able = shuffle(w.rng, fishers(w));
  const crew = able.slice(0, int(w.rng, 2, 5));
  if (crew.length < 2) return;
  const ev = emit(w, { type: 'boat-lost', weight: 3, place, causes: [condition('chance-weather')] });
  const saved: Person[] = [], dead: Person[] = [];
  for (const p of crew) (roll(w, 0.55) ? dead : saved).push(p);
  ev.who = [...dead.map((p) => ({ person: p.id, role: 'dead' })), ...saved.map((p) => ({ person: p.id, role: 'survivor' }))];
  ev.data['deaths'] = dead.length;
  ev.data['crew'] = crew.length;
  ev.weight = 2.5 + dead.length;
  w.lastBoat = ev.id;
  for (const p of dead) kill(w, p, 'drowned', because(ev.id));
  if (dead.length > 0) {
    const coward = saved.find((p) => has(p, 'fearful') || has(p, 'sly') || roll(w, 0.15));
    if (coward) giveSecret(coward, { kind: 'coward', event: ev.id, person: dead[0]!.id });
  }
  if (saved.length >= 2) rescue(w, ev, saved, 0.6);
}

/** Someone pulls another from the water. Best remembered when they were enemies. */
function rescue(w: WorldState, cause: TrueEvent, people: Person[], p: number): void {
  if (people.length < 2 || !roll(w, p)) return;
  const hero = weighted(w.rng, people, (x) => (has(x, 'bold') ? 4 : has(x, 'loyal') ? 2 : has(x, 'fearful') ? 0.1 : 1));
  if (!hero) return;
  const saved = weighted(w.rng, people.filter((x) => x.id !== hero.id), (x) => 1 + grudgeAgainst(hero, x.id) * 2);
  if (!saved) return;
  const enemies = grudgeAgainst(hero, saved.id) + grudgeAgainst(saved, hero.id) > 0;
  hero.standing += 2;
  const ev = emit(w, {
    type: 'rescue', weight: enemies ? 4.5 : 3, who: [[hero, 'hero'], [saved, 'saved']], place: cause.place,
    causes: [...because(cause.id), ...(has(hero, 'bold') ? [{ kind: 'condition' as const, is: 'trait' as const, person: hero.id, trait: 'bold' as const }] : [])],
    data: { enemies: enemies ? 1 : 0 },
  });
  if (enemies) {
    for (const [a, b] of [[hero, saved], [saved, hero]] as const) {
      if (grudgeAgainst(a, b.id) > 0) ev.consequences.push({ kind: 'grudge-ended', person: a.id, against: b.id });
      a.grudges = a.grudges.filter((g) => g.against !== b.id);
    }
  }
  if (saved.spouse === null && hero.spouse === null && saved.sex !== hero.sex && person(w, saved.id).want.kind !== 'revenge') {
    saved.want = { kind: 'love', person: hero.id, since: w.year };
  }
}
