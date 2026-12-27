/**
 * "How to play": one page about the game, before the first paper and whenever it is asked for. It stands beside the paper and not in
 * its place, so that the paper is still as it was left when this one is closed. It names no object, and it does not say what the last page is for.
 */
import type { Game } from '../save/game.ts';
import { mapOf } from './map.ts';
import { el, large } from './paper.ts';

/** `first`: before the first paper, at the bare address of the game. `asked`: the reader pressed the button, and Back leads out again. */
export type Reading = 'first' | 'asked';
export const isReading = (x: unknown): x is Reading => x === 'first' || x === 'asked';

const SEEN = 'village:intro', OPEN = 'village:intro:open';
/** Where nothing can be kept it comes again on the next visit to the bare address, which does no harm. */
export function seen(): boolean { try { return localStorage.getItem(SEEN) !== null; } catch { return false; } }
export function remember(): void { try { localStorage.setItem(SEEN, '1'); } catch { /* as above */ } }
/** The reader changes the language in the middle of it, and wants to go on reading. Said for this tab, and heard once. */
export function takeOver(): void { try { sessionStorage.setItem(OPEN, '1'); } catch { /* then the other page begins with the paper */ } }
export function wasOpen(): boolean {
  try {
    const x = sessionStorage.getItem(OPEN);
    sessionStorage.removeItem(OPEN);
    return x !== null;
  } catch { return false; }
}

/** `begins`: there is no paper yet that the reader has seen. `saves`: this browser lets the game keep something. */
export function layIntro(game: Game, { begins, saves, close }: { begins: boolean; saves: boolean; close: () => void }): Node[] {
  const { L } = game, words = L.ui.intro, on = el('button', { type: 'button', id: 'intro-close' }, begins ? words.begin : words.back);
  on.addEventListener('click', close);
  return [
    el('header', { class: 'masthead' }, el('h1', { id: 'intro-name', tabindex: '-1' }, ...large(L.ui.page.title, L))),
    el('p', { class: 'deck' }, ...large(words.opening, L)),
    el('div', { class: 'guide' },
      el('div', {},
        el('ol', { role: 'list' }, ...words.steps.map((s) => el('li', {}, el('h2', {}, ...large(s.title, L)), el('p', {}, s.text)))),
        el('div', { class: 'ending' }, el('p', {}, words.ending), saves && el('p', {}, words.saves))),
      mapOf(game, words.map(game.island), []).svg),
    el('div', { class: 'buttons' }, on),
  ];
}
