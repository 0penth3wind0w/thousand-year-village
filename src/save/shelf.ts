/**
 * The shelf: every village on this browser, each in an entry of its own, and an index of them. Starting a village
 * never touches another one. Everything here says what went wrong instead of throwing.
 */
import { ENGINE_VERSION } from '../engine/index.ts';
import { readChoices, writeChoices, type Choice } from '../news/offer.ts';
import { ISSUES } from '../news/press.ts';
import type { Code } from '../lang/about.ts';
import { isCode } from '../lang/all.ts';
import { addPapers, begins, inLanguage, papersOf, road, type Page, type Saved } from './pages.ts';

/** The part of localStorage that is used. */
export interface Store { readonly length: number; key(i: number): string | null; getItem(k: string): string | null; setItem(k: string, v: string): void; removeItem(k: string): void }
/** One line of the index: enough to list a village, and to make it again if its entry is damaged. */
export interface Entry {
  id: string; seed: number; engine: string;
  /** The language it was last read in, and all it has papers in. An index from before one village could have several says nothing of `langs`. */
  lang: Code; langs?: Code[]; choices: string; village: string; started: number; played: number; shown: number; printed: number; done: boolean;
}
export type Written = 'saved' | 'copied' | 'full' | 'blocked';
export type Found = { kind: 'saved'; saved: Saved } | { kind: 'damaged'; entry: Entry | null } | { kind: 'later' } | { kind: 'none' };

const INDEX = 'village:shelf', GAME = 'village:game:';

/** FNV-1a. Finds a file that was cut short or changed. It is not meant to stop anybody. */
export function checksum(s: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return (h >>> 0).toString(16).padStart(8, '0');
}
export function pack(s: Saved): string {
  // The recipe comes first, so that it can be read out of an entry whose end is missing.
  const { format, rev, id, seed, engine, lang, choices, ...rest } = s;
  const body = JSON.stringify({ format, rev, id, seed, engine, lang, left: writeChoices(choices), ...rest });
  return `${checksum(body)}\n${body}`;
}
const revOf = (text: string): number => Number(/"rev":(\d+)/.exec(text.slice(0, 60))?.[1] ?? -1);
const isObject = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
export function unpack(text: string): Found {
  const cut = text.indexOf('\n'), body = text.slice(cut + 1);
  if (cut !== 8 || checksum(body) !== text.slice(0, cut)) return { kind: 'damaged', entry: salvage(body) };
  try {
    const x: unknown = JSON.parse(body);
    if (!isObject(x)) return { kind: 'damaged', entry: null };
    if (typeof x['format'] === 'number' && x['format'] > 3) return { kind: 'later' };
    // The first format knew of no language but English. One that this edition does not have came with a later one.
    const lang = x['format'] === 1 ? 'en' : x['lang'], { left, ...rest } = x;
    if (typeof lang === 'string' && !isCode(lang)) return { kind: 'later' };
    if (typeof left !== 'string' || typeof x['seed'] !== 'number' || typeof x['id'] !== 'string' || typeof x['engine'] !== 'string' || !isCode(lang) || !isObject(x['pages']) || !Array.isArray(x['places'])) return { kind: 'damaged', entry: salvage(body) };
    return { kind: 'saved', saved: { also: {}, ...rest, format: 3, lang, choices: readChoices(left, ISSUES - 1) } as unknown as Saved };
  } catch { return { kind: 'damaged', entry: salvage(body) }; }
}
/** The recipe out of a damaged entry, if that part can still be read. */
function salvage(body: string): Entry | null {
  const m = /"id":"([\w-]+)","seed":(\d+),"engine":"([\d.]+)",(?:"lang":"([\w-]+)",)?"left":"([a-z\d.,-]*)"/.exec(body);
  const lang = m?.[4] ?? 'en';
  return m && isCode(lang) ? { id: m[1]!, seed: Number(m[2]), engine: m[3]!, lang, choices: m[5]!, village: `Village ${m[2]}`, started: 0, played: 0, shown: 1, printed: 0, done: false } : null;
}
const isEntry = (x: unknown): x is Entry => isObject(x) && typeof x['id'] === 'string' && typeof x['seed'] === 'number' && typeof x['engine'] === 'string' && typeof x['choices'] === 'string' && typeof x['village'] === 'string'
  && (x['lang'] === undefined || isCode(x['lang'])) && ['started', 'played', 'shown', 'printed'].every((k) => typeof x[k] === 'number');

