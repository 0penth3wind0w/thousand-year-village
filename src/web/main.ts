/** The page: which village, which century, what has been left, and the buttons between them. */
import './fonts.css';
import './style.css';
import { ENGINE_VERSION } from '../engine/index.ts';
import { readChoices, writeChoices, type Choice } from '../news/offer.ts';
import { ISSUES, YEARS_PER_ISSUE } from '../news/press.ts';
import { FINALE, Game } from '../save/game.ts';
import { begins, road } from '../save/pages.ts';
import { Shelf, SHELF_KEY, type Entry, type Store } from '../save/shelf.ts';
import { choicePanel, closing } from './choice.ts';
import { layFinale } from './finale.ts';
import { blankSheet, layPaper, unprintedSheet, waitingSheet } from './paper.ts';
import { layShelf, note, unnote } from './shelf.ts';
import { setDown, Sound, type Mood } from './sound.ts';
import { Interviews } from './interview.ts';

// Before anything reads the address: OpenRouter may just have sent the reader back to it.
const interviews = new Interviews();
const DEFAULT_SEED = 33006;
const $ = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;
const sheet = $('paper'), previous = $<HTMLButtonElement>('previous'), next = $<HTMLButtonElement>('next'), where = $('where'), skip = $<HTMLButtonElement>('skip'), sound = new Sound();

// ---------- the address ----------

interface Address { seed: number | null; century: number | null; choices: Choice[]; engine: string | null; broken: boolean }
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
  // `left` means nothing without a seed. All of it has to come back out as it went in.
  const broken = (seed === null && (q.has('seed') || q.has('left'))) || (century === null && q.has('century')) || writeChoices(choices) !== (q.get('left') ?? '');
  while (seed !== null && century !== null && century <= ISSUES && choices.length < century - 1) choices.push(null);
  return { seed, century, choices, engine: q.get('engine'), broken };
}
const link = (n: number): string => `?seed=${game.seed}${game.choices.length > 0 ? `&left=${writeChoices(game.choices)}` : ''}&century=${n === FINALE ? 'end' : n}&engine=${game.book.engine}`;
/** Some browsers refuse this for a page opened straight from a file. The paper still turns. */
function mark(n: number, anew: boolean): void {
  names.add(kept ? game.book.id : null);
  try { history[anew ? 'pushState' : 'replaceState']({ id: kept ? game.book.id : null }, '', link(n)); } catch { /* the address stays as it was */ }
}
/** What the village on this page has been called on the shelf. A copy gets a new name, and the Back button still knows the old one. Null: it was a link that is on no shelf. */
const names = new Set<string | null>();

// ---------- which village ----------

