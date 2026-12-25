/** What the player leaves behind: the form under each issue, and the note that replaces it afterward. */
import { OBJECTS } from '../art/objects.ts';
import type { Choice } from '../news/offer.ts';
import { YEARS_PER_ISSUE } from '../news/press.ts';
import { gap } from '../lang/missing.ts';
import type { Game } from '../save/game.ts';
import { cutOf } from './cut.ts';
import { leftMarks, mapOf } from './map.ts';
import { el } from './paper.ts';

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
  const { L } = game, words = L.ui.choice, { objects, places } = game.offer(n), next = (n + 1) * YEARS_PER_ISSUE;
  // The map does with a finger what the list beside it does with words.
  const { svg, lies } = mapOf(game, words.map(game.island), leftMarks(game, n - 1), places.map((p) => p.id));
  const draft = drafts.get(game)?.get(n), here = Math.max(0, places.findIndex((p) => String(p.id) === draft?.place));
  const missing = el('p', { class: 'missing', role: 'alert' });
  const f = el('form', { class: 'choice', novalidate: '' },
    el('div', { class: 'groups' },
      el('fieldset', { class: 'things' }, el('legend', {}, words.what), ...objects.map((o) => option('object', o.id, words.object(o.id), L.news.hints[o.id] ?? gap(L.about.code, `hint.${o.id}`), o.id === draft?.object, likeness(o.id)))),
      svg,
      el('fieldset', { class: 'places' }, el('legend', {}, words.where), ...places.map((p, i) => option('place', String(p.id), L.names.place(p.name), words.place(L.ui.map.lies(lies[p.id]!), L.news.spots[p.kind]), i === here)))),
    missing,
    el('div', { class: 'buttons' },
      el('button', { type: 'submit' }, words.leave(next)),
      el('button', { type: 'button', class: 'plain' }, words.nothing))) as HTMLFormElement;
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
      missing.textContent = words.missing;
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

/** What was left, and where. */
const thing = (game: Game, c: Choice): [kind: string | null, place: string] => (c === null ? [null, ''] : [c.object, game.placeName(c.place)]);

/** Everything left before issue `n`, for readers who no longer know what they are looking for in it. */
function soFar(game: Game, n: number): HTMLElement | null {
  const words = game.L.ui.choice, left = game.choices.slice(0, n - 1).flatMap((c, i) => (c === null ? [] : [el('li', {}, words.soFarLine((i + 1) * YEARS_PER_ISSUE, c.object, game.placeName(c.place)))]));
  return left.length === 0 ? null : el('details', { class: 'so-far' }, el('summary', {}, words.soFar), el('ul', { class: 'left-list' }, ...left),
    mapOf(game, words.soFarMap(game.island), leftMarks(game, n - 1)).svg);
}

/** After the last issue: the way to the page that says what truly happened. */
export function closing(game: Game, last: () => void): HTMLElement {
  const words = game.L.ui.choice, to = el('button', { type: 'button' }, words.toCorrections);
  to.addEventListener('click', last);
  return section(words.closing, el('p', { class: 'intro' }, game.finale === null ? words.closingMissing : game.over
    ? words.closingOver : words.closingLast),
    game.finale !== null && el('div', { class: 'buttons' }, to));
}

/** Below issue `n`: the choice, or what was chosen, or at the end everything that was left. */
export function choicePanel(game: Game, n: number, choose: (c: Choice) => void, last: () => void, take: (road: Choice[]) => void): HTMLElement | null {
  const words = game.L.ui.choice;
  if (n >= game.end) return closing(game, last);
  if (game.frozen && !game.answered(n)) return section(words.frozen, el('p', { class: 'intro' }, words.frozenIntro));
  if (!game.answered(n)) {
    return section(words.title,
      el('p', { class: 'intro' }, words.intro), form(game, n, choose), soFar(game, n));
  }
  if (game.frozen) return section(words.left, el('p', { class: 'intro' }, words.youLeft(...thing(game, game.choices[n - 1]!))), soFar(game, n));
  // What was printed after another choice is kept, and can be read again.
  const others = game.others(n).map((cs) => {
    const b = el('button', { type: 'button', class: 'plain' }, words.goBack);
    b.setAttribute('aria-label', words.goBackTo(...thing(game, cs[n - 1]!)));
    b.addEventListener('click', () => take(cs));
    return el('li', {}, el('p', {}, words.alsoLeft(...thing(game, cs[n - 1]!), Math.min((cs.length + 1) * YEARS_PER_ISSUE, 1000))), b);
  });
  const again = el('button', { type: 'button', class: 'plain' }, words.again), mine = game.choices[n - 1] ?? null, box = section(words.left, mine && likeness(mine.object),
    el('p', { class: 'intro' }, words.youLeft(...thing(game, game.choices[n - 1]!))),
    el('div', { class: 'buttons' }, again), others.length > 0 && el('ul', { class: 'others', role: 'list' }, ...others), soFar(game, n));
  again.addEventListener('click', () => {
    const old = words.printAnew(game.choices.length > n);
    const fresh = section(words.title, el('p', { class: 'intro' }, old), form(game, n, choose));
    box.replaceWith(fresh);
    fresh.querySelector<HTMLElement>('#leave-title')!.focus();
  });
  return box;
}