/** An index from before there were languages says nothing of them. */
const entriesOf = (xs: readonly unknown[]): Entry[] => xs.filter(isEntry).map(({ langs, ...e }) => ({ ...e, lang: e.lang ?? 'en', ...(Array.isArray(langs) ? { langs: langs.filter(isCode) } : {}) }));
export const langsOf = (e: Entry): Code[] => e.langs ?? [e.lang];
const leftIn = (e: Entry): Choice[] => readChoices(e.choices, ISSUES - 1);

export class Shelf {
  private readonly store: Store | null;
  /** The language of the page. A village is the same in every language, and its papers are in those it was read in. */
  private readonly lang: Code;
  private entries: Entry[] = [];
  private newestRead: string | null = null;
  /** The index was gone or damaged, and has been made again from the villages themselves. */
  mended = false;
  /** The highest number a village was founded under here, so that a village thrown out is not the next one to be founded. */
  newest = 0;

  /** `null` when the browser gives no storage at all. */
  constructor(store: Store | null, lang: Code) {
    this.store = store;
    this.lang = lang;
    if (!store) return;
    let bad = false, keys: string[] = [];
    try {
      const text = store.getItem(INDEX);
      keys = Array.from({ length: store.length }, (_, i) => store.key(i)).filter((k): k is string => k !== null && k.startsWith(GAME));
      if (text !== null) {
        try {
          const x: unknown = JSON.parse(text);
          if (isObject(x) && Array.isArray(x['entries'])) {
            this.entries = entriesOf(x['entries']); bad = this.entries.length < x['entries'].length;
            this.newestRead = typeof x['last'] === 'string' ? x['last'] : null;
            if (typeof x['newest'] === 'number') this.newest = x['newest'];
          } else bad = true;
        } catch { bad = true; }
      }
      // A village that is there and not in the index goes back into it.
      for (const k of keys) {
        const id = k.slice(GAME.length);
        if (this.entries.some((e) => e.id === id)) continue;
        bad = true;
        const f = unpack(store.getItem(k) ?? '');
        this.entries.push(f.kind === 'saved' ? entryOf(f.saved, 0, null) : { ...(f.kind === 'damaged' && f.entry ? f.entry : { seed: 0, engine: '', lang, choices: '', village: 'A village that cannot be read', started: 0, played: 0, shown: 1, printed: 0, done: false }), id });
      }
    } catch { this.store = null; this.entries = []; return; }
    this.mended = bad;
    if (this.join() || bad) this.index();
  }
  /**
   * Before a village could have papers in several languages, each language made a village of its own out of it. Those that went the same way are
   * put together. The one that came furthest says how far, and no paper is lost. If the two went different ways, they are two lives.
   */
  private join(): boolean {
    let any = false;
    const done: Entry[] = [];
    for (const e of this.list().filter((x) => x.started > 0).sort((a, b) => leftIn(b).length - leftIn(a).length)) {
      const i = done.findIndex((x) => x.seed === e.seed && x.engine === e.engine && (!x.langs || !e.langs) && !langsOf(x).some((c) => langsOf(e).includes(c)) && begins(leftIn(e), leftIn(x)));
      const to = done[i], one = to && this.look(to.id), two = to && this.look(e.id);
      if (one?.kind !== 'saved' || two?.kind !== 'saved' || !to) { done.push(e); continue; }
      const latest = to.played >= e.played ? to : e, all = inLanguage(one.saved, latest.lang);
      addPapers(all, two.saved);
      all.started = Math.min(all.started, two.saved.started);
      all.rev++;
      const text = pack(all), old = this.store!.getItem(GAME + e.id)!;
      let fits = this.put(GAME + to.id, text);
      if (!fits) {
        // There is room for one of them only once the other has gone.
        this.store!.removeItem(GAME + e.id);
        fits = this.put(GAME + to.id, text);
        if (!fits) { this.put(GAME + e.id, old); done.push(e); continue; }
      }
      this.store!.removeItem(GAME + e.id);
      if (this.newestRead === e.id) this.newestRead = to.id;
      const joined = entryOf(all, latest.shown, latest.played);
      done[i] = joined;
      this.entries = this.entries.filter((x) => x.id !== e.id).map((x) => (x.id === to.id ? joined : x));
      any = true;
    }
    return any;
  }
  /** Can the page show it? One of an older edition is never printed again, so it can only be read in the languages it has. */
  readable(e: Entry): boolean { return e.engine === ENGINE_VERSION || e.engine === '' || langsOf(e).includes(this.lang); }
  /** The village played last, of those this page can show. */
  get last(): string | null {
    const e = this.entry(this.newestRead ?? '');
    return e && this.readable(e) ? e.id : this.list().find((x) => this.readable(x))?.id ?? null;
  }
  /** Somebody has written this village since it had the number `rev`. */
  moved(id: string, rev: number): boolean { try { const text = this.store?.getItem(GAME + id) ?? null; return text !== null && revOf(text) !== rev; } catch { return false; } }
  get blocked(): boolean { return this.store === null; }
  /** The one played last comes first. */
  list(): Entry[] { return [...this.entries].sort((a, b) => b.played - a.played || b.started - a.started || (a.id < b.id ? -1 : 1)); }
  entry(id: string): Entry | null { return this.entries.find((e) => e.id === id) ?? null; }

