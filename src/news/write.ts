/** Choosing fragments and filling them in. Uses a hash of the seed, never the engine's generator. */
import type { Figure, Id } from '../engine/types.ts';
import { BANK } from './bank/index.ts';
import type { Village } from './known.ts';
import type { Archive, Source, Voice } from './types.ts';

/** A value may hold person marks, which become names once the whole story is written. */
export type Vars = Record<string, string | null | undefined>;

export function hash(...parts: (string | number)[]): number {
  let h = 0x811c9dc5;
  for (const p of parts) {
    const s = `${p}|`;
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  }
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  return (h ^ (h >>> 15)) >>> 0;
}

const HOLE = /\{(\w+)\}/g;
export const holes = (text: string): string[] => [...text.matchAll(HOLE)].map((m) => m[1]!);

export const mark = (id: Id): string => `\u0001${id}\u0002`;
const MARK = /\u0001(\d+)\u0002/g;
const ORDINALS = ['', '', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth', 'Eleventh', 'Twelfth'];

export function fullName(v: Village, id: Id): string {
  const p = v.w.people[id]!;
  return `${p.name} ${v.w.families[p.family]!.name}${p.ord > 1 ? ` the ${ORDINALS[p.ord] ?? `${p.ord}th`}` : ''}`;
}
export const familyName = (v: Village, id: Id): string => v.w.families[id]!.name;
export const figure = (v: Village, f: Figure | null | undefined): string | null =>
  f?.person !== undefined ? mark(f.person) : f?.family !== undefined ? `the ${familyName(v, f.family)} family` : null;

/** Names in full the first time and by first name after that, where only one person fits. */
export function nameAll(v: Village, texts: string[]): string[] {
  const ids = new Set<Id>();
  for (const t of texts) for (const m of t.matchAll(MARK)) ids.add(Number(m[1]));
  const shared = (id: Id): boolean => [...ids].some((x) => x !== id && v.w.people[x]!.name === v.w.people[id]!.name);
  const met = new Set<Id>();
  return texts.map((t) => tidy(t.replace(MARK, (_, x: string) => {
    const id = Number(x), known = met.has(id);
    met.add(id);
    return known && !shared(id) ? v.w.people[id]!.name : fullName(v, id);
  })));
}

/** Capitals after full stops, curly quotes, and no doubled words from joined names. */
export function tidy(text: string): string {
  return text
    .replace(/\s+/g, ' ').trim()
    // Not after a closing quote: "How?" said Wod.
    .replace(/(^["']?|[.!?]\s+["']?)([a-z])/g, (_, a: string, b: string) => a + b.toUpperCase())
    .replace(/(^|[\s(\u2014])"/g, '$1\u201c').replace(/"/g, '\u201d')
    .replace(/(^|[\s(\u201c])'/g, '$1\u2018').replace(/'/g, '\u2019');
}

export interface Fragment { id: string; text: string }

/** Everything one issue needs while it is being written. */
export class Desk {
  readonly v: Village; readonly archive: Archive; readonly issue: number; readonly voice: Voice; readonly common: Vars;
  constructor(v: Village, archive: Archive, issue: number, voice: Voice, common: Vars) {
    this.v = v; this.archive = archive; this.issue = issue; this.voice = voice; this.common = common;
  }

  /**
   * The best fragment for the first of these slots that has one: every hole must be filled,
   * unused beats used, and among equals the seed decides.
   */
  pick(keys: string | readonly string[], vars: Vars, salt: string | number): Fragment | null {
    const all = { ...this.common, ...vars };
    for (const key of typeof keys === 'string' ? [keys] : keys) {
      let best: Fragment | null = null, bestScore = Infinity;
      for (const slot of [key, `${key}@${this.voice}`]) {
        const texts = BANK[slot];
        if (!texts) continue;
        for (let i = 0; i < texts.length; i++) {
          const text = texts[i]!, id = `${slot}#${i}`;
          if (holes(text).some((h) => !all[h])) continue;
          const [last, times] = this.archive.used[id] ?? [0, 0];
          const chance = hash(this.v.w.seed, this.issue, salt, id) / 4294967296;
          // Fragments that name a cause or a person say more than ones that fit anything.
          const said = Math.min(3, new Set(holes(text)).size) * 0.06 + (slot.includes('@') ? 0.35 : 0);
          const score = times * 10 + (last === this.issue ? 100 : last > 0 ? 6 / (this.issue - last + 1) : 0) + chance - said;
          if (score < bestScore) { bestScore = score; best = { id, text }; }
        }
      }
      if (best) {
        const old = this.archive.used[best.id];
        this.archive.used[best.id] = [this.issue, (old?.[1] ?? 0) + 1];
        return { id: best.id, text: best.text.replace(HOLE, (_, h: string) => all[h]!) };
      }
    }
    return null;
  }
}

/** One story or item being put together. */
export class Draft {
  readonly fragments: string[] = [];
  readonly sources: Source[] = [];
  readonly paragraphs: string[] = [];
  private said = '';
  private readonly desk: Desk; private readonly salt: string | number;
  constructor(desk: Desk, salt: string | number) { this.desk = desk; this.salt = salt; }

  say(keys: string | readonly string[], vars: Vars = {}): string | null {
    const f = this.desk.pick(keys, vars, `${this.salt}/${this.fragments.length}`);
    if (!f) return null;
    this.fragments.push(f.id);
    this.said += f.text;
    return f.text;
  }
  /** Add a paragraph from the parts that exist. */
  add(...parts: (string | null | undefined)[]): void {
    const text = parts.filter((x): x is string => !!x).join(' ');
    if (text) this.paragraphs.push(text);
  }
  /** Has the story named this person yet? */
  names(id: Id): boolean { return this.said.includes(mark(id)); }
  cite(...s: Source[]): void {
    for (const x of s) if (!this.sources.some((y) => JSON.stringify(x) === JSON.stringify(y))) this.sources.push(x);
  }
}
