/** What the player leaves behind: the form under each issue, and the note that replaces it afterward. */
import { objectKind, type ObjectKind } from '../engine/objects.ts';
import { hint as about, spot, type Choice } from '../news/offer.ts';
import { ISSUES, YEARS_PER_ISSUE } from '../news/press.ts';
import type { Game } from './game.ts';
import { el } from './paper.ts';

const upper = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const named = (o: ObjectKind | undefined): string => (o?.name ?? 'something').replace("'", '\u2019');

function option(group: string, value: string, name: string, hint: string, checked = false): HTMLElement {
  const input = el('input', { type: 'radio', name: group, value, ...(checked ? { checked: '' } : {}) });
  return el('label', { class: 'option' }, input, el('span', { class: 'what' }, name), el('span', { class: 'hint' }, hint));
}

/** The form. `choose` is called once, with the object and place, or with null for nothing. */
function form(game: Game, n: number, choose: (c: Choice) => void): HTMLElement {
  const { objects, places } = game.offer(n), next = (n + 1) * YEARS_PER_ISSUE;
  const missing = el('p', { class: 'missing', role: 'alert' });
  const f = el('form', { class: 'choice', novalidate: '' },
    el('div', { class: 'groups' },
      el('fieldset', {}, el('legend', {}, 'What will you leave?'), ...objects.map((o) => option('object', o.id, upper(named(o)), about(o)))),
      el('fieldset', {}, el('legend', {}, 'Where?'), ...places.map((p, i) => option('place', String(p.id), p.name, spot(p), i === 0)))),
    missing,
    el('div', { class: 'buttons' },
      el('button', { type: 'submit' }, `Leave it, and read year ${next}`),
      el('button', { type: 'button', class: 'plain' }, 'Leave nothing'))) as HTMLFormElement;
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(f), object = data.get('object'), place = data.get('place');
    if (object === null) {
      missing.textContent = 'Choose one of the three first, or leave nothing.';
      f.querySelector<HTMLInputElement>('input[name=object]')!.focus();
      return;
    }
    choose({ object: String(object), place: Number(place) });
  });
  f.querySelector<HTMLButtonElement>('.plain')!.addEventListener('click', () => choose(null));
  return f;
}

const section = (title: string, ...children: (Node | string | null)[]): HTMLElement =>
  el('section', { class: 'leave', id: 'leave', 'aria-labelledby': 'leave-title' }, el('h2', { id: 'leave-title', tabindex: '-1' }, title), ...children);

const what = (game: Game, c: Choice): string => (c === null ? 'nothing' : `${named(objectKind(c.object))} at ${game.placeName(c.place)}`);

/** Everything left before issue `n`, for readers who no longer know what they are looking for in it. */
function soFar(game: Game, n: number): HTMLElement | null {
  const left = game.choices.slice(0, n - 1).flatMap((c, i) => (c === null ? [] : [el('li', {}, `Year ${(i + 1) * YEARS_PER_ISSUE}: ${what(game, c)}`)]));
  return left.length === 0 ? null : el('details', { class: 'so-far' }, el('summary', {}, 'What you have left on the island so far'), el('ul', { class: 'left-list' }, ...left));
}

/** Below issue `n`: the choice, or what was chosen, or at the end everything that was left. */
export function choicePanel(game: Game, n: number, choose: (c: Choice) => void): HTMLElement | null {
  if (n === ISSUES) {
    // Stage 5, the finale: what truly became of each of these belongs here, beside what the papers said.
    const left = game.choices.flatMap((c, i) => (c === null ? [] : [el('li', {}, `Year ${(i + 1) * YEARS_PER_ISSUE}: ${what(game, c)}`)]));
    return section('What you left behind', left.length > 0 ? el('ul', { class: 'left-list' }, ...left) : el('p', {}, 'Nothing. They managed all of that by themselves.'));
  }
  if (game.over) return null;
  if (!game.answered(n)) {
    return section('Before the next hundred years',
      el('p', { class: 'intro' }, 'You may leave one thing on the island. Nobody will see you do it, and nobody there will know what it is.'), form(game, n, choose), soFar(game, n));
  }
  const again = el('button', { type: 'button', class: 'plain' }, 'Choose again from here'), box = section('What you left here',
    el('p', { class: 'intro' }, `After reading this number you left ${what(game, game.choices[n - 1]!)}.`),
    el('div', { class: 'buttons' }, again), soFar(game, n));
  again.addEventListener('click', () => {
    const old = game.choices.length > n ? 'Every paper after this one will be printed anew. The old ones can still be reached with the Back button.' : 'The next paper will be printed anew. The old one can still be reached with the Back button.';
    const fresh = section('Before the next hundred years', el('p', { class: 'intro' }, old), form(game, n, choose));
    box.replaceWith(fresh);
    fresh.querySelector<HTMLElement>('#leave-title')!.focus();
  });
  return box;
}