const MISREAD = 'Part of this address could not be read. This may not be the village, or the paper, that you were sent.';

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
let game!: Game, kept!: boolean, shown = 1;
begin();
// Every village has its own places, so this can only be seen when there is one. The engine takes the shore then.
if (address().seed !== null && address().choices.some((c) => c && !game.book.places[c.place])) note('address', MISREAD);
function begin(): void {
  const a = address(), state = history.state as { id?: string } | null, own = state?.id ? shelf.entry(state.id) : null;
  const other = a.engine !== null && a.engine !== ENGINE_VERSION;
  const entry = own && (a.seed === null || own.seed === a.seed) ? own : a.seed === null ? (shelf.last === null ? null : shelf.entry(shelf.last)) : shelf.find(a.seed, a.engine ?? ENGINE_VERSION, writeChoices(a.choices));
  if (a.broken) note('address', MISREAD);
  if (shelf.mended) note('mended', 'The list of your villages was damaged. It has been made again from the villages themselves.');
  if (entry && take(entry, a)) return;
  if (!entry || !game) {
    game = fresh(a.seed ?? DEFAULT_SEED, a.choices);
    // A link never takes anything from the reader's own villages, and never becomes one of them by itself.
    kept = a.seed === null && !entry;
    if (kept) shelf.founded(game.seed);
    shown = a.century ?? Math.min(ISSUES, a.choices.length + 1);
  }
  if (!entry && other) note('edition', 'This address was made with another edition of the game. The village is the same, but it will have lived a different history from the one you were sent.');
  if (!entry && a.seed !== null && !shelf.blocked) offerToKeep(state?.id ? 'This village is not saved.' : 'This village came by a link, and it is not saved.');
  if (shelf.blocked) note('blocked', 'This browser does not let the game save anything. You can play all the same. The address of the page holds the whole game, so keep that if you want to come back.');
}
let offered = '';
/** The note names another village, which may have been thrown out since. */
const offerAgain = (): void => { if (!kept && document.getElementById('note-visit')) offerToKeep(offered); };
/** Why this village is not on the shelf, and how it gets there. */
function offerToKeep(why: string): void {
  offered = why;
  const mine = shelf.last === null ? null : shelf.entry(shelf.last);
  note('visit', `${why}${mine ? ` Your own village, ${mine.village}, is where you left it.` : ''} It will be saved if you leave something on the island, or if you keep it now.`,
    { text: 'Keep it', run: keep }, ...(mine ? [{ text: `Back to ${mine.village}`, plain: true, run: () => open(mine.id) }] : []));
}
/** Open a village from the shelf. False if that did not work, and then `game` is what can be shown instead, if anything. */
function take(entry: Entry, a: Address): boolean {
  const found = shelf.read(entry.id);
  if (found.kind === 'saved') {
    game = new Game(found.saved, now);
    kept = true;
    if (a.seed !== null && !begins(a.choices, game.choices)) {
      // Another road that was printed before, by way of an old address, or one that went on when there was no more room to save it.
      if (game.book.pages[road(a.choices, a.choices.length + 1)] || (!game.frozen && begins(game.choices, a.choices))) game.play(a.choices);
      else if (!game.frozen) {
        // Loading a page must not lead a saved village another way. That is for the reader to say.
        game = fresh(a.seed, a.choices);
        kept = false;
        shown = a.century ?? Math.min(ISSUES, a.choices.length + 1);
        if (!shelf.blocked) offerToKeep(`This is another life of ${entry.village}, and it is not saved.`);
        return true;
      }
    }
    shown = a.century ?? entry.shown;
    if (game.frozen) note('edition', `${entry.village} was printed by an earlier edition of the game. ${game.printed > 0 ? 'You can read all of it here, but its' : 'Not one of its papers was finished, and its'} history cannot go on. The same island can be founded again in this edition, and will live another history.`, { text: 'Found it again', run: () => start(entry.seed) });
    return true;
  }
  if (found.kind === 'later') { note('damaged', `${entry.village} was saved by a newer edition of the game, and this one cannot read it. It has been left alone.`); return false; }
  const whole = entry.engine === ENGINE_VERSION;
  if (whole) {
    game = fresh(entry.seed, readChoices(entry.choices, ISSUES - 1));
    kept = false;
    shown = Math.min(a.century ?? entry.shown, FINALE);
  }
  note('damaged', entry.started === 0 && entry.engine === '' ? 'One saved village is damaged and cannot be read. Too little of it is left to print it again.' : `The saved copy of ${entry.village} is damaged and cannot be opened. ${whole ? 'What you left there is still known, so its papers are being printed again from the beginning. The history is the same. The wording may not be.' : 'Too little of it is left to print it again.'}`,
    ...(whole ? [{ text: 'Keep the new copy', run: () => { shelf.remove(entry.id); keep(); } }] : []), { text: 'Throw out the damaged one', plain: true, run: () => { shelf.remove(entry.id); unnote('damaged'); if (!kept) offerToKeep(whole ? `The new copy of ${entry.village} is not saved yet.` : 'This is another village, and it is not saved.'); drawShelf(); } });
  return false;
}
function open(id: string): void {
  const entry = shelf.entry(id);
  if (!entry) { drawShelf(); return; }
  shelf.turnTo(id, entry.shown, now());
  // The name goes along with the page, in case the browser would not write down which village is the last.
  // Without the scrolling a browser puts the reader back where they were, far down in another paper.
  try { history.pushState({ id }, '', location.pathname); scrollTo(0, 0); location.reload(); } catch { location.assign(location.pathname); }
}
/** Found a village. Nothing on the shelf is touched. */
function start(seed: number): void {
  game = fresh(seed);
  kept = true;
  names.clear();
  for (const id of ['visit', 'address', 'edition', 'damaged', 'full', 'copied', 'stuck']) unnote(id);
  put();
  mark(1, true);
  show(1, true);
  print();
}
function another(): void {
  const have = new Set(shelf.list().map((e) => e.seed));
  let seed = Math.max(DEFAULT_SEED, shelf.newest + 1);
  while (have.has(seed) || seed === game.seed) seed++;
  shelf.founded(seed);
  start(seed);
}

