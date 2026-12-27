/** Choosing fragments and filling them in. Uses a hash of the seed, never the engine's generator. */
import type { Id, Person, WorldState } from '../engine/types.ts';
import { fill, holes, MARK, mark, type Facts } from '../lang/facts.ts';
import { BYNAMES, NAMING, type Byname } from '../lang/language.ts';
import { gap } from '../lang/missing.ts';
import type { Village } from './known.ts';
import type { Archive, Source, Voice } from './types.ts';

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

/** Names need the people, the families and the language, and nothing else. */
type Named = Pick<Village, 'w' | 'L'>;

/** Depends only on what was so at the person's birth, so it never changes from issue to issue. */
function byname(w: WorldState, p: Person): Byname | null {
  const h = hash(w.seed, p.id, 'byname');
  // One in three. If everybody had one it would help nobody.
  if (p.origin !== 'born' || p.born <= 100 || h % 3 > 0) return null;
  let kin = 0, all = 0;
  for (const x of w.people) if (x.id < p.id && (x.died === null || x.died >= p.born) && (x.left === null || x.left >= p.born)) { all++; if (x.family === p.family) kin++; }
  if (all < 20 || kin / all < 0.2) return null;
  const trait = p.traits[0];
  return (h >>> 8) % 3 === 0 && (NAMING as readonly string[]).includes(trait) ? { trait } : { nth: (h >>> 3) % BYNAMES };
}
export const plainName = (v: Named, id: Id): string => fullName(v, id, false);
export function fullName({ w, L }: Named, id: Id, by = true): string {
  const p = w.people[id]!;
  return L.names.full(p.name, w.families[p.family]!.name, p.ord, by ? byname(w, p) : null, p.sex);
}

/** Names in full the first time and by first name after that, where only one person fits. */
export function nameAll(v: Named, texts: string[]): string[] {
  const ids = new Set<Id>();
  for (const t of texts) for (const m of t.matchAll(MARK)) ids.add(Number(m[1]));
  const shared = (id: Id): boolean => [...ids].some((x) => x !== id && v.w.people[x]!.name === v.w.people[id]!.name);
  const met = new Set<Id>();
  return texts.map((t) => v.L.news.finish(t.replace(MARK, (_, x: string) => {
    const id = Number(x), known = met.has(id);
    met.add(id);
    return known && !shared(id) ? v.L.names.given(v.w.people[id]!.name) : fullName(v, id);
  })));
}

/** Is this name in the text, and not only as a part of a longer one? "Ira Drarrand" is not mentioned where "Ira Drarrand the Second" is. */
export function isNamed(text: string, name: string, others: readonly string[]): boolean {
  let rest = text;
  if (rest.includes(name)) for (const o of others) if (o.length > name.length && o.includes(name)) rest = rest.replaceAll(o, '\n');
  return rest.includes(name);
}

export interface Fragment { id: string; text: string }

/** Everything one issue needs while it is being written. */
export class Desk {
  readonly v: Village; readonly archive: Archive; readonly issue: number; readonly voice: Voice; readonly common: Facts;
  /** First sentences this issue has already. Two lines may share one: "No one may whistle." */
  private readonly opened = new Set<string>();
  /** Old headlines this issue has quoted. Once is enough. */
  readonly quoted = new Set<string>();
  constructor(v: Village, archive: Archive, issue: number, voice: Voice, common: Facts) {
    this.v = v; this.archive = archive; this.issue = issue; this.voice = voice; this.common = common;
  }

  /**
   * The best fragment for the first of these slots that has one: every hole must be filled,
   * unused beats used, and among equals the seed decides. Each seed starts with its own third of
   * every slot, so that readers who go on to the next village meet mostly new lines.
   */
  pick(keys: string | readonly string[], facts: Facts, salt: string | number, once = false): Fragment | null {
    const all = { ...this.common, ...facts }, { L } = this.v, { bank } = L.news, words = (h: string): string | null | undefined => L.news.hole(h, all, this.v), slots = typeof keys === 'string' ? [keys] : keys;
    // A language that is still being written says which line it lacks.
    if (!L.about.finished && !slots.some((k) => bank[k] || bank[`${k}@${this.voice}`])) return { id: `${slots[0]}#0`, text: gap(L.about.code, slots[0]!) };
    for (const key of slots) {
      let best: Fragment | null = null, bestScore = Infinity;
      for (const slot of [key, `${key}@${this.voice}`]) {
        const texts = bank[slot];
        if (!texts) continue;
        for (let i = 0; i < texts.length; i++) {
          const id = `${slot}#${i}`, text = fill(texts[i]!, all, words);
          if (text === null) continue;
          const [last, times] = this.archive.used[id] ?? [0, 0];
          if (once && times > 0) continue;
          const chance = hash(this.v.w.seed, this.issue, salt, id) / 4294967296;
          // Fragments that name a cause or a person say more than ones that fit anything.
          const said = Math.min(3, new Set(holes(texts[i]!).filter((h) => !h.startsWith('?'))).size) * 0.06 + (slot.includes('@') ? 0.35 : 0);
          const own = i % 3 === this.v.w.seed % 3 ? 0 : 1.2;
          const score = times * 10 + own + (last === this.issue ? 100 : this.opened.has(L.news.opening(text) ?? '') ? 25 : last > 0 ? 6 / (this.issue - last + 1) : 0) + chance - said;
          if (score < bestScore) { bestScore = score; best = { id, text }; }
        }
      }
      if (best) {
        const old = this.archive.used[best.id];
        this.archive.used[best.id] = [this.issue, (old?.[1] ?? 0) + 1];
        const open = L.news.opening(best.text);
        if (open) this.opened.add(open);
        return best;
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
  say(keys: string | readonly string[], facts: Facts = {}, once = false): string | null {
    const f = this.desk.pick(keys, facts, `${this.salt}/${this.fragments.length}`, once);
    if (!f) return null;
    this.fragments.push(f.id);
    this.said += f.text;
    return f.text;
  }
  /** Add a paragraph from the parts that exist. */
  add(...parts: (string | null | undefined)[]): void {
    const text = this.join(parts);
    if (text) this.paragraphs.push(text);
  }
  /** Sentences in one piece, or nothing. */
  join(parts: readonly (string | null | undefined)[]): string | null {
    const all = parts.filter((x): x is string => !!x);
    return all.length > 0 ? this.desk.v.L.news.join(all) : null;
  }
  /** Is this fact in the paragraph before this one? Then a line can answer it without saying what it is about. */
  fresh(name: string, facts: Facts): boolean {
    const { v } = this.desk, words = v.L.news.hole(name, facts, v);
    return !!words && v.L.news.mentions(this.paragraphs.at(-1) ?? '', words);
  }
  /** Has the story named this person yet? */
  names(id: Id): boolean { return this.said.includes(mark(id)); }
  cite(...s: Source[]): void {
    for (const x of s) if (!this.sources.some((y) => JSON.stringify(x) === JSON.stringify(y))) this.sources.push(x);
  }
}
