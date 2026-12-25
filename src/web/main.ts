/** The page: which village, which century, what has been left, and the buttons between them. */
import './fonts.css';
import './style.css';
import { ENGINE_VERSION } from '../engine/index.ts';
import { readChoices, writeChoices, type Choice } from '../news/offer.ts';
import { ISSUES, YEARS_PER_ISSUE } from '../news/press.ts';
import { FINALE, Game } from '../save/game.ts';
import { road } from '../save/pages.ts';
import { Shelf, type Entry, type Store } from '../save/shelf.ts';
import { choicePanel, closing } from './choice.ts';
import { layFinale } from './finale.ts';
import { blankSheet, layPaper, waitingSheet } from './paper.ts';
import { layShelf, note, unnote } from './shelf.ts';

const DEFAULT_SEED = 33006;
const $ = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;
const sheet = $('paper'), previous = $<HTMLButtonElement>('previous'), next = $<HTMLButtonElement>('next'), where = $('where');

// ---------- the address ----------

interface Address { seed: number | null; century: number | null; choices: Choice[]; engine: string | null }
/**
 * `?seed=42&left=umbrella.3,-,clock.7&century=4`, or `century=end` for the last page. Anything unreadable is left out.
 * `engine` is the engine the address was made with. Where the address does not say what was left before the century
 * it asks for, nothing was.
 */
function address(): Address {
  const q = new URLSearchParams(location.search), whole = (name: string, low: number, high: number): number | null => {
    const text = q.get(name) ?? '', n = Number(text);
    return /^\d+$/.test(text) && n >= low && n <= high ? n : null;
  };
  const seed = whole('seed', 0, 4294967295), choices = readChoices(q.get('left') ?? '', ISSUES - 1), century = q.get('century') === 'end' ? FINALE : whole('century', 1, ISSUES);
  while (seed !== null && century !== null && century <= ISSUES && choices.length < century - 1) choices.push(null);
  return { seed, century, choices, engine: q.get('engine') };
}
const link = (n: number): string => `?seed=${game.seed}${game.choices.length > 0 ? `&left=${writeChoices(game.choices)}` : ''}&century=${n === FINALE ? 'end' : n}&engine=${game.book.engine}`;
/** Some browsers refuse this for a page opened straight from a file. The paper still turns. */
function mark(n: number, anew: boolean): void {
  try { history[anew ? 'pushState' : 'replaceState']({ id: kept ? game.book.id : null }, '', link(n)); } catch { /* the address stays as it was */ }
}

// ---------- which village ----------

/** Browsers may refuse even to say that there is a storage. */
function storage(): Store | null {
  try {
    const s = localStorage, probe = 'village:probe';
    s.setItem(probe, '1');
    s.removeItem(probe);
    return s;
  } catch (e) {
    // Full is not the same as forbidden: what is there can still be read.
    try { return e instanceof DOMException && e.name === 'QuotaExceededError' && localStorage.length > 0 ? localStorage : null; } catch { return null; }
  }
}
const shelf = new Shelf(storage()), now = (): number => Date.now();
const fresh = (seed: number, choices: readonly Choice[] = []): Game => new Game({ seed, choices, zone: Intl.DateTimeFormat().resolvedOptions().timeZone }, now);

