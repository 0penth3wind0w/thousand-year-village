/** The page: which village, which century, what has been left, and the buttons between them. */
import './style.css';
import 'page-style';
import { language as L } from 'page-language';
import { ENGINE_VERSION } from '../engine/index.ts';
import { readChoices, writeChoices, type Choice } from '../news/offer.ts';
import { ISSUES, YEARS_PER_ISSUE } from '../news/press.ts';
import { LANGUAGES, languageOf, wayTo } from '../lang/all.ts';
import type { About } from '../lang/about.ts';
import { FINALE, Game } from '../save/game.ts';
import { begins, road } from '../save/pages.ts';
import { Shelf, SHELF_KEY, type Entry, type Store } from '../save/shelf.ts';
import { choicePanel, closing } from './choice.ts';
import { layFinale } from './finale.ts';
import { isReading, layIntro, remember, seen, takeOver, wasOpen, type Reading } from './intro.ts';
import { blankSheet, layPaper, unprintedSheet, waitingSheet } from './paper.ts';
import { cameAlong, chosen, layLanguages } from './languages.ts';
import { layShelf, note, unnote, villageOf } from './shelf.ts';
import { setDown, Sound, type Mood } from './sound.ts';
import { anySeed, firstSeed, LAST_SEED } from './founding.ts';
import { Interviews } from './interview.ts';

// Before anything reads the address: OpenRouter may just have sent the reader back to it.
const interviews = new Interviews(L, L.about.finished), T = L.ui, N = T.notes;
const $ = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;
const sheet = $('paper'), previous = $<HTMLButtonElement>('previous'), next = $<HTMLButtonElement>('next'), where = $('where'), skip = $<HTMLButtonElement>('skip'), intro = $('intro'), how = $<HTMLButtonElement>('how'), sound = new Sound();

// ---------- the address ----------

interface Address { seed: number | null; century: number | null; choices: Choice[]; engine: string | null; broken: boolean }
/**
 * `?seed=42&left=umbrella.3,-,clock.7&century=4`, or `century=end` for the last page. Anything unreadable is left out.
 * `lang` is there when the village is not in English, and also tells the English page to send the reader on.
 * `engine` is the engine the address was made with. Where the address does not say what was left before the century
 * it asks for, nothing was.
 */
function address(): Address {
  const q = new URLSearchParams(location.search), whole = (name: string, low: number, high: number): number | null => {
    const text = q.get(name) ?? '', n = Number(text);
    return /^\d+$/.test(text) && n >= low && n <= high ? n : null;
  };
  const seed = whole('seed', 0, LAST_SEED), choices = readChoices(q.get('left') ?? '', ISSUES - 1), century = q.get('century') === 'end' ? FINALE : whole('century', 1, ISSUES);
  // `left` means nothing without a seed. All of it has to come back out as it went in.
  const broken = (seed === null && (q.has('seed') || q.has('left'))) || (century === null && q.has('century')) || writeChoices(choices) !== (q.get('left') ?? '')
    // A language that came later than this edition.
    || (q.has('lang') && !languageOf(q.get('lang')));
  while (seed !== null && century !== null && century <= ISSUES && choices.length < century - 1) choices.push(null);
  return { seed, century, choices: seed === null ? [] : choices, engine: q.get('engine'), broken };
}
const link = (n: number, to: About = L.about): string => `?seed=${game.seed}${game.choices.length > 0 ? `&left=${writeChoices(game.choices)}` : ''}&century=${n === FINALE ? 'end' : n}&engine=${game.book.engine}${to.code === 'en' ? '' : `&lang=${to.code}`}`;
/** Some browsers refuse this for a page opened straight from a file. The paper still turns. */
function mark(n: number, anew: boolean): void {
  names.add(kept ? game.book.id : null);
  const state = { id: kept ? game.book.id : null, ...(reading ? { intro: reading } : {}) };
  // Whoever passes on the address of the introduction means the game, and not this village.
  try { history[anew ? 'pushState' : 'replaceState'](state, '', reading === 'first' ? location.pathname : link(n)); } catch { /* the address stays as it was */ }
}
/** What the village on this page has been called on the shelf. A copy gets a new name, and the Back button still knows the old one. Null: it was a link that is on no shelf. */
const names = new Set<string | null>();

// ---------- which village ----------

