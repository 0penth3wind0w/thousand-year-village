/**
 * "Visit a villager": the panel under each paper. Without a connection it shows a written profile, which is all the game
 * needs. With one, up to five questions go to a language model. Nothing here is told to the game: it reads a copy of the
 * world, and keeps what was said beside the saves. Whatever comes from outside is shown as text, never as markup.
 */
import { DEFAULT_MODEL, hostOf, isLocal, loadSettings, moveTo, OPENROUTER, readBase, readModel, saveSettings, SETTINGS, type Settings } from '../connect/base.ts';
import { ask } from '../connect/ask.ts';
import { FORGOTTEN, KEY, Keyring, readKey } from '../connect/keys.ts';
import { canSignIn, comeBack, DAYS, exchange, explainSignIn, LABEL, LIMIT, setOut, type Return } from '../connect/signin.ts';
import { explain, ollama } from '../connect/trouble.ts';
import { FINALE, type Game } from '../save/game.ts';
import { road } from '../save/pages.ts';
import type { Store } from '../save/shelf.ts';
import type { WorldState } from '../engine/types.ts';
import { YEARS_PER_ISSUE } from '../news/press.ts';
import { atHome, cardOf, type Neighbor } from '../talk/card.ts';
import { tidyQuestion } from '../talk/hear.ts';
import { openers, profileOf } from '../talk/profile.ts';
import { messagesFor } from '../talk/prompt.ts';
import { LONGEST_QUESTION, QUESTIONS, visitKey, Visits, type End, type Visit } from '../talk/visits.ts';
import { el, type Child } from './paper.ts';
import { button } from './shelf.ts';

/** A browser may refuse even to be asked. */
function storage(which: 'localStorage' | 'sessionStorage'): Store | null {
  try { const s = window[which]; s.getItem('interview:probe'); return s; } catch { return null; }
}
const there = (x: Child): x is Node | string => !!x;
/** A server on this computer can be reached without a connection. */
const reachable = (base: string) => (): boolean => navigator.onLine || isLocal(base);
const send: typeof fetch = (...a) => fetch(...a);
const AFTER: Record<End, string> = { whole: '', cut: 'There was more, but that is as long as an answer gets.', stopped: 'You stopped the answer here.', lost: 'The rest of the answer was lost on the way.' };
const DRAFT = 'interview:draft';
/** For those who cannot see it: said once, wherever the focus is. */
const aloud = (text: string): void => { const p = document.getElementById('said'); if (p) p.textContent = text; };
const LEFT = ['no', 'one', 'two', 'three', 'four', 'five'];

/** What the page knows of one visit while it is open. */
interface Room {
  key: string; game: Game; n: number; box: HTMLElement;
  /** The world, once the reader has asked who is at home. */
  world: WorldState | null; looking: boolean;
  /** The question being answered, what has been heard, and how to stop it. */
  asking: { q: string; heard: string; stop: AbortController } | null;
  draft: string; trouble: string;
  /** The last question found no connection. Once there is one, that is no news any more. */
  offline: boolean;
  /** There was no room to keep what was said. */
  lost: boolean;
  /** Whether the two boxes with settings stand open. */
  settings: boolean; advanced: boolean;
}

export class Interviews {
  private readonly tab = storage('sessionStorage');
  private readonly device = storage('localStorage');
  private readonly keys = new Keyring(this.tab, this.device);
  private readonly visits = new Visits(this.device);
  private readonly rooms = new Map<string, Room>();
  private settings: Settings = loadSettings(this.device);
  private open: Room | null = null;
  private back: Return;
  /** What the connection has to say for itself, below its buttons. */
  private word = '';
  private remember = false;
  private signing = false;
  /** There was no panel yet to say it in. */
  private announce = false;

