/**
 * What a language has to bring. Shared code decides what is told, to whom and in which order, and hands over facts. All words, and
 * everything about how words behave, are here: articles, plurals, gender, numerals, quotation marks, spaces. Nothing outside
 * `src/lang/<code>` may build a sentence, or search one by the rules of a language.
 */
import type { Claim, Custom, Id, PlaceKind, Trait, TrueEvent, WorldState } from '../engine/types.ts';
import type { Pen } from '../finale/pen.ts';
import type { Village } from '../news/known.ts';
import type { Bank } from '../news/types.ts';
import type { Card, Note } from '../talk/card.ts';
import type { Profile } from '../talk/words.ts';
import type { ui } from './en/ui.ts';
import type { About } from './about.ts';
import type { Called, Facts } from './facts.ts';

/** What people call somebody when half the lane has the same surname: after a trait, or the one with this number out of 24. */
export type Byname = { trait: Trait } | { nth: number };
export const BYNAMES = 24;
/** The traits that can give a byname. */
export const NAMING = ['wrathful', 'bold', 'generous', 'pious', 'curious', 'proud', 'stern', 'sly', 'restless', 'boastful', 'greedy'] as const satisfies readonly Trait[];

/**
 * The engine stores names in English letters. Each language shows them in one fixed way, worked out from the stored name and nothing
 * else, so that a name is always written the same, and two names never become one.
 */
export interface Names {
  /** First name, family, and "the Second" from the second on. */
  full(given: string, family: string, ord: number, by: Byname | null, sex: 'f' | 'm'): string;
  given(name: string): string;
  family(name: string): string;
  place(name: string): string;
  village(name: string): string;
  island(name: string): string;
  sickness(name: string): string;
  /** An heirloom. */
  item(name: string): string;
  food(name: string): string;
  /** What a village takes an object for: the name it gives it. Always the same words, so that it can be looked for in print. */
  reading(kind: string, reading: string): string;
}

export interface News {
  /** The fragments, by slot. */
  bank: Bank;
  /** What the player reads about an object when choosing, and about a place. */
  hints: Readonly<Record<string, string>>;
  spots: Readonly<Record<PlaceKind, string>>;
  /** Words for a hole, which may hold person marks. Nothing if there is no fact for it. */
  hole(name: string, f: Facts, v: Village): string | null | undefined;
  /** A belief as a clause, for a line such as "They say that {story}." */
  story(v: Village, c: Claim): string;
  /** What a custom was called in a year (null: today). `as` is the thing by which the story around it goes. */
  custom(v: Village, c: Custom, year: number | null, as: Called | null): string;
  /** What a faith is a faith in, for the name of a paper. */
  faith(v: Village, c: Custom): string;
  /** Sentences, one after the other. */
  join(sentences: readonly string[]): string;
  /** The last touch, once all names are in: capitals, contractions, quotation marks. */
  finish(text: string): string;
  /** A name picked for the paper, as it stands at the head of it. */
  title(text: string): string;
  /** May the paper keep this name? Not if it has the name of another faith in it. */
  keepsTitle(title: string, faith: string | undefined): boolean;
  /** Are these words in the text? */
  mentions(text: string, words: string): boolean;
  /** Does the second headline only say the first one again? */
  echoes(a: string, b: string): boolean;
  /** Does a finished text use this name of a thing, or this short description? */
  uses(text: string, words: string): boolean;
  /** The first sentence of a line that goes on after it, or nothing if it is all one sentence. */
  opening(text: string): string | undefined;
  /** Has this old headline been quoted in the text? */
  cites(text: string, headline: string): boolean;
}

/** Plain sentences about true events and about beliefs. People are marks (see `mark` in facts.ts). */
export interface Report {
  /** Somebody's whole name, without a byname. No two people have the same. */
  name(w: WorldState, id: Id): string;
  /** A true event, by the names of all who were in it: one or two sentences. */
  event(w: WorldState, e: TrueEvent): string;
  /** The same in a few words, to follow "over" or "about": "the theft of a pot in year 41". Nothing if there is no short way to say it. */
  brief(w: WorldState, e: TrueEvent): string | null;
  /** A belief in full, in one to three sentences. */
  belief(w: WorldState, c: Claim): string;
}

