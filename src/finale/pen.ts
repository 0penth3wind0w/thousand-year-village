/**
 * Writing lines for the finale. Every line says what kind it is and cites what it rests on.
 * Beliefs are looked up in the archive only: the world has dropped the ones that nobody tells any more.
 */
import type { Claim, Figure, Id, Person, TrueEvent, Version, WorldState } from '../engine/types.ts';
import type { Archive, Issue } from '../news/types.ts';
import { num } from '../news/vars.ts';
import { fullName, hash, holes, mark, nameAll, type Vars } from '../news/write.ts';
import { full, role } from '../report/words.ts';
import { END_LINES } from './bank/ends.ts';
import { LEGEND_LINES } from './bank/legends.ts';
import { SECRET_LINES } from './bank/secrets.ts';
import { THING_LINES } from './bank/things.ts';
import type { Block, Entry, Line, LineKind } from './types.ts';

export const LINES = { ...THING_LINES, ...LEGEND_LINES, ...SECRET_LINES, ...END_LINES };
export type Slot = keyof typeof LINES;
export interface Cite { events?: readonly (Id | TrueEvent)[]; versions?: readonly (Id | Version)[]; not?: Id | undefined }

const idOf = (x: Id | { id: Id }): Id => (typeof x === 'number' ? x : x.id);
const MARK = /\u0001(\d+)\u0002/g;
export const years = (n: number): string => (n === 1 ? 'one year' : `${num(n)} years`);
export const times = (n: number): string => (n === 1 ? 'once' : n === 2 ? 'twice' : `${num(n)} times`);
export const listed = (xs: readonly string[]): string => (xs.length <= 1 ? xs[0] ?? '' : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`);

export class Pen {
  /** The finished world, with the beliefs the archive kept in place of its own. */
  readonly w: WorldState;
  readonly archive: Archive;
  readonly issues: readonly (Issue | null)[];
  /** Everything that happened to each object, in order. */
  private readonly lives = new Map<Id, TrueEvent[]>();
  private readonly used = new Set<string>();
  private turn = 0;

  constructor(world: WorldState, archive: Archive, issues: readonly (Issue | null)[]) {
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
  say(kind: LineKind, slot: Slot, vars: Vars = {}, cite: Cite = {}, once = false): Line | null {
    const texts = LINES[slot] as readonly string[], salt = this.turn++;
    let best: string | null = null, low = Infinity, id = '';
    texts.forEach((t, i) => {
      if (holes(t).some((h) => !vars[h])) return;
      const key = `${slot}#${i}`, old = this.used.has(key);
      if (old && once) return;
      const s = (old ? 10 : 0) + hash(this.w.seed, 'finale', slot, i, old ? salt : 0) / 4294967296;
      if (s < low) { low = s; best = t; id = key; }
    });
    if (best === null) return null;
    this.used.add(id);
    // A value that opens a sentence gets a capital.
    return this.line(kind, (best as string).replace(/(^|[.?!] )?\{(\w+)\}/g, (_, start: string | undefined, h: string) => (start === undefined ? vars[h]! : start + vars[h]!.charAt(0).toUpperCase() + vars[h]!.slice(1))).replace(/\banother (?:an?|one) /g, 'another '), cite);
  }
  /** "There was no whale." Once: the second time it is said in another way. */
  marvel(id: string, correction: string): Line {
    const first = !this.used.has(`marvel.${id}`);
    this.used.add(`marvel.${id}`);
    return first ? this.line('voice', correction) : this.say('voice', 'marvel.again')!;
  }
  /** Name, age and pronouns: `who('f', id, 114)` gives f, fage, fhe, fhim and fhis. */
  who(key: string, id: Id, year?: number): Vars {
    const p = this.person(id), f = p.sex === 'f';
    return { [key]: mark(id), [`${key}he`]: f ? 'she' : 'he', [`${key}him`]: f ? 'her' : 'him', [`${key}his`]: f ? 'her' : 'his', ...(year === undefined ? {} : { [`${key}age`]: String(year - p.born) }) };
  }
  figure(f: Figure | null | undefined): string | null {
    return f?.person !== undefined ? mark(f.person) : f?.family !== undefined ? `the ${this.w.families[f.family]!.name} family` : null;
  }
  family(id: Id): string { return this.w.families[id]!.name; }
  place(id: Id | null): string | undefined { return id === null ? undefined : this.w.places[id]!.name; }
  name(id: Id): string { return fullName({ w: this.w }, id); }

  /** The reports write names out. Turn those of the people concerned back into marks. */
  marked(text: string, ids: readonly Id[], at?: TrueEvent): string {
    const names = ids.flatMap((id) => [full(this.w, id, at), full(this.w, id)].map((n) => ({ n, id }))).sort((a, b) => b.n.length - a.n.length);
    let out = text;
    for (const { n, id } of names) out = out.split(n).join(mark(id));
    return out;
  }
  /** Something from the reports, unless it needs a belief that was never printed. */
  try(f: () => string): string | null {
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
  const done = nameAll({ w: p.w }, lines.map((l) => l.text));
  lines.forEach((l, i) => { l.text = done[i]!; });
}