/** The page of another language, which shares this one's saves. */
const pageOf = (to: About, search = ''): string => wayTo(L.about, to, location.protocol === 'file:') + search;
/** An address made for another language is a matter for its page. The words of a village are not to be had here. */
const abroad = languageOf(new URLSearchParams(location.search).get('lang'))
  // The address of the game alone asks for no language. Then it is the one the reader has chosen. A village opened from the shelf has its name in the state.
  ?? (L.about.path === '' && location.search === '' && !(history.state as { id?: string } | null)?.id ? chosen() : null);
if (abroad && abroad.code !== L.about.code) {
  location.replace(pageOf(abroad, location.search));
  // The browser goes on with this page until the other one is there. It must not found or change anything meanwhile.
  await new Promise(() => {});
}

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
/** On the page of an unfinished language nothing is kept, since its gaps would be kept with it for good. */
const shelf = new Shelf(L.about.finished ? storage() : null, L.about.code), now = (): number => Date.now();
const fresh = (seed: number, choices: readonly Choice[] = []): Game => new Game({ seed, choices, zone: Intl.DateTimeFormat().resolvedOptions().timeZone }, now, L);

/** The reader has just changed the language, and the village that was on the page comes along. */
const along = cameAlong() && L.about.finished;
/** What the page is about. `kept` is false for a village that came by a link: it goes on the shelf when the reader goes on with it. */
if (!L.about.finished) $('shelf').hidden = true;
let game!: Game, kept!: boolean, shown = 1;
/** The village that an empty shelf begins with. Where nothing can be kept, the page itself still knows its own after a reload. */
const first = address().seed !== null || shelf.last !== null ? null
  : Number((shelf.blocked && /^(\d+)-first$/.exec((history.state as { id?: string } | null)?.id ?? '')?.[1]) || await firstSeed());