/** What every object truly was. Only the player ever reads this. */
export interface ObjectTruth {
  head: string;
  /** What it is for. */
  what: readonly [string, string];
  /** Each of the village's readings beside the truth. */
  near: Readonly<Record<string, string>>;
  /** What it does that frightens people, for `{woke}`. */
  woke?: string;
  /** For one that is still on the island at the end. `away` takes its place where that would only be so on dry land and out of doors. */
  stays: string; away?: string;
}
export type Part = 'things' | 'things-rest' | 'things-little' | 'legends' | 'began' | 'rules' | 'secrets' | 'heads';
/** The line above the title of an entry, or a title that is only a date. */
export type Kicker =
  | { is: 'year' | 'after' | 'unprinted' | 'village'; year: number }
  | { is: 'years'; from: number; to: number }
  | { is: 'headline'; year: number; text: string }
  | { is: 'custom'; custom: Custom }
  /** Where an object was left, and what the paper called it: the names in order, or how it was not named. */
  | { is: 'left'; place: Id; year: number; names: readonly string[] | 'not-found' | 'in-passing' | 'only-small-print' | 'named-in-small-print' | 'never-named' };
/** What a mark on the map stands for. */
export type Label = { is: 'landed' } | { is: 'happened'; headline: string } | { is: 'killed'; person: Id } | { is: 'stones' } | { is: 'left' | 'now'; kind: string };

export interface Corrections {
  /** The lines, by slot. */
  lines: Readonly<Record<string, readonly string[]>>;
  objects: Readonly<Record<string, ObjectTruth>>;
  /** For every marvel: what this page has to say about it, and what the teller put in. */
  marvels: Readonly<Record<string, readonly [correction: string, put: string]>>;
  parts: Readonly<Record<Part, string>>;
  /** Words for the small headings of the page. */
  page: { title: string; happened(year: number): string; told(year: number): string; years(from: number, to: number): string };
  hole(name: string, f: Facts, p: Pen): string | null | undefined;
  /** Puts the values into a line. Whatever a sentence start does to a word happens here. */
  write(line: string, value: (hole: string) => string): string;
  kicker(k: Kicker, p: Pen): string;
  label(l: Label, p: Pen): string;
  /** The name of a custom, as a title. */
  custom(p: Pen, c: Custom): string;
  /** An old headline, ready to stand between quotation marks. */
  quoted(headline: string): string;
  /** Does the headline give this number? */
  counts(headline: string, n: number): boolean;
  /** Is there talk of something printed in these lines? */
  ofPaper(kicker: string, lines: readonly string[]): boolean;
}

/** For the villagers one can visit. All of it is made from a card (see src/talk/card.ts), and may say nothing that is not on it. */
export interface Talk {
  /** A belief as the villager tells it: like `Report.belief`, and the names may be marks or written out by `Report.name`. */
  belief(w: WorldState, c: Claim): string;
  /** Two families with a feud between them. They arrive as the engine has them. */
  families(a: string, b: string): string;
  /** What a faith asks for, and who keeps it: the villager, somebody else, or nobody. */
  faith(keeper: 'you' | { name: string } | null): string;
  /** Beside a name in the list of those who are at home. */
  neighbor(age: number, note: Note | null): string;
  profile(c: Card): Profile;
  /** Three questions for somebody who can think of none. */
  openers(c: Card): string[];
  /** Tells a language model who it is, in this language, and that it is to answer in it. */
  character(c: Card): string;
}

/** The same shape with any words in it. */
type Shape<T> = T extends string ? string : T extends (...a: infer A) => infer R ? (...a: A) => Shape<R> : T extends object ? { [K in keyof T]: Shape<T[K]> } : T;
/** The words of the page itself. English has the pattern, and TypeScript holds the others to it. */
export type Ui = Shape<typeof ui>;

export interface Language {
  about: About;
  names: Names;
  report: Report;
  news: News;
  finale: Corrections;
  talk: Talk;
  ui: Ui;
  /** The parts of a line in large letters between which it may be broken, for a script without spaces. Put together they are the line. */
  pieces?(line: string): string[];
}
