/**
 * One game on the page: the seed, what was left after each issue, and the papers printed so far.
 * An issue depends only on the choices before it, so a changed choice keeps every issue up to that one.
 */
import { offer, type Choice, type Offer } from '../news/offer.ts';
import { leave } from '../news/play.ts';
import { advance, ISSUES, openPress, type Press } from '../news/press.ts';
import type { Issue } from '../news/types.ts';

export class Game {
  readonly seed: number;
  choices: Choice[] = [];
  private press: Press;
  /** The press as it stood after each issue, before anything was left. A saved game could keep the last one. */
  private stood: string[] = [];

  constructor(seed: number, choices: readonly Choice[]) {
    this.seed = seed;
    this.press = openPress(seed);
    this.choices = [...choices];
  }
  issue(n: number): Issue | null { return this.press.issues[n - 1] ?? null; }
  get printed(): number { return this.press.issues.length; }
  get reached(): number { return this.press.reached; }
  /** Nobody is left to find anything. */
  get over(): boolean { return this.press.world.over !== null; }
  /** The last issue that can be printed before the player has to choose again. */
  get due(): number { return this.over ? ISSUES : Math.min(ISSUES, this.choices.length + 1); }
  answered(n: number): boolean { return n >= ISSUES || this.choices.length >= n || (this.over && this.printed >= n); }
  offer(n: number): Offer { return offer(this.press.world, n); }
  placeName(id: number): string { return this.press.world.places[id]?.name ?? 'the shore'; }

  /** Work out a few more years. True when that finished an issue. */
  step(years: number): boolean {
    const n = this.press.issues.length;
    if (n >= this.due) return false;
    if (n > 0 && this.press.reached === this.press.issues.length * 100) leave(this.press.world, n, this.choices[n - 1] ?? null);
    if (!advance(this.press, years)) return false;
    this.stood[n + 1] = JSON.stringify(this.press);
    return true;
  }
  /** Change what was left. Issues printed before the first difference stay exactly as they were. */
  play(choices: readonly Choice[]): void {
    let same = 0;
    while (same < choices.length && same < this.choices.length && JSON.stringify(choices[same]) === JSON.stringify(this.choices[same])) same++;
    const longer = same === this.choices.length;
    this.choices = [...choices];
    if (longer) return;
    const keep = Math.min(same + 1, this.printed);
    this.press = keep === 0 ? openPress(this.seed) : JSON.parse(this.stood[keep]!) as Press;
    this.stood.length = Math.min(this.stood.length, keep + 1);
  }
}