// Another tab may have founded it meanwhile.
if (first !== null) shelf.sync();
begin();
/** Why "How to play" is open, if it is. A new page opens it again if it was open before the page was loaded. */
let reading: Reading | null = ((x: unknown) => (isReading(x) ? x : null))((history.state as { intro?: unknown } | null)?.intro) ?? (newcomer() ? 'first' : null);
/** Somebody who came to the game itself, not to a village they were sent, and who has never left anything anywhere. */
function newcomer(): boolean {
  const a = address();
  return !a.broken && !interviews.returned && (a.seed === null || along) && !seen() && game.choices.length === 0 && shelf.list().every((e) => e.choices === '');
}
// Every village has its own places, so this can only be seen when there is one. The engine takes the shore then.
if (address().seed !== null && address().choices.some((c) => c && !game.book.places[c.place])) note('address', N.misread);
function begin(): void {
  const a = address(), state = history.state as { id?: string } | null, own = state?.id ? shelf.entry(state.id) : null;
  const other = a.engine !== null && a.engine !== ENGINE_VERSION;
  const entry = own && shelf.readable(own) && (a.seed === null || own.seed === a.seed) ? own : a.seed === null ? (shelf.last === null ? null : shelf.entry(shelf.last)) : shelf.find(a.seed, a.engine ?? ENGINE_VERSION, writeChoices(a.choices)) ?? (along ? shelf.behind(a.seed, a.engine ?? ENGINE_VERSION, a.choices) : null);
  if (a.broken) note('address', N.misread);
  if (shelf.mended) note('mended', N.mended);
  if (entry && take(entry, a)) return;
  if (!entry || !game) {
    game = fresh(a.seed ?? first ?? anySeed(), a.choices);
    // A link never takes anything from the reader's own villages, and never becomes one of them by itself.
    // Unless the reader brought it: then it is as much theirs here as it was there.
    kept = !entry && (a.seed === null || along);
    // The one an empty shelf begins with has a name made from its number alone. Two tabs opened in one moment have agreed on the number, and this way they found one village.
    if (kept && a.seed === null) game.book.id = `${game.seed}-first`;
    shown = a.century ?? Math.min(ISSUES, a.choices.length + 1);
  }
  if (!entry && other) note('edition', N.otherEdition);
  if (!entry && a.seed !== null && !kept && !shelf.blocked) offerToKeep(state?.id ? N.notSaved : N.byLink);
  if (!L.about.finished) note('unfinished', T.languages.unfinished);
  else if (shelf.blocked) note('blocked', N.blocked);
}
let offered = '';
/** The note names another village, which may have been thrown out since. */
const offerAgain = (): void => { if (!kept && document.getElementById('note-visit')) offerToKeep(offered); };
/** Why this village is not on the shelf, and how it gets there. */
function offerToKeep(why: string): void {
  offered = why;
  const mine = shelf.last === null ? null : shelf.entry(shelf.last);
  note('visit', N.offer(why, mine && villageOf(mine, L)),
    { text: N.keepIt, run: keep }, ...(mine ? [{ text: N.backTo(villageOf(mine, L)), plain: true, run: () => open(mine.id) }] : []));
}
/** Open a village from the shelf. False if that did not work, and then `game` is what can be shown instead, if anything. */
function take(entry: Entry, a: Address): boolean {
  const found = shelf.read(entry.id), name = villageOf(entry, L);
  if (found.kind === 'saved') {
    game = new Game(found.saved, now, L);
    kept = true;
    if (a.seed !== null && !begins(a.choices, game.choices)) {
      // Another road that was printed before, by way of an old address, or one that went on when there was no more room to save it.
      if (game.book.pages[road(a.choices, a.choices.length + 1)] || (!game.frozen && begins(game.choices, a.choices))) game.play(a.choices);
      else if (!game.frozen) {
        // Loading a page must not lead a saved village another way. That is for the reader to say.
        game = fresh(a.seed, a.choices);
        kept = false;
        shown = a.century ?? Math.min(ISSUES, a.choices.length + 1);
        if (!shelf.blocked) offerToKeep(N.otherLife(name));
        return true;
      }
    }
    shown = a.century ?? entry.shown;
    if (game.frozen) note('edition', N.earlier(name, game.printed > 0), { text: N.foundAgain, run: () => start(entry.seed) });
    return true;
  }
  if (found.kind === 'later') { note('damaged', N.later(name)); return false; }
  const whole = entry.engine === ENGINE_VERSION;
  if (whole) {
    game = fresh(entry.seed, readChoices(entry.choices, ISSUES - 1));
    kept = false;
    shown = Math.min(a.century ?? entry.shown, FINALE);
  }
  note('damaged', entry.started === 0 && entry.engine === '' ? N.unreadable : N.damaged(name, whole),
    ...(whole ? [{ text: N.keepCopy, run: () => { shelf.remove(entry.id); keep(); } }] : []), { text: N.throwDamaged, plain: true, run: () => { shelf.remove(entry.id); unnote('damaged'); if (!kept) offerToKeep(whole ? N.copyNotSaved(name) : N.anotherNotSaved); drawShelf(); refocus(); } });
  return false;
}
function open(id: string): void {
  const entry = shelf.entry(id);
  if (!entry) { drawShelf(); return; }
  if (!shelf.readable(entry)) { goTo(entry); return; }
  shelf.turnTo(id, entry.shown, now());
  // The name goes along with the page, in case the browser would not write down which village is the last.
  // Without the scrolling a browser puts the reader back where they were, far down in another paper.
  try { history.pushState({ id }, '', location.pathname); scrollTo(0, 0); location.reload(); } catch { location.assign(`?lang=${L.about.code}`); }
}
/**
 * A village of an older edition is not printed again, so it is read on the page of a language that it has papers in. Its address says
 * which one it is, and the shelf there, which is this one, has the rest.
 */
function goTo(e: Entry): void {
  // Two lives of one island can begin alike. The one that was opened last is the one its page takes.
  shelf.turnTo(e.id, e.shown, now());
  location.assign(pageOf(languageOf(e.lang)!, `?seed=${e.seed}${e.choices ? `&left=${e.choices}` : ''}&century=${e.shown === FINALE ? 'end' : e.shown}&engine=${e.engine}${e.lang === 'en' ? '' : `&lang=${e.lang}`}`));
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
  start(anySeed((seed) => have.has(seed) || seed === game.seed));
}

// ---------- saving ----------