  constructor() {
    this.keys.keepOnly(this.settings.base);
    this.back = comeBack(location.search, this.tab, history.state);
    if (this.back.kind !== 'none') {
      // The code leaves the address at once, and the page is again where the reader left it.
      const p = this.back.pending;
      try { history.replaceState(p?.state ?? null, '', location.pathname + (p?.search ?? '')); } catch { /* the code is good for one use, and only with the secret */ }
    }
    addEventListener('storage', (e) => {
      if (e.key !== null) { if (e.newValue === null) this.visits.drop(e.key); else this.visits.mend(e.key); }
      if (e.key === FORGOTTEN) this.keys.forget();
      else if (e.key === SETTINGS) {
        const was = this.settings.base;
        this.settings = loadSettings(this.device);
        this.keys.keepOnly(this.settings.base);
        if (this.settings.base !== was) {
          // What was typed for one address is not for another.
          for (const id of ['visit-key', 'visit-base', 'visit-model', 'visit-agree']) this.open?.box.querySelector(`#${id}`)?.remove();
          this.word = `Another tab has changed where questions go. It is ${hostOf(this.settings.base)} now.`;
          aloud(this.word);
        }
      }
      // A key that is kept on the device is there for every tab.
      else if (e.key !== KEY && (e.key !== this.open?.key || this.open?.looking)) return;
      if (!this.open?.asking) this.redraw();
    });
    for (const x of ['online', 'offline']) addEventListener(x, () => {
      const r = this.open;
      if (r?.offline && x === 'online') { r.offline = false; r.trouble = ''; }
      if (r && !r.asking && this.visits.get(r.key)) this.redraw();
    });
  }

  /** Finish a sign-in, once the page is there to say how it went. */
  goOn(): void {
    const back = this.back, room = this.open;
    this.back = { kind: 'none' };
    if (back.kind === 'none') return;
    if (room) room.settings = true; else this.announce = true;
    if (back.kind === 'refused') { this.say('The sign-in was not finished, and no key was kept. You can try again, or enter a key by hand.'); this.arrive(room); return; }
    this.signing = true;
    this.remember = back.pending.remember;
    this.say('Finishing the sign-in with OpenRouter.');
    this.arrive(room);
    void exchange(back.code, back.pending.verifier, { fetch: send, online: reachable(OPENROUTER) }).then((r) => {
      this.signing = false;
      if ('failure' in r) { this.say(explainSignIn(r.failure)); return; }
      this.change({ ...moveTo(this.settings, OPENROUTER, (this.settings.base === OPENROUTER && this.settings.model) || DEFAULT_MODEL), agreed: OPENROUTER });
      this.keys.put(OPENROUTER, r.key, back.pending.remember);
      if (room) room.settings = false;
      this.say('You are signed in with OpenRouter.');
    });
  }
  private arrive(room: Room | null): void { room?.box.querySelector<HTMLElement>('h2')?.scrollIntoView({ block: 'start' }); }
  /** With the last village of this number, its visits go as well. */
  forget(seed: number, engine: string): void {
    this.visits.forget(seed, engine);
    for (const [k, r] of [...this.rooms]) if (r.game.seed === seed && r.game.book.engine === engine) {
      r.asking?.stop.abort();
      this.rooms.delete(k);
      // An older edition can show what was said, and cannot begin a visit.
      if (this.open === r && r.game.frozen) { r.box.remove(); this.open = null; }
      // The paper is still on the page, and somebody may call there again.
      if (this.open === r) { this.open = { ...r, world: null, looking: false, asking: null, draft: '', trouble: '', lost: false }; this.rooms.set(k, this.open); this.redraw(); }
    }
  }

  panel(game: Game, n: number): HTMLElement | null {
    // A world is about 5 MB. Nobody is choosing from this one any more.
    if (this.open) this.open.world = null;
    this.open = null;
    if (!this.announce && !this.signing) this.word = '';
    if (n >= FINALE) return null;
    const key = visitKey(game.seed, game.book.engine, road(game.choices, n), n), known = this.rooms.get(key);
    if (game.frozen && !this.visits.get(key)) return null;
    const box = el('section', { class: 'visit', 'aria-labelledby': 'visit-title' });
    const room: Room = known ? Object.assign(known, { game, box }) : { key, game, n, box, world: null, looking: false, asking: null, draft: this.drafted(key), trouble: '', offline: false, lost: false, settings: this.announce, advanced: false };
    this.announce = false;
    this.rooms.set(key, room);
    this.open = room;
    this.draw(room);
    return box;
  }

