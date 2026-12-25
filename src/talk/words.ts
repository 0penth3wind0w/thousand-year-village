/** Which of a language's lines a card asks for. The profile and the request both go by this, so that they agree. */
import type { WantKind } from '../engine/types.ts';
import type { Card, Tie } from './card.ts';

/** The written profile: what the game itself can say about a villager. It needs no connection and is always there. */
export interface Profile { name: string; line: string; paragraphs: string[]; stories: { heading: string; lines: string[] } | null }
/** Lines for the profile, and one for a language model. */
export interface Lines { profile: readonly string[]; plain: string }
export interface Want extends Lines {
  /** Used only when there is somebody to name. */
  named?: string; whom?: string;
  /** For an elder, for those who came over the sea, and for those who are married already. */
  elder?: Lines; stranger?: Lines; wed?: Lines;
}
/** What a villager keeps quiet about, said by the profile, and named for a language model. */
export interface Avoided { profile: string; plain: string }

/** One villager is visited in each century, so taking the lines in turn keeps them from coming back too soon. */
export const turn = <T>(lines: readonly T[], n: number): T => lines[n % lines.length]!;
/** What somebody is to the villager, if they are kin. Names are whole and carry a number, so no two are the same. */
export const tieTo = (c: Card, name: string): Tie | null => c.kin.find((k) => k.name === name)?.tie ?? null;
export const married = (c: Card): boolean => c.kin.some((k) => k.tie === 'wife' || k.tie === 'husband');

/** What the villager wants, in the words that fit them. */
export function wanted(c: Card, wants: Readonly<Record<WantKind, Want>>): { profile: string; plain: string } {
  const w = wants[c.want.kind], way = c.avoids.way, one = (x: Lines): { profile: string; plain: string } => ({ profile: turn(x.profile, way), plain: x.plain });
  if (c.want.whom && w.whom) return { profile: w.named ?? turn(w.profile, way), plain: w.whom };
  if (w.wed && married(c)) return one(w.wed);
  if (w.stranger && c.stranger) return one(w.stranger);
  if (w.elder && c.office === 'elder') return one(w.elder);
  return one(w);
}
