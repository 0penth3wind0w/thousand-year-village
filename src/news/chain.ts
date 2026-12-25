/** Following one matter backwards to its causes and forwards to what came of it, through known events only. */
import type { Id, Person, TrueEvent } from '../engine/types.ts';
import { standing, type Village } from './known.ts';
import type { Facts } from '../lang/facts.ts';
import { ageOf, eventFacts, eventKey, only, person, surname } from './vars.ts';
import type { Draft } from './write.ts';

const canSay = (v: Village, e: TrueEvent): boolean => {
  const k = eventKey(e);
  return k !== null && (v.L.news.bank[k] !== undefined || !v.L.about.finished) && e.year <= v.year && standing(v, e) === 'known';
};

export interface Chain { before: TrueEvent[]; after: TrueEvent[]; /** An earlier cause existed, but nobody remembers it as it was. */ lost: boolean; root: TrueEvent }

/** Consequences worth telling; the rest is housekeeping. */
const MATTERS = new Set(['murder', 'arson', 'beating', 'exile', 'execution', 'pardon', 'fine', 'feud', 'feud-end', 'war', 'reconciled', 'rescue', 'seizure', 'theft', 'moved-stones', 'secret-out', 'famine', 'plague', 'elder-fall', 'elder-contest', 'inheritance-quarrel', 'elopement', 'scapegoat', 'defended', 'slander', 'schism', 'feast-blood', 'quarrel', 'monument', 'discovery', 'departure', 'house-split', 'return', 'taboo-broken', 'thing-quarrel', 'thing-end']);

export function chainOf(v: Village, root: TrueEvent, taken: ReadonlySet<Id>, limits: { before: number; after: number }): Chain {
  const w = v.w;
  let lost = false;
  const before: TrueEvent[] = [];
  let level = [root];
  for (let depth = 0; depth < 2; depth++) {
    const next: TrueEvent[] = [];
    for (const e of level) for (const c of e.causes) {
      if (c.kind !== 'event') continue;
      const x = w.events[c.event]!;
      if (x.type === 'death' || root.year - x.year > 70) continue;
      if (canSay(v, x)) { if (!before.includes(x) && !taken.has(x.id) && x.id !== root.id) { before.push(x); next.push(x); } }
      else if (depth === 0) lost = true;
    }
    level = next;
  }
  const after: TrueEvent[] = [];
  level = [root];
  for (let depth = 0; depth < 3; depth++) {
    const next: TrueEvent[] = [];
    for (const e of level) for (const c of e.consequences) {
      if (c.kind !== 'event') continue;
      const x = w.events[c.event]!;
      if (after.includes(x) || taken.has(x.id) || x.year - root.year > 60 || !canSay(v, x)) continue;
      if (MATTERS.has(x.type) && x.weight >= 1.8) after.push(x);
      if (x.weight >= 1.8 || depth === 0) next.push(x);
    }
    level = next;
  }
  /** Several storms in a row make a list, not a story. */
  const ONCE = new Set(['slander', 'plague', 'famine', 'storm', 'quarrel', 'theft', 'harvest-failure']);
  const heavy = (xs: TrueEvent[], n: number): TrueEvent[] => {
    const seen: Record<string, number> = {};
    return [...xs].sort((a, b) => b.weight - a.weight || a.id - b.id).filter((e) => {
      const kind = e.type === 'secret-out' ? `${e.type}-${e.data['secret']}` : e.type;
      return (seen[kind] = (seen[kind] ?? 0) + 1) <= (ONCE.has(e.type) || e.type === 'secret-out' ? 1 : 2);
    }).slice(0, n).sort((a, b) => a.id - b.id);
  };
  return { before: heavy(before, limits.before), after: heavy(after, limits.after), lost, root };
}

/** One clause for an event, with its sources noted. */
export function sayEvent(v: Village, d: Draft, e: TrueEvent, from?: TrueEvent, again = false, asCause = false, follows = again): string | null {
  const key = asCause && e.type === 'feud' ? 'ev.feud-before' : eventKey(e);
  if (!key) return null;
  const vars = eventFacts(v, e, from, again);
  const text = d.say(e.type === 'quarrel' ? [`ev.quarrel-${e.data['about']}`, 'ev.quarrel'] : e.type === 'inheritance-quarrel' ? ['ev.inheritance-quarrel-item', key]
    : key === 'ev.feud' && follows && e.id % 2 === 0 ? ['ev.feud-then', key] : [key], vars);
  if (text) d.cite(...(v.byRoot.has(e.id) ? [{ kind: 'belief' as const, version: v.byRoot.get(e.id)!.version.id }] : [{ kind: 'event' as const, event: e.id }]));
  return text;
}

