/**
 * One game: the seed, what was left after each issue, and the papers printed so far. An issue depends only on the
 * choices before it, so a changed choice keeps every issue up to that one. What has been printed is never printed
 * again: a game that comes out of a save shows its old papers, and the world lives its history again behind them.
 */
import { createWorld, ENGINE_VERSION, load, runThrough, save } from '../engine/index.ts';
import { objectKind, type ObjectKind } from '../engine/objects.ts';
import type { WorldState } from '../engine/types.ts';
import { finaleOf } from '../finale/index.ts';
import type { Finale } from '../finale/types.ts';
import { offer, readChoices, writeChoices, type Choice } from '../news/offer.ts';
import { leave } from '../news/play.ts';
import { ISSUES, newArchive, printIssue, YEARS_PER_ISSUE } from '../news/press.ts';
import type { Archive, Issue } from '../news/types.ts';
import type { Language } from '../lang/language.ts';
import { add, added, before, begins, papersOf, road, type Page, type Saved, type Spot } from './pages.ts';

/** The page after the last issue. */
export const FINALE = ISSUES + 1;

export class Game {
  readonly seed: number;
  /** What its papers are written in. */
  readonly L: Language;
  /** Printed by another engine, which told other histories. It can be read, and not gone on with. */
  readonly frozen: boolean;
  choices: Choice[] = [];
  /** Everything a save holds, apart from the choices. */
  readonly book: Omit<Saved, 'choices'>;
  private world: WorldState | null = null;
  /** The last finished year of the world, and the years in which it was put aside so as to come back to it. */
  private year = 0;
  private stood: string[] = [];
  /** A second life of the same history, for a look at a year that was not put aside. */
  private past: { key: string; world: WorldState; year: number } | null = null;
  private readonly clock: () => number;

  constructor(from: Saved | { seed: number; choices: readonly Choice[]; zone?: string }, clock: () => number, L: Language) {
    if ('pages' in from && from.lang !== L.about.code) throw new Error(`These papers are in another language: ${from.lang}`);
    this.seed = from.seed;
    this.L = L;
    this.clock = clock;
    this.choices = [...from.choices];
    if ('pages' in from) { const { choices: _, ...book } = from; this.book = book; } else {
      const w = createWorld(from.seed), started = clock();
      this.world = w;
      this.book = { format: 3, rev: 0, id: `${from.seed}-${started.toString(36)}`, seed: from.seed, engine: ENGINE_VERSION, lang: L.about.code, village: w.village, island: w.island, places: spots(w), started, zone: from.zone ?? '', pages: {}, also: {} };
    }
    this.frozen = this.book.engine !== ENGINE_VERSION;
  }
  saved(): Saved { return { ...this.book, choices: this.choices }; }

  page(n: number): Page | null { return (n <= this.choices.length + 1 || this.over ? this.book.pages[road(this.choices, n)] : undefined) ?? null; }
  issue(n: number): Issue | null { return this.page(n)?.issue ?? null; }
  /** How many issues of this road are there to be read. */
  get printed(): number { let n = 0; while (n < ISSUES && this.book.pages[road(this.choices, n + 1)] && (n <= this.choices.length || this.over)) n++; return n; }
  /** Nobody is left to find anything. */
  get over(): boolean { return this.lastPage !== null; }
  /** The first issue that nobody was left to print. */
  get lastPage(): number | null {
    for (let n = 1; n <= Math.min(ISSUES, this.choices.length + 1); n++) if ((this.book.pages[road(this.choices, n)]?.over ?? null) !== null) return n;
    return null;
  }
  /** The last issue there is any point in turning to. */
  get end(): number { return this.lastPage ?? ISSUES; }
  /** The last issue that can be printed before the player has to choose again. */
  get due(): number { return this.frozen ? this.printed : this.over ? this.lastPage! : Math.min(ISSUES, this.choices.length + 1); }
  /** The year that the world has got to. */
  get reached(): number { return this.year; }
  answered(n: number): boolean { return n >= this.end || this.choices.length >= n; }
  /** What truly happened. Null until the last issue has been printed. */
  get finale(): Finale | null { return this.page(this.end)?.finale ?? null; }
  /** Something still has to be worked out, if only the world behind papers that are already there. */
  get busy(): boolean { return !this.frozen && (this.printed < this.due || (this.year < this.due * YEARS_PER_ISSUE && this.finale === null)); }

  /** The other roads from issue `n` that were taken before, each as far as its papers go. */
  others(n: number): Choice[][] {
    const now = writeChoices(this.choices.slice(0, n)), out = new Map<string, Choice[]>();
    // A road that was read in another language is printed in this one when somebody goes there. A village of an older edition cannot do that.
    for (const pages of this.frozen ? [this.book.pages] : papersOf(this.book).map(([, x]) => x)) for (const k of Object.keys(pages)) {
      const cs = readChoices(k, ISSUES - 1);
      // A road is only as good as its papers: when room was short, the older ones may be gone.
      if (cs.length < n || !begins(this.choices.slice(0, n - 1), cs) || writeChoices(cs.slice(0, n)) === now || cs.some((_, i) => !pages[road(cs, i + 1)])) continue;
      const first = writeChoices(cs.slice(0, n));
      if (cs.length > (out.get(first)?.length ?? 0)) out.set(first, cs);
    }
    return [...out.values()];
  }