  // ---------- drawing ----------

  private redraw(): void { if (this.open) this.draw(this.open); }
  private say(text: string): void { this.word = text; this.redraw(); aloud(text); }
  /** A question that was being written outlives a reload, and the way to a provider and back. Only the last one is kept, for this tab. */
  private drafted(key: string): string { try { const [k, q] = JSON.parse(this.tab?.getItem(DRAFT) ?? '[]') as string[]; return k === key && typeof q === 'string' ? q : ''; } catch { return ''; } }
  private draft(r: Room, q: string): void { r.draft = q; try { if (q) this.tab?.setItem(DRAFT, JSON.stringify([r.key, q])); else this.tab?.removeItem(DRAFT); } catch { /* it lasts as long as the page */ } }
  /** `to` is what should have the focus afterward. Otherwise it stays where it was. `still`: without moving the page there. */
  private draw(r: Room, to?: string, still = false): void {
    const at = document.activeElement, had = at instanceof HTMLElement && r.box.contains(at) ? at.id : '', visit = this.visits.get(r.key);
    const kept = [...r.box.querySelectorAll<HTMLInputElement>('.connection input:not(#visit-agree)')].filter((x) => (x.type === 'checkbox' ? x.checked !== x.defaultChecked : x.value !== x.defaultValue)).map((x) => [x.id, x.value, x.checked] as const);
    const chosen = r.box.querySelector<HTMLSelectElement>('#visit-who')?.value;
    r.box.replaceChildren(
      el('h2', { id: 'visit-title', tabindex: '-1' }, 'Visit a villager ', el('span', { class: 'tag' }, 'Experimental')),
      ...(visit ? this.inside(r, visit) : this.door(r)).filter(there));
    // What was typed and not yet used is still there.
    for (const [id, value, checked] of kept) { const x = r.box.querySelector<HTMLInputElement>(`#${id}`); if (x) { if (x.type === 'checkbox') x.checked = checked; else x.value = value; } }
    const pick = r.box.querySelector<HTMLSelectElement>('#visit-who');
    if (pick && chosen) pick.value = chosen;
    const want = to ?? had;
    if (want) r.box.querySelector<HTMLElement>(`#${want}`)?.focus({ preventScroll: to === undefined || still });
  }