/** Events that mostly name people. Too many names and nobody can follow a story. */
const namesIn = (es: TrueEvent[]): Set<Id> => new Set(es.flatMap((e) => (e.type === 'feud' || e.type === 'war' || e.type === 'feud-end' ? [] : e.who.filter((x) => x.role !== 'wronged' && x.role !== 'gossip').map((x) => x.person))));
export function fewNames(root: TrueEvent, es: TrueEvent[], most: number): TrueEvent[] {
  const out: TrueEvent[] = [];
  for (const e of es) if (namesIn([root, ...out, e]).size <= most || ['feud', 'war'].includes(e.type)) out.push(e);
  return out;
}

const PETTY = new Set(['quarrel', 'inheritance-quarrel', 'thing-quarrel', 'moved-stones', 'slander', 'theft', 'loan', 'seizure', 'house-split', 'elder-contest', 'gift']);
const GOOD = new Set(['discovery', 'monument', 'gift', 'rescue', 'defended', 'feud-end', 'reconciled']);
const NATURE = new Set(['storm', 'famine', 'plague', 'boat-lost', 'harvest-failure', 'landslide', 'stores-spoiled', 'cold-turn', 'warm-turn', 'fish-gone', 'woods-bare', 'wildfire', 'sign', 'red-tide', 'stranding']);

export function sayBefore(v: Village, d: Draft, c: Chain): string | null {
  const told = c.before.map((e, i) => ({ e, s: sayEvent(v, d, e, c.before[i - 1] ?? c.root, i > 0, e.year < c.root.year) })).filter((x) => x.s !== null), parts = told.map((x) => x.s);
  for (const x of c.root.causes) {
    if (parts.length >= 3) break;
    if (x.kind === 'condition' && x.is === 'trait') {
      // A character sketch of somebody the story has not named only confuses.
      if (!d.names(x.person!)) continue;
      const t = d.say(`why.trait-${x.trait}`, { t: person(x.person!) }); if (t) { parts.push(t); break; } }
    else if (x.kind === 'condition') { const t = d.say(`why.${x.is}`); if (t) parts.push(t); }
  }
  if (parts.length === 0) return c.lost && !NATURE.has(c.root.type) ? d.say('why.unknown') : null;
  if (c.before.length === 0) return d.join(parts);
  const first = told[0]?.e;
  const open = d.say(NATURE.has(c.root.type) ? 'chain.before-nature' : ['execution', 'exile', 'pardon'].includes(c.root.type) ? 'chain.before-judgment' : ['discovery', 'monument', 'feat', 'gift', 'rescue', 'defended'].includes(c.root.type) ? 'chain.before-work' : 'chain.before', {
    // Only what fits what comes next: a famine is no small beginning, and there is no history between a thief and a storm.
    ...(first && PETTY.has(first.type) ? { small: true, splinter: true } : {}),
    ...(first && first.who.length > 1 && !NATURE.has(first.type) && c.root.who.length > 1 ? { them: true, mended: true } : {}),
    ...(c.root.type === 'discovery' ? { nobody: true, ideas: true, push: true, pinching: true, need: true, useful: true } : {}),
  });
  return d.join([open, ...parts]);
}
export function sayAfter(v: Village, d: Draft, c: Chain): string | null {
  const told = c.after.map((e, i) => ({ e, s: sayEvent(v, d, e, c.after[i - 1] ?? c.root, i > 0, false, true) })).filter((x) => x.s !== null), parts = told.map((x) => x.s);
  if (parts.length === 0) return null;
  return d.join([GOOD.has(told[0]!.e.type) ? d.say('chain.after-good', NATURE.has(c.root.type) ? { loss: true } : {}) : d.say(parts.length === 1 ? 'chain.after-one' : 'chain.after'), ...parts]);
}

/** A grown villager to quote: not in the story, not quoted yet in this issue. */
export type Speakers = (want: (p: Person) => boolean, salt: string) => Person | null;
/** Who speaks. The words for kin have a value only if there is somebody to mention, so nobody of 17 has a mother-in-law. */
export function speakerFacts(v: Village, p: Person): Facts {
  const age = (x: Person): number => v.year - x.born;
  const spouse = p.spouse === null ? null : v.w.people[p.spouse]!;
  const kids = p.children.map((id) => v.w.people[id]!).filter((c) => c.died === null && age(c) > 3);
  const grand = kids.some((c) => c.children.some((id) => { const g = v.w.people[id]!; return g.sex === 'f' && g.died === null && age(g) > 5; }));
  return {
    q: person(p.id), qage: ageOf(v, p), qfam: surname(v, p.family),
    wife: only(true, spouse?.sex === 'f'), husband: only(true, spouse?.sex === 'm'), inlaw: only(true, spouse),
    children: only(true, kids.length > 1), son: only(true, kids.some((c) => c.sex === 'm')), granddaughter: only(true, grand),
    thirty: only(true, age(p) > 48), nine: only(true, age(p) > 40),
  };
}
