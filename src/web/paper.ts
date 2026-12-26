/**
 * Lays out one issue as a page. Only text goes in, never markup. Its one picture is a block of the village press
 * (`src/art/blocks.ts`). What an object looks like (`src/art/objects.ts`) must never be used here.
 */
import { blockFor } from '../art/blocks.ts';
import type { Language } from '../lang/language.ts';
import { width } from '../lang/width.ts';
import type { Issue, Item, Story } from '../news/types.ts';
import { cutOf } from './cut.ts';

export type Child = Node | string | null | undefined | false;
export function el(tag: string, attrs: Record<string, string> = {}, ...children: Child[]): HTMLElement {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  e.append(...children.filter((c): c is Node | string => !!c));
  return e;
}

/** A line in large letters. Where a script has no spaces, the language says where it may be broken (its `page.css` forbids every other place). */
export const large = (line: string, L: Language): Child[] => L.pieces?.(line).flatMap((x, i) => (i > 0 ? [el('wbr'), x] : [x])) ?? [line];

function story(s: Story, i: number, L: Language, block: Node | null = null): HTMLElement {
  const id = `story-${i}`;
  return el('article', { class: i === 0 ? 'story lead' : 'story', 'aria-labelledby': id }, block,
    el('p', { class: 'kicker' }, s.kicker),
    el('h2', { id }, ...large(s.headline, L)),
    s.deck && el('p', { class: 'deck' }, ...large(s.deck, L)),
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
const lines = (text: string, perLine: number): number => Math.ceil(width(text) / perLine);
const leadHeight = (s: Story, block: boolean): number => (block ? Math.max(7.8, 2.6 * lines(s.headline, 20) + (s.deck ? 1.8 * lines(s.deck, 42) : 0)) : 2.7 * lines(s.headline, 30) + (s.deck ? 1.8 : 0)) + s.paragraphs.reduce((n, p) => n + lines(p, 47), 0) / 2;
const itemHeight = (x: Item): number => 2.8 + x.lines.reduce((n, l) => n + lines(l, 32) + 0.3, 0);
/** The set of items that comes nearest to the height of the lead. */
function besideLead(issue: Issue, block: boolean): Item[] {
  const all = BESIDE.flatMap((k) => issue.items.filter((x) => x.kind === k)), room = leadHeight(issue.stories[0]!, block) + 2;
  let best: Item[] = [], miss = Infinity;
  for (let set = 1; set < 1 << all.length; set++) {
    const some = all.filter((_, i) => set & (1 << i)), off = some.reduce((n, x) => n + itemHeight(x), 0) - room;
    const bad = off > 0 ? off * 2 : -off;
    if (bad < miss) { best = some; miss = bad; }
  }
  return best;
}

/** `after` goes below the paper's own matter: the visit, and the choice, or what was chosen. */
export function layPaper(issue: Issue, seed: number, L: Language, after: readonly (Node | null)[]): Node[] {
  const { paper: p } = issue, words = L.ui.paper, [lead, ...rest] = issue.stories;
  const cut = blockFor(issue), beside = besideLead(issue, cut !== null), small = issue.items.filter((x) => !beside.includes(x));
  return [
    el('header', { class: 'masthead' },
      el('p', { class: 'motto' }, p.motto),
      el('h1', { id: 'name', tabindex: '-1' }, ...large(p.name, L)),
      p.formerly && el('p', { class: 'formerly' }, words.formerly(p.formerly)),
      el('p', { class: 'folio' },
        el('span', {}, words.number(issue.number)), el('span', { class: 'date' }, words.year(issue.year)), el('span', {}, p.price))),
    el('div', { class: 'front' }, story(lead!, 0, L, cut && el('div', { class: 'block' }, cutOf(cut, 200, 120))), el('aside', { class: 'beside', 'aria-label': words.beside }, ...beside.map(item))),
    el('div', { class: `more of-${rest.length}` }, ...rest.map((s, i) => story(s, i + 1, L))),
    el('div', { class: 'small' }, ...small.map(item)),
    ...after.filter((x) => x !== null),
    el('footer', { class: 'colophon' },
      el('p', {}, words.editor(p.editorName, issue.village, issue.island)),
      el('p', {}, words.address(seed))),
  ];
}

export function blankSheet(year: number, L: Language, after: Node | null): Node[] {
  return [el('header', { class: 'masthead' }, el('h1', { id: 'name', tabindex: '-1' }, L.ui.paper.year(year))),
    el('p', { class: 'wait' }, L.ui.paper.nobody), ...(after ? [after] : [])];
}
/** An earlier edition was closed before its first paper came out, and this one cannot go on with it. */
export function unprintedSheet(year: number, L: Language): Node[] {
  return [el('header', { class: 'masthead' }, el('h1', { id: 'name', tabindex: '-1' }, L.ui.paper.year(year))), el('p', { class: 'wait' }, L.ui.paper.never)];
}
/** Shown while the years before this issue are still being worked out. */
export function waitingSheet(year: number, L: Language): Node[] {
  return [el('header', { class: 'masthead' }, el('h1', { id: 'name', tabindex: '-1' }, L.ui.paper.year(year))),
    el('p', { class: 'wait' }, L.ui.paper.wait), el('p', { class: 'wait', id: 'so-far' }, '')];
}