  /** Before anybody has been chosen. */
  private door(r: Room): Child[] {
    const year = r.n * YEARS_PER_ISSUE;
    if (r.looking) return [el('p', { class: 'intro', role: 'status' }, 'Asking who is at home.')];
    if (!r.world) {
      const see = button({ text: 'See who is at home', run: () => this.knock(r) });
      see.id = 'visit-see';
      return [el('p', { class: 'intro' }, `You may call on one person in year ${year}. It changes nothing on the island, and nothing in the papers.`), el('div', { class: 'buttons' }, see),
        // Somebody came back from a sign-in that this browser does not remember.
        this.word && el('p', { class: 'intro', role: 'status' }, this.word)];
    }
    const { known, rest } = atHome(r.world, year, r.game.issue(r.n)?.paper.editor ?? null);
    if (known.length + rest.length === 0) return [el('p', { class: 'intro' }, 'Nobody of an age to receive visitors is left.')];
    const list = (xs: Neighbor[]): HTMLElement[] => xs.map((x) => el('option', { value: String(x.id) }, `${x.name}, ${x.note}`));
    const pick = el('select', { id: 'visit-who' }, el('optgroup', { label: 'People you cannot miss' }, ...list(known)), rest.length > 0 && el('optgroup', { label: 'Everybody else' }, ...list(rest))) as HTMLSelectElement;
    const f = el('form', { class: 'call' }, el('label', { for: 'visit-who' }, 'Who will you call on?'), pick,
      el('p', { class: 'note' }, 'One person for each century. Once you have knocked, that is who it is.'), el('div', { class: 'buttons' }, el('button', { type: 'submit' }, 'Knock')));
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      // Somebody has knocked in another tab already. That is who it is.
      if (this.visits.get(r.key)) { this.draw(r, 'visit-name'); return; }
      const who = Number(pick.value), paper = r.game.issue(r.n)!.paper;
      r.lost = !this.visits.put(r.key, { who, card: cardOf(r.world!, who, year, paper), talk: [] });
      r.world = null;
      this.draw(r, 'visit-name');
    });
    return [f];
  }
  /** Get the world of that year. After a reload it has to be lived again, a few years at a time, so that the page can answer. */
  private knock(r: Room): void {
    r.looking = true;
    this.draw(r);
    const again = new MessageChannel();
    again.port1.onmessage = () => {
      // Only one look at a time, or each would begin the other's again. Whoever comes back can ask again.
      if (this.open !== r) { r.looking = false; again.port1.close(); return; }
      try { r.world = r.game.look(r.n, 5); } catch (e) { console.error(e); r.looking = false; this.draw(r); return; }
      if (!r.world) { again.port2.postMessage(null); return; }
      again.port1.close();
      r.looking = false;
      this.draw(r, 'visit-who');
    };
    again.port2.postMessage(null);
  }

  private inside(r: Room, visit: Visit): Child[] {
    const p = profileOf(visit.card);
    return [
      el('div', { class: 'profile' },
        el('h3', { id: 'visit-name', tabindex: '-1' }, p.name), el('p', { class: 'line' }, p.line), ...p.paragraphs.map((x) => el('p', {}, x)),
        p.stories && el('div', { class: 'stories' }, el('h4', {}, p.stories.heading), el('ul', {}, ...p.stories.lines.map((x) => el('li', {}, x))))),
      this.talk(r, visit),
    ];
  }
  private get ready(): boolean {
    const s = this.settings;
    return s.model !== '' && s.agreed === s.base && (s.base !== OPENROUTER || this.keys.get(s.base) !== null);
  }

  private talk(r: Room, visit: Visit): HTMLElement {
    const { first } = visit.card, left = QUESTIONS - visit.talk.length, ready = this.ready;
    const said = (q: string, a: string, more: string, id = ''): HTMLElement => el('li', {}, el('p', { class: 'asked' }, el('span', { class: 'unseen' }, 'You asked: '), q),
      el('p', { class: 'answer', ...(id ? { id } : {}) }, el('span', { class: 'unseen' }, `${first} said: `), el('span', { class: 'words' }, a)), more && el('p', { class: 'note' }, more));
    const now = r.asking;
    const log = visit.talk.length > 0 || now ? el('ol', { class: 'talk' }, ...visit.talk.map((x) => said(x.q, x.a, AFTER[x.end])), now && said(now.q, now.heard || `${first} is thinking.`, '', 'visit-now')) : null;
    const box = el('div', { class: 'conversation' }, el('h3', {}, `Ask ${first} something`));
    if (log) box.append(log);
    if (now) {
      const stop = button({ text: 'Stop', plain: true, run: () => now.stop.abort() });
      stop.id = 'visit-stop';
      box.append(el('div', { class: 'buttons' }, stop));
      return box;
    }
    if (left <= 0) box.append(el('p', { class: 'intro' }, `That was the fifth question. ${first} has things to do.`));
    else if (!reachable(this.settings.base)()) box.append(el('p', { class: 'intro' }, 'You are offline, so there is nobody to answer. What is written above needs no connection, and neither does the rest of the game.'));
    else if (ready) box.append(this.question(r, visit, left));
    else if (!r.settings) box.append(el('p', { class: 'intro' }, 'If you like, a language model can answer in this villager\u2019s place. You need an account with a provider, or a model on your own computer. The game is complete without it.'));
    if (r.trouble) box.append(el('p', { class: 'trouble', role: 'alert' }, r.trouble));
    if (r.lost) box.append(el('p', { class: 'note' }, 'There is no room left in this browser to keep this visit, so it lasts only until you close the page.'));
    // A key can always be forgotten, also when there is nothing left to ask.
    if (left > 0 || r.settings || this.keys.get(this.settings.base) !== null) box.append(this.connection(r, ready));
    return box;
  }

  private question(r: Room, visit: Visit, left: number): HTMLElement {
    const field = el('input', { type: 'text', id: 'visit-question', maxlength: String(LONGEST_QUESTION), autocomplete: 'off', enterkeyhint: 'send', 'aria-describedby': 'visit-left' }) as HTMLInputElement;
    field.value = r.draft;
    field.addEventListener('input', () => { this.draft(r, field.value); });
    const ideas = openers(visit.card).filter((x) => !visit.talk.some((t) => t.q === x)).map((x) => button({ text: x, plain: true, run: () => { field.value = x; this.draft(r, x); field.focus(); } }));
    const f = el('form', { class: 'question', novalidate: '' }, el('label', { for: 'visit-question' }, `Your question to ${visit.card.first}`),
      el('div', { class: 'ask' }, field, el('button', { type: 'submit' }, 'Ask')),
      el('p', { class: 'note', id: 'visit-left' }, `You have ${LEFT[left]} ${left === 1 ? 'question' : 'questions'} left. What comes back is made up by ${this.settings.model} at ${hostOf(this.settings.base)}. It is not part of the history.`),
      visit.talk.length === 0 && el('div', { class: 'ideas' }, ...ideas));
    f.addEventListener('submit', (e) => { e.preventDefault(); void this.put(r, tidyQuestion(field.value)); });
    return f;
  }

  /** Ask, once. A question counts as soon as any of an answer has been heard. */
  private async put(r: Room, q: string): Promise<void> {
    const visit = this.visits.get(r.key), s = this.settings;
    if (!visit || r.asking || visit.talk.length >= QUESTIONS || !this.ready) { this.draw(r); return; }
    if (!q) { r.trouble = 'Write a question first.'; this.draw(r, 'visit-question'); return; }
    const { first } = visit.card, key = this.keys.get(s.base), now = r.asking = { q, heard: '', stop: new AbortController() };
    r.trouble = '';
    r.offline = false;
    r.settings = false;
    this.draw(r, 'visit-stop');
    aloud(`${first} is thinking.`);
    const reply = await ask({
      base: s.base, key, model: s.model, whole: s.whole, first, messages: messagesFor(visit.card, visit.talk, q), signal: now.stop.signal, fetch: send, online: reachable(s.base),
      heard: (text) => { now.heard = text; const w = r.box.querySelector('#visit-now .words'); if (w) w.textContent = text; },
    });
    r.asking = null;
    // The village has been thrown out meanwhile, and its visits with it.
    if (this.rooms.get(r.key) !== r) return;
    if (reply.text) { r.lost = !this.visits.add(r.key, visit.who, { q, a: reply.text, end: reply.end }); this.draft(r, ''); } else this.draft(r, q);
    if (reply.failure) {
      const { kind } = reply.failure;
      if (kind === 'stream' && this.settings.base === s.base) this.change({ ...this.settings, whole: true });
      r.offline = kind === 'offline';
      // What has to be put right should be in sight.
      if (kind === 'key' || kind === 'model') r.settings = true;
      if (kind === 'model') r.advanced = true;
      r.trouble = explain(reply.failure, { base: s.base, model: s.model, hasKey: key !== null, origin: location.origin });
    } else if (!reply.text) r.trouble = 'You stopped the question before there was an answer. It has not been counted. The provider may charge for it all the same.';
    if (this.open !== r) return;
    const mine = document.activeElement === document.body || r.box.contains(document.activeElement);
    // The reader may be somewhere else on the page by now, and stays there.
    this.draw(r, mine ? ((this.visits.get(r.key)?.talk.length ?? 0) < QUESTIONS ? 'visit-question' : 'visit-title') : undefined, true);
    // Read out once, when it is whole, and not word by word.
    aloud(reply.text ? `${first} said: ${reply.text}` : '');
  }

  // ---------- the connection ----------

  private change(s: Settings): void {
    // The key belongs to the address it was entered for.
    if (s.base !== this.settings.base) this.keys.forget();
    this.settings = s;
    saveSettings(this.device, s);
  }

  private connection(r: Room, ready: boolean): HTMLElement {
    const s = this.settings, own = s.base === OPENROUTER, host = hostOf(s.base), held = this.keys.get(s.base) !== null;
    const d = el('details', { class: 'connection', ...(r.settings ? { open: '' } : {}) }) as HTMLDetailsElement;
    // The browser says so a moment later. By then this box may have been replaced.
    d.addEventListener('toggle', () => { if (d.isConnected) r.settings = d.open; });
    const words = el('p', { class: 'word', role: 'status' }, this.word);
    const tell = (text: string): void => { this.word = text; words.textContent = text; };
    const check = (id: string, text: string, on: boolean): [HTMLElement, HTMLInputElement] => {
      const x = el('input', { type: 'checkbox', id, ...(on ? { checked: '' } : {}) }) as HTMLInputElement;
      return [el('label', { class: 'check', for: id }, x, el('span', {}, text)), x];
    };
    const field = (id: string, name: string, value: string, more: Record<string, string> = {}): [HTMLElement, HTMLInputElement] => {
      const x = el('input', { type: 'text', id, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', ...more }) as HTMLInputElement;
      x.defaultValue = value;
      return [el('p', { class: 'field' }, el('label', { for: id }, name), x), x];
    };
    const act = (id: string, text: string, run: () => void, plain = false): HTMLElement => { const b = button({ text, run, plain }); b.id = id; return b; };

    const [agree, agreed] = check('visit-agree', `I have read this, and my questions may go to ${host}.`, s.agreed === s.base);
    const consent = (): boolean => { if (!agreed.checked) { tell('Tick the box first, to say that you have read where your questions go.'); agreed.focus(); } return agreed.checked; };
    agreed.addEventListener('change', () => { r.settings = true; r.advanced = d.querySelector<HTMLDetailsElement>('.advanced')!.open; this.change({ ...this.settings, agreed: agreed.checked ? s.base : null }); this.say(''); });

    const [keep, kept] = check('visit-remember', 'Remember on this device', this.keys.remembered(s.base) || this.remember);
    kept.addEventListener('change', () => { this.remember = kept.checked; });
    const [keyRow, key] = field('visit-key', own ? 'Or enter an OpenRouter key by hand' : `Key for ${host}, if it wants one`, '', { type: 'password', autocomplete: 'new-password', maxlength: '520' });
    /** What stands under Advanced settings and has not been saved. A key must not go to another address than the one in sight. */
    const unsaved = (): boolean => {
      const b = readBase(base.value), m = readModel(model.value);
      if (!('base' in b) || b.base !== s.base) { tell('You have changed the address under Advanced settings. Save that first, so that the key goes to the right place.'); open(); base.focus(); return true; }
      if (m !== this.settings.model) this.change(moveTo(this.settings, s.base, m));
      return false;
    };
    const useKey = (): void => {
      if (unsaved() || !consent()) return;
      const k = readKey(key.value);
      if (!k) { tell(key.value.trim() ? 'That does not look like a key. A key is one word without spaces.' : 'Enter a key first.'); key.focus(); return; }
      key.value = '';
      this.keys.put(s.base, k, kept.checked);
      const done = this.ready;
      this.word = `The key for ${host} is kept ${this.keys.remembered(s.base) ? 'on this device until you forget it' : 'until you close this tab'}.${done ? '' : ' Now enter the name of a model that it has, and save it.'}`;
      r.trouble = '';
      r.settings = !done;
      if (!done) r.advanced = true;
      this.draw(r, done ? 'visit-question' : 'visit-model');
      aloud(this.word);
    };
    const forget = (): void => { this.keys.forgetEverywhere(Date.now()); this.remember = false; key.value = ''; r.settings = true; this.word = 'The key is forgotten here. To make it useless everywhere, delete it at your provider as well.'; this.draw(r, 'visit-key'); aloud(this.word); };
    const signIn = async (): Promise<void> => {
      if (unsaved() || !consent() || this.signing) return;
      const to = await setOut(this.tab, crypto, location.origin + location.pathname, { remember: kept.checked, search: location.search, state: history.state });
      if (to) location.assign(to); else tell('This browser keeps nothing for the page, so it cannot sign in. Enter a key by hand.');
    };
    const can = canSignIn(location, this.tab);

    const [baseRow, base] = field('visit-base', 'Address of the service', s.base, { inputmode: 'url' });
    const [modelRow, model] = field('visit-model', 'Model', s.model);
    const apply = (): void => {
      const b = readBase(base.value);
      if ('wrong' in b) { tell(b.wrong); base.focus(); return; }
      const moved = b.base !== s.base, had = held, next = moveTo(s, b.base, readModel(model.value));
      this.change(next);
      // What was typed for one address is not for another.
      if (moved) key.value = '';
      base.value = base.defaultValue = next.base; model.value = model.defaultValue = next.model;
      r.trouble = '';
      this.word = `${moved ? `Questions now go to ${hostOf(b.base)}.${had ? ' The key for the old address has been forgotten.' : ''} Read the note above again, and tick the box.` : 'Saved.'}${next.model === '' ? ' Now enter the name of a model that it has.' : ''}`;
      this.draw(r, next.model === '' ? 'visit-model' : moved ? 'visit-agree' : 'visit-apply');
      aloud(this.word);
    };
    for (const [x, run] of [[key, useKey], [base, apply], [model, apply]] as const) x.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); run(); } });

    const parts: Child[] = [el('summary', {}, ready ? `Connected to ${host}` : 'Connect a language model'),
      el('div', { class: 'terms' },
        el('p', {}, el('b', {}, 'Before you begin. '), `Your questions go from this browser straight to ${host}. With them goes what this villager knows: name, age, nature, family, wishes, grudges, the state of the village, and the stories they tell. The provider may keep what it is sent, so write nothing private.`),
        el('p', {}, isLocal(s.base) ? 'A model on your own computer costs nothing for each answer.' : `You pay the provider for every answer. ${own && s.model === DEFAULT_MODEL ? 'That is usually far less than a cent, but it is your money: give' : 'What that comes to depends on the model. Give'} the key a low spending limit, such as ${LIMIT} dollars.`),
        el('p', {}, 'The key is sent to that address and nowhere else. The game has no server and never sees it.'), agree),
      own && !held && el('div', { class: 'buttons' }, act('visit-signin', 'Sign in with OpenRouter', () => void signIn())),
      own && !held && el('p', { class: 'note' }, can ? `You leave this page for a moment and come back to it. The game asks OpenRouter for a key with a limit of ${LIMIT} dollars that ends after ${DAYS} days. Check there that it says so. In your account the key is called \u201c${LABEL}\u201d.` : 'Signing in needs the game at its https address. Here you can enter a key by hand.'),
      held ? el('p', {}, `A key for ${host} is kept ${this.keys.remembered(s.base) ? 'on this device, until you forget it' : 'until you close this tab'}.`) : keyRow,
      !held && keep,
      !held && el('p', { class: 'note' }, 'If it is not remembered, the key is gone when you close this tab. Remember it only on a device that is yours alone.'),
      el('div', { class: 'buttons' }, held ? act('visit-forget', 'Forget key', forget) : act('visit-use', 'Use this key', useKey, true)),
      el('details', { class: 'advanced', ...(own && s.model !== '' && !r.advanced ? {} : { open: '' }) }, el('summary', {}, 'Advanced settings'),
        el('p', { class: 'note' }, 'Any service with an OpenAI-compatible /chat/completions will do.'), baseRow, modelRow,
        el('p', { class: 'note' }, `For Ollama on this computer the address is http://localhost:11434/v1, the model is one you have pulled, and no key is needed. ${ollama(location.origin)}`),
        el('div', { class: 'buttons' }, act('visit-apply', 'Save', apply, true), (!own || s.model !== DEFAULT_MODEL) && act('visit-default', 'Back to OpenRouter', () => { base.value = OPENROUTER; model.value = DEFAULT_MODEL; apply(); }, true))),
      words];
    d.append(...parts.filter(there));
    const inner = d.querySelector<HTMLDetailsElement>('.advanced')!;
    const open = (): void => { inner.open = true; };
    inner.addEventListener('toggle', () => { if (inner.isConnected) r.advanced = inner.open; });
    const door = d.querySelector<HTMLButtonElement>('#visit-signin');
    if (door) door.disabled = !can || this.signing;
    return d;
  }
}
