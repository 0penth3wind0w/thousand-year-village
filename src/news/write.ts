/** Choosing fragments and filling them in. Uses a hash of the seed, never the engine's generator. */
import type { Figure, Id, Person, Trait } from '../engine/types.ts';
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

/** Names need the people and the families, and nothing else. */
type Named = Pick<Village, 'w'>;

/** What people call each other when half the lane has the same surname. */
const BYNAMES = ['Red', 'Long', 'Little', 'Tall', 'Quick', 'Crooked', 'Barefoot', 'Loud', 'Left-Handed', 'Freckled', 'Whistling', 'Short', 'Squinting', 'Early', 'Humming', 'Big', 'Sandy', 'Lanky', 'Sleepy', 'Broad', 'Windy', 'Dusty', 'Upright', 'Gray'];
const NAMED: Partial<Record<Trait, string>> = { wrathful: 'Hot', bold: 'Brave', generous: 'Kind', pious: 'Solemn', curious: 'Asking', proud: 'High', stern: 'Straight', sly: 'Smiling', restless: 'Walking', boastful: 'Shouting', greedy: 'Counting' };
/** Depends only on what was so at the person's birth, so it never changes from issue to issue. */
function byname(v: Named, p: Person): string {
  const h = hash(v.w.seed, p.id, 'byname');
  // One in three. If everybody had one it would help nobody.
  if (p.origin !== 'born' || p.born <= 100 || h % 3 > 0) return '';
  let kin = 0, all = 0;
  for (const x of v.w.people) if (x.id < p.id && (x.died === null || x.died >= p.born) && (x.left === null || x.left >= p.born)) { all++; if (x.family === p.family) kin++; }
  if (all < 20 || kin / all < 0.2) return '';
  return `${((h >>> 8) % 3 === 0 ? NAMED[p.traits[0]] : undefined) ?? BYNAMES[(h >>> 3) % BYNAMES.length]!} `;
}
export const plainName = (v: Named, id: Id): string => fullName(v, id, false);
export function fullName(v: Named, id: Id, by = true): string {
  const p = v.w.people[id]!;
  return `${by ? byname(v, p) : ''}${p.name} ${v.w.families[p.family]!.name}${p.ord > 1 ? ` the ${ORDINALS[p.ord] ?? `${p.ord}th`}` : ''}`;
}
export const familyName = (v: Named, id: Id): string => v.w.families[id]!.name;
export const figure = (v: Named, f: Figure | null | undefined): string | null =>
  f?.person !== undefined ? mark(f.person) : f?.family !== undefined ? `the ${familyName(v, f.family)} family` : null;

/** Names in full the first time and by first name after that, where only one person fits. */
export function nameAll(v: Named, texts: string[]): string[] {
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
    // The dead are usually several, and the lines are written for that.
    .replace(/\b(one (?:person|death)(?: fewer)?) (were|are|have)\b/gi, (_, one: string, verb: string) => `${one} ${verb === 'were' ? 'was' : verb === 'are' ? 'is' : 'has'}`)
    .replace(/\b(there|now) (were|are) (one (?:person|death))\b/gi, (_, a: string, verb: string, one: string) => `${a} ${verb === 'were' ? 'was' : 'is'} ${one}`)
    .replace(/\bafter that that\b/g, 'later that')
    // Names begin with anything: an Onion Board, an Eketi. Only One- sounds like a W.
    .replace(/\b([Aa]) (?=[AEIOU]\p{Ll})(?!One\b)/gu, '$1n ')
    // After a closing quote only when it ended in a full stop: "How?" said Wod.
    .replace(/(^["']?|[.!?]\s+["']?|\.["']\s+)([a-z])/g, (_, a: string, b: string) => a + b.toUpperCase())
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
   * unused beats used, and among equals the seed decides. Each seed starts with its own third of
   * every slot, so that readers who go on to the next village meet mostly new lines.
   */
  pick(keys: string | readonly string[], vars: Vars, salt: string | number, once = false): Fragment | null {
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
          if (once && times > 0) continue;
          const chance = hash(this.v.w.seed, this.issue, salt, id) / 4294967296;
          // Fragments that name a cause or a person say more than ones that fit anything.
          const said = Math.min(3, new Set(holes(text)).size) * 0.06 + (slot.includes('@') ? 0.35 : 0);
          const own = i % 3 === this.v.w.seed % 3 ? 0 : 1.2;
          const score = times * 10 + own + (last === this.issue ? 100 : last > 0 ? 6 / (this.issue - last + 1) : 0) + chance - said;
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

  /** With `once`, only a line this village has never read: better nothing than the same joke again. */
  say(keys: string | readonly string[], vars: Vars = {}, once = false): string | null {
    const f = this.desk.pick(keys, vars, `${this.salt}/${this.fragments.length}`, once);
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
  /** Are these words in the paragraph before this one? Then a line can answer them without saying what it is about. */
  fresh(words: string | null | undefined): boolean { return !!words && new RegExp(`\\b${words}\\b`, 'i').test(this.paragraphs.at(-1) ?? ''); }
  /** Has the story named this person yet? */
  names(id: Id): boolean { return this.said.includes(mark(id)); }
  cite(...s: Source[]): void {
    for (const x of s) if (!this.sources.some((y) => JSON.stringify(x) === JSON.stringify(y))) this.sources.push(x);
  }
}
