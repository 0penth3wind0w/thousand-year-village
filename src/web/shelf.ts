/** The shelf below the paper, and the notes above it that say what happened to a save. */
import { ENGINE_VERSION } from '../engine/index.ts';
import { objectKind } from '../engine/objects.ts';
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

const day = (at: number): string => new Date(at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const state = (e: Entry): string => (e.done ? 'Played to the end' : e.printed === 0 ? 'Not a paper printed yet' : `Year ${e.printed * YEARS_PER_ISSUE} of ${ISSUES * YEARS_PER_ISSUE}`);

export interface ShelfActs { address: () => string; open: (id: string) => void; begin: () => void; thrown: (id: string, entry: Entry) => void; redraw: () => void }
/** Every village on this browser. `here` is the one on the page. */
export function layShelf(shelf: Shelf, here: string | null, acts: ShelfActs): Node[] {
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
    return `the one ${at.sort((a, b) => a - b).map((n) => {
      const c = left(e)[n], year = (n + 1) * YEARS_PER_ISSUE;
      return c === undefined ? `that has not come past year ${year}` : c ? `with ${objectKind(c.object)!.name} left ${places[c.place] ? `at ${places[c.place]!.name} ` : ''}in year ${year}` : `with nothing left in year ${year}`;
    }).join(' and ')}`;
  };
  const row = (e: Entry): HTMLElement => {
    const which = apart(e);
    // Only the bare recipe of a damaged one is known, and sometimes not even that.
    const broken = e.started === 0;
    const li = el('li', e.id === here ? { 'aria-current': 'true' } : {},
      el('p', {}, el('b', {}, e.village), broken ? '. The saved copy is damaged.' : `, village ${e.seed}. ${state(e)}${e.started > 0 ? `, begun ${day(e.started)}` : ''}${e.engine === ENGINE_VERSION || e.engine === '' ? '' : ', printed by another edition'}${which && `, ${which}`}.${e.id === here ? ' It is the one on this page.' : ''}`));
    const ask = (): void => {
      const box = el('div', { class: 'buttons asking' }, el('span', {}, `Throw out ${e.village} for good?`), button({ text: 'Throw it out', run: () => { shelf.remove(e.id); acts.thrown(e.id, e); acts.redraw(); } }), button({ text: 'Keep it', plain: true, run: acts.redraw }));
      li.replaceChildren(li.firstElementChild!, box);
      box.addEventListener('keydown', (k) => { if (k.key === 'Escape') acts.redraw(); });
      box.querySelectorAll('button')[1]!.focus();
    };
    const name = (b: HTMLElement, what: string): HTMLElement => { b.setAttribute('aria-label', `${what} ${e.village}${which && `, ${which}`}`); return b; };
    // The address holds the whole game, for another browser or for somebody else.
    const copy = (): void => {
      const text = acts.address(), field = el('input', { type: 'text', readonly: '', value: text, 'aria-label': `The address of ${e.village}` }) as HTMLInputElement, slip = el('p', { role: 'status', class: 'copied' });
      li.querySelector('.copied')?.remove();
      li.append(slip);
      const show = (): void => { slip.replaceChildren('Here it is, to be copied: ', field); field.focus(); field.select(); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => { slip.textContent = 'The address has been copied. It holds the whole game.'; }, show); else show();
    };
    li.append(el('div', { class: 'buttons' }, e.id === here && name(button({ text: 'Copy the address', run: copy }), 'Copy the address of'), e.id !== here && name(button({ text: 'Open', run: () => acts.open(e.id) }), 'Open'), name(button({ text: 'Throw out', plain: true, run: ask }), 'Throw out')));
    return li;
  };
  const list = shelf.list();
  return [el('h2', { id: 'shelf-title', tabindex: '-1' }, 'Your villages'),
    el('p', { class: 'intro' }, shelf.blocked ? 'This browser does not let the game keep anything. The address of the page holds the whole game, so keep that.' : list.length === 0 ? 'There is nothing here yet.' : 'They are kept in this browser, and nowhere else.'),
    list.length > 0 && el('ul', { role: 'list' }, ...list.map(row)), el('div', { class: 'buttons' }, button({ text: 'Begin another village', run: acts.begin }))].filter((x): x is HTMLElement => !!x);
}
