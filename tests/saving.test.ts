import { beforeAll, describe, expect, it } from 'vitest';
import { ENGINE_VERSION } from '../src/engine/index.ts';
import { FINALE } from '../src/save/game.ts';
import { road, type Saved } from '../src/save/pages.ts';
import { checksum, pack, unpack, type Store } from '../src/save/shelf.ts';
import { finaleOf, Game, playGame, Shelf } from './en.ts';

/** localStorage, with a limit that can be set. */
class Box implements Store {
  map = new Map<string, string>(); room = Infinity;
  get length(): number { return this.map.size; }
  key(i: number): string | null { return [...this.map.keys()][i] ?? null; }
  getItem(k: string): string | null { return this.map.get(k) ?? null; }
  setItem(k: string, v: string): void {
    const used = [...this.map].reduce((n, [a, b]) => n + (a === k ? 0 : a.length + b.length), 0);
    if (used + k.length + v.length > this.room) throw new Error('QuotaExceededError');
    this.map.set(k, v);
  }
  removeItem(k: string): void { this.map.delete(k); }
}
let time = 1_000_000;
const clock = (): number => ++time;
const run = (g: Game): void => { while (g.busy) g.step(25); };
const again = (s: Saved): Saved => { const f = unpack(pack(s)); if (f.kind !== 'saved') throw new Error(f.kind); return f.saved; };

const SEED = 47001;
let whole: Saved, played: ReturnType<typeof playGame>;
beforeAll(() => {
  played = playGame(SEED);
  const g = new Game({ seed: SEED, choices: [], zone: 'Europe/Oslo' }, clock);
  run(g);
  for (const c of played.choices) { g.play([...g.choices, c]); run(g); }
  whole = again(g.saved());
}, 60_000);

