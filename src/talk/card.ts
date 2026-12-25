/**
 * Everything that may leave the game about one villager, and nothing else. The request to a language model and the
 * written profile are both made from a card alone, so neither can say what is not on it.
 *
 * Never on a card: what truly happened, where a story came from (who told it first, what was changed, how old it is), who
 * a secret is about or what sort of secret it is, a father nobody knows of, and what an object is called in our world.
 */
import type { Act, Claim, Custom, Id, Person, SecretKind, Trait, Version, WantKind, WorldState } from '../engine/types.ts';
import { activeCustoms, childrenOf, survey } from '../news/known.ts';
import type { Paper, Voice } from '../news/types.ts';
import { YEARS_PER_ISSUE } from '../news/press.ts';
import { ruleFact } from '../news/vars.ts';
import { MARK, type Fact } from '../lang/facts.ts';
import type { Language } from '../lang/language.ts';

/** What a villager would rather not talk about. Each stands for more than one sort of secret, so that none gives itself away. */
export type Topic = 'nights' | 'heart' | 'house' | 'troubles';
const TOPIC: Record<SecretKind, Topic> = {
  fear: 'nights', doubt: 'nights', love: 'heart', affair: 'heart', child: 'heart', theft: 'house', hoard: 'house', saw: 'troubles', coward: 'troubles', murder: 'troubles',
};
export type Tie = 'mother' | 'father' | 'wife' | 'husband' | 'daughter' | 'son' | 'sister' | 'brother' | 'grandmother' | 'grandfather';
export interface Kin { tie: Tie; name: string; now: 'here' | 'dead' | 'gone'; small: boolean }
export interface Card {
  /** First name, and the whole of it. */
  first: string; name: string; sex: 'f' | 'm'; age: number;
  /** Named openly by the village. */
  office: 'elder' | 'editor' | 'keeper' | null;
  traits: Trait[];
  want: { kind: WantKind; whom: string | null };
  grudges: { against: string; how: 'deep' | 'firm' | 'small'; old: boolean }[];
  kin: Kin[];
  /** Came to the island over the sea, as somebody nobody knew or as the child of somebody who had left. */
  stranger: 'castaway' | 'returner' | null;
  /** Those who came in the same boat and are still here. */
  cameWith: string[];
  /** Stories exactly as this person tells them, best remembered first. */
  beliefs: { text: string; faint: boolean; /** It is about this very person. */ own: boolean }[];
  /** Of the people named in those stories: who still lives on the island, whether others do not, and whether this person is one of them. */
  named: { living: string[]; gone: boolean; self: boolean };
  /** `way` only varies the words. It depends on the century, and not on the secret. */
  avoids: { topic: Topic; way: number };
  era: {
    year: number; village: string; island: string; people: number; elder: string | null; mood: Voice; hungry: boolean;
    feuds: string[]; /** What the village paper is called. */ paper: string; rules: { name: string; rule: string }[]; crafts: string[];
  };
}

/** Nobody younger is asked. */
export const OF_AGE = 18;
export const mayBeAsked = (w: WorldState, id: Id, year: number): boolean => w.alive.includes(id) && year - w.people[id]!.born >= OF_AGE;

/** Below this, a child is spoken of as one. */
const SMALL = 12;
const RULES = 6, KIN = 7, HOARDED = new Set<Act>(['hoarded', 'guarded']);
/** What the paper of that year has to do with a villager. */
export type Printed = Pick<Paper, 'name' | 'voice'> & { editor: Id | null };

