/** Lays out the finale: the truth on a clean sheet, with what the village printed pasted in as clippings. */
import type { Block, Entry, Finale, Line, Row, Section } from '../finale/types.ts';
import type { Choice } from '../news/offer.ts';
import type { Game } from '../save/game.ts';
import { likeness } from './choice.ts';
import { mapOf } from './map.ts';
import { el } from './paper.ts';

const text = (ls: readonly Line[]): string => ls.map((l) => l.text).join(' ');
const span = (r: Row): string => (r.from === r.to ? `Year ${r.from}` : `${r.from} to ${r.to}`);

function row(r: Row): HTMLElement {
  // Without a headline the village's own version, or its silence, is the whole of it.
  const own = r.headline === null && r.lines.every((l) => l.kind === 'told');
  return el('li', { class: r.headline || own ? 'row' : 'row quiet' }, el('span', { class: 'when' }, span(r)),
    el('div', {}, r.headline && el('p', { class: 'clipping' }, r.headline), el('p', { class: own ? 'clipping told' : 'truth' }, text(r.lines))));
}
function block(b: Block): HTMLElement {
  switch (b.type) {
    case 'text': return el('p', {}, text(b.lines));
    case 'rows': return el('ol', { class: 'rows', role: 'list' }, ...b.rows.map(row));
    case 'steps': return el('ol', { class: 'steps', role: 'list' }, ...b.lines.map((l) => el('li', {}, l.text)));
    case 'pair': return el('div', { class: 'pair' },
      el('div', { class: 'happened' }, el('h4', {}, `What happened, year ${b.year}`), el('p', {}, text(b.truth))),
      el('div', { class: 'clipping told' }, el('h4', {}, `What was told, year ${b.toldYear}`), el('p', {}, text(b.told))));
  }
}
function entry(e: Entry, left: readonly Choice[]): HTMLElement {
  // An entry about an object carries the number of the issue it was left after.
  const kind = e.id.startsWith('thing-') && e.mark ? left[Number(e.mark) - 1]?.object : undefined;
  return el('article', { class: e.brief ? 'entry brief' : 'entry', id: e.id, tabindex: '-1', 'aria-labelledby': `${e.id}-title` }, kind && likeness(kind),
    el('h3', { id: `${e.id}-title` }, e.mark && el('span', { class: 'disc' }, el('span', { class: 'unseen' }, 'Number '), e.mark, el('span', { class: 'unseen' }, '. ')), e.title.text),
    e.kicker !== '' && el('p', { class: 'kicker' }, e.kicker), ...e.blocks.map(block));
}
const section = (s: Section, left: readonly Choice[]): HTMLElement => el('section', { class: `part ${s.id}`, 'aria-labelledby': `part-${s.id}` },
  el('h2', { id: `part-${s.id}` }, s.title), s.intro.length > 0 && el('p', { class: 'intro' }, text(s.intro)), el('div', { class: 'entries' }, ...s.entries.map((e) => entry(e, left))));

function key(f: Finale): HTMLElement {
  const list = el('ol', { class: 'key', role: 'list' }, ...f.marks.map((m) => {
    const a = el('a', { href: `#${m.entry}` }, m.says);
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const to = document.getElementById(m.entry)!;
      to.scrollIntoView({ block: 'start' });
      to.focus({ preventScroll: true });
    });
    return el('li', {}, el('span', { class: m.hollow ? 'disc hollow' : 'disc' }, m.label), a);
  }));
  return list;
}

export function layFinale(f: Finale, game: Game): Node[] {
  const map = mapOf(game, `Map of ${f.island}. What is marked on it is listed after it.`, f.marks);
  return [
    el('header', { class: 'masthead' },
      el('p', { class: 'motto' }, 'Not printed on the island'), el('h1', { id: 'name', tabindex: '-1' }, 'Corrections'),
      el('p', { class: 'folio' }, el('span', {}, f.village), el('span', { class: 'date' }, `Years 1 to ${f.over ?? 1000}`), el('span', {}, 'One copy'))),
    el('p', { class: 'opening' }, text(f.opening)),
    ...(f.marks.length > 0 ? [el('section', { class: 'where', 'aria-label': 'Where it happened' }, map.svg, el('div', {}, el('h2', {}, 'Where it happened'), key(f)))] : [map.svg]),
    ...f.sections.map((s) => section(s, game.choices)),
    el('section', { class: 'last', 'aria-labelledby': 'last-title' }, el('h2', { id: 'last-title' }, f.ending.title), ...f.ending.paragraphs.map((p) => el('p', {}, text(p)))),
  ];
}
