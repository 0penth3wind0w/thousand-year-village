/** The page: which village, which century, what has been left, and the buttons between them. */
import './fonts.css';
import './style.css';
import { ENGINE_VERSION } from '../engine/index.ts';
import { readChoices, writeChoices, type Choice } from '../news/offer.ts';
import { ISSUES, YEARS_PER_ISSUE } from '../news/press.ts';
import { choicePanel } from './choice.ts';
import { Game } from './game.ts';
import { blankSheet, layPaper, waitingSheet } from './paper.ts';

const DEFAULT_SEED = 33006;
const $ = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;
const sheet = $('paper'), previous = $<HTMLButtonElement>('previous'), next = $<HTMLButtonElement>('next'), where = $('where');

interface Address { seed: number; century: number; choices: Choice[]; /** Made by another engine, which would have told another history. */ other: boolean }
/**
 * `?seed=42&left=umbrella.3,-,clock.7&century=4`. Anything unreadable falls back to the first century of the
 * usual village. `engine` is the engine the address was made with. Where the address does not say what was left before the century it asks for, nothing was.
 */
function address(): Address {
  const q = new URLSearchParams(location.search), whole = (name: string, low: number, high: number, usual: number): number => {
    const text = q.get(name) ?? '', n = Number(text);
    return /^\d+$/.test(text) && n >= low && n <= high ? n : usual;
  };
  const choices = readChoices(q.get('left') ?? '', ISSUES - 1), century = whole('century', 1, ISSUES, Math.min(ISSUES, choices.length + 1));
  while (choices.length < century - 1) choices.push(null);
  return { seed: whole('seed', 0, 4294967295, DEFAULT_SEED), century, choices, other: q.has('engine') && q.get('engine') !== ENGINE_VERSION };
}
const link = (century: number): string => `?seed=${game.seed}${game.choices.length > 0 ? `&left=${writeChoices(game.choices)}` : ''}&century=${century}&engine=${ENGINE_VERSION}`;

const start = address(), game = new Game(start.seed, start.choices);
let shown = start.century;
/** Years to work out before letting the page breathe. */
const STRIDE = 5;

/** What follows the first word is left out on a narrow screen, see `.to` in the styles. */
function label(button: HTMLButtonElement, text: string, more: string): void {
  const to = document.createElement('span');
  to.className = 'to';
  to.textContent = more;
  button.replaceChildren(text, to);
}
const waiting = (n: number): boolean => game.printed >= n && !game.answered(n);

function show(n: number, moved: boolean): void {
  shown = n;
  const year = n * YEARS_PER_ISSUE, ready = game.printed >= n, issue = game.issue(n);
  document.body.dataset['voice'] = issue?.paper.voice ?? 'plain';
  sheet.replaceChildren(...(issue ? layPaper(issue, game.seed, choicePanel(game, n, (c) => choose(n, c))) : ready ? blankSheet(year) : waitingSheet(year)));
  sheet.setAttribute('aria-busy', String(!ready));
  document.title = issue ? `${issue.paper.name}, year ${year}` : `Year ${year}`;
  where.textContent = `Century ${n} of ${ISSUES}`;
  previous.disabled = n === 1;
  next.disabled = n === ISSUES;
  label(previous, 'Previous', n === 1 ? '' : `: year ${year - YEARS_PER_ISSUE}`);
  if (waiting(n)) label(next, 'Choose', ' what to leave');
  else label(next, 'Next', n === ISSUES ? '' : `: year ${year + YEARS_PER_ISSUE}`);
  if (moved) {
    scrollTo(0, 0);
    $('name').focus({ preventScroll: true });
  }
}
/** Some browsers refuse this for a page opened straight from a file. The paper still turns. */
function remember(n: number): void {
  try { history.pushState(null, '', link(n)); } catch { /* the address stays as it was */ }
}
function turn(by: number): void {
  const n = shown + by;
  if (n < 1 || n > ISSUES) return;
  // The next hundred years cannot begin before the player has chosen. The way on is the choice.
  if (by > 0 && !game.answered(shown)) {
    const title = document.getElementById('leave-title');
    title?.scrollIntoView({ block: 'start' });
    title?.focus({ preventScroll: true });
    return;
  }
  remember(n);
  show(n, true);
}
function choose(n: number, c: Choice): void {
  game.play([...game.choices.slice(0, n - 1), c]);
  remember(n + 1);
  show(n + 1, true);
  print();
}

previous.addEventListener('click', () => turn(-1));
next.addEventListener('click', () => turn(1));
addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  // In the form the arrows move between the answers.
  if (e.target instanceof HTMLInputElement) return;
  if (e.key === 'ArrowLeft') turn(-1);
  if (e.key === 'ArrowRight') turn(1);
});
addEventListener('popstate', () => {
  const to = address();
  if (to.seed !== game.seed) { location.reload(); return; }
  game.play(to.choices);
  show(to.century, true);
  print();
});

/**
 * Work through the years a few at a time, so that the buttons always answer, as far as the next choice.
 * Issues are printed in order, since each one remembers the last. Whoever is waiting for one sees it at once.
 */
let working = false;
function work(): void {
  const printed = game.step(STRIDE);
  if (printed && game.printed === shown) show(shown, document.activeElement === $('name'));
  else if (game.printed < shown) $('so-far').textContent = `Year ${game.reached}`;
  working = game.printed < game.due;
  if (working) again.port2.postMessage(null);
}
function print(): void {
  if (working || game.printed >= game.due) return;
  working = true;
  again.port2.postMessage(null);
}
// A message, not a timer: browsers slow timers down to one a second in a tab nobody is looking at.
const again = new MessageChannel();
again.port1.onmessage = work;

if (start.other) {
  const note = document.createElement('aside');
  note.className = 'older';
  note.textContent = 'This address was made with another edition of the game. The village is the same, but it will have lived a different history from the one you were sent.';
  sheet.before(note);
}
show(shown, false);
print();