  offer(n: number): { objects: ObjectKind[]; places: Spot[] } {
    const o = this.page(n)!.offer;
    return { objects: o.objects.flatMap((id) => objectKind(id) ?? []), places: o.places.flatMap((id) => this.book.places[id] ?? []) };
  }
  /** Names as this language writes them. The save has them as the engine does. */
  get village(): string { return this.L.names.village(this.book.village); }
  get island(): string { return this.L.names.island(this.book.island); }
  placeName(id: number): string { const p = this.book.places[id]; return p ? this.L.names.place(p.name) : this.L.ui.choice.shore; }

  /** Live a few more years. True when that finished an issue that was not there before. */
  step(years: number): boolean {
    if (!this.busy) return false;
    const w = this.world ??= createWorld(this.seed), n = Math.floor(this.year / YEARS_PER_ISSUE), due = (n + 1) * YEARS_PER_ISSUE;
    if (n > 0 && this.year === n * YEARS_PER_ISSUE) {
      this.stood[n] ??= save(w);
      leave(w, n, this.choices[n - 1] ?? null);
    }
    this.year = Math.min(due, this.year + years);
    runThrough(w, this.year);
    if (this.year < due) return false;
    const key = road(this.choices, n + 1), had = this.book.pages[key];
    if (had && (had.finale || (n + 1 < ISSUES && had.over === null))) return false;
    // Stones are set up in the course of time. Printed once more in another language, the history must not take away those that came later.
    const now = spots(w), known = Object.values(this.book.also).some((x) => x[key]);
    if (!known || now.length >= this.book.places.length) this.book.places = now;
    const archive = this.archive(n), was = before(archive), issue = had ? had.issue : printIssue(w, archive, n + 1, this.L), o = offer(w, n + 1);
    const page: Page = had ?? { issue, added: added(archive, was), at: this.clock(), over: w.over, offer: { objects: o.objects.map((x) => x.id), places: o.places.map((p) => p.id) } };
    this.book.pages[key] = page;
    if (n + 1 === ISSUES || w.over !== null) page.finale = finaleOf({ world: w, archive: this.archive(n, page), issues: [...Array.from({ length: n }, (_, i) => this.issue(i + 1)), issue] }, this.L);
    return true;
  }
  /**
   * A copy of the world as issue `n` found it, for whoever wants to visit somebody there. If that year was not put aside, it
   * is lived again a few years at a time: null means that there is more to do. Nothing in the game is changed by it.
   */
  look(n: number, years: number): WorldState | null {
    const due = n * YEARS_PER_ISSUE, at = this.stood[n] ?? (this.world && this.year === due ? save(this.world) : undefined);
    if (at !== undefined) return load(at);
    const key = road(this.choices, n);
    if (this.past?.key !== key || this.past.year > due) this.past = { key, world: createWorld(this.seed), year: 0 };
    const p = this.past, last = Math.floor(p.year / YEARS_PER_ISSUE);
    if (last > 0 && p.year === last * YEARS_PER_ISSUE && p.year < due) leave(p.world, last, this.choices[last - 1] ?? null);
    p.year = Math.min(due, (last + 1) * YEARS_PER_ISSUE, p.year + years);
    runThrough(p.world, p.year);
    if (p.year < due) return null;
    this.past = null;
    return p.world;
  }
  /** The press's memory after `n` issues, put together from what each of them added. */
  private archive(n: number, last?: Page): Archive {
    const a = newArchive();
    for (let i = 1; i <= n; i++) add(a, this.book.pages[road(this.choices, i)]!.added);
    if (last) add(a, last.added);
    return a;
  }

  /** Change what was left. Issues printed before the first difference stay exactly as they were. */
  play(choices: readonly Choice[]): void {
    let same = 0;
    while (same < choices.length && same < this.choices.length && JSON.stringify(choices[same]) === JSON.stringify(this.choices[same])) same++;
    this.choices = [...choices];
    // The world has gone on from choices that no longer hold: take it back to the last paper before them.
    const good = (same + 1) * YEARS_PER_ISSUE;
    if (this.year > good || (this.year === good && this.world && this.world.inputs.some((i) => i.year > good))) this.back(same + 1);
    this.stood.length = Math.min(this.stood.length, same + 2);
  }
  private back(n: number): void {
    const at = this.stood[n];
    this.world = at === undefined ? null : load(at);
    this.year = at === undefined ? 0 : n * YEARS_PER_ISSUE;
  }
}
const spots = (w: WorldState): Spot[] => w.places.map(({ id, name, kind }) => ({ id, name, kind }));