describe('a saved village', () => {
  it('holds the same papers, archive and finale as a game played in one go', () => {
    const g = new Game(whole, clock);
    expect(Array.from({ length: 10 }, (_, i) => g.issue(i + 1))).toEqual(JSON.parse(JSON.stringify(played.press.issues)));
    expect(g.finale).toEqual(JSON.parse(JSON.stringify(finaleOf(played.press))));
    expect(g.busy).toBe(false);
    expect(whole.zone).toBe('Europe/Oslo');
    expect(whole.started).toBeGreaterThan(1_000_000);
    expect(Object.values(whole.pages).every((p) => p.at > whole.started)).toBe(true);
    expect(pack(whole).length).toBeLessThan(600_000);
  });
  it('can go back to a road that was taken before', () => {
    const g = new Game(again(whole), clock), old = [...g.choices];
    expect(g.others(4)).toEqual([]);
    g.play([...old.slice(0, 3), old[3] === null ? { object: 'duck', place: 1 } : null]);
    run(g);
    expect(g.others(4)).toEqual([old]);
    expect(g.others(3)).toEqual([]);
    g.play(g.others(4)[0]!);
    expect(g.busy).toBe(false);
    expect(g.finale).toEqual(whole.pages[road(old, 10)]!.finale);
    expect(g.others(4).map((x) => x.length)).toEqual([4]);
  });
  const look = (g: Game, n: number): unknown => { let w = null; while (!w) w = g.look(n, 50); return JSON.parse(JSON.stringify(w)); };
  it('shows the people of the road that was taken, and not of one that was left', () => {
    // One that was played just now: a finished village out of a save does not live its history again.
    const g = new Game({ seed: SEED, choices: whole.choices.slice(0, 5) }, clock), other = [...whole.choices.slice(0, 2), whole.choices[2] === null ? { object: 'duck', place: 1 } : null, null];
    run(g);
    for (const n of [2, 3, 4, 5]) look(g, n);
    g.play(other);
    run(g);
    const fresh = new Game({ seed: SEED, choices: other }, clock);
    run(fresh);
    for (const n of [3, 4, 5]) expect(look(g, n), String(n)).toEqual(look(fresh, n));
  });
  it('can turn from one century to an earlier one before the first was ready', () => {
    const read = (): Game => new Game(again(whole), clock), g = read();
    expect(g.look(6, 350)).toBeNull();
    for (let i = 0; i < 6; i++) expect(g.look(6, 50)).toBeNull();
    expect(look(g, 2)).toEqual(look(read(), 2));
  });
  it('does not call an issue new that was there before', () => {
    const half = again({ ...whole, choices: whole.choices.slice(0, 2), pages: Object.fromEntries([1, 2].map((n) => [road(whole.choices, n), whole.pages[road(whole.choices, n)]!])) });
    const g = new Game(half, clock);
    let fresh = 0;
    while (g.busy) if (g.step(25)) fresh++;
    expect(fresh).toBe(1);
  });
  it('offers no road whose papers are gone', () => {
    const g = new Game(again(whole), clock), old = [...g.choices];
    g.play([...old.slice(0, 3), old[3] === null ? { object: 'duck', place: 1 } : null]);
    expect(g.others(4)).toEqual([old]);
    delete g.book.pages[road(old, 7)];
    // It goes as far as there are papers for all of it.
    expect(g.others(4)).toEqual([old.slice(0, 5)]);
  });
  it('goes on where it stopped, with the archive as it was and not as it would be printed today', () => {
    const half = again({ ...whole, choices: whole.choices.slice(0, 4), pages: Object.fromEntries([1, 2, 3, 4, 5].map((n) => [road(whole.choices, n), whole.pages[road(whole.choices, n)]!])) });
    // An older edition had another sentence here.
    half.pages[road(half.choices, 3)]!.issue!.stories[0]!.headline = 'A headline nobody would write today';
    const g = new Game(half, clock);
    expect(g.printed).toBe(5);
    expect(g.issue(3)!.stories[0]!.headline).toBe('A headline nobody would write today');
    run(g);
    g.play(whole.choices.slice(0, 5));
    run(g);
    expect(g.printed).toBe(6);
    expect(g.issue(6)).toEqual(whole.pages[road(whole.choices, 6)]!.issue);
    expect(g.issue(3)!.stories[0]!.headline).toBe('A headline nobody would write today');
    // A choice that is taken back gives other papers from there on, and the old ones can still be reached.
    g.play([...whole.choices.slice(0, 2), null]);
    run(g);
    expect(g.printed).toBe(4);
    expect(g.issue(4)).not.toBeNull();
    g.play(whole.choices.slice(0, 5));
    expect(g.printed).toBe(6);
    expect(g.issue(6)).toEqual(whole.pages[road(whole.choices, 6)]!.issue);
  }, 60_000);
  it('shows nothing of the finale before the last paper is there', () => {
    const early = again({ ...whole, choices: whole.choices.slice(0, 8), pages: Object.fromEntries(Object.entries(whole.pages).filter(([k]) => k !== road(whole.choices, 10))) }), g = new Game(early, clock);
    expect(g.finale).toBeNull();
    expect(Object.values(early.pages).some((p) => p.finale)).toBe(false);
    expect(g.end).toBe(10);
    expect(FINALE).toBe(11);
  });
  it('ends early, with a last page, when the village has died out', () => {
    // Seed 43001 loses its last people in year 616 along these choices.
    const died = playGame(43001);
    expect(died.press.world.over).toBe(616);
    const g = new Game({ seed: 43001, choices: died.choices.slice(0, 6) }, clock);
    run(g);
    expect(g.end).toBe(7);
    expect(g.issue(6)).not.toBeNull();
    expect(g.issue(7)).toBeNull();
    expect(g.answered(7)).toBe(true);
    expect(g.finale!.over).toBe(616);
    expect(g.finale!.ending.title).toBe('After year 616');
  }, 60_000);
  it('from another engine can be read, and is not gone on with', () => {
    const old = again({ ...whole, engine: '0.10.0', choices: whole.choices.slice(0, 3) }), g = new Game(old, clock);
    expect(ENGINE_VERSION).toBe('0.11.0');
    expect(g.frozen).toBe(true);
    expect(g.printed).toBe(4);
    expect(g.busy).toBe(false);
    expect(g.issue(4)).toEqual(whole.pages[road(whole.choices, 4)]!.issue);
  });
});