/** `year` is the last finished year, `paper` is the one just printed. The world is only read. */
export function cardOf(w: WorldState, id: Id, year: number, paper: Printed, L: Language): Card {
  const { voice: mood, editor } = paper, p = w.people[id]!, v = survey(w, year, p, L), s = p.secret, full = (x: Id): string => L.report.name(w, x);
  /** Names in place of marks. Whole ones: they are how a villager's own people are recognized. */
  const plain = (text: string): string => text.replace(MARK, (_, x: string) => full(Number(x))), called = (c: Custom): string => plain(L.news.custom(v, c, null, null)), word = (fact: Fact): string => plain(L.news.hole('x', { x: fact }, v) ?? '');
  const now = (x: Person): Kin['now'] => (x.died !== null ? 'dead' : x.left !== null ? 'gone' : 'here');
  const kin = (tie: [f: Tie, m: Tie], x: Person): Kin => ({ tie: x.sex === 'f' ? tie[0] : tie[1], name: full(x.id), now: now(x), small: now(x) === 'here' && year - x.born < SMALL });
  // The father the village believes in, and brothers and sisters by the same reckoning.
  const parents = [p.mother, p.reputedFather].flatMap((x) => (x === null ? [] : [w.people[x]!]));
  const siblings = w.people.filter((x) => x.id !== id && ((p.mother !== null && x.mother === p.mother) || (p.reputedFather !== null && x.reputedFather === p.reputedFather)));
  const near = (xs: Person[]): Person[] => [...xs].sort((a, b) => Number(now(a) !== 'here') - Number(now(b) !== 'here') || a.born - b.born || a.id - b.id).slice(0, Math.max(KIN, xs.filter((x) => now(x) === 'here').length));
  const ownWant = p.want.person === undefined ? null : w.people[p.want.person]!;
  // A sweetheart may be the secret itself, or too young to be spoken of like that.
  const quiet = ownWant !== null && (p.want.kind === 'love' && (ownWant.id === s.person || year - ownWant.born < OF_AGE || p.spouse !== null));
  /** Too near to what this person hides: told by them, it would be a lie or a slip. */
  const close = (root: Id): boolean => s.event !== undefined && (root === s.event || w.events[root]!.causes.some((c) => c.kind === 'event' && c.event === s.event));
  const slip = ({ claim: k, roots }: Version): boolean => {
    // Everybody knows of a famine. Somebody who had never heard of it would give the full cupboard away.
    if (s.kind === 'hoard') return HOARDED.has(k.act) || k.because?.deed === 'hid-food';
    // An affair can come out by a longer way, through a child.
    return roots.some(close) || (s.kind === 'affair' && k.act === 'betrayed' && s.person !== undefined && [k.who?.person, k.to?.person].includes(s.person));
  };
  const beliefs = [...p.memory].filter((m) => !slip(w.versions[m.version]!)).sort((a, b) => b.strength - a.strength || a.thread - b.thread);
  const claims = beliefs.map((m) => w.versions[m.version]!.claim), figures = (k: Claim): (Id | undefined)[] => [k.moral?.figure?.person, k.who?.person, k.to?.person, k.because?.who.person, k.lore?.turn?.who?.person];
  const customs = [...new Map(activeCustoms(v).map((c) => [called(c), c])).values()].slice(-RULES);
  const inThem = [...new Set([...claims.flatMap(figures), ...customs.flatMap((c) => [c.moral.figure?.person, c.keeper ?? undefined])])].filter((x) => x !== undefined), others = inThem.filter((x) => x !== id).map((x) => w.people[x]!), alive = others.filter((x) => now(x) === 'here');
  return {
    first: L.names.given(p.name), name: full(id), sex: p.sex, age: year - p.born,
    office: w.elder === id ? 'elder' : editor === id ? 'editor' : customs.some((c) => c.keeper === id) ? 'keeper' : null,
    traits: [...p.traits],
    want: { kind: p.want.kind, whom: ownWant && !quiet && now(ownWant) === 'here' ? full(ownWant.id) : null },
    grudges: [...p.grudges].filter((g) => now(w.people[g.against]!) === 'here').sort((a, b) => b.weight - a.weight || a.against - b.against).slice(0, 4)
      .map((g) => ({ against: full(g.against), how: g.weight >= 6 ? 'deep' : g.weight >= 3 ? 'firm' : 'small', old: g.inheritedFrom !== undefined })),
    kin: [
      ...parents.map((x) => kin(['mother', 'father'], x)),
      ...(p.spouse === null ? [] : [kin(['wife', 'husband'], w.people[p.spouse]!)]),
      ...near(childrenOf(v, p)).map((x) => kin(['daughter', 'son'], x)),
      ...near(siblings).map((x) => kin(['sister', 'brother'], x)),
      // Only those in the stories: a villager knows whose blood that was.
      ...parents.flatMap((x) => [x.mother, x.reputedFather]).filter((x) => x !== null && inThem.includes(x)).map((x) => kin(['grandmother', 'grandfather'], w.people[x!]!)),
    ],
    stranger: p.origin === 'castaway' || p.origin === 'returner' ? p.origin : null,
    cameWith: p.origin === 'castaway' ? w.people.filter((x) => x.id !== id && x.family === p.family && x.origin === 'castaway' && now(x) === 'here').map((x) => full(x.id)) : [],
    beliefs: beliefs.map((m) => ({ text: plain(L.talk.belief(w, w.versions[m.version]!.claim)), faint: m.strength < 0.4, own: [w.versions[m.version]!.claim].some((k) => [k.who?.person, k.to?.person, k.lore?.turn?.who?.person].includes(id)) })),
    named: { living: alive.map((x) => full(x.id)), gone: alive.length < others.length, self: inThem.includes(id) },
    avoids: { topic: TOPIC[s.kind], way: Math.floor(year / YEARS_PER_ISSUE) + w.seed % 12 },
    era: {
      year, village: L.names.village(w.village), island: L.names.island(w.island), people: w.alive.length, elder: w.elder === null ? null : full(w.elder), mood, hungry: w.famine !== null,
      feuds: w.feuds.map((f) => L.talk.families(w.families[f.a]!.name, w.families[f.b]!.name)),
      paper: paper.name, rules: customs.map((c) => ({ name: called(c), rule: c.kind !== 'religion' ? word(ruleFact(v, c.moral)) : L.talk.faith(c.keeper === null || now(w.people[c.keeper]!) !== 'here' ? null : c.keeper === id ? 'you' : { name: full(c.keeper) }) })),
      crafts: Object.keys(w.crafts).map((x) => word({ is: 'craft', id: x })),
    },
  };
}