/** What the page is about. `kept` is false for a village that came by a link: it goes on the shelf when the reader goes on with it. */
let game: Game, kept: boolean, shown = 1;
begin();
function begin(): void {
  const a = address(), state = history.state as { id?: string } | null, own = state?.id ? shelf.entry(state.id) : null;
  const other = a.engine !== null && a.engine !== ENGINE_VERSION;
  const entry = own && (a.seed === null || own.seed === a.seed) ? own : a.seed === null ? (shelf.last === null ? null : shelf.entry(shelf.last)) : shelf.find(a.seed, a.engine ?? ENGINE_VERSION, writeChoices(a.choices));
  if (shelf.mended) note('mended', 'The list of your villages was damaged. It has been made again from the villages themselves.');
  if (entry && take(entry, a)) return;
  if (!entry || !game) {
    game = fresh(a.seed ?? DEFAULT_SEED, a.choices);
    // A link never takes anything from the reader's own villages, and never becomes one of them by itself.
    kept = a.seed === null && !entry;
    shown = a.century ?? Math.min(ISSUES, a.choices.length + 1);
  }
  if (!entry && other) note('edition', 'This address was made with another edition of the game. The village is the same, but it will have lived a different history from the one you were sent.');
  if (!entry && a.seed !== null && !shelf.blocked) offerToKeep();
  if (shelf.blocked) note('blocked', 'This browser does not let the game save anything. You can play all the same. The address of the page holds the whole game, so keep that if you want to come back.');
}
function offerToKeep(): void {
  const mine = shelf.last === null ? null : shelf.entry(shelf.last);
  note('visit', `This village came by a link, and it is not saved.${mine ? ` Your own village, ${mine.village}, is where you left it.` : ''} It will be saved if you leave something on the island, or if you keep it now.`,
    { text: 'Keep it', run: keep }, ...(mine ? [{ text: `Back to ${mine.village}`, plain: true, run: () => open(mine.id) }] : []));
}
/** Open a village from the shelf. False if that did not work, and then `game` is what can be shown instead, if anything. */
function take(entry: Entry, a: Address): boolean {
  const found = shelf.read(entry.id);
  if (found.kind === 'saved') {
    game = new Game(found.saved, now);
    kept = true;
    // Another road that was printed before, by way of an old address.
    if (a.seed !== null && !writeChoices(game.choices).startsWith(writeChoices(a.choices)) && game.book.pages[road(a.choices, a.choices.length + 1)]) game.play(a.choices);
    shown = a.century ?? entry.shown;
    if (game.frozen) note('edition', `${entry.village} was printed by an earlier edition of the game. You can read all of it here, but its history cannot go on. The same island can be founded again in this edition, and will live another history.`, { text: 'Found it again', run: () => start(entry.seed) });
    return true;
  }
  if (found.kind === 'later') { note('damaged', `${entry.village} was saved by a newer edition of the game, and this one cannot read it. It has been left alone.`); return false; }
  const whole = entry.engine === ENGINE_VERSION && entry.choices !== undefined && entry.seed > 0;
  if (whole) {
    game = fresh(entry.seed, readChoices(entry.choices, ISSUES - 1));
    kept = false;
    shown = Math.min(a.century ?? entry.shown, FINALE);
  }
  note('damaged', `The saved copy of ${entry.village} is damaged and cannot be opened. ${whole ? 'What you left there is still known, so its papers are being printed again from the beginning. The history is the same. The wording may not be.' : 'Too little of it is left to print it again.'}`,
    ...(whole ? [{ text: 'Keep the new copy', run: () => { shelf.remove(entry.id); keep(); } }] : []), { text: 'Throw out the damaged one', plain: true, run: () => { shelf.remove(entry.id); unnote('damaged'); if (!kept) offerToKeep(); drawShelf(); } });
  return false;
}
function open(id: string): void {
  shelf.turnTo(id, shelf.entry(id)!.shown, now());
  location.assign(location.pathname);
}
/** Found a village. Nothing on the shelf is touched. */
function start(seed: number): void {
  game = fresh(seed);
  kept = true;
  for (const id of ['visit', 'edition', 'damaged', 'full', 'copied']) unnote(id);
  put();
  mark(1, true);
  show(1, true);
  print();
}
function another(): void {
  const have = new Set(shelf.list().map((e) => e.seed));
  let seed = DEFAULT_SEED;
  while (have.has(seed) || seed === game.seed) seed++;
  start(seed);
}

// ---------- saving ----------

function put(): void {
  if (!kept || game.frozen) return;
  const saved = game.saved(), how = shelf.write(saved, shown, now());
  game.book.id = saved.id;
  game.book.rev = saved.rev;
  if (how === 'copied') { note('copied', `${game.book.village} has been played in another tab as well. This one is now a copy of its own, so that neither is lost.`); mark(shown, false); }
  if (how === 'full') note('full', `There is no room left in this browser, so the newest papers of ${game.book.village} are not saved. Throw out a village below to make room, or keep the address of this page, which holds the whole game.`, { text: 'Try again', run: () => { unnote('full'); put(); } });
  else unnote('full');
  drawShelf();
}
function keep(): void {
  kept = true;
  unnote('visit'); unnote('damaged');
  put();
  mark(shown, false);
}
const drawShelf = (): void => $('shelf').replaceChildren(...layShelf(shelf, kept ? game.book.id : null, { open, begin: another, thrown: (id) => {
  // The one on the page is still there to be read, like one that came by a link.
  if (id === game.book.id) { kept = false; offerToKeep(); }
} }));

// ---------- the paper ----------

/** Years to work out before letting the page breathe. */
const STRIDE = 5;

