/** Secrets come out by confession, by gossip, or on a deathbed. */
import {
  addGrudge, adults, because, condition, emit, grudgeAgainst, has, home, isHere, nearKin, openItems, person, roll, trait, wants,
} from '../core.ts';
import { weighted } from '../rng.ts';
import type { Cause, Person, TrueEvent, WorldState } from '../types.ts';
import { judge } from './conflict.ts';

const DEEP = ['theft', 'affair', 'child', 'murder', 'hoard', 'coward'];
export const deepSecret = (p: Person): boolean => DEEP.includes(p.secret.kind);

export function gossip(w: WorldState): void {
  for (const p of adults(w)) {
    if (!isHere(p) || !deepSecret(p)) continue;
    const since = p.secret.event !== undefined ? w.year - w.events[p.secret.event]!.year : 0;
    if (since < 1) continue;
    const risk = 0.02 * (has(p, 'sly') ? 0.4 : 1) * (has(p, 'honest') ? 2.2 : 1) * (has(p, 'boastful') ? 1.5 : 1);
    if (roll(w, risk)) revealSecret(w, p, has(p, 'honest') || has(p, 'pious') ? 'confessed' : 'gossip', null);
  }
}

/** Someone who saw a hidden act may sell their silence, or speak. */
export function witnesses(w: WorldState): void {
  for (const p of adults(w)) {
    const s = p.secret;
    if (s.kind !== 'saw' || !isHere(p)) continue;
    const culprit = person(w, s.person!);
    if (!isHere(culprit) || culprit.secret.event !== s.event) { p.secret = { kind: 'doubt' }; continue; }
    const greed = s.paid ? 0 : (has(p, 'greedy') ? 3 : 0) + (has(p, 'sly') ? 2 : 0) + (p.want.kind === 'wealth' || p.want.kind === 'land' ? 2 : 0) + home(w, p).hunger * 4;
    const duty = (has(p, 'honest') ? 3 : 0) + (has(p, 'stern') || has(p, 'pious') ? 1.5 : 0) + grudgeAgainst(p, culprit.id) * 0.6;
    const fear = 4 + (has(p, 'fearful') ? 6 : 0) + (has(p, 'loyal') ? 2 : 0);
    const act = weighted(w.rng, ['silent', 'squeeze', 'speak'] as const, (k) => (k === 'silent' ? fear * 1.6 : k === 'squeeze' ? greed : duty));
    if (act === 'speak') revealSecret(w, culprit, 'witness', null, p);
    else if (act === 'squeeze' && culprit.household !== p.household) blackmail(w, p, culprit);
  }
}

function blackmail(w: WorldState, p: Person, culprit: Person): void {
  const from = home(w, culprit), to = home(w, p);
  const item = openItems(w, from)[0], t = item?.thing === undefined ? null : w.things[item.thing]!;
  if (item) from.items = from.items.filter((i) => i !== item);
  const plots = !item && from.plots >= 3 ? 2 : 0, food = item || plots > 0 ? 0 : from.food * 0.4;
  if (!item && plots === 0 && food < 0.3) return;
  if (item) to.items.push(item);
  from.plots -= plots; to.plots += plots; from.food -= food; to.food += food;
  const src = p.secret.event!;
  const greed: Cause[] = [...trait(p, 'greedy', 'sly'), ...wants(p, 'wealth'), ...wants(p, 'land')];
  const ev = emit(w, {
    type: 'blackmail', weight: 4.4, who: [[p, 'blackmailer'], [culprit, 'squeezed'], ...(culprit.secret.person !== undefined ? [[culprit.secret.person, 'other'] as [number, string]] : [])],
    causes: [...because(src), ...(t ? because(t.last ?? t.left) : []), ...(greed.length > 0 ? greed : [condition('hunger', p)])], data: { over: culprit.secret.kind, what: item ? item.name : plots > 0 ? 'land' : 'food', ...(t ? { thing: t.id } : {}) },
    effects: [item ? { kind: 'item', household: to.id, item: item.id } : plots > 0 ? { kind: 'land', household: to.id, plots } : { kind: 'food', household: to.id, amount: Math.round(food) }],
  });
  if (t) t.last = ev.id;
  p.secret.paid = true;
  addGrudge(w, culprit, p, 7.5, ev);
}

export function revealSecret(w: WorldState, p: Person, how: 'deathbed' | 'confessed' | 'gossip' | 'witness', death: TrueEvent | null, witness?: Person): void {
  if (!deepSecret(p) || p.secret.event === undefined) return;
  const s = p.secret;
  const src = w.events[p.secret.event]!;
  const other = s.person !== undefined ? person(w, s.person) : null;
  p.secret = { kind: 'doubt' };
  const causes: Cause[] = [...because(src.id), ...because(death?.id), ...(how === 'witness' ? trait(witness!, 'honest', 'stern', 'pious') : how === 'gossip' ? [] : trait(p, 'honest', 'pious'))];
  const ev = emit(w, {
    type: 'secret-out', weight: s.kind === 'murder' ? 5.5 : s.kind === 'child' ? 4 : s.kind === 'theft' ? 2 : 3,
    who: [[p, 'keeper'], ...(other ? [[other, 'other'] as [Person, string]] : [])], causes,
    data: { secret: s.kind, how, years: w.year - src.year },
  });
  const spouse = p.spouse !== null ? person(w, p.spouse) : null;
  switch (s.kind) {
    case 'theft': {
      const victim = src.who.find((x) => x.role === 'victim');
      if (victim && isHere(person(w, victim.person))) addGrudge(w, person(w, victim.person), p, 4, ev);
      break;
    }
    case 'affair':
      if (spouse && other) { addGrudge(w, spouse, other, 6, ev); addGrudge(w, spouse, p, 3, ev); }
      if (other?.spouse != null) addGrudge(w, person(w, other.spouse), p, 6, ev);
      if (other && other.secret.kind === 'affair' && other.secret.person === p.id) other.secret = { kind: 'doubt' };
      break;
    case 'child': {
      const child = other!;
      const father = child.father !== null ? person(w, child.father) : null;
      child.reputedFather = child.father;
      if (father) ev.who.push({ person: father.id, role: 'father' });
      if (spouse && father && isHere(father)) addGrudge(w, spouse, father, 6.5, ev);
      break;
    }
    case 'murder':
      if (other) for (const k of nearKin(w, other).slice(0, 4)) addGrudge(w, k, p, 8, ev);
      if (how !== 'deathbed') judge(w, p, src, ev);
      break;
    case 'hoard':
      for (const c of src.consequences) {
        if (c.kind !== 'death') continue;
        const kin = nearKin(w, person(w, c.person)).find((k) => home(w, k).id !== home(w, p).id);
        if (kin) { addGrudge(w, kin, p, 4.5, ev); break; }
      }
      break;
    case 'coward':
      if (other) for (const k of nearKin(w, other).slice(0, 2)) addGrudge(w, k, p, 5, ev);
      break;
    default: break;
  }
  p.standing *= 0.5;
  const teller = weighted(w.rng, adults(w), (x) => (x.id === p.id ? 0 : x.grudges.some((g) => g.against === p.id) ? 3 : 0.2));
  if (witness) {
    ev.who.push({ person: witness.id, role: 'gossip' });
    witness.secret = { kind: 'doubt' };
    if (isHere(p)) addGrudge(w, p, witness, 5, ev);
  } else if (how === 'gossip' && teller) ev.who.push({ person: teller.id, role: 'gossip' });
}