// ---------- saving ----------

function put(quiet = false): void {
  // One of an older edition does not change any more, but it can be put back after it was thrown out.
  if (!kept || (game.frozen && shelf.entry(game.book.id))) return;
  const saved = game.saved(), how = shelf.write(saved, shown, now());
  game.book.id = saved.id;
  game.book.rev = saved.rev;
  if (how === 'copied') { note('copied', `${game.book.village} has been played in another tab as well. This one is now a copy of its own, so that neither is lost.`); mark(shown, false); }
  if (how === 'full') note('full', `There is no room left in this browser, so the newest papers of ${game.book.village} are not saved. Throw out a village below to make room, or keep the address of this page, which holds the whole game.`, { text: 'Try again', run: () => { unnote('full'); put(); } });
  else unnote('full');
  drawShelf(quiet);
}
function keep(): void {
  kept = true;
  unnote('visit'); unnote('damaged');
  put();
  mark(shown, false);
  // The button that was pressed has gone with its note.
  if (document.activeElement === document.body) $('shelf-title').focus({ preventScroll: true });
}
const named = (x: HTMLElement): string => x.getAttribute('aria-label') ?? x.textContent!;
/** The village on the page is off the shelf, and must not go back there by itself. */
function letGo(why: string): void {
  kept = false;
  unnote('copied'); unnote('full');
  offerToKeep(`${why} It is still here to be read, and it is not saved any more.`);
}
/** With `quiet`, a question that is being asked on the shelf is left standing: a paper has only been printed meanwhile. */
function drawShelf(quiet = false): void {
  const box = $('shelf');
  if (quiet && box.querySelector('.asking')) return;
  const at = document.activeElement, on = at instanceof HTMLElement && box.contains(at) ? named(at) : null;
  box.replaceChildren(...layShelf(shelf, kept ? game.book.id : null, { address: () => location.origin === 'null' ? location.href : new URL(link(shown), location.href).href, open, begin: another, redraw: () => { drawShelf(); $('shelf-title').focus(); }, thrown: (id, e) => {
    if (e && !shelf.list().some((x) => x.seed === e.seed && x.engine === e.engine)) interviews.forget(e.seed, e.engine);
    // The one on the page is still there to be read.
    if (id === game.book.id) letGo(`You have thrown out ${game.book.village}.`);
    else if (document.getElementById('note-full')) put(true);
    offerAgain();
  } }));
  if (on) [...box.querySelectorAll<HTMLElement>('button, h2')].find((x) => named(x) === on)?.focus({ preventScroll: true });
}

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
  const last = n === FINALE, year = Math.min(n, game.end) * YEARS_PER_ISSUE, page = last ? null : game.page(n), issue = page?.issue ?? null, finale = last ? game.finale : null, nothing = game.frozen && !page && !finale;
  const mood: Mood = last ? 'truth' : issue?.paper.voice ?? 'plain';
  document.body.dataset['voice'] = mood;
  sound.follow(mood);
  const toEnd = (): void => turnTo(FINALE);
  sheet.replaceChildren(...(finale ? layFinale(finale, game) : issue ? layPaper(issue, game.seed, [interviews.panel(game, n), choicePanel(game, n, (c) => choose(n, c), toEnd, (cs) => choose(n, cs[n - 1]!, cs))]) : page ? blankSheet(year, closing(game, toEnd)) : nothing ? unprintedSheet(year) : waitingSheet(year)));
  sheet.setAttribute('aria-busy', String(!page && !finale && !nothing));
  document.title = finale ? `Corrections: ${game.book.village}` : issue ? `${issue.paper.name}, year ${year}` : `Year ${year}`;
  where.textContent = last ? 'The last page' : `Century ${n}\u00a0of\u00a0${ISSUES}`;
  previous.disabled = n === 1;
  const open = page !== null && !game.frozen && !game.answered(n);
  skip.hidden = !open;
  next.disabled = last || !page || (n >= game.end && !game.finale) || (game.frozen && n >= game.printed && !game.finale);
  label(previous, 'Previous', n === 1 ? '' : last ? `: year ${year}` : `: year ${year - YEARS_PER_ISSUE}`);
  if (open) label(next, 'Choose', ' what to leave');
  else label(next, 'Next', last ? '' : n >= game.end ? ': corrections' : `: year ${year + YEARS_PER_ISSUE}`);
  if (moved) {
    scrollTo(0, 0);
    $('name').focus({ preventScroll: true });
  }
}
function turnTo(n: number): void {
  mark(n, true);
  show(n, true);
  sound.play('turn');
  if (kept) shelf.turnTo(game.book.id, shown, now());
}
function toChoice(): void {
  const title = document.getElementById('leave-title');
  title?.scrollIntoView({ block: 'start' });
  title?.focus({ preventScroll: true });
}
function turn(by: number): void {
  if ((by < 0 && previous.disabled) || (by > 0 && next.disabled)) return;
  // The next hundred years cannot begin before the player has chosen. The way on is the choice.
  if (by > 0 && !game.answered(shown)) {
    toChoice();
    return;
  }
  turnTo(shown === FINALE ? game.end : by > 0 && shown >= game.end ? FINALE : shown + by);
}
/** `whole` is a road that was taken before, with everything that was left on it. */
function choose(n: number, c: Choice, whole = [...game.choices.slice(0, n - 1), c]): void {
  game.play(whole);
  sound.play(c ? setDown(game.book.places.find((p) => p.id === c.place)?.kind) : 'turn');
  unnote('stuck');
  if (!kept && !shelf.blocked) { kept = true; unnote('visit'); }
  mark(n + 1, true);
  show(n + 1, true);
  put();
  print();
}

