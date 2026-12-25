/** Following one person: what they did, how they ended, and what was made of them later. */
import type { Id, TrueEvent, Version, WorldState } from '../engine/types.ts';
import { tell } from '../lang/en/report/tell.ts';
import { brief, capital, describe, full, list, num, span, traitText } from '../lang/en/report/words.ts';

/** Roles in which a person is only a bystander or a name on a list. */
const PASSIVE = new Set(['founder', 'wronged', 'gossip', 'orphan', 'father', 'mother', 'child', 'parent', 'dead', 'heir', 'borrower', 'loved', 'other', 'survivor', 'last', 'last-knower', 'side-a', 'side-b']);
const SKIP = new Set(['birth', 'death', 'marriage', 'inheritance', 'loan', 'adoption', 'elder', 'fine', 'bounty', 'family-end', 'storm', 'boat-lost', 'plague']);

export interface Life { person: Id; events: TrueEvent[]; score: number }

const byPerson = new WeakMap<WorldState, { upTo: number; index: Map<Id, TrueEvent[]> }>();
function eventsOf(w: WorldState): Map<Id, TrueEvent[]> {
  const old = byPerson.get(w);
  if (old && old.upTo === w.events.length) return old.index;
  const index = new Map<Id, TrueEvent[]>();
  for (const e of w.events) for (const id of new Set(e.who.map((x) => x.person))) index.set(id, [...(index.get(id) ?? []), e]);
  byPerson.set(w, { upTo: w.events.length, index });
  return index;
}

/** The people with the most eventful lives, counting each kind of event less the more often it repeats. */
export function lives(w: WorldState, from = 1, to = w.census.length): Life[] {
  const out: Life[] = [];
  for (const [person, all] of eventsOf(w)) {
    const p = w.people[person]!, end = p.died ?? p.left ?? w.census.length;
    // A life belongs to the century that held most of its grown years.
    const middle = Math.floor((p.born + 15 + end) / 2);
    if (end - p.born < 18 || middle < from || middle > to) continue;
    const events = all.filter((e) => !SKIP.has(e.type) && e.weight >= 1.8 && e.year <= end);
    const seen: Record<string, number> = {};
    let score = 0;
    for (const e of events) {
      const passive = e.who.filter((x) => x.person === person).every((x) => PASSIVE.has(x.role));
      seen[e.type] = (seen[e.type] ?? 0) + 1;
      score += (e.weight * (passive ? 0.3 : 1)) / (seen[e.type]! * seen[e.type]!);
      // One thing leading to another is what makes a life a story.
      if (e.causes.some((c) => c.kind === 'event' && events.some((x) => x.id === c.event))) score += 1.5;
    }
    if (events.length >= 2) out.push({ person, events, score });
  }
  return out.sort((a, b) => b.score - a.score || a.person - b.person);
}

const END: Record<string, string> = {
  age: 'died of old age', illness: 'died of an illness', hunger: 'starved', childbirth: 'died giving birth', drowned: 'drowned', killed: 'was killed', storm: 'died in a storm', plague: 'died in an outbreak',
  fire: 'died in a fire', accident: 'died in an accident', executed: 'was put to death', infant: 'died in infancy',
};
function ending(w: WorldState, id: Id): string {
  const p = w.people[id]!;
  if (p.left !== null) return `left the island in year ${p.left}, aged ${p.left - p.born}`;
  if (p.died === null) return `is still alive, aged ${w.census.length - p.born}`;
  const e = eventsOf(w).get(id)!.find((x) => x.type === 'death' && x.who[0]!.person === id);
  return `${END[String(e?.data['how'])] ?? 'died'} in year ${p.died}, aged ${p.died - p.born}`;
}

/** What people said of someone long after they were gone. Null if no story outlived them. */
export function afterlife(w: WorldState, id: Id): Version | null {
  const p = w.people[id]!, end = p.died ?? p.left;
  if (end === null) return null;
  const told = Object.values(w.versions).filter((v) => v.peakYear > end + 25 && v.peakShare >= 0.15 && [v.claim.who, v.claim.to, v.claim.because?.who].some((f) => f?.person === id));
  return told.sort((a, b) => b.depth - a.depth || b.peakShare - a.peakShare || a.id - b.id)[0] ?? null;
}

/** A few lines about one person. `hide` holds events the page has already shown. */
export function lifeLines(w: WorldState, life: Life, most = 6, hide: ReadonlySet<Id> = new Set()): string[] {
  const p = w.people[life.person]!;
  const wed = eventsOf(w).get(p.id)!.filter((e) => e.type === 'marriage' || e.type === 'elopement').map((e) => e.who.find((x) => x.person !== p.id)!.person);
  const parents = [p.mother, p.reputedFather].filter((x): x is Id => x !== null).map((x) => full(w, x));
  const kin = [parents.length > 0 ? `child of ${list(parents)}` : p.origin === 'founder' ? 'one of the founders' : 'came from the sea', ...(wed.length > 0 ? [`married ${list(wed.map((x) => full(w, x)))}`] : []), ...(p.children.length > 0 ? [`${num(p.children.length)} ${p.children.length === 1 ? 'child' : 'children'}`] : [])];
  const out = [`${full(w, p.id)}: ${p.traits.map(traitText).join(', ')}. ${capital(kin.join('; '))}.`];
  const shown = life.events.filter((e) => !hide.has(e.id)).sort((a, b) => b.weight - a.weight || a.id - b.id).slice(0, most).sort((a, b) => a.id - b.id);
  let above: Id | null = null;
  for (const e of shown) {
    const age = e.year - p.born;
    // Name the cause only when it is part of this life and not the line above.
    const why = e.causes.find((c) => c.kind === 'event' && c.event !== above && life.events.some((x) => x.id === c.event));
    out.push(`  Aged ${age}: ${describe(w, e)}${why && why.kind === 'event' ? ` It began with ${brief(w, w.events[why.event]!)}.` : ''}`);
    above = e.id;
  }
  out.push(`  ${p.name} ${ending(w, p.id)}.`);
  const later = afterlife(w, p.id);
  if (later) out.push(`  ${capital(span(later.peakYear - (p.died ?? p.left)!))} later people said: "${tell(w, later.claim)}"`);
  return out;
}
