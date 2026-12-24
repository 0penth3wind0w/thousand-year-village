/** Everyday mortality and outbreaks. */
import { age, because, condition, customOf, emit, has, home, homes, knows, latest, living, roll, rnd } from '../core.ts';
import { diseaseName } from '../names.ts';
import { kill } from '../people.ts';
import { pick, weighted } from '../rng.ts';
import type { Cause, Person, WorldState } from '../types.ts';

export function outbreaks(w: WorldState, brought: { person: Person; event: number } | null): void {
  const n = w.alive.length;
  const crowd = n / 130;
  // Each danger adds its own share of the risk, and the outbreak is blamed on one of them in proportion.
  const flood = latest(w, 0, 'storm'), tide = latest(w, 0, 'red-tide'), spoiled = latest(w, 1, 'stores-spoiled'), fight = latest(w, 1, 'war');
  const big = homes(w).reduce((s, h) => s + (h.members.length > 7 ? h.members.length : 0), 0) / Math.max(1, n);
  const dangers: [Cause[], number][] = [
    [[condition('old-disease')], w.diseases.length > 0 ? 0.0009 : 0],
    [[condition('crowding')], 0.0032 * crowd * crowd],
    [[condition('crowded-houses')], 0.003 * big],
    [[condition('hard-winter')], w.season === 3 ? 0.0035 * (1 - w.climate) : 0],
    [[condition('foul-water')], w.season === 1 ? 0.0035 * (1 + w.climate) : 0],
    [w.famine ? because(w.famine.event) : [], w.famine ? 0.011 : 0],
    [because(flood?.id), flood ? 0.007 : 0], [because(tide?.id), tide ? 0.05 : 0], [because(spoiled?.id), spoiled ? 0.012 : 0], [because(fight?.id), fight ? 0.01 : 0],
  ];
  const p = dangers.reduce((s, [, x]) => s + x, 0) * (knows(w, 'boiling') ? 0.65 : 1) * (customOf(w, 'wash') ? 0.75 : 1);
  if (brought && roll(w, 0.22)) { /* came by sea */ } else if (roll(w, p)) brought = null; else return;
  const danger = brought ? [] : weighted(w.rng, dangers, ([, x]) => x)?.[0] ?? [];
  const old = w.diseases.length > 0 && (danger[0]?.kind === 'condition' && danger[0].is === 'old-disease' || roll(w, 0.4)) ? pick(w.rng, w.diseases) : null;
  const causes: Cause[] = [
    ...(brought ? because(brought.event) : []),
    ...danger,
    ...(old ? because(old.event) : []),
  ];
  const r = rnd(w);
  const force = (0.03 + 0.28 * r * r) * (knows(w, 'bark') ? 0.65 : 1);
  const name = old ? old.name : diseaseName(w.rng, w.diseases.map((d) => d.name));
  const ev = emit(w, { type: 'plague', weight: 3, causes, data: { name, again: old ? 1 : 0 }, place: pick(w.rng, w.places.filter((x) => x.kind === 'spring')).id });
  const id = old ? old.id : w.diseases.length;
  if (old) old.event = ev.id; else w.diseases.push({ id, name, event: ev.id });
  if (brought) ev.who.push({ person: brought.person.id, role: 'carrier' });
  let deaths = 0;
  for (const p2 of living(w)) {
    if (p2.immune.includes(id)) continue;
    const a = age(w, p2);
    const frail = (a < 5 ? 1.6 : a > 55 ? 2 : 0.8) * (1 + (w.households[p2.household]?.hunger ?? 0));
    if (roll(w, force * frail)) { deaths++; kill(w, p2, 'plague', because(ev.id)); } else if (roll(w, 0.7)) p2.immune.push(id);
  }
  ev.data['deaths'] = deaths;
  ev.weight = Math.min(10, 2.2 + deaths * 0.5);
  w.lastPlague = ev.id;
}

/** Once a year, the ordinary risks of being alive. */
export function mortality(w: WorldState): void {
  for (const p of living(w)) {
    if (p.died !== null) continue;
    const a = age(w, p);
    const base = a < 1 ? 0.13 * (knows(w, 'midwife') ? 0.7 : 1) : a < 5 ? 0.022 : a < 15 ? 0.005 : a < 45 ? 0.007 * (knows(w, 'bones') ? 0.8 : 1)
      : a < 60 ? 0.018 : a < 70 ? 0.055 : a < 80 ? 0.12 : a < 90 ? 0.25 : 0.45;
    const hungry = home(w, p).hunger;
    if (!roll(w, base * (1 + hungry * 1.5))) continue;
    const how = a < 1 ? 'infant' : a >= 60 ? 'age' : a >= 15 && roll(w, has(p, 'bold') ? 0.4 : 0.2) ? 'accident' : 'illness';
    kill(w, p, how, how === 'age' ? [condition('age', p)] : hungry > 0.2 ? [condition('hunger', p)] : []);
  }
}
