/** The page: which village and century to show, and the buttons between them. */
import './fonts.css';
import './style.css';
import { ISSUES, nextIssue, openPress, YEARS_PER_ISSUE } from '../news/press.ts';
import { blankSheet, layPaper } from './paper.ts';

const DEFAULT_SEED = 7;
const $ = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;
const sheet = $('paper'), previous = $<HTMLButtonElement>('previous'), next = $<HTMLButtonElement>('next'), where = $('where');

/** `?seed=42&century=3`. Anything unreadable falls back to the first century of the usual village. */
function address(): { seed: number; century: number } {
  const q = new URLSearchParams(location.search), whole = (name: string, low: number, high: number, usual: number): number => {
    const text = q.get(name) ?? '', n = Number(text);
    return /^\d+$/.test(text) && n >= low && n <= high ? n : usual;
  };
  return { seed: whole('seed', 0, 4294967295, DEFAULT_SEED), century: whole('century', 1, ISSUES, 1) };
}

const { seed, century } = address();
/** Stage 4 passes the objects the player has left so far as the second argument. */
const press = openPress(seed);
let shown = century;

/** Issues are printed in order, since each one remembers the last. */
function issueAt(n: number): (typeof press.issues)[number] {
  while (press.issues.length < n) nextIssue(press);
  return press.issues[n - 1] ?? null;
}

/** The year is left out on a narrow screen, see `.to` in the styles. */
function label(button: HTMLButtonElement, text: string, year: number | null): void {
  const to = document.createElement('span');
  to.className = 'to';
  to.textContent = year === null ? '' : `: year ${year}`;
  button.replaceChildren(text, to);
}

function show(n: number, moved: boolean): void {
  shown = n;
  const issue = issueAt(n), year = n * YEARS_PER_ISSUE;
  document.body.dataset['voice'] = issue?.paper.voice ?? 'plain';
  sheet.replaceChildren(...(issue ? layPaper(issue, seed) : blankSheet(year)));
  sheet.removeAttribute('aria-busy');
  document.title = issue ? `${issue.paper.name}, year ${year}` : `Year ${year}`;
  where.textContent = `Century ${n} of ${ISSUES}`;
  previous.disabled = n === 1;
  next.disabled = n === ISSUES;
  label(previous, 'Previous', n === 1 ? null : year - YEARS_PER_ISSUE);
  label(next, 'Next', n === ISSUES ? null : year + YEARS_PER_ISSUE);
  if (moved) {
    scrollTo(0, 0);
    $('name').focus({ preventScroll: true });
  }
}
function turn(by: number): void {
  const n = shown + by;
  if (n < 1 || n > ISSUES) return;
  // Some browsers refuse this for a page opened straight from a file. The paper still turns.
  try { history.pushState(null, '', `?seed=${seed}&century=${n}`); } catch { /* the address stays as it was */ }
  show(n, true);
}

previous.addEventListener('click', () => turn(-1));
next.addEventListener('click', () => turn(1));
addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if (e.key === 'ArrowLeft') turn(-1);
  if (e.key === 'ArrowRight') turn(1);
});
addEventListener('popstate', () => {
  const to = address();
  if (to.seed !== seed) location.reload();
  else show(to.century, true);
});

show(century, false);
/** Print the rest while the reader is busy, one century at a time. */
(function ahead(): void {
  if (press.issues.length < ISSUES) setTimeout(() => { nextIssue(press); ahead(); }, 60);
})();
