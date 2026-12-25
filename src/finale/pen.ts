/**
 * Writing lines for the finale. Every line says what kind it is and cites what it rests on.
 * Beliefs are looked up in the archive only: the world has dropped the ones that nobody tells any more.
 */
import type { Claim, Id, Person, TrueEvent, Version, WorldState } from '../engine/types.ts';
import type { Archive, Issue } from '../news/types.ts';
import { person } from '../news/vars.ts';
import { fullName, hash, nameAll } from '../news/write.ts';
import { role } from '../report/look.ts';
import { fill, MARK, type Fact, type Facts } from '../lang/facts.ts';
import type { Kicker, Label, Language } from '../lang/language.ts';
import { gap } from '../lang/missing.ts';
import type { Block, Entry, Line, LineKind } from './types.ts';

export interface Cite { events?: readonly (Id | TrueEvent)[]; versions?: readonly (Id | Version)[]; not?: Id | undefined }

const idOf = (x: Id | { id: Id }): Id => (typeof x === 'number' ? x : x.id);

export class Pen {
  /** The finished world, with the beliefs the archive kept in place of its own. */
  readonly w: WorldState;
  readonly L: Language;
  readonly archive: Archive;
  readonly issues: readonly (Issue | null)[];
  /** Everything that happened to each object, in order. */
  private readonly lives = new Map<Id, TrueEvent[]>();
  private readonly used = new Set<string>();
  private turn = 0;

  constructor(world: WorldState, archive: Archive, issues: readonly (Issue | null)[], L: Language) {
    this.L = L;
    this.w = { ...world, versions: archive.versions };
    this.archive = archive; this.issues = issues;
    for (const e of world.events) {
      const t = e.data['thing'];
      if (typeof t === 'number') this.lives.set(t, [...(this.lives.get(t) ?? []), e]);
    }
  }
  /** Everything that came out in the end, by its event. */
  private cameOut: Set<Id> | null = null;
  out(e: TrueEvent): boolean {
    this.cameOut ??= new Set(this.w.events.filter((x) => x.type === 'secret-out').flatMap((x) => x.causes.flatMap((c) => (c.kind === 'event' ? [c.event] : []))));
    return this.cameOut.has(e.id);
  }
  person(id: Id): Person { return this.w.people[id]!; }
  event(id: Id): TrueEvent { return this.w.events[id]!; }
  version(id: Id | null): Version | null { return id === null ? null : this.archive.versions[id] ?? null; }
  life(thing: Id): readonly TrueEvent[] { return this.lives.get(thing) ?? []; }
  /** The last finished year. */
  get now(): number { return this.w.census.length; }

  line(kind: LineKind, text: string, cite: Cite = {}): Line {
    return {
      kind, text, events: [...new Set((cite.events ?? []).map(idOf))], versions: [...new Set((cite.versions ?? []).map(idOf))],
      people: [...new Set([...text.matchAll(MARK)].map((m) => Number(m[1])))], ...(cite.not === undefined ? {} : { not: cite.not }),
    };
  }
  /** One of the lines in this slot whose holes can all be filled. With `once`, only one that has not been used yet. */
  say(kind: LineKind, slot: string, facts: Facts = {}, cite: Cite = {}, once = false): Line | null {
    const { finale: f, about } = this.L, texts = f.lines[slot], salt = this.turn++, words = (h: string): string | null | undefined => f.hole(h, facts, this);
    if (!texts) {
      if (about.finished) throw new Error(`There are no lines for ${slot}`);
      return this.line(kind, gap(about.code, slot), cite);
    }
    let best: string | null = null, low = Infinity, id = '';
    texts.forEach((t, i) => {
      if (fill(t, facts, words) === null) return;
      const key = `${slot}#${i}`, old = this.used.has(key);
      if (old && once) return;
      const s = (old ? 10 : 0) + hash(this.w.seed, 'finale', slot, i, old ? salt : 0) / 4294967296;
      if (s < low) { low = s; best = t; id = key; }
    });
    if (best === null) return null;
    this.used.add(id);
    return this.line(kind, f.write(best, (h) => (h.startsWith('?') ? '' : words(h)!)), cite);
  }
  /** "There was no whale." Once: the second time it is said in another way. */
  marvel(id: string): Line {
    const first = !this.used.has(`marvel.${id}`);
    this.used.add(`marvel.${id}`);
    return first ? this.line('voice', this.L.finale.marvels[id]?.[0] ?? gap(this.L.about.code, `marvel.${id}`)) : this.say('voice', 'marvel.again')!;
  }
  /** Two lines as one. */
  append(line: Line, more: Line): void {
    line.text = this.L.news.join([line.text, more.text]);
    line.people.push(...more.people.filter((x) => !line.people.includes(x)));
  }
  /** Somebody, and how old they were: `who('f', id, 114)` gives f and fage. */
  who(key: string, id: Id, year?: number): Facts {
    return { [key]: person(id), ...(year === undefined ? {} : { [`${key}age`]: { is: 'age', n: year - this.person(id).born } }) };
  }
  place(id: Id | null): Fact | undefined { return id === null ? undefined : { is: 'place', id }; }
  name(id: Id): string { return fullName(this, id); }
  kicker(k: Kicker): string { return this.L.finale.kicker(k, this); }
  label(l: Label): string { return this.L.finale.label(l, this); }

  /** Something from the reports, unless it needs a belief that was never printed. */
  try(f: () => string | null): string | null {
    try { return f(); } catch { return null; }
  }
}

export const inClaim = (c: Claim): Id[] => [c.who, c.to, c.because?.who, c.moral?.figure, c.lore?.turn?.who].flatMap((f) => (f?.person === undefined ? [] : [f.person]));
export const some = (...xs: (Line | null | undefined | false)[]): Line[] => xs.filter((x): x is Line => !!x);
export const text = (...xs: (Line | null | undefined | false)[]): Block[] => { const lines = some(...xs); return lines.length > 0 ? [{ type: 'text', lines }] : []; };
export const r = role;

const linesOf = (b: Block): Line[] => (b.type === 'rows' ? b.rows.flatMap((x) => x.lines) : b.type === 'pair' ? [...b.truth, ...b.told] : b.lines);
export const entryLines = (e: Entry): Line[] => [e.title, ...e.blocks.flatMap(linesOf)];
/** Names in full the first time and by first name after that, where only one person fits. */
export function putNames(p: Pen, lines: readonly Line[]): void {
  const done = nameAll(p, lines.map((l) => l.text));
  lines.forEach((l, i) => { l.text = done[i]!; });
}
