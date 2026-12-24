/** Secrets come out by confession, by gossip, or on a deathbed. */
import { addGrudge, adults, because, emit, has, home, isHere, nearKin, person, roll, trait } from '../core.ts';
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

export function revealSecret(w: WorldState, p: Person, how: 'deathbed' | 'confessed' | 'gossip', death: TrueEvent | null): void {
  if (!deepSecret(p) || p.secret.event === undefined) return;
  const s = p.secret;
  const src = w.events[p.secret.event]!;
  const other = s.person !== undefined ? person(w, s.person) : null;
  p.secret = { kind: 'doubt' };
  const causes: Cause[] = [...because(src.id), ...because(death?.id), ...(how === 'gossip' ? [] : trait(p, 'honest', 'pious'))];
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
  if (how === 'gossip' && teller) ev.who.push({ person: teller.id, role: 'gossip' });
}
