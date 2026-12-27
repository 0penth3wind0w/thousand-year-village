/**
 * What is kept of a village. A finished world is about 5 MB, so it is not kept: the recipe (seed, choices, engine)
 * makes the same history again. What was printed is kept word for word, with whatever the press added to its archive
 * for each issue, because a later edition of the game may have other sentences.
 */
import type { Place } from '../engine/types.ts';
import type { Finale } from '../finale/types.ts';
import type { Code } from '../lang/about.ts';
import { writeChoices, type Choice } from '../news/offer.ts';
import type { Archive, Issue } from '../news/types.ts';

/** What the press remembered because of one issue. */
export type Added = Pick<Archive, 'used' | 'printed' | 'versions' | 'papers' | 'open' | 'founding' | 'buried'>;
export interface Page {
  issue: Issue | null; added: Added;
  /** When it was printed. The timer will need it. */
  at: number;
  /** The year in which the last of them died, if that had happened by then. */
  over: number | null;
  /** What could be left after it, so that the form does not have to wait for the world. */
  offer: { objects: string[]; places: number[] };
  /** After the last issue, what truly happened. */
  finale?: Finale;
}
export type Spot = Pick<Place, 'id' | 'name' | 'kind'>;
export interface Saved {
  /** 1 had no `lang`, and was always in English. 2 had no `also`: a village was in one language, and the same one in another was a second village. */
  format: 3;
  /** Goes up by one with each writing, so that a second tab is noticed. */
  rev: number;
  id: string; seed: number; engine: string; choices: Choice[];
  /** The language it was last read in, which is the one of `pages`. The history is the same in all of them. */
  lang: Code;
  /** The names as the engine has them. `Names` in the language says how they are written. */
  village: string; island: string; places: Spot[];
  /** The moment and the time zone in which the village was founded. Nothing reads the zone before there is a timer. */
  started: number; zone: string;
  /** By road: what was left before that issue, as text. Pages of a road not taken any more stay as well. */
  pages: Record<string, Page>;
  /** What was printed in the other languages. What is missing in one of them is printed there when somebody reads it. */
  also: Partial<Record<Code, Record<string, Page>>>;
}

/** Everything that was printed of a village, by language. */
export const papersOf = (s: Pick<Saved, 'lang' | 'pages' | 'also'>): [Code, Record<string, Page>][] => [[s.lang, s.pages], ...(Object.entries(s.also) as [Code, Record<string, Page>][])];
/** The same village for a page in this language. */
export function inLanguage(s: Saved, lang: Code): Saved {
  if (s.lang === lang) return s;
  const { [lang]: pages = {}, ...rest } = s.also;
  return { ...s, lang, pages, also: { ...rest, ...(Object.keys(s.pages).length > 0 ? { [s.lang]: s.pages } : {}) } };
}
/** Put in what was printed of the same village elsewhere. Where both have an issue, `over` says that the other one counts. True if anything came in. */
export function addPapers(s: Saved, from: Saved, over = false): boolean {
  let any = false;
  for (const [code, pages] of papersOf(from)) for (const [k, page] of Object.entries(pages)) {
    const mine = code === s.lang ? s.pages : (s.also[code] ??= {});
    if (mine[k] && !over) continue;
    any ||= !mine[k];
    mine[k] = page;
  }
  return any;
}

/** The road to issue `n`: everything that was left before it. */
export const road = (choices: readonly Choice[], n: number): string => writeChoices(Array.from({ length: n - 1 }, (_, i) => choices[i] ?? null));

/** Whether the first of two roads is the beginning of the second, or all of it. */
export const begins = (a: readonly Choice[], b: readonly Choice[]): boolean => a.length === 0 || `${writeChoices(b)},`.startsWith(`${writeChoices(a)},`);

/** How far the archive had got, so that afterwards what is new can be told from what is old. */
export function before(a: Archive): { used: Record<string, string>; printed: number; versions: Set<string>; papers: number; buried: number } {
  return { used: Object.fromEntries(Object.entries(a.used).map(([k, v]) => [k, v.join()])), printed: a.printed.length, versions: new Set(Object.keys(a.versions)), papers: a.papers.length, buried: a.buried.length };
}
export function added(a: Archive, was: ReturnType<typeof before>): Added {
  const copy = <T>(x: T): T => JSON.parse(JSON.stringify(x)) as T;
  return copy({
    used: Object.fromEntries(Object.entries(a.used).filter(([k, v]) => was.used[k] !== v.join())), printed: a.printed.slice(was.printed),
    versions: Object.fromEntries(Object.entries(a.versions).filter(([k]) => !was.versions.has(k))), papers: a.papers.slice(was.papers), open: a.open, founding: a.founding, buried: a.buried.slice(was.buried),
  });
}
export function add(a: Archive, more: Added): void {
  const x = JSON.parse(JSON.stringify(more)) as Added;
  Object.assign(a.used, x.used); Object.assign(a.versions, x.versions);
  a.printed.push(...x.printed); a.papers.push(...x.papers); a.buried.push(...x.buried);
  a.open = x.open; a.founding = x.founding;
}
