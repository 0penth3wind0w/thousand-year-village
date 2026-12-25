/** The finale as plain data, so that a saved game can keep it and a later version can still show it. */
import type { Id } from '../engine/types.ts';

/**
 * What a line is, and what it rests on.
 * `true` happened: it cites true events. `told` was believed or printed: it cites a belief, or an event in which
 * somebody believed it. `retold` is about a retelling: who changed a story, and when. `paper` is about the ten issues.
 * `voice` is a remark, and names nobody and no year.
 */
export type LineKind = 'true' | 'told' | 'retold' | 'paper' | 'voice';
export interface Line {
  kind: LineKind; text: string;
  events: Id[]; versions: Id[];
  /** Everybody the line names. */
  people: Id[];
  /** Somebody the line clears: they were in none of the events it cites. */
  not?: Id;
}
/** One issue, or a run of issues, and what it printed. */
export interface Row { from: number; to: number; headline: string | null; lines: Line[] }
export type Block =
  | { type: 'text'; lines: Line[] }
  /** Century by century. */
  | { type: 'rows'; rows: Row[] }
  /** What happened, beside what was told. */
  | { type: 'pair'; year: number; truth: Line[]; told: Line[]; toldYear: number }
  /** Who changed the story, when and why. */
  | { type: 'steps'; lines: Line[] };
export interface Entry {
  id: string;
  /** The number or letter on the map. */
  mark: string | null;
  kicker: string; title: Line;
  blocks: Block[];
  /** Told in a few lines only. */
  brief: boolean;
}
export interface Section { id: string; title: string; intro: Line[]; entries: Entry[] }
export interface MapMark { place: Id; label: string; /** Where it is now, not where it was left. */ hollow?: boolean; entry: string; says: string }
export interface Finale {
  /** Changes when the shape of this record does. */
  format: 1;
  village: string; island: string; seed: number;
  /** Year the last inhabitant died, if they all did. */
  over: number | null;
  opening: Line[];
  marks: MapMark[];
  sections: Section[];
  ending: { title: string; paragraphs: Line[][] };
}
