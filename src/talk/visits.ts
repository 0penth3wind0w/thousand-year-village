/**
 * The visits: who was asked in which century, and what was said. They are kept beside the villages and never inside a
 * save, so a visit cannot change a village, its papers or its address. No key is ever in here.
 */
import type { Id } from '../engine/types.ts';
import type { Store } from '../save/shelf.ts';
import type { Card } from './card.ts';
import { messagesFor } from './prompt.ts';
import { profileOf } from './profile.ts';

export const QUESTIONS = 5, LONGEST_QUESTION = 300, LONGEST_ANSWER = 1200;
/** `whole`, or cut short by the length allowed, by the reader, or by a connection that broke. */
export type End = 'whole' | 'cut' | 'stopped' | 'lost';
export interface Exchange { q: string; a: string; end: End }
export interface Visit { who: Id; card: Card; talk: Exchange[] }

const PREFIX = 'interview:visit:';
/** One visit for each century of each road, since another road is another history. */
export const visitKey = (seed: number, engine: string, road: string, century: number): string => `${PREFIX}${seed}:${engine}:${century}:${road}`;

function read(text: string): Visit | null {
  try {
    const x = JSON.parse(text) as Visit;
    if (typeof x.who !== 'number' || !Array.isArray(x.talk) || !x.talk.every((t) => typeof t.q === 'string' && typeof t.a === 'string' && ['whole', 'cut', 'stopped', 'lost'].includes(t.end))) return null;
    // A card that cannot be put into words is of no use.
    profileOf(x.card); messagesFor(x.card, [], '');
    return { who: x.who, card: x.card, talk: x.talk.slice(0, QUESTIONS) };
  } catch { return null; }
}

export class Visits {
  private readonly store: Store | null;
  private readonly here = new Map<string, Visit>();
  constructor(store: Store | null) { this.store = store; }
  get(key: string): Visit | null {
    const mine = this.here.get(key) ?? null;
    let there: Visit | null = null;
    try { const text = this.store?.getItem(key) ?? null; there = text === null ? null : read(text); } catch { /* what is known here has to do */ }
    // Another tab may have asked something since.
    const best = there && (!mine || there.talk.length > mine.talk.length) ? there : mine;
    if (best) this.here.set(key, best);
    return best;
  }
  put(key: string, visit: Visit): void {
    this.here.set(key, visit);
    // Without room it lasts as long as the page does.
    try { this.store?.setItem(key, JSON.stringify(visit)); } catch { /* see above */ }
  }
  /** With the last village of this number, its visits go as well. */
  forget(seed: number, engine: string): void {
    const mine = `${PREFIX}${seed}:${engine}:`;
    for (const k of [...this.here.keys()]) if (k.startsWith(mine)) this.here.delete(k);
    try { for (const k of Array.from({ length: this.store?.length ?? 0 }, (_, i) => this.store!.key(i))) if (k?.startsWith(mine)) this.store!.removeItem(k); } catch { /* they stay */ }
  }
}
