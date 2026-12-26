/**
 * The place where the reader chooses the language, at the top of every page. It is made from the list in `src/lang`, so a new
 * language is offered as soon as its own `about.ts` says that it is finished, and nothing here has to be changed.
 */
import type { About } from '../lang/about.ts';
import { LANGUAGES, languageOf } from '../lang/all.ts';
import type { Language } from '../lang/language.ts';
import { el } from './paper.ts';

const CHOSEN = 'village:language', ALONG = 'village:along';

/** The language the reader has chosen, if there was one and it can still be had. */
export function chosen(): About | null {
  try { const x = languageOf(localStorage.getItem(CHOSEN)); return x?.finished ? x : null; } catch { return null; }
}
function remember(x: About): void { try { localStorage.setItem(CHOSEN, x.code); } catch { /* then the next visit begins in English */ } }

/** The village on the page is to go along to the page of another language. Said for this tab and for one address, and heard once. */
function takeAlong(search: string): void { try { sessionStorage.setItem(ALONG, search); } catch { /* then it comes there like any link */ } }
export function cameAlong(): boolean {
  try {
    const x = sessionStorage.getItem(ALONG);
    sessionStorage.removeItem(ALONG);
    return x !== null && x === location.search;
  } catch { return false; }
}

/** Known without reading a word, for whoever has come to a page they cannot read. */
function globe(): Node {
  const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), line = document.createElementNS(ns, 'path');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  line.setAttribute('d', 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 3q-7.5 9 0 18M12 3q7.5 9 0 18M3 12h18M4.5 7.5h15M4.5 16.5h15');
  svg.append(line);
  return svg;
}

export interface Way { href: string; /** What the address says of the village, if it is one of the reader's own and goes along. */ along: string | null }

/** `way` is asked when the list is opened and when a language is chosen, since the reader may have turned the page meanwhile. */
export function layLanguages(box: HTMLElement, L: Language, way: (to: About) => Way): void {
  const finished = LANGUAGES.filter((x) => x.finished);
  box.hidden = finished.every((x) => x.code === L.about.code);
  if (box.hidden) return;
  const head = el('summary', {}, globe(), el('span', {}, L.ui.languages.heading), ' ', el('b', {}, L.about.name));
  const links = finished.map((x) => ({ x, a: el('a', { href: way(x).href, lang: x.tag, hreflang: x.tag, ...(x.code === L.about.code ? { 'aria-current': 'true' } : {}) }, x.name) as HTMLAnchorElement }));
  const list = el('details', {}, head, el('ul', { role: 'list' }, ...links.map(({ a }) => el('li', {}, a)))) as HTMLDetailsElement;
  const shut = (): void => { list.open = false; head.focus(); };
  list.addEventListener('toggle', () => { if (list.open) for (const { x, a } of links) a.href = way(x).href; });
  list.addEventListener('keydown', (e) => { if (e.key === 'Escape' && list.open) shut(); });
  document.addEventListener('click', (e) => { if (e.target instanceof Node && !list.contains(e.target)) list.open = false; });
  for (const { x, a } of links) a.addEventListener('click', (e) => {
    remember(x);
    if (x.code === L.about.code) { e.preventDefault(); shut(); return; }
    const { href, along } = way(x);
    a.href = href;
    // In a new tab this one stays as it is, and the other cannot hear what is said here.
    if (along !== null && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) takeAlong(along);
  });
  box.replaceChildren(list);
}
