/**
 * The visits: who was asked in which century, and what was said. They are kept beside the villages and never inside a
 * save, so a visit cannot change a village, its papers or its address. No key is ever in here.
 */
import type { Id } from '../engine/types.ts';
import type { Store } from '../save/shelf.ts';
import type { Card } from './card.ts';
import { messagesFor } from './prompt.ts';
import type { Code } from '../lang/about.ts';
import type { Language } from '../lang/language.ts';

export const QUESTIONS = 5, LONGEST_QUESTION = 300, LONGEST_ANSWER = 1200;
/** `whole`, or cut short by the length allowed, by the reader, or by a connection that broke. */
export type End = 'whole' | 'cut' | 'stopped' | 'lost';
export interface Exchange { q: string; a: string; end: End }
export interface Visit { who: Id; card: Card; talk: Exchange[] }

const PREFIX = 'interview:visit:';
/** Every visit to the villages with this number. English ones were there first, and their keys say nothing of a language. */
const all = (seed: number, engine: string, lang: Code): string => `${PREFIX}${lang === 'en' ? '' : `${lang}:`}${seed}:${engine}:`;
/** One visit for each century of each road, since another road is another history. */
export const visitKey = (seed: number, engine: string, road: string, century: number, lang: Code): string => `${all(seed, engine, lang)}${century}:${road}`;

function read(text: string, L: Language): Visit | null {
  try {
    const x = JSON.parse(text) as Visit;
    if (typeof x.who !== 'number' || !Array.isArray(x.talk) || !x.talk.every((t) => typeof t.q === 'string' && typeof t.a === 'string' && ['whole', 'cut', 'stopped', 'lost'].includes(t.end))) return null;
    // A card that cannot be put into words is of no use.
    L.talk.profile(x.card); messagesFor(x.card, [], '', L);
    return { who: x.who, card: x.card, talk: x.talk.slice(0, 2 * QUESTIONS) };
  } catch { return null; }
}

export class Visits {
  private readonly store: Store | null;
  private readonly L: Language;
  private readonly here = new Map<string, Visit>();
  /** What was said on this very page. */
  private readonly own = new Map<string, { who: Id; talk: Exchange[] }>();
  /** Thrown out in another tab, with its village. An answer that is still on its way must not bring it back. */
  private readonly gone = new Set<string>();
  constructor(store: Store | null, L: Language) { this.store = store; this.L = L; }
  drop(key: string): void { if (this.here.has(key)) this.gone.add(key); }
  get(key: string): Visit | null {
    const mine = this.here.get(key) ?? null;
    let there: Visit | null = null;
    try { const text = this.store?.getItem(key) ?? null; there = text === null ? null : read(text, this.L); } catch { /* what is known here has to do */ }
    // Another tab may have knocked or asked since. What is written down counts, unless there was no room for what was said here.
    const best = there && (!mine || there.who !== mine.who || there.talk.length >= mine.talk.length) ? there : mine;
    if (best) this.here.set(key, best);
    return best;
  }
  /** False if there is no room. Then it lasts as long as the page does, as it does where nothing can be kept at all. */
  put(key: string, visit: Visit): boolean {
    this.here.set(key, visit);
    if (visit.talk.length === 0) this.gone.delete(key); else if (this.gone.has(key)) return true;
    try { this.store?.setItem(key, JSON.stringify(visit)); return true; } catch { return false; }
  }
  /** One more question and answer, after whatever another tab has added meanwhile. Two tabs can both ask the last question. Then there are six. */
  add(key: string, who: Id, said: Exchange): boolean {
    const v = this.get(key), own = this.own.get(key);
    if (v?.who !== who) return false;
    this.own.set(key, { who, talk: [...(own?.who === who ? own.talk : []), said] });
    return this.put(key, { ...v, talk: [...v.talk, said] });
  }
  /**
   * To be called when another tab has written this visit. Two tabs that write in the same moment do not see each other yet, and
   * the later one would wipe out an answer that was paid for. So each puts its own back in if it is missing.
   */
  mend(key: string): void {
    const own = this.own.get(key), v = own && this.get(key);
    if (!own || !v || v.who !== own.who) return;
    const lost = own.talk.filter((x) => !v.talk.some((y) => y.q === x.q && y.a === x.a));
    if (lost.length > 0) this.put(key, { ...v, talk: [...v.talk, ...lost] });
  }
  /** With the last village of this number, its visits go as well. */
  forget(seed: number, engine: string): void {
    const mine = all(seed, engine, this.L.about.code);
    for (const k of [...this.here.keys()]) if (k.startsWith(mine)) this.here.delete(k);
    for (const k of [...this.own.keys()]) if (k.startsWith(mine)) this.own.delete(k);
    try { for (const k of Array.from({ length: this.store?.length ?? 0 }, (_, i) => this.store!.key(i))) if (k?.startsWith(mine)) this.store!.removeItem(k); } catch { /* they stay */ }
  }
}