const ear = $<HTMLButtonElement>('sound'), heard = (): void => ear.setAttribute('aria-pressed', String(sound.sounding));
ear.hidden = !sound.possible;
// The button says what can be heard. After a new page that is nothing, until the page has been touched.
sound.changed = heard;
heard();
ear.addEventListener('click', () => { sound.turnOn(!sound.sounding); heard(); });
skip.addEventListener('click', toChoice);
previous.addEventListener('click', () => turn(-1));
next.addEventListener('click', () => turn(1));
addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  // In the form the arrows move between the answers.
  if (e.target instanceof Element && e.target.closest('form, input')) return;
  if (e.key === 'ArrowLeft') turn(-1);
  if (e.key === 'ArrowRight') turn(1);
});
addEventListener('popstate', (e) => {
  const to = address(), id = (e.state as { id?: string } | null)?.id ?? null;
  // The same island can be another game: a link beside the reader's own village. Then the page begins again, and no save is touched.
  if (to.seed !== game.seed || !names.has(id)) { location.reload(); return; }
  // Going back to an earlier paper of the same road does not undo what was left after it.
  if (!begins(to.choices, game.choices)) { game.play(to.choices); put(); }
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
  let printed: boolean;
  try { printed = game.step(STRIDE); } catch (e) {
    // It should never happen. If it does, whatever has been printed can still be read, and is saved.
    console.error(e);
    working = false;
    show(Math.max(1, Math.min(shown, game.printed)), false);
    put(true);
    note('stuck', `Something went wrong while ${game.book.village} was being worked out, and it cannot go on from here. What has been printed is safe. Loading the page again may help, and so may choosing something else.`);
    return;
  }
  if (printed) {
    if (waited) {
      const here = document.activeElement === $('name');
      show(shown, here);
      // Whoever has gone somewhere else meanwhile is told, and left there.
      const there = sheet.getAttribute('aria-busy') === 'false';
      $('said').textContent = here || !there ? '' : shown === FINALE ? 'The last page is printed.' : `Year ${Math.min(shown, game.end) * YEARS_PER_ISSUE} is printed.`;
      mark(shown, false);
      sound.play('press');
    }
    else if (shown < FINALE && shown >= game.end) show(shown, false);
    put(true);
  } else if (waited) $('so-far').textContent = `Year ${game.reached}`;
  working = game.busy;
  // An address can ask for the last page of a village that has not got that far. Then the newest paper has to do.
  if (!working && waited && sheet.getAttribute('aria-busy') === 'true') { show(shown, false); mark(shown, false); }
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
interviews.goOn();
// Looking at a village does not write it again. Another tab may have it open.
if (kept && shelf.entry(game.book.id)) shelf.turnTo(game.book.id, shown, now());
else put();
drawShelf();
print();
addEventListener('storage', (e) => {
  if (e.key !== SHELF_KEY && e.key !== null) return;
  const had = kept && shelf.entry(game.book.id) !== null;
  shelf.sync();
  if (had && !shelf.entry(game.book.id)) letGo(`${game.book.village} was thrown out in another tab.`);
  offerAgain();
  drawShelf(true);
});
