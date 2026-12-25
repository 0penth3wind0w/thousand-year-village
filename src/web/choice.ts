/** What the player leaves behind: the form under each issue, and the note that replaces it afterward. */
import { OBJECTS } from '../art/objects.ts';
import { objectKind, type ObjectKind } from '../engine/objects.ts';
import { hint as about, spot, type Choice } from '../news/offer.ts';
import { YEARS_PER_ISSUE } from '../news/press.ts';
import type { Game } from '../save/game.ts';
import { cutOf } from './cut.ts';
import { leftMarks, mapOf } from './map.ts';
import { el } from './paper.ts';

const upper = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const named = (o: ObjectKind | undefined): string => (o?.name ?? 'something').replace("'", '\u2019');

function option(group: string, value: string, name: string, hint: string, checked = false, picture: Node | null = null): HTMLElement {
  const input = el('input', { type: 'radio', name: group, value, ...(checked ? { checked: '' } : {}) });
  return el('label', { class: picture ? 'option pictured' : 'option' }, input, el('span', { class: 'what' }, name), el('span', { class: 'hint' }, hint), picture);
}

/** What it truly looks like. Only for the player. */
export const likeness = (kind: string): SVGSVGElement | null => { const c = OBJECTS[kind]; return c ? cutOf(c, 120, 120, 'cut thing') : null; };

/** What was picked and not yet left, for whoever turns back a page to look something up. */
const drafts = new WeakMap<Game, Map<number, { object: string | null; place: string | null }>>();

/** The form. `choose` is called once, with the object and place, or with null for nothing. */
function form(game: Game, n: number, choose: (c: Choice) => void): HTMLElement {
  const { objects, places } = game.offer(n), next = (n + 1) * YEARS_PER_ISSUE;
  // The map does with a finger what the list beside it does with words.
  const { svg, lies } = mapOf(game, `Map of ${game.book.island}. The four places are in the list as well.`, leftMarks(game, n - 1), places.map((p) => p.id));
  const draft = drafts.get(game)?.get(n), here = Math.max(0, places.findIndex((p) => String(p.id) === draft?.place));
  const missing = el('p', { class: 'missing', role: 'alert' });
  const f = el('form', { class: 'choice', novalidate: '' },
    el('div', { class: 'groups' },
      el('fieldset', { class: 'things' }, el('legend', {}, 'What will you leave?'), ...objects.map((o) => option('object', o.id, upper(named(o)), about(o), o.id === draft?.object, likeness(o.id)))),
      svg,
      el('fieldset', { class: 'places' }, el('legend', {}, 'Where?'), ...places.map((p, i) => option('place', String(p.id), p.name, `${lies[p.id]}. ${spot(p)}`, i === here)))),
    missing,
    el('div', { class: 'buttons' },
      el('button', { type: 'submit' }, `Leave it, and read year ${next}`),
      el('button', { type: 'button', class: 'plain' }, 'Leave nothing'))) as HTMLFormElement;
  const chosen = (): void => { const place = new FormData(f).get('place'); for (const g of svg.querySelectorAll('.offered')) g.classList.toggle('chosen', g.getAttribute('data-place') === place); };
  chosen();
  const picked = (): void => {
    const data = new FormData(f), object = data.get('object') as string | null, all = drafts.get(game) ?? new Map();
    drafts.set(game, all.set(n, { object, place: data.get('place') as string | null }));
    if (object !== null) missing.textContent = '';
    chosen();
  };
  f.addEventListener('change', picked);
  svg.addEventListener('click', (e) => {
    const place = (e.target as Element).closest('.offered')?.getAttribute('data-place');
    if (!place) return;
    f.querySelector<HTMLInputElement>(`input[name=place][value="${place}"]`)!.checked = true;
    picked();
  });
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(f), object = data.get('object'), place = data.get('place');
    if (object === null) {
      missing.textContent = 'Choose one of the three first, or leave nothing.';
      f.querySelector<HTMLInputElement>('input[name=object]')!.focus();
      return;
    }
    drafts.get(game)?.delete(n);
    choose({ object: String(object), place: Number(place) });
  });
  f.querySelector<HTMLButtonElement>('.plain')!.addEventListener('click', () => { drafts.get(game)?.delete(n); choose(null); });
  return f;
}