describe('the shelf', () => {
  it('does not found a village again that was thrown out, and remembers that in the next visit', () => {
    const box = new Box(), shelf = new Shelf(box), g = new Game({ seed: SEED, choices: [] }, clock);
    shelf.founded(SEED);
    shelf.write(g.saved(), 1, clock());
    shelf.remove(shelf.last!);
    expect(new Shelf(box).newest).toBe(SEED);
    // An index from before there was such a number, or one written by an older edition.
    box.setItem('village:shelf', '{"last":null,"entries":[]}');
    expect(new Shelf(box).newest).toBe(0);
    expect(new Shelf(box).mended).toBe(false);
    shelf.sync();
    expect(shelf.newest).toBe(SEED);
  });
  it('sees that everything has been cleared away in another tab', () => {
    const box = new Box(), shelf = new Shelf(box);
    shelf.write(new Game({ seed: SEED, choices: [] }, clock).saved(), 1, clock());
    expect(shelf.list()).toHaveLength(1);
    box.map.clear();
    shelf.sync();
    expect(shelf.list()).toHaveLength(0);
  });
  const small = (seed: number): Saved => ({ ...again(whole), rev: 0, id: `${seed}-a`, seed, pages: { '': whole.pages['']! }, choices: [] });
  it('keeps villages apart and remembers which was played last', () => {
    const box = new Box(), s = new Shelf(box);
    expect(s.write(small(1), 1, 10)).toBe('saved');
    expect(s.write(small(2), 1, 20)).toBe('saved');
    const t = new Shelf(box);
    expect(t.list().map((e) => e.seed)).toEqual([2, 1]);
    expect(t.last).toBe('2-a');
    expect(t.read('1-a').kind).toBe('saved');
    t.turnTo('1-a', 1, 30);
    expect(new Shelf(box).last).toBe('1-a');
    t.remove('1-a');
    expect(new Shelf(box).list().map((e) => e.seed)).toEqual([2]);
    // The one that is left is the one to open next.
    expect(t.last).toBe('2-a');
  });
  it('finds a village for a link only if it was lived along those choices', () => {
    const s = new Shelf(new Box());
    s.write(again(whole), 3, 10);
    const text = road(whole.choices, 10), first = road(whole.choices, 2);
    expect(s.find(SEED, ENGINE_VERSION, first)?.id).toBe(whole.id);
    expect(s.find(SEED, ENGINE_VERSION, text)?.id).toBe(whole.id);
    expect(s.find(SEED, ENGINE_VERSION, 'duck.99')).toBeNull();
    expect(s.find(SEED, '0.10.0', first)).toBeNull();
    expect(s.find(SEED + 1, ENGINE_VERSION, '')).toBeNull();
  });
  it('says so when an entry is damaged, and still knows the recipe', () => {
    const box = new Box(), s = new Shelf(box), text = pack(whole);
    s.write(again(whole), 3, 10);
    for (const bad of [text.slice(0, 5000), `${text.slice(0, 9000)}x${text.slice(9001)}`, 'nonsense', '', `${checksum('[]')}\n[]`, `${checksum('{}')}\n{}`]) {
      box.map.set(`village:game:${whole.id}`, bad);
      const found = new Shelf(box).read(whole.id);
      expect(found.kind).toBe('damaged');
      expect(found.kind === 'damaged' && found.entry?.choices).toBe(road(whole.choices, 10));
    }
    const cut = unpack(text.slice(0, 5000));
    expect(cut.kind === 'damaged' && cut.entry?.seed).toBe(SEED);
    expect(unpack(`${checksum('{"format":3}')}\n{"format":3}`).kind).toBe('later');
    // A language that this edition has not got: nothing is wrong with it.
    expect(unpack(pack({ ...whole, lang: 'xx' as Saved['lang'] })).kind).toBe('later');
  });
  it('makes its index again when that is lost', () => {
    const box = new Box(), s = new Shelf(box);
    s.write(small(1), 1, 10); s.write(small(2), 1, 20);
    for (const bad of [null, '{', '[]', '{"entries":[{}]}', '{"entries":7}']) {
      if (bad === null) box.map.delete('village:shelf'); else box.map.set('village:shelf', bad);
      const t = new Shelf(box);
      expect(t.list().map((e) => e.seed).sort(), String(bad)).toEqual([1, 2]);
      expect(t.mended).toBe(true);
      expect(new Shelf(box).mended).toBe(false);
    }
  });
  it('gives up the papers of abandoned roads for room, and otherwise leaves the old save as it was', () => {
    const box = new Box(), s = new Shelf(box), a = small(1);
    s.write(a, 1, 10);
    const more = { ...a, pages: { ...a.pages, 'duck.1': whole.pages['']!, '-': whole.pages['']! }, choices: [null] };
    box.room = [...box.map].reduce((n, [k, v]) => n + k.length + v.length, 0) + pack(a).length + 2000;
    expect(s.write(more, 2, 20)).toBe('saved');
    expect(Object.keys(more.pages).sort()).toEqual(['', '-']);
    const was = box.map.get('village:game:1-a')!;
    box.room = 1000;
    expect(s.write({ ...more, choices: [null, null] }, 3, 30)).toBe('full');
    expect(box.map.get('village:game:1-a')).toBe(was);
    expect(new Shelf(box).read('1-a').kind).toBe('saved');
  });
  it('makes a copy when the same village has gone another way in another tab', () => {
    const box = new Box(), one = new Shelf(box), a = small(1);
    one.write(a, 1, 10);
    const b = { ...again(a), choices: [null] }, two = new Shelf(box);
    expect(two.write(b, 2, 20)).toBe('saved');
    a.choices = [{ object: 'duck', place: 1 }];
    expect(one.write(a, 2, 30)).toBe('copied');
    expect(a.id).not.toBe(b.id);
    expect(new Shelf(box).list()).toHaveLength(2);
  });
  it('stays one village when two tabs print the same papers', () => {
    const box = new Box(), page = whole.pages['']!, a = { ...small(1), pages: {} as Saved['pages'] };
    new Shelf(box).write(a, 1, 10);
    const b = again(a), one = new Shelf(box), two = new Shelf(box);
    a.pages[''] = page; b.pages[''] = page;
    expect(one.write(a, 1, 20)).toBe('saved');
    expect(two.write(b, 1, 21)).toBe('saved');
    // One of them goes on, and then the other, further along the same road.
    b.choices = [null]; b.pages['-'] = page;
    expect(two.write(b, 2, 30)).toBe('saved');
    a.choices = [null, null]; a.pages['-,-'] = page;
    expect(one.write(a, 3, 40)).toBe('saved');
    // The one that is behind has nothing to add, and takes nothing away.
    expect(two.write(b, 2, 50)).toBe('saved');
    const list = new Shelf(box).list(), f = new Shelf(box).read('1-a');
    expect(list.map((e) => [e.id, e.choices])).toEqual([['1-a', '-,-']]);
    expect(f.kind === 'saved' && Object.keys(f.saved.pages).sort()).toEqual(['', '-', '-,-']);
  });
  it('does not undo in one tab what was done in another', () => {
    const box = new Box(), one = new Shelf(box), a = small(1), b = small(2);
    one.write(a, 1, 10); one.write(b, 1, 11);
    const two = new Shelf(box), later = { ...again(a), choices: [null] };
    expect(two.write(later, 2, 20)).toBe('saved');
    // The first tab only looks around. What it remembers of the list is old.
    one.turnTo(b.id, 1, 30);
    expect(new Shelf(box).entry(a.id)?.choices).toBe('-');
    two.remove(b.id);
    one.turnTo(a.id, 2, 40);
    const now = new Shelf(box);
    expect(now.list().map((e) => e.id)).toEqual([a.id]);
    expect(now.mended).toBe(false);
    // A copy leaves the line of the other one alone.
    a.choices = [{ object: 'duck', place: 1 }];
    expect(one.write(a, 1, 50)).toBe('copied');
    expect(new Shelf(box).entry('1-a')?.choices).toBe('-');
    // A village whose entry is gone, but which nobody threw out, stays on the list with its recipe.
    box.map.delete('village:game:1-a');
    one.turnTo(a.id, 1, 60);
    expect(new Shelf(box).read('1-a').kind).toBe('damaged');
  });
  it('loses no papers over a save that did not fit', () => {
    const box = new Box(), s = new Shelf(box), a = { ...small(1), pages: { '': whole.pages['']!, 'duck.1': whole.pages['']! }, choices: [null] };
    box.room = 1000;
    expect(s.write(a, 1, 10)).toBe('full');
    expect(Object.keys(a.pages).sort()).toEqual(['', 'duck.1']);
    expect(a.rev).toBe(0);
  });
  it('knows the recipe of village 0 as well', () => {
    const box = new Box(), s = new Shelf(box);
    s.write({ ...small(0), choices: [null] }, 1, 10);
    box.map.set('village:game:0-a', 'nonsense');
    const f = new Shelf(box).read('0-a');
    expect(f.kind === 'damaged' && f.entry?.choices).toBe('-');
  });
  it('does not break where the browser forbids storage', () => {
    const no = (): never => { throw new Error('SecurityError'); }, s = new Shelf({ get length(): number { return no(); }, key: no, getItem: no, setItem: no, removeItem: no });
    for (const x of [s, new Shelf(null)]) {
      expect(x.blocked).toBe(true);
      expect(x.write(small(1), 1, 1)).toBe('blocked');
      expect(x.read('1-a').kind).toBe('none');
      expect(x.list()).toEqual([]);
      x.remove('1-a'); x.turnTo('1-a', 1, 1);
    }
  });
});
