/**
 * What shared code hands to a language to fill a hole in a line: facts, and never words. `{a}` may become "Wod Tremick", "à Wod
 * Tremick" or "she", and which of these is for the language to say. A hole without a fact has no value, and a line with an empty
 * hole is not used. That is how a line is kept from saying something that is not so.
 */
import type { Claim, Custom, Id, Moral, Trait } from '../engine/types.ts';

export interface Moment { year: number; season: number }
/** An object, and the name it goes by. */
export interface Called { kind: string; reading: string }
export type Fact =
  /** It is so. A language may have a word for it, or a line may only ask for it: `{?small}` prints nothing. */
  | true
  /** Already words of this language: a story as a clause, a line that was picked before. */
  | string
  | { is: 'person'; id: Id }
  /** A whole family as somebody who does something. */
  | { is: 'family'; id: Id }
  /** One of a family, nobody knows which, or somebody nobody can name. */
  | { is: 'someone'; family: Id | null }
  /** The bare name of a family, as the engine has it. */
  | { is: 'surname'; name: string } | { is: 'surnames'; names: readonly string[] }
  | { is: 'pair'; ids: readonly [Id, Id] }
  | { is: 'place'; id: Id }
  | { is: 'number' | 'age' | 'year' | 'in-year' | 'people' | 'others' | 'years' | 'deaths' | 'children'; n: number }
  /** So many years before the paper came out, roughly. `span` is how long that is, and `ago` when it was. */
  | { is: 'ago' | 'span'; n: number }
  /** When something happened. `now` is the year of the paper. */
  | { is: 'when'; at: Moment; now: number }
  /** The same, told straight after something that happened at `from`. `again`: and that was itself told so. `odd`: for a little variety. */
  | { is: 'when-from'; at: Moment; now: number; from: Moment; again: boolean; odd: boolean }
  /** The same, for lines that never say "last spring". */
  | { is: 'when-plain'; at: Moment; now: number }
  /** What the village calls a thing, and what it takes it for. */
  | { is: 'reading' | 'gloss'; kind: string; reading: string }
  /** What a thing is used for: one of the three uses the engine lists for its kind. */
  | { is: 'use'; kind: string; use: number }
  /** Something taken or owed: `food`, `land`, or what the engine calls it. */
  | { is: 'goods'; what: string } | { is: 'item'; name: string }
  | { is: 'craft' | 'invention'; id: string }
  | { is: 'sickness'; name: string } | { is: 'food'; name: string }
  | { is: 'crime' | 'harvest' | 'origin' | 'blow' | 'pest' | 'slur' | 'omen'; of: string }
  /** The disaster in a story, and its year where that is worth saying. */
  | { is: 'disaster'; act: Claim['act']; year: number | null }
  /** Something a person is known for, told after the person has been named. */
  | { is: 'deed'; claim: Claim; person: Id }
  /** What a rule asks for. `kind`: the object it is about, if it is about one, and `reading` under which name. */
  | { is: 'rule'; moral: Moral; kind: string | null; reading: string | null }
  /** `as`: the thing by which the story around it goes, if there is one. */
  | { is: 'custom'; id: Id; year: number | null; as: Called | null }
  /** What a quarrel or a crime was over: the type of the event before it. */
  | { is: 'over'; what: string; kind: string | null; reading: string | null }
  // For the finale, which tells the truth.
  /** What an object really is, by the kind the engine lists. */
  | { is: 'object'; kind: string } | { is: 'objects'; kinds: readonly string[] }
  | { is: 'persons'; ids: readonly Id[] }
  /** Only the first name. */
  | { is: 'given'; name: string }
  /** What somebody was doing when they found it, and what somebody may be doing there one day. */
  | { is: 'errand' | 'passing'; of: string }
  | { is: 'times'; n: number }
  /** How often a quarrel got somebody the thing. */
  | { is: 'won'; n: number }
  | { is: 'trait'; trait: Trait }
  /** What a teller put into a story, and what a deed became by it. */
  | { is: 'marvel' | 'turned'; of: string }
  /** How somebody got rid of a thing, after the disaster people had died in. */
  | { is: 'cast'; how: string } | { is: 'died'; of: string; name: string | null }
  /** What an object does that frightens people. */
  | { is: 'woke'; kind: string }
  /** A faith, a feast or a rule. */
  | { is: 'sort'; of: Custom['kind'] }
  /** What somebody was paid not to say, and about whom. */
  | { is: 'secret'; of: string; person: Id | null }
  | { is: 'feast'; name: string }
  | { is: 'headline'; text: string; /** It gets quotation marks from the line, so it should bring none. */ bare: boolean };
export type Facts = Record<string, Fact | null | undefined>;
/** One sort of fact. */
export type FactOf<K extends string, F = Exclude<Fact, string | true>> = F extends { is: infer I } ? (K extends I ? Omit<F, 'is'> & { is: K } : never) : never;

const HOLE = /\{([^{}]+)\}/g;
/** Every hole of a line, conditions included. */
export const holes = (text: string): string[] => [...text.matchAll(HOLE)].map((m) => m[1]!);
/**
 * Fill a line, or null if a hole has no value. `{?name}` prints nothing, and only asks that there is such a fact. A language may
 * give a hole any form it likes: what stands between the braces goes to `hole` as it is.
 */
export function fill(text: string, facts: Facts, hole: (name: string) => string | null | undefined): string | null {
  const values = new Map<string, string>();
  for (const h of holes(text)) {
    if (values.has(h)) continue;
    const x = h.startsWith('?') ? (facts[h.slice(1)] || hole(h.slice(1)) ? '' : null) : hole(h);
    if (x === null || x === undefined || (x === '' && !h.startsWith('?'))) return null;
    values.set(h, x);
  }
  return text.replace(HOLE, (_, h: string) => values.get(h)!);
}

/** A person in a text that is not finished. It becomes a name once the whole story is written. */
export const mark = (id: Id): string => `\u0001${id}\u0002`;
export const MARK = /\u0001(\d+)\u0002/g;