const section = (title: string, ...children: (Node | string | null | false)[]): HTMLElement =>
  el('section', { class: 'leave', id: 'leave', 'aria-labelledby': 'leave-title' }, el('h2', { id: 'leave-title', tabindex: '-1' }, title), ...children);

export const what = (game: Game, c: Choice): string => (c === null ? 'nothing' : `${named(objectKind(c.object))} at ${game.placeName(c.place)}`);

/** Everything left before issue `n`, for readers who no longer know what they are looking for in it. */
function soFar(game: Game, n: number): HTMLElement | null {
  const left = game.choices.slice(0, n - 1).flatMap((c, i) => (c === null ? [] : [el('li', {}, `Year ${(i + 1) * YEARS_PER_ISSUE}: ${what(game, c)}`)]));
  return left.length === 0 ? null : el('details', { class: 'so-far' }, el('summary', {}, 'What you have left on the island so far'), el('ul', { class: 'left-list' }, ...left),
    mapOf(game, `Map of ${game.book.island}. The numbers are what you left, in order.`, leftMarks(game, n - 1)).svg);
}

/** After the last issue: the way to the page that says what truly happened. */
export function closing(game: Game, last: () => void): HTMLElement {
  const to = el('button', { type: 'button' }, 'Read the corrections');
  to.addEventListener('click', last);
  return section('One more page', el('p', { class: 'intro' }, game.finale === null ? 'The last page is not here.' : game.over
    ? 'There will be no more papers. There is one page left, and it was not written on the island.' : 'That was the last paper. There is one page left, and it was not written on the island. It says what truly happened.'),
    game.finale !== null && el('div', { class: 'buttons' }, to));
}

/** Below issue `n`: the choice, or what was chosen, or at the end everything that was left. */
export function choicePanel(game: Game, n: number, choose: (c: Choice) => void, last: () => void, take: (road: Choice[]) => void): HTMLElement | null {
  if (n >= game.end) return closing(game, last);
  if (game.frozen && !game.answered(n)) return section('The rest was never printed', el('p', { class: 'intro' }, 'This village was printed by another edition of the game, and this one cannot go on with it. What you have can still be read.'));
  if (!game.answered(n)) {
    return section('Before the next hundred years',
      el('p', { class: 'intro' }, 'You may leave one thing on the island. Nobody will see you do it, and nobody there will know what it is.'), form(game, n, choose), soFar(game, n));
  }
  if (game.frozen) return section('What you left here', el('p', { class: 'intro' }, `After reading this number you left ${what(game, game.choices[n - 1]!)}.`), soFar(game, n));
  // What was printed after another choice is kept, and can be read again.
  const others = game.others(n).map((cs) => {
    const b = el('button', { type: 'button', class: 'plain' }, `Go back to that`);
    b.setAttribute('aria-label', `Go back to when you left ${what(game, cs[n - 1]!)}`);
    b.addEventListener('click', () => take(cs));
    return el('li', {}, el('p', {}, `You have also left ${what(game, cs[n - 1]!)} here, and read as far as year ${Math.min((cs.length + 1) * YEARS_PER_ISSUE, 1000)}.`), b);
  });
  const again = el('button', { type: 'button', class: 'plain' }, 'Choose again from here'), mine = game.choices[n - 1] ?? null, box = section('What you left here', mine && likeness(mine.object),
    el('p', { class: 'intro' }, `After reading this number you left ${what(game, game.choices[n - 1]!)}.`),
    el('div', { class: 'buttons' }, again), others.length > 0 && el('ul', { class: 'others', role: 'list' }, ...others), soFar(game, n));
  again.addEventListener('click', () => {
    const old = game.choices.length > n ? 'Every paper after this one will be printed anew. The old ones are kept, and you can go back to them from here.' : 'The next paper will be printed anew. The old one is kept, and you can go back to it from here.';
    const fresh = section('Before the next hundred years', el('p', { class: 'intro' }, old), form(game, n, choose));
    box.replaceWith(fresh);
    fresh.querySelector<HTMLElement>('#leave-title')!.focus();
  });
  return box;
}