function put(quiet = false): void {
  // One of an older edition does not change any more, but it can be put back after it was thrown out.
  if (!kept || (game.frozen && shelf.entry(game.book.id))) return;
  const saved = game.saved(), how = shelf.write(saved, shown, now());
  game.book.id = saved.id;
  game.book.rev = saved.rev;
  if (how === 'copied') { note('copied', N.copied(game.village)); mark(shown, false); }
  if (how === 'full') note('full', N.full(game.village), { text: N.tryAgain, run: () => { unnote('full'); put(); refocus(); } });
  else unnote('full');
  drawShelf(quiet);
}
function keep(): void {
  kept = true;
  unnote('visit'); unnote('damaged');
  put();
  mark(shown, false);
  refocus();
}
/** The button that was pressed has gone with its note. */
function refocus(): void { if (document.activeElement === document.body) $('shelf-title').focus({ preventScroll: true }); }
const named = (x: HTMLElement): string => x.getAttribute('aria-label') ?? x.textContent!;
/** The village on the page is off the shelf, and must not go back there by itself. */
function letGo(why: string): void {
  kept = false;
  unnote('copied'); unnote('full');
  offerToKeep(why);
}
/** With `quiet`, a question that is being asked on the shelf is left standing: a paper has only been printed meanwhile. */
function drawShelf(quiet = false): void {
  const box = $('shelf');
  if (quiet && box.querySelector('.asking')) return;
  const at = document.activeElement, on = at instanceof HTMLElement && box.contains(at) ? named(at) : null;
  box.replaceChildren(...layShelf(shelf, kept ? game.book.id : null, L, { address: () => location.origin === 'null' ? location.href : new URL(link(shown), location.href).href, open, begin: another, redraw: () => { drawShelf(); $('shelf-title').focus(); }, thrown: (id, e) => {
    if (e && !shelf.list().some((x) => x.seed === e.seed && x.engine === e.engine)) for (const x of LANGUAGES) interviews.forget(e.seed, e.engine, x.code);
    // The one on the page is still there to be read.
    if (id === game.book.id) letGo(N.thrownOut(game.village));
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
/** What belongs to the whole page and not to the sheet: its look, its title, the way to the choice. `show` makes it anew. */
let dress = (): void => {};
function show(n: number, moved: boolean): void {
  shown = n = within(n);
  const last = n === FINALE, year = Math.min(n, game.end) * YEARS_PER_ISSUE, page = last ? null : game.page(n), issue = page?.issue ?? null, finale = last ? game.finale : null, nothing = game.frozen && !page && !finale;
  const mood: Mood = last ? 'truth' : issue?.paper.voice ?? 'plain';
  sound.follow(mood);
  const toEnd = (): void => turnTo(FINALE);
  sheet.replaceChildren(...(finale ? layFinale(finale, game) : issue ? layPaper(issue, game.seed, L, [interviews.panel(game, n), choicePanel(game, n, (c) => choose(n, c), toEnd, (cs) => choose(n, cs[n - 1]!, cs))]) : page ? blankSheet(year, L, closing(game, toEnd)) : nothing ? unprintedSheet(year, L) : waitingSheet(year, L)));
  sheet.setAttribute('aria-busy', String(!page && !finale && !nothing));
  where.textContent = last ? T.turn.lastPage : T.turn.century(n, ISSUES);
  previous.disabled = n === 1;
  const open = page !== null && !game.frozen && !game.answered(n);
  dress = () => {
    document.body.dataset['voice'] = reading ? 'plain' : mood;
    document.title = reading ? T.page.title : finale ? T.turn.finaleTitle(game.village) : issue ? T.turn.issueTitle(issue.paper.name, year) : T.turn.yearTitle(year);
    skip.hidden = !open || reading !== null;
  };
  dress();
  next.disabled = last || !page || (n >= game.end && !game.finale) || (game.frozen && n >= game.printed && !game.finale);
  label(previous, T.page.previous, n === 1 ? '' : T.turn.toYear(last ? year : year - YEARS_PER_ISSUE));
  if (open) label(next, T.turn.choose, T.turn.whatToLeave);
  else label(next, T.page.next, last ? '' : n >= game.end ? T.turn.toCorrections : T.turn.toYear(year + YEARS_PER_ISSUE));
  if (moved) {
    scrollTo(0, 0);
    $('name').focus({ preventScroll: true });
  }
}
/** Either the introduction is on the page or the paper with everything around it, which is only hidden and goes on as it was. */
function lay(): void {
  const off = reading !== null;
  for (const id of ['paper', 'turn', 'shelf', 'notes']) $(id).hidden = off || (id === 'shelf' && !L.about.finished);
  how.hidden = off;
  intro.hidden = !off;
  intro.replaceChildren(...(off ? layIntro(game, { begins: reading === 'first' && shown === 1 && game.choices.length === 0, saves: kept && !shelf.blocked, close: closeIntro }) : []));
  dress();
}
/** Where the reader was in the paper when they asked. */
let from = 0;
function openIntro(why: Reading): void {
  if (reading === null) from = scrollY;
  reading = why;
  lay();
  scrollTo(0, 0);
  $('intro-name').focus({ preventScroll: true });
}
/** Back to the same place in the same paper, or on to the first one. */
function leaveIntro(): void {
  const asked = reading === 'asked';
  reading = null;
  lay();
  scrollTo(0, asked ? from : 0);
  (asked ? how : $('name')).focus({ preventScroll: true });
}
function closeIntro(): void {
  remember();
  // It was opened from this page, so the way out is the way back. Otherwise the Back button would lead into it again.
  if ((history.state as { intro?: unknown } | null)?.intro === 'asked') { history.back(); return; }
  leaveIntro();
  mark(shown, true);
}
function ask(): void {
  // The browser notes with the page that is left how far down it was, so that one has to be left before anything moves.
  from = scrollY;
  reading = 'asked';
  mark(shown, true);
  openIntro('asked');
}
how.addEventListener('click', ask);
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
  if (reading) return;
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
  const state = e.state as { id?: string; intro?: unknown } | null, id = state?.id ?? null;
  // The introduction is about no village in particular, and the paper behind it stays where it is.
  if (isReading(state?.intro) && names.has(id)) { openIntro(state.intro); return; }
  const to = address();
  // The same island can be another game: a link beside the reader's own village. Then the page begins again, and no save is touched.
  if (to.seed !== game.seed || !names.has(id)) { location.reload(); return; }
  if (reading) {
    const same = begins(to.choices, game.choices) && within(to.century ?? 1) === shown;
    leaveIntro();
    if (same) return;
  }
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
    note('stuck', N.stuck(game.village));
    return;
  }
  if (printed) {
    if (waited) {
      const here = document.activeElement === $('name');
      show(shown, here);
      // Whoever has gone somewhere else meanwhile is told, and left there.
      const there = sheet.getAttribute('aria-busy') === 'false';
      $('said').textContent = here || !there || reading ? '' : shown === FINALE ? T.turn.lastPrinted : T.turn.yearPrinted(Math.min(shown, game.end) * YEARS_PER_ISSUE);
      mark(shown, false);
      sound.play('press');
    }
    else if (shown < FINALE && shown >= game.end) show(shown, false);
    put(true);
  } else if (waited) $('so-far').textContent = T.turn.soFar(game.reached);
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
how.hidden = false;
if (reading) lay();
else if (wasOpen()) ask();
interviews.goOn();
// Looking at a village does not write it again. Another tab may have it open.
if (kept && shelf.entry(game.book.id)) shelf.turnTo(game.book.id, shown, now());
else put();
drawShelf();
// It is the same village on the other page, with the same history. What has not been printed there yet is printed then, and what was printed here stays.
// A village of an older edition cannot be printed again by this one. Unless it has papers there, that page begins with the reader's latest.
layLanguages($('languages'), L, (to) => {
  // From the introduction before the first paper it is the introduction there, with the same village. A browser that keeps nothing gets another one, but nobody has read of the first yet.
  const search = (game.frozen && !game.book.also[to.code]) || (reading === 'first' && game.choices.length === 0) ? `?lang=${to.code}` : link(shown, to);
  return { href: pageOf(to, search), along: kept && !game.frozen && !shelf.blocked ? search : null };
});
// After the list itself has heard the click, and unless it was for a new tab or for the language that is there already.
$('languages').addEventListener('click', (e) => { if (reading === 'asked' && !e.defaultPrevented && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && (e.target as Element).closest('a')) takeOver(); });
print();
/** Another tab, or the page of another language, may have changed the shelf. */
function sharedShelf(): void {
  const had = kept && shelf.entry(game.book.id) !== null;
  shelf.sync();
  if (had && !shelf.entry(game.book.id)) letGo(N.thrownElsewhere(game.village));
  offerAgain();
  drawShelf(true);
}
addEventListener('storage', (e) => { if (e.key === SHELF_KEY || e.key === null) sharedShelf(); });
// The Back button can bring this page back as it was left, and it has heard of nothing since. If the village went on in another language meanwhile, it is read anew.
addEventListener('pageshow', (e) => {
  if (!e.persisted) return;
  sharedShelf();
  if (kept && shelf.moved(game.book.id, game.book.rev)) location.reload();
});
