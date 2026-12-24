/** Choosing, challenging and losing the village elder. */
import { addGrudge, adults, age, because, customOf, emit, grown, grudgeAgainst, has, home, person, roll, trait, wants } from '../core.ts';
import { pick, weighted } from '../rng.ts';
import type { Cause, Person, WorldState } from '../types.ts';

const claimStrength = (w: WorldState, p: Person): number =>
  p.standing + Math.min(age(w, p), 60) * 0.06 + grown(w, home(w, p)).length * 0.25 + home(w, p).plots * 0.1
  + (p.want.kind === 'lead' ? 1.5 : 0) + (has(p, 'bold') || has(p, 'generous') ? 0.6 : 0);

export function politics(w: WorldState): void {
  if (w.alive.length === 0) return;
  if (w.elder === null) return choose(w);
  const elder = person(w, w.elder);
  plot(w, elder);
  // An unpopular elder can be pushed out.
  const haters = adults(w).filter((p) => p.grudges.some((g) => g.against === elder.id && g.weight > 3));
  const share = haters.length / Math.max(1, adults(w).length);
  if (share > 0.14 && roll(w, share * 0.5)) {
    const lead = haters.find((p) => p.want.kind === 'lead') ?? haters[0]!;
    const why = lead.grudges.find((g) => g.against === elder.id)!;
    const ev = emit(w, {
      type: 'elder-fall', weight: 4.8, who: [[elder, 'elder'], [lead, 'rebel']],
      causes: [...because(why.event), ...(w.famine ? because(w.famine.event) : [])], data: { years: w.year },
    });
    elder.standing = 0;
    w.elder = null;
    addGrudge(w, elder, lead, 5, ev);
    choose(w, because(ev.id));
  }
}

/** Someone who wants to lead starts a false rumour about the elder. It lands better in hard times. */
function plot(w: WorldState, elder: Person): void {
  const schemer = weighted(w.rng, adults(w), (p) => (p.want.kind === 'lead' && p.family !== elder.family && age(w, p) >= 24
    ? (has(p, 'sly') ? 3 : 0) + (has(p, 'boastful') || has(p, 'proud') ? 1.5 : 0) + (has(p, 'honest') || has(p, 'loyal') ? 0 : 0.5) + grudgeAgainst(p, elder.id) * 0.3 : 0));
  if (!schemer || !roll(w, w.famine ? 0.06 : 0.011)) return;
  const lie = w.famine ? 'hoard' : pick(w.rng, ['bribe', 'kin', 'mad', 'well']);
  const grudge = schemer.grudges.find((g) => g.against === elder.id);
  const ev = emit(w, {
    type: 'plot', weight: 4, who: [[schemer, 'schemer'], [elder, 'elder']], data: { lie },
    causes: [...wants(schemer, 'lead'), ...(w.famine ? because(w.famine.event) : []), ...because(grudge?.event), ...trait(schemer, 'sly', 'boastful', 'proud')],
  });
  for (const p of adults(w)) if (p.family !== elder.family && p.id !== schemer.id && roll(w, w.famine ? 0.3 : 0.17)) addGrudge(w, p, elder, 4.5, ev);
  addGrudge(w, elder, schemer, 4.5, ev);
  schemer.standing += 1;
}

function choose(w: WorldState, causes: Cause[] = []): void {
  const barred: Cause[] = [];
  const able = adults(w).filter((p) => {
    if (age(w, p) < 28) return false;
    const c = customOf(w, 'bar-from-rule', (x) => x.moral.figure?.family === p.family);
    if (c) barred.push({ kind: 'custom', custom: c.id });
    return c === null;
  }).sort((a, b) => claimStrength(w, b) - claimStrength(w, a) || a.id - b.id);
  const first = able[0] ?? adults(w)[0];
  if (!first) return;
  const second = able.slice(1).find((p) => p.family !== first.family);
  w.elder = first.id;
  first.standing += 2;
  if (causes.length === 0) {
    for (let i = w.events.length - 1; i >= 0 && w.events[i]!.year >= w.year - 1; i--) {
      const e = w.events[i]!;
      if (e.type === 'death' && Number(e.weight) >= 2 && e.who[0]) { causes = because(e.id); break; }
    }
  }
  const close = second && claimStrength(w, second) > claimStrength(w, first) * 0.6
    && (second.want.kind === 'lead' || has(second, 'proud') || has(second, 'bold'));
  if (second && close && roll(w, 0.4)) {
    const ev = emit(w, {
      type: 'elder-contest', weight: 3.8, who: [[first, 'elder'], [second, 'rival']],
      causes: [...causes, ...wants(second, 'lead'), ...trait(second, 'proud', 'bold')], effects: [{ kind: 'leader', person: first.id }],
    });
    addGrudge(w, second, first, 5, ev);
    return;
  }
  emit(w, { type: 'elder', weight: 1.6, who: [[first, 'elder']], causes: [...causes, ...barred.slice(0, 1)], effects: [{ kind: 'leader', person: first.id }] });
}