/** What follows the first word is left out on a narrow screen, see `.to` in the styles. */
function label(button: HTMLButtonElement, text: string, more: string): void {
  const to = document.createElement('span');
  to.className = 'to';
  to.textContent = more;
  button.replaceChildren(text, to);
}
/** Where the reader can be: an issue that is there or on its way, or the last page once there is one. */
function within(n: number): number {
  if (n === FINALE) return game.finale || game.busy ? FINALE : Math.max(1, Math.min(game.end, game.printed));
  return Math.max(1, Math.min(n, game.end, game.frozen ? game.printed : game.choices.length + 1));
}
function show(n: number, moved: boolean): void {
  shown = n = within(n);
  const last = n === FINALE, year = Math.min(n, game.end) * YEARS_PER_ISSUE, page = last ? null : game.page(n), issue = page?.issue ?? null, finale = last ? game.finale : null;
  document.body.dataset['voice'] = last ? 'truth' : issue?.paper.voice ?? 'plain';
  const toEnd = (): void => turnTo(FINALE);
  sheet.replaceChildren(...(finale ? layFinale(finale, game) : issue ? layPaper(issue, game.seed, choicePanel(game, n, (c) => choose(n, c), toEnd)) : page ? blankSheet(year, closing(game, toEnd)) : waitingSheet(year)));
  sheet.setAttribute('aria-busy', String(!page && !finale));
  document.title = finale ? `Corrections: ${game.book.village}` : issue ? `${issue.paper.name}, year ${year}` : `Year ${year}`;
  where.textContent = last ? 'The last page' : `Century ${n} of ${ISSUES}`;
  previous.disabled = n === 1;
  next.disabled = last || (n >= game.end && !game.finale) || (game.frozen && n >= game.printed && !game.finale);
  label(previous, 'Previous', n === 1 ? '' : last ? `: year ${year}` : `: year ${year - YEARS_PER_ISSUE}`);
  if (page && !game.answered(n)) label(next, 'Choose', ' what to leave');
  else label(next, 'Next', last ? '' : n >= game.end ? ': corrections' : `: year ${year + YEARS_PER_ISSUE}`);
  if (moved) {
    scrollTo(0, 0);
    $('name').focus({ preventScroll: true });
  }
}
function turnTo(n: number): void {
  mark(n, true);
  show(n, true);
  if (kept) shelf.turnTo(game.book.id, shown, now());
}
function turn(by: number): void {
  if ((by < 0 && previous.disabled) || (by > 0 && next.disabled)) return;
  // The next hundred years cannot begin before the player has chosen. The way on is the choice.
  if (by > 0 && !game.answered(shown)) {
    const title = document.getElementById('leave-title');
    title?.scrollIntoView({ block: 'start' });
    title?.focus({ preventScroll: true });
    return;
  }
  turnTo(shown === FINALE ? game.end : by > 0 && shown >= game.end ? FINALE : shown + by);
}
function choose(n: number, c: Choice): void {
  game.play([...game.choices.slice(0, n - 1), c]);
  if (!kept && !shelf.blocked) { kept = true; unnote('visit'); }
  mark(n + 1, true);
  show(n + 1, true);
  put();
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
addEventListener('popstate', (e) => {
  const to = address(), id = (e.state as { id?: string } | null)?.id ?? null;
  if (to.seed !== game.seed || (kept && id !== null && id !== game.book.id)) { location.reload(); return; }
  // Going back to an earlier paper of the same road does not undo what was left after it.
  if (!`${writeChoices(game.choices)},`.startsWith(to.choices.length === 0 ? '' : `${writeChoices(to.choices)},`)) { game.play(to.choices); put(); }
  show(to.century ?? 1, true);
  if (kept) shelf.turnTo(game.book.id, shown, now());
  print();
});

/**
 * Work through the years a few at a time, so that the buttons always answer, as far as the next choice.
 * Issues are printed in order, since each one remembers the last. Whoever is waiting for one sees it at once.
 */
let working = false;
function work(): void {
  const waited = sheet.getAttribute('aria-busy') === 'true';
  if (game.step(STRIDE)) {
    if (waited) show(shown, document.activeElement === $('name'));
    else if (shown < FINALE && shown >= game.end) show(shown, false);
    put();
  } else if (waited) $('so-far').textContent = `Year ${game.reached}`;
  working = game.busy;
  if (working) again.port2.postMessage(null);
}
function print(): void {
  if (working || !game.busy) return;
  working = true;
  again.port2.postMessage(null);
}
// A message, not a timer: browsers slow timers down to one a second in a tab nobody is looking at.
const again = new MessageChannel();
again.port1.onmessage = work;

show(shown, false);
mark(shown, false);
put();
drawShelf();
print();
