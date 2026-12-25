/**
 * Everything that may leave the game about one villager, and nothing else. The request to a language model and the
 * written profile are both made from a card alone, so neither can say what is not on it.
 *
 * Never on a card: what truly happened, where a story came from (who told it first, what was changed, how old it is), who
 * a secret is about or what sort of secret it is, a father nobody knows of, and what an object is called in our world.
 */
import type { Claim, Id, Person, SecretKind, Trait, WantKind, WorldState } from '../engine/types.ts';
import { activeCustoms, childrenOf, survey } from '../news/known.ts';
import type { Voice } from '../news/types.ts';
import { YEARS_PER_ISSUE } from '../news/press.ts';
import { customCalled, moralWords } from '../news/vars.ts';
import { tell } from '../report/tell.ts';
import { craftName, full } from '../report/words.ts';

/** What a villager would rather not talk about. Each stands for more than one sort of secret, so that none gives itself away. */
export type Topic = 'nights' | 'heart' | 'house' | 'troubles';
const TOPIC: Record<SecretKind, Topic> = {
  fear: 'nights', doubt: 'nights', love: 'heart', affair: 'heart', child: 'heart', theft: 'house', hoard: 'house', saw: 'troubles', coward: 'troubles', murder: 'troubles',
};
export type Tie = 'mother' | 'father' | 'wife' | 'husband' | 'daughter' | 'son' | 'sister' | 'brother';
export interface Kin { tie: Tie; name: string; now: 'here' | 'dead' | 'gone' }
export interface Card {
  /** First name, and the whole of it. */
  first: string; name: string; sex: 'f' | 'm'; age: number;
  /** Named openly by the village. */
  office: 'elder' | 'editor' | null;
  traits: Trait[];
  want: { kind: WantKind; whom: string | null };
  grudges: { against: string; how: 'deep' | 'firm' | 'small'; old: boolean }[];
  kin: Kin[];
  /** Came to the island over the sea, and has no kin in its past. */
  stranger: boolean;
  /** Stories exactly as this person tells them, best remembered first. */
  beliefs: { text: string; faint: boolean }[];
  /** Of the people named in those stories: who still lives on the island, whether others do not, and whether this person is one of them. */
  named: { living: string[]; gone: boolean; self: boolean };
  /** `way` only varies the words. It depends on the century, and not on the secret. */
  avoids: { topic: Topic; way: number };
  era: {
    year: number; village: string; island: string; people: number; elder: string | null; mood: Voice; hungry: boolean;
    feuds: string[]; rules: { name: string; rule: string }[]; crafts: string[];
  };
}

/** Nobody younger is asked. */
export const OF_AGE = 18;
export const mayBeAsked = (w: WorldState, id: Id, year: number): boolean => w.alive.includes(id) && year - w.people[id]!.born >= OF_AGE;

const RULES = 6, KIN = 7;