  /** Its papers are those in the language of the page, however many there are. */
  read(id: string): Found { const f = this.look(id); return f.kind === 'saved' ? { kind: 'saved', saved: inLanguage(f.saved, this.lang) } : f; }
  private look(id: string): Found {
    try {
      const text = this.store?.getItem(GAME + id) ?? null;
      if (text === null) { const e = this.entry(id); return e ? { kind: 'damaged', entry: e } : { kind: 'none' }; }
      const f = unpack(text);
      return f.kind === 'damaged' ? { kind: 'damaged', entry: this.entry(id)?.engine ? this.entry(id) : f.entry } : f;
    } catch { return { kind: 'none' }; }
  }

  /**
   * Put a village on the shelf, or its newest state. If somebody has gone another way with it in another tab, this one
   * becomes a copy under a name of its own (`saved.id` changes). On the same road it is still one village: whoever is
   * further on is kept, and the papers of both. When there is no room, pages of abandoned roads go first; if
   * that is not enough, what was there before stays as it was.
   */
  write(saved: Saved, shown: number, now: number): Written {
    if (!this.store) return 'blocked';
    let how: Written = 'saved';
    try {
      const there = this.store.getItem(GAME + saved.id), rev = there === null ? null : revOf(there);
      const other = rev !== null && rev !== saved.rev ? unpack(there!) : null;
      const same = other?.kind === 'saved' && other.saved.seed === saved.seed && other.saved.engine === saved.engine ? other.saved : null;
      if (same && begins(same.choices, saved.choices)) { addPapers(saved, same, true); saved.rev = same.rev; }
      // The other tab has been here already and gone further. There is nothing to add to that but papers it has not got, such as those in another language.
      else if (same && begins(saved.choices, same.choices)) {
        if (!addPapers(same, saved)) return 'saved';
        same.rev++;
        if (!this.put(GAME + same.id, pack(same))) return 'full';
        this.sync();
        this.entries = this.entries.map((e) => (e.id === same.id ? entryOf(same, e.shown, e.played) : e));
        return this.index() ? 'saved' : 'full';
      }
      else if (rev !== null && rev !== saved.rev) { saved.id = `${saved.seed}-${now.toString(36)}`; how = 'copied'; }
    } catch { return 'blocked'; }
    saved.rev++;
    if (!this.put(GAME + saved.id, pack(saved))) {
      const on = new Set(Array.from({ length: ISSUES }, (_, i) => road(saved.choices, i + 1))), off = papersOf(saved).flatMap(([, pages]) => Object.entries(pages).filter(([k]) => !on.has(k)).map(([k, page]): [Record<string, Page>, string, Page] => [pages, k, page]));
      for (const [pages, k] of off) delete pages[k];
      if (off.length === 0 || !this.put(GAME + saved.id, pack(saved))) { for (const [pages, k, page] of off) pages[k] = page; saved.rev--; return 'full'; }
    }
    this.sync();
    this.entries = [...this.entries.filter((e) => e.id !== saved.id), entryOf(saved, shown, now)];
    this.newestRead = saved.id;
    return this.index() ? how : 'full';
  }
  /** To be written with the village itself. */
  founded(seed: number): void { this.newest = Math.max(this.newest, seed); }
  /** Remember where the reader is, without writing the whole village again. */
  turnTo(id: string, shown: number, now: number): void {
    this.sync();
    const e = this.entry(id);
    if (!e) return;
    e.shown = shown; e.played = now;
    this.newestRead = id;
    this.index();
  }
  remove(id: string): void {
    try { this.store?.removeItem(GAME + id); } catch { /* it stays, and so does its line */ return; }
    this.sync();
    this.entries = this.entries.filter((e) => e.id !== id);
    if (this.newestRead === id) this.newestRead = null;
    this.index();
  }
  /** A village that has been lived along these choices, whoever asks for it. */
  find(seed: number, engine: string, choices: string): Entry | null {
    return this.list().find((e) => this.readable(e) && e.seed === seed && e.engine === engine && (`${e.choices},`.startsWith(choices === '' ? '' : `${choices},`))) ?? null;
  }
  /** A village that began along these choices and has not come as far. The one that has come furthest is taken. */
  behind(seed: number, engine: string, choices: readonly Choice[]): Entry | null {
    return this.list().filter((e) => this.readable(e) && e.seed === seed && e.engine === engine && begins(leftIn(e), choices)).sort((a, b) => leftIn(b).length - leftIn(a).length)[0] ?? null;
  }
  private put(k: string, v: string): boolean { try { this.store!.setItem(k, v); return true; } catch { return false; } }
  /** The list as it is now. Another tab may have gone on with a village, founded one or thrown one out. */
  sync(): void {
    try {
      const text = this.store?.getItem(INDEX) ?? null;
      // Everything may have been cleared away behind the page's back.
      if (text === null) { this.entries = this.entries.filter((e) => this.store?.getItem(GAME + e.id) != null); return; }
      const x: unknown = JSON.parse(text);
      if (!isObject(x) || !Array.isArray(x['entries'])) return;
      const there = entriesOf(x['entries']);
      this.entries = [...there, ...this.entries.filter((e) => !there.some((y) => y.id === e.id) && this.store!.getItem(GAME + e.id) !== null)];
      if (typeof x['last'] === 'string') this.newestRead = x['last'];
      if (typeof x['newest'] === 'number') this.founded(x['newest']);
    } catch { /* what is known here has to do, and is written anew */ }
  }
  private index(): boolean { return this.put(INDEX, JSON.stringify({ last: this.newestRead, newest: this.newest, entries: this.entries })); }
}
/** Where the list is kept, for whoever wants to hear of a change to it. */
export const SHELF_KEY = INDEX;
/** How far it has come is how far it was read in any language. */
function entryOf(s: Saved, shown: number, now: number | null): Entry {
  const roads = Array.from({ length: Math.min(ISSUES, s.choices.length + 1) }, (_, i) => road(s.choices, i + 1)), papers = papersOf(s);
  const [on, printed] = papers.map(([, pages]): [(Page | undefined)[], number] => { const x = roads.map((k) => pages[k]), end = x.findIndex((p) => !p); return [x, end < 0 ? x.length : end]; }).reduce((a, b) => (b[1] > a[1] ? b : a));
  return {
    id: s.id, seed: s.seed, engine: s.engine, lang: s.lang, langs: papers.filter(([code, pages]) => code === s.lang || Object.keys(pages).length > 0).map(([code]) => code), choices: writeChoices(s.choices), village: s.village, started: s.started,
    played: now ?? on.at(printed - 1)?.at ?? s.started, shown: shown || Math.max(1, printed), printed, done: papers.some(([, pages]) => roads.some((k) => pages[k]?.finale)),
  };
}
