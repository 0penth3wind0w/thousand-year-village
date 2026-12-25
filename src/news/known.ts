/**
 * What the village believes, and what it may know, at the moment an issue is printed.
 * The rest of the newspaper reads the world only through this file, so secrets stay out of print.
 */
import type { Claim, Custom, Figure, Id, Person, TrueEvent, Version, WorldState } from '../engine/types.ts';
import type { Language } from '../lang/language.ts';

export interface Belief {
  thread: Id;
  /** The version this paper prints: the editor's own, or else the most common one. */
  version: Version;
  /** Other living versions, most common first. */
  rivals: { version: Version; n: number }[];
  /** Adults who know any version of the story, and their share of all adults. */
  n: number; share: number;
  /** The true event the story grew from. For linking only: never print it from here. */
  root: TrueEvent;
}

export interface Village {
  /** The language this village tells its stories in. */
  L: Language;
  w: WorldState; year: number; from: number;
  adults: Person[];
  editor: Person;
  beliefs: Map<Id, Belief>;
  /** Beliefs by the event they grew from. */
  byRoot: Map<Id, Belief>;
  /** The best known story about each object. */
  lore: Map<Id, Belief>;
}

/** `year` is the last finished year. */
export function survey(w: WorldState, year: number, editor: Person, L: Language): Village {
  const adults = w.alive.map((id) => w.people[id]!).filter((p) => year - p.born >= 15);
  const held = new Map<Id, Map<Id, number>>();
  for (const p of adults) for (const m of p.memory) {
    const t = held.get(m.thread) ?? new Map<Id, number>();
    t.set(m.version, (t.get(m.version) ?? 0) + 1);
    held.set(m.thread, t);
  }
  const beliefs = new Map<Id, Belief>(), byRoot = new Map<Id, Belief>();
  for (const [thread, versions] of [...held].sort((a, b) => a[0] - b[0])) {
    const ranked = [...versions].sort((a, b) => b[1] - a[1] || a[0] - b[0]);
    const n = ranked.reduce((s, x) => s + x[1], 0);
    // The editor prints the story as the editor's own house tells it, unless almost nobody else does.
    const own = editor.memory.find((m) => m.thread === thread)?.version;
    const chosen = own !== undefined && (versions.get(own) ?? 0) >= ranked[0]![1] * 0.3 ? own : ranked[0]![0];
    const version = w.versions[chosen]!;
    const b: Belief = {
      thread, version, n, share: n / Math.max(1, adults.length), root: w.events[version.roots[0]!]!,
      rivals: ranked.filter(([id]) => id !== chosen).map(([id, count]) => ({ version: w.versions[id]!, n: count })),
    };
    beliefs.set(thread, b);
    byRoot.set(b.root.id, b);
  }
  const lore = new Map<Id, Belief>();
  for (const b of beliefs.values()) {
    const thing = b.version.claim.lore?.thing;
    if (thing !== undefined && b.n >= (lore.get(thing)?.n ?? 0)) lore.set(thing, b);
  }
  return { L, w, year, from: year - 99, adults, editor, beliefs, byRoot, lore };
}

const same = (a: Figure | null, b: Figure | null): boolean => a?.person === b?.person && a?.family === b?.family;
/** Does the village still tell this story with the same people doing the same thing? */
const unchanged = (now: Claim, first: Claim): boolean => now.act === first.act && !now.marvel && same(now.who, first.who) && same(now.to, first.to);

export type Standing = 'known' | 'secret' | 'forgotten' | 'changed';

/** Types whose telling always depends on whether anyone still remembers them. */
const NEEDS_MEMORY = new Set(['murder', 'arson', 'gift', 'rescue', 'defended', 'elopement', 'execution', 'exile', 'pardon', 'war', 'discovery', 'monument', 'castaway', 'return', 'departure', 'elder-fall', 'seizure', 'secret-out', 'taboo-broken', 'sign', 'red-tide', 'wildfire', 'stranding', 'feat', 'scapegoat']);

/** May this event be mentioned as plain fact? */
export function standing(v: Village, e: TrueEvent): Standing {
  switch (e.type) {
    case 'affair': case 'blackmail': case 'input': case 'jilted': case 'loan': return 'secret';
    // The lie is public, the liar is not. See `slur`.
    case 'plot': return 'secret';
    case 'theft': if (!e.data['caught']) return 'secret'; break;
    case 'moved-stones': if (!e.data['noticed']) return 'secret'; break;
    case 'false-accusation': return 'changed';
    case 'birth': if (e.data['hidden']) return 'secret'; break;
    default: break;
  }
  if (e.data['thing'] !== undefined) {
    // The life of an object is remembered as long as its story is, and as that story has it.
    const b = storyOfThing(v, Number(e.data['thing']));
    if (!b) return v.year - e.year > 12 ? 'forgotten' : e.type === 'find' && e.data['why'] !== 'visiting' ? 'known' : 'forgotten';
    const c = b.version.claim, t = c.lore!.turn;
    if (b.root.id === e.id) return unchanged(c, v.w.versions[b.thread]!.claim) ? 'known' : 'changed';
    if (e.id < b.root.id) return 'forgotten';
    // A claim by the finder's kin would give away who that was.
    if (e.type === 'thing-quarrel' && ['kin', 'field'].includes(String(e.data['over'])) && !unchanged({ ...c, marvel: null }, v.w.versions[b.thread]!.claim)) return 'changed';
    const main = e.who[0]!.person;
    if (t && t.year === e.year && t.who?.person !== undefined && !e.who.some((x) => x.person === t.who!.person)) return 'changed';
    // Whoever is now said to have found it cannot also be seen finding it again.
    return e.type === 'find' && c.who?.person === main ? 'changed' : 'known';
  }
  const b = v.byRoot.get(e.id);
  if (b) {
    const first = v.w.versions[b.thread]!.claim;
    return unchanged(b.version.claim, first) ? 'known' : 'changed';
  }
  // Absorbed into another story, which now tells it differently.
  for (const x of v.beliefs.values()) if (x.version.roots.includes(e.id)) return 'changed';
  // A murder nobody can solve is still a murder people talk about, but only while they do.
  if (NEEDS_MEMORY.has(e.type) && v.year - e.year > 12) return 'forgotten';
  if (e.type === 'murder' && e.data['hidden']) return 'secret';
  return 'known';
}

/** The story most people tell about an object, if anyone still tells one. */
export const storyOfThing = (v: Village, thing: Id): Belief | null => v.lore.get(thing) ?? null;

/** Families a claim speaks of. */
export function familiesOf(v: Village, c: Claim): Id[] {
  const out: Id[] = [];
  for (const f of [c.who, c.to, c.because?.who]) {
    const id = f?.family ?? (f?.person !== undefined ? v.w.people[f.person]!.family : undefined);
    if (id !== undefined && !out.includes(id)) out.push(id);
  }
  return out;
}

/** Children the village counts as this person's. Hidden fathers stay hidden. */
export const childrenOf = (v: Village, p: Person): Person[] =>
  v.w.people.filter((x) => x.mother === p.id || x.reputedFather === p.id);

export const activeCustoms = (v: Village): Custom[] => v.w.customs.filter((c) => c.ended === null);

/** The latest slur against an elder that is still going round, without its author. */
export function slur(v: Village): TrueEvent | null {
  for (let i = v.w.events.length - 1; i >= 0; i--) {
    const e = v.w.events[i]!;
    if (e.year < v.year - 12) return null;
    if (e.type === 'plot') return e;
  }
  return null;
}
