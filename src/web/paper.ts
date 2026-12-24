/** Lays out one issue as a page. Only text goes in, never markup. */
import type { Issue, Item, Story } from '../news/types.ts';

export type Child = Node | string | null | undefined | false;
export function el(tag: string, attrs: Record<string, string> = {}, ...children: Child[]): HTMLElement {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  e.append(...children.filter((c): c is Node | string => !!c));
  return e;
}

function story(s: Story, i: number): HTMLElement {
  const id = `story-${i}`;
  return el('article', { class: i === 0 ? 'story lead' : 'story', 'aria-labelledby': id },
    el('p', { class: 'kicker' }, s.kicker),
    el('h2', { id }, s.headline),
    s.deck && el('p', { class: 'deck' }, s.deck),
    el('div', { class: 'text' }, ...s.paragraphs.map((p) => el('p', {}, p))));
}
function item(x: Item): HTMLElement {
  const id = `item-${x.kind}`;
  const list = x.lines.length > 1;
  return el('section', { class: `item ${x.kind}`, 'aria-labelledby': id },
    el('h3', { id }, x.heading),
    list ? el('ul', {}, ...x.lines.map((l) => el('li', {}, l))) : el('p', {}, x.lines[0]!));
}

/** Items that can sit beside the lead story, best first. The rest go in the small print. */
const BESIDE = ['founding', 'unsettled', 'old-pages', 'weather', 'census'];
/** Rough heights in lines, so that the two columns end near each other and leave no hole in the page. */
const lines = (text: string, perLine: number): number => Math.ceil(text.length / perLine);
const leadHeight = (s: Story): number => 2.7 * lines(s.headline, 30) + (s.deck ? 1.8 : 0) + s.paragraphs.reduce((n, p) => n + lines(p, 47), 0) / 2;
const itemHeight = (x: Item): number => 2.8 + x.lines.reduce((n, l) => n + lines(l, 32) + 0.3, 0);
/** The set of items that comes nearest to the height of the lead. */
function besideLead(issue: Issue): Item[] {
  const all = BESIDE.flatMap((k) => issue.items.filter((x) => x.kind === k)), room = leadHeight(issue.stories[0]!) + 2;
  let best: Item[] = [], miss = Infinity;
  for (let set = 1; set < 1 << all.length; set++) {
    const some = all.filter((_, i) => set & (1 << i)), off = some.reduce((n, x) => n + itemHeight(x), 0) - room;
    const bad = off > 0 ? off * 2 : -off;
    if (bad < miss) { best = some; miss = bad; }
  }
  return best;
}

/** `after` goes below the paper's own matter: the choice, or what was chosen. */
export function layPaper(issue: Issue, seed: number, after: Node | null): Node[] {
  const { paper: p } = issue, [lead, ...rest] = issue.stories;
  const beside = besideLead(issue), small = issue.items.filter((x) => !beside.includes(x));
  return [
    el('header', { class: 'masthead' },
      el('p', { class: 'motto' }, p.motto),
      el('h1', { id: 'name', tabindex: '-1' }, p.name),
      p.formerly && el('p', { class: 'formerly' }, `Formerly ${p.formerly.replace(/^The /, 'the ')}`),
      el('p', { class: 'folio' },
        el('span', {}, `Number ${issue.number}`), el('span', { class: 'date' }, `Year ${issue.year}`), el('span', {}, p.price))),
    el('div', { class: 'front' }, story(lead!, 0), el('aside', { class: 'beside', 'aria-label': 'Also in this number' }, ...beside.map(item))),
    el('div', { class: `more of-${rest.length}` }, ...rest.map((s, i) => story(s, i + 1))),
    el('div', { class: 'small' }, ...small.map(item)),
    ...(after ? [after] : []),
    el('footer', { class: 'colophon' },
      el('p', {}, `Edited by ${p.editorName} for the village of ${issue.village}, on the island of ${issue.island}.`),
      el('p', {}, 'The address of this page holds the whole game. Copy it to keep it or to pass it on.'),
      el('p', {}, `This is village ${seed}. `, el('a', { href: `?seed=${seed + 1}` }, 'Read the papers of another'))),
  ];
}

export function blankSheet(year: number): Node[] {
  return [el('header', { class: 'masthead' }, el('h1', { id: 'name', tabindex: '-1' }, `Year ${year}`)),
    el('p', { class: 'wait' }, 'No paper was printed. There was nobody left to read it.')];
}
/** Shown while the years before this issue are still being worked out. */
export function waitingSheet(year: number): Node[] {
  return [el('header', { class: 'masthead' }, el('h1', { id: 'name', tabindex: '-1' }, `Year ${year}`)),
    el('p', { class: 'wait' }, 'The paper is being printed.'), el('p', { class: 'wait', id: 'so-far' }, '')];
}