/** `year` is the last finished year, `mood` and `editor` are those of the paper just printed. The world is only read. */
export function cardOf(w: WorldState, id: Id, year: number, mood: Voice, editor: Id | null): Card {
  const p = w.people[id]!, v = survey(w, year, p), s = p.secret;
  const now = (x: Person): Kin['now'] => (x.died !== null ? 'dead' : x.left !== null ? 'gone' : 'here');
  const kin = (tie: [f: Tie, m: Tie], x: Person): Kin => ({ tie: x.sex === 'f' ? tie[0] : tie[1], name: full(w, x.id), now: now(x) });
  // The father the village believes in, and brothers and sisters by the same reckoning.
  const parents = [p.mother, p.reputedFather].flatMap((x) => (x === null ? [] : [w.people[x]!]));
  const siblings = w.people.filter((x) => x.id !== id && ((p.mother !== null && x.mother === p.mother) || (p.reputedFather !== null && x.reputedFather === p.reputedFather)));
  const near = (xs: Person[]): Person[] => [...xs].sort((a, b) => Number(now(a) !== 'here') - Number(now(b) !== 'here') || a.born - b.born || a.id - b.id).slice(0, KIN);
  const ownWant = p.want.person === undefined ? null : w.people[p.want.person]!;
  // A sweetheart may be the secret itself, or too young to be spoken of like that.
  const quiet = ownWant !== null && (ownWant.id === s.person || (p.want.kind === 'love' && (year - ownWant.born < OF_AGE || p.spouse !== null)));
  /** Too near to what this person hides: told by them, it would be a lie or a slip. */
  const close = (root: Id): boolean => s.event !== undefined && (root === s.event || w.events[root]!.causes.some((c) => c.kind === 'event' && c.event === s.event));
  const beliefs = [...p.memory].filter((m) => !w.versions[m.version]!.roots.some(close)).sort((a, b) => b.strength - a.strength || a.thread - b.thread);
  const claims = beliefs.map((m) => w.versions[m.version]!.claim), figures = (k: Claim): (Id | undefined)[] => [k.who?.person, k.to?.person, k.because?.who.person, k.lore?.turn?.who?.person];
  const inThem = [...new Set(claims.flatMap(figures))].filter((x) => x !== undefined), others = inThem.filter((x) => x !== id).map((x) => w.people[x]!), alive = others.filter((x) => now(x) === 'here');
  return {
    first: p.name, name: full(w, id), sex: p.sex, age: year - p.born,
    office: w.elder === id ? 'elder' : editor === id ? 'editor' : null,
    traits: [...p.traits],
    want: { kind: p.want.kind, whom: ownWant && !quiet && now(ownWant) === 'here' ? full(w, ownWant.id) : null },
    grudges: [...p.grudges].filter((g) => now(w.people[g.against]!) === 'here').sort((a, b) => b.weight - a.weight || a.against - b.against).slice(0, 4)
      .map((g) => ({ against: full(w, g.against), how: g.weight >= 6 ? 'deep' : g.weight >= 3 ? 'firm' : 'small', old: g.inheritedFrom !== undefined })),
    kin: [
      ...parents.map((x) => kin(['mother', 'father'], x)),
      ...(p.spouse === null ? [] : [kin(['wife', 'husband'], w.people[p.spouse]!)]),
      ...near(childrenOf(v, p)).map((x) => kin(['daughter', 'son'], x)),
      ...near(siblings).map((x) => kin(['sister', 'brother'], x)),
    ],
    stranger: p.origin === 'castaway',
    beliefs: beliefs.map((m) => ({ text: tell(w, w.versions[m.version]!.claim), faint: m.strength < 0.4 })),
    named: { living: alive.map((x) => full(w, x.id)), gone: alive.length < others.length, self: inThem.includes(id) },
    avoids: { topic: TOPIC[s.kind], way: Math.floor(year / YEARS_PER_ISSUE) + w.seed % 12 },
    era: {
      year, village: w.village, island: w.island, people: w.alive.length, elder: w.elder === null ? null : full(w, w.elder), mood, hungry: w.famine !== null,
      feuds: w.feuds.map((f) => `${w.families[f.a]!.name} and ${w.families[f.b]!.name}`),
      rules: activeCustoms(v).slice(-RULES).map((c) => ({ name: customCalled(v, c), rule: c.kind === 'religion' ? '' : moralWords(v, c.moral) })),
      crafts: Object.keys(w.crafts).map(craftName),
    },
  };
}

export interface Neighbor { id: Id; name: string; note: string }
/** Who can be visited: a few that stand out for reasons anybody could see, and then everybody by family. */
export function atHome(w: WorldState, year: number, editor: Id | null): { known: Neighbor[]; rest: Neighbor[] } {
  const all = w.alive.filter((id) => mayBeAsked(w, id, year)).map((id) => w.people[id]!), notes = new Map<Id, string>();
  const say = (id: Id | null | undefined, note: string): void => { if (id !== null && id !== undefined && all.some((p) => p.id === id) && !notes.has(id)) notes.set(id, note); };
  say(w.elder, 'the elder');
  say(editor, 'prints the paper');
  for (const c of w.customs) if (c.ended === null) say(c.keeper, 'keeps the faith');
  const byAge = [...all].sort((a, b) => a.born - b.born || a.id - b.id);
  say(byAge[0]?.id, 'the oldest');
  const entry = (p: Person): Neighbor => ({ id: p.id, name: full(w, p.id), note: `${year - p.born}${notes.has(p.id) ? `, ${notes.get(p.id)}` : ''}` });
  const house = (p: Person): string => w.families[p.family]!.name;
  return {
    known: [...notes.keys()].map((id) => entry(w.people[id]!)),
    rest: all.filter((p) => !notes.has(p.id)).sort((a, b) => (house(a) < house(b) ? -1 : house(a) > house(b) ? 1 : a.born - b.born || a.id - b.id)).map(entry),
  };
}
