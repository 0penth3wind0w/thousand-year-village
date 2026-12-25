/** Counting repetition over the ten papers of one seed. */
import { width } from '../lang/width.ts';
import type { Issue } from './types.ts';

export interface Variety {
  seed: number; issues: number; stories: number[]; words: number[];
  /** Story kind to how many times it ran, and how many times it led. */
  kinds: Record<string, number>; leads: Record<string, number>; voices: Record<string, number>;
  /** Fragment id to uses. */
  used: Record<string, number>;
  /** Fragment ids used in stories, one for each use. */
  told: string[];
  /** Uses beyond the first, as a share of all uses: in stories, and in the small print. */
  repeatStories: number; repeatItems: number;
  /** Whole sentences that appear word for word more than once, outside headlines and quoted old headlines. */
  sameSentences: number; sameWithin: number;
  /** Stories that take up something an earlier issue printed. */
  followed: number; names: number;
}

/** Chinese and Japanese put no spaces between words. Two signs make about one. */
const words = (t: string): number => t.split(/\s+/).reduce((n, x) => n + Math.max(1, Math.round((width(x) - x.length) / 2)), 0);
const share = (ids: string[]): number => (ids.length === 0 ? 0 : (ids.length - new Set(ids).size) / ids.length);
/** How much of this village's stories a reader of the last one has already met, fragment by fragment. */
export const overlap = (now: Variety, last: Variety): number => {
  const met = new Set(last.told);
  return now.told.length === 0 ? 0 : now.told.filter((f) => met.has(f)).length / now.told.length;
};
const add = (o: Record<string, number>, k: string): void => { o[k] = (o[k] ?? 0) + 1; };

export function variety(seed: number, run: readonly (Issue | null)[]): Variety {
  const issues = run.filter((i): i is Issue => i !== null);
  const kinds: Record<string, number> = {}, leads: Record<string, number> = {}, voices: Record<string, number> = {}, used: Record<string, number> = {};
  const inStories: string[] = [], inItems: string[] = [], sentences: string[] = [];
  const seen = new Set<string>();
  let followed = 0, sameWithin = 0;
  for (const i of issues) {
    add(voices, i.paper.voice);
    const here: string[] = [];
    i.stories.forEach((s, k) => {
      add(kinds, s.kind);
      if (k === 0) add(leads, s.kind);
      if (seen.has(s.id)) followed++;
      const real = s.fragments.filter((f) => !f.startsWith('kicker'));
      inStories.push(...real); here.push(...real);
      sentences.push(...s.paragraphs.flatMap((p) => p.split(/(?<=[.!?](?:\u201d|\s?\u00bb)?)\s|(?<=[\u3002\uff01\uff1f][\u300d\u300f]?)(?![\u300d\u300f])/)).filter((x) => words(x) > 5));
    });
    for (const s of i.stories) seen.add(s.id);
    sameWithin += here.length - new Set(here).size;
    for (const x of i.items) inItems.push(...x.fragments.filter((f) => !f.startsWith('head.')));
  }
  for (const f of [...inStories, ...inItems]) add(used, f);
  return {
    seed, issues: issues.length, stories: issues.map((i) => i.stories.length), kinds, leads, voices, used, told: inStories,
    words: issues.map((i) => [...i.stories.flatMap((s) => [s.headline, ...s.paragraphs]), ...i.items.flatMap((x) => x.lines)]).map((xs) => xs.reduce((n, x) => n + words(x), 0)),
    repeatStories: share(inStories), repeatItems: share(inItems), sameSentences: share(sentences), sameWithin,
    followed, names: new Set(issues.map((i) => i.paper.name)).size,
  };
}
