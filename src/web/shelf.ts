/** The shelf below the paper, and the notes above it that say what happened to a save. */
import { ENGINE_VERSION } from '../engine/index.ts';
import { LANGUAGES } from '../lang/all.ts';
import type { Language } from '../lang/language.ts';
import { readChoices, writeChoices, type Choice } from '../news/offer.ts';
import { ISSUES, YEARS_PER_ISSUE } from '../news/press.ts';
import type { Entry, Shelf } from '../save/shelf.ts';
import { el } from './paper.ts';

export interface Act { text: string; run: () => void; plain?: boolean }
export function button({ text, run, plain }: Act): HTMLElement {
  const b = el('button', { type: 'button', ...(plain ? { class: 'plain' } : {}) }, text);
  b.addEventListener('click', run);
  return b;
}
/** A slip above the paper. The same `id` replaces the one before it. The box they go in is read out when it changes. */
export function note(id: string, text: string, ...acts: Act[]): void {
  unnote(id);
  const box = el('aside', { class: 'older', id: `note-${id}` }, el('p', {}, text), acts.length > 0 && el('div', { class: 'buttons' }, ...acts.map(button)));
  document.getElementById('notes')!.append(box);
}
export const unnote = (id: string): void => document.getElementById(`note-${id}`)?.remove();

/** Only the bare recipe of a damaged village is known, and sometimes not even that. */
export const villageOf = (e: Entry, L: Language): string => (e.started > 0 ? L.names.village(e.village) : e.engine === '' ? L.ui.shelf.unreadable : L.ui.shelf.unnamed(e.seed));

export interface ShelfActs { address: () => string; open: (id: string) => void; begin: () => void; thrown: (id: string, entry: Entry) => void; redraw: () => void }
/** Every village on this browser. `here` is the one on the page. */
export function layShelf(shelf: Shelf, here: string | null, L: Language, acts: ShelfActs): Node[] {
  const words = L.ui.shelf, several = LANGUAGES.filter((x) => x.finished).length > 1;
  /** A village can be there twice, with another life. What was left tells them apart. */
  const apart = (e: Entry): string => {
    const same = shelf.list().filter((x) => x.seed === e.seed && x.started > 0);
    if (same.length < 2 || e.started === 0) return '';
    const left = (x: Entry): Choice[] => readChoices(x.choices, ISSUES - 1), word = (x: Entry, i: number): string => writeChoices(left(x).slice(i, i + 1)), most = Math.max(...same.map((x) => left(x).length));
    // Where it differs from each of the others, and as few of these places as possible.
    const others = same.filter((x) => x !== e && x.choices !== e.choices), at: number[] = [], differs = (x: Entry, n: number): boolean => word(x, n) !== word(e, n);
    for (let rest = others; rest.length > 0;) {
      const n = Array.from({ length: most }, (_, k) => k).sort((a, b) => rest.filter((x) => differs(x, b)).length - rest.filter((x) => differs(x, a)).length || a - b)[0]!;
      at.push(n);
      rest = rest.filter((x) => !differs(x, n));
    }
    if (at.length === 0) return '';
    const kept = shelf.read(e.id), places = kept.kind === 'saved' ? kept.saved.places : [];
    return words.apart(at.sort((a, b) => a - b).map((n) => {
      const c = left(e)[n], place = c && places[c.place];
      return { year: (n + 1) * YEARS_PER_ISSUE, left: c === undefined ? 'unread' : c && { kind: c.object, place: place ? L.names.place(place.name) : null } };
    }));
  };
  const row = (e: Entry): HTMLElement => {
    const which = apart(e), village = villageOf(e, L), at = e.id === here, tongue = LANGUAGES.find((x) => x.code === e.lang)!;
    // The same island in two languages: what was left on it may be the same, and then only the language tells the buttons apart.
    const twin = shelf.list().some((x) => x.seed === e.seed && x.lang !== e.lang);
    const li = el('li', e.id === here ? { 'aria-current': 'true' } : {},
      el('p', {}, el('b', {}, village), e.started === 0 ? words.broken(at) : words.line({
        seed: e.seed, year: e.printed * YEARS_PER_ISSUE, of: ISSUES * YEARS_PER_ISSUE, done: e.done, begun: e.started, other: e.engine !== ENGINE_VERSION, which, here: at,
        language: several || e.lang !== L.about.code ? tongue.name : null,
      })));
    const ask = (): void => {
      const box = el('div', { class: 'buttons asking' }, el('span', {}, words.sure(village)), button({ text: words.yes, run: () => { shelf.remove(e.id); acts.thrown(e.id, e); acts.redraw(); } }), button({ text: words.no, plain: true, run: acts.redraw }));
      li.replaceChildren(li.firstElementChild!, box);
      box.addEventListener('keydown', (k) => { if (k.key === 'Escape') acts.redraw(); });
      box.querySelectorAll('button')[1]!.focus();
    };
    const name = (what: 'open' | 'copy' | 'throwOut', b: HTMLElement): HTMLElement => { b.setAttribute('aria-label', words.named(what, village, which, twin ? tongue.name : '')); return b; };
    // The address holds the whole game, for another browser or for somebody else.
    const copy = (): void => {
      const text = acts.address(), field = el('input', { type: 'text', readonly: '', value: text, 'aria-label': words.addressOf(village) }) as HTMLInputElement, slip = el('p', { role: 'status', class: 'copied' });
      li.querySelector('.copied')?.remove();
      li.append(slip);
      const show = (): void => { slip.replaceChildren(words.here, field); field.focus(); field.select(); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => { slip.textContent = words.copied; }, show); else show();
    };
    li.append(el('div', { class: 'buttons' }, at && name('copy', button({ text: words.copy, run: copy })), !at && name('open', button({ text: words.open, run: () => acts.open(e.id) })), name('throwOut', button({ text: words.throwOut, plain: true, run: ask }))));
    return li;
  };
  const list = shelf.list();
  return [el('h2', { id: 'shelf-title', tabindex: '-1' }, words.title),
    el('p', { class: 'intro' }, shelf.blocked ? words.blocked : list.length === 0 ? words.empty : words.kept),
    list.length > 0 && el('ul', { role: 'list' }, ...list.map(row)), el('div', { class: 'buttons' }, button({ text: words.begin, run: acts.begin }))].filter((x): x is HTMLElement => !!x);
}