export interface Neighbor { id: Id; name: string; note: string }
/** Why somebody stands out. */
export type Note = 'elder' | 'editor' | 'keeper' | 'oldest';
/** Who can be visited: a few that stand out for reasons anybody could see, and then everybody by family. */
export function atHome(w: WorldState, year: number, editor: Id | null, L: Language): { known: Neighbor[]; rest: Neighbor[] } {
  const all = w.alive.filter((id) => mayBeAsked(w, id, year)).map((id) => w.people[id]!), notes = new Map<Id, Note>(), full = (x: Id): string => L.report.name(w, x);
  const say = (id: Id | null | undefined, note: Note): void => { if (id !== null && id !== undefined && all.some((p) => p.id === id) && !notes.has(id)) notes.set(id, note); };
  say(w.elder, 'elder');
  say(editor, 'editor');
  for (const c of w.customs) if (c.ended === null) say(c.keeper, 'keeper');
  const byAge = [...all].sort((a, b) => a.born - b.born || a.id - b.id);
  say(byAge[0]?.id, 'oldest');
  const entry = (p: Person): Neighbor => ({ id: p.id, name: full(p.id), note: L.talk.neighbor(year - p.born, notes.get(p.id) ?? null) });
  const house = (p: Person): string => L.names.family(w.families[p.family]!.name);
  return {
    known: [...notes.keys()].map((id) => entry(w.people[id]!)),
    rest: all.filter((p) => !notes.has(p.id)).sort((a, b) => (house(a) < house(b) ? -1 : house(a) > house(b) ? 1 : a.born - b.born || a.id - b.id)).map(entry),
  };
}
