import type { Id } from '../engine/types.ts';

/** Hand-written fragments: a key names the slot, `key@voice` holds the ones for one voice only. */
export type Bank = Readonly<Record<string, readonly string[]>>;

/** What a story or item rests on. Every one needs at least one. */
export type Source = { kind: 'belief'; version: Id } | { kind: 'event'; event: Id } | { kind: 'person'; person: Id } | { kind: 'custom'; custom: Id } | { kind: 'year'; year: number };

export type Voice = 'plain' | 'pious' | 'fearful' | 'legal' | 'festive' | 'mourning' | 'feuding' | 'hungry';

export interface Story {
  /** `thread-12` or `event-340`. The same story keeps its id from issue to issue. */
  id: string;
  /** The sort of story, used for variety: killing, legend, feud, faith... */
  kind: string;
  kicker: string;
  headline: string;
  deck: string | null;
  paragraphs: string[];
  sources: Source[];
  /** Ids of the fragments used, in order. */
  fragments: string[];
}
export type ItemKind =
  | 'founding' | 'obituary' | 'notice' | 'weather' | 'prices' | 'rumor' | 'wanted' | 'census' | 'old-pages' | 'unsettled' | 'editor' | 'things';
export interface Item { kind: ItemKind; heading: string; lines: string[]; sources: Source[]; fragments: string[] }

export interface Paper {
  name: string; motto: string; price: string; voice: Voice;
  /** The name on the last issue, when this one is new. */
  formerly: string | null;
  editor: Id; editorName: string;
}
export interface Issue {
  number: number; year: number; village: string; island: string;
  paper: Paper;
  /** The first story is the lead. */
  stories: Story[];
  items: Item[];
}

export interface Printed { id: string; kind: string; issue: number; year: number; headline: string; version: Id | null; families: Id[]; lead: boolean; /** For a story about an object, what was said of it. */ lore?: PrintedLore }
/** Old versions are not kept by the world, so the press remembers this much itself. */
export interface PrintedLore { name: string; reading: string; marvel: string | null; brought: boolean; mate: boolean }
/** Everything the press must remember between issues. Plain JSON, so a saved game can keep it. */
export interface Archive {
  /** Fragment id to the issue that last used it, and how often it has been used. */
  used: Record<string, [last: number, times: number]>;
  printed: Printed[];
  papers: Paper[];
  /** Stories the last issue called unsettled, which the next one looks at again. */
  open: { id: string; year: number }[];
  /** How the village began, as this paper last told it. */
  founding: { year: number; story: string; quoted: boolean } | null;
  /** People already given an obituary. */
  buried: Id[];
}
