/** What has to hold for every language, finished or not. Each language's own tests are in `tests/lang/<code>`. */
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { LANGUAGES, languageOf, wayTo } from '../src/lang/all.ts';
import { EVERY } from '../src/lang/every.ts';
import { gapsIn, lacks } from '../src/lang/lacks.ts';
import { finaleOf } from '../src/finale/index.ts';
import { MODERN } from './check-paper.ts';
import { rules as fr } from './lang/fr/rules.ts';
import { rules as ja } from './lang/ja/rules.ts';
import { checkBynames, checkNames } from './lang/names.ts';
import type { Rules } from './lang/rules.ts';
import { rules as zh } from './lang/zh-hant/rules.ts';
import { GAP, unfinished } from '../src/lang/missing.ts';
import { offer, readChoices } from '../src/news/offer.ts';
import { playGame, playWorld, type Choose } from '../src/news/play.ts';
import { Game } from '../src/save/game.ts';
import { checksum, pack, Shelf, unpack, type Store } from '../src/save/shelf.ts';
import { tidyAnswer, tidyQuestion } from '../src/talk/hear.ts';
import { Visits, visitKey } from '../src/talk/visits.ts';

const ALL = LANGUAGES.map((x) => EVERY[x.code]), OTHERS = ALL.filter((L) => L.about.code !== 'en');
const root = new URL('../src/', import.meta.url), files = readdirSync(root, { recursive: true, encoding: 'utf8' }).map((f) => f.replaceAll('\\', '/')).filter((f) => f.endsWith('.ts'));
const read = (f: string): string => readFileSync(new URL(f, root), 'utf8');

describe('the list of languages', () => {
  it('knows each by one code, one tag and one folder, and English stays where it was', () => {
    expect(LANGUAGES.map((x) => x.code)).toEqual(['en', 'fr', 'zh-hant', 'ja']);
    for (const key of ['code', 'tag', 'name', 'path'] as const) expect(new Set(LANGUAGES.map((x) => x[key])).size).toBe(LANGUAGES.length);
    expect(languageOf('en')!.path).toBe('');
    expect(LANGUAGES.map((x) => x.path)).toEqual(['', 'fr/', 'zh-hant/', 'ja/']);
    for (const L of ALL) expect(L.about).toBe(languageOf(L.about.code));
  });
  it('leads from every page to every other', () => {
    for (const a of LANGUAGES) for (const b of LANGUAGES) expect(new URL(wayTo(a, b, false), `https://example.org/game/${a.path}`).href).toBe(`https://example.org/game/${b.path}`);
  });
});

describe('the introduction', () => {
  const lists: Record<string, Rules['modern']> = { en: MODERN, fr: fr.modern, 'zh-hant': zh.modern, ja: ja.modern };
  for (const L of ALL) it(`in ${L.about.code} names no object, and does not say what the last page is for`, () => {
    const { steps, map: _, ...rest } = L.ui.intro, text = [L.ui.page.how, ...Object.values(rest), ...steps.flatMap((s) => [s.title, s.text])].join('\n');
    expect(steps.length).toBe(3);
    for (const [id, word] of Object.entries(lists[L.about.code]!)) expect(text, id).not.toMatch(word);
    expect(text).not.toContain(L.finale.page.title);
    expect(text).not.toMatch(/\u2014|truth|truly|vraiment|vérité|真相|真正|本当|真実/i);
  });
});

describe('a finished language', () => {
  // Safari before 16.4 does not know it, and the whole page would stay empty.
  it('has no lookbehind in its patterns', () => {
    const folders = ALL.filter((L) => L.about.finished).map((L) => `src/lang/${L.about.code}`);
    for (const folder of [...folders, 'src/web', 'src/save', 'src/talk', 'src/finale', 'src/island', 'src/art', 'src/connect', 'src/news', 'src/engine', 'src/report']) for (const file of readdirSync(folder, { recursive: true, encoding: 'utf8' })) {
      // `variety.ts` only measures, and is no part of the page.
      if (file.endsWith('.ts') && file !== 'variety.ts') expect(/\(\?<[=!]/.test(readFileSync(`${folder}/${file}`, 'utf8')), `${folder}/${file}`).toBe(false);
    }
  });
  for (const L of ALL.filter((x) => x.about.finished)) it(`${L.about.code} has every part, and a whole game in it has no gap`, () => {
    expect(lacks(L, EVERY.en)).toEqual([]);
    for (const seed of [71001, 71002, 71003]) expect([...gapsIn(seed, L)]).toEqual([]);
  }, 30_000);
  it('would be caught if anything were missing', () => {
    const { 'kill.old': _, ...bank } = EVERY.en.news.bank, { copied: __, ...shelf } = EVERY.en.ui.shelf;
    expect(lacks({ ...EVERY.en, news: { ...EVERY.en.news, bank } }, EVERY.en)).toEqual(['bank.kill.old']);
    expect(lacks({ ...EVERY.en, ui: { ...EVERY.en.ui, shelf: shelf as never } }, EVERY.en)).toEqual(['ui.shelf.copied']);
  });
});
describe('an unfinished language', () => {
  it('shows a gap with its name where a word is missing, and never an English one', () => {
    const x = unfinished<{ a: string; b: { c: () => string }; d: readonly string[] }>('fr', 'test', { a: 'mot' });
    expect([x.a, String(x.b.c()), [...x.d].join('')]).toEqual(['mot', '\u27e6fr: test.b.c\u27e7', '\u27e6fr: test.d\u27e7']);
  });
  for (const L of OTHERS) it(`${L.about.code} has no line that is word for word the English one`, () => {
    const lines = (l: typeof L): string[] => {
      const out: string[] = [], take = (v: unknown): void => { if (typeof v === 'string') out.push(v); else if (Array.isArray(v)) v.forEach(take); else if (typeof v === 'object' && v !== null) Object.values(v).forEach(take); };
      [l.news.bank, l.news.hints, l.news.spots, l.finale.lines, l.finale.objects, l.finale.marvels, l.finale.parts, l.ui].forEach(take);
      return out;
    };
    const english = new Set(lines(EVERY.en));
    // A line with no words of its own, such as "{a}", may be the same, and so may a single word: "Observances".
    expect(lines(L).filter((x) => english.has(x) && /\p{L}{2}\P{L}+\p{L}{2}/u.test(x.replace(/\{[^}]*\}/g, '')))).toEqual([]);
  });
});

/** For whoever works on the game, and only ever in English. */
const REPORTS = ['report/chronicle.ts', 'report/legend.ts', 'report/lives.ts'];
describe('the code', () => {
  it('has no words outside the languages, and asks for none by name', () => {
    const wrong = files.filter((f) => !f.startsWith('lang/') && !f.startsWith('cli/') && !REPORTS.includes(f) && /from '[^']*\/lang\/(?:en|fr|ja|zh-hant|every)[/.']/.test(read(f)));
    expect(wrong).toEqual([]);
  });
  it('keeps the languages apart, so that they can be written side by side', () => {
    const codes = LANGUAGES.map((x) => x.code), wrong = files.flatMap((f) => { const own = /^lang\/([\w-]+)\//.exec(f)?.[1]; return own === undefined ? [] : codes.filter((c) => c !== own && new RegExp(`from '[^']*\\.\\./${c}/`).test(read(f))).map((c) => `${f}: ${c}`); });
    expect(wrong).toEqual([]);
  });
});

let first: string | undefined;
describe('the same seed and choices', () => {
  const some: Choose = (w, n) => { const o = offer(w, n); return n % 3 === 0 ? null : { object: o.objects[n % 3]!.id, place: o.places[n % 4]!.id }; };
  const alone = JSON.stringify(playWorld(72001, undefined, some));
  for (const L of ALL) it(`give the same history, the same offers and the same editors in ${L.about.code}`, () => {
    const seen = (l: typeof L): unknown => { const offers: unknown[] = [], { press } = playGame(72001, l, (w, n) => { offers.push(offer(w, n)); return some(w, n); }); return [offers, press.world, press.issues.map((i) => i && [i.paper.voice, i.paper.editor])]; };
    const [offers, world, editors] = seen(L) as unknown[];
    expect(JSON.stringify(world)).toBe(alone);
    first ??= JSON.stringify([offers, editors]);
    expect(JSON.stringify([offers, editors])).toBe(first);
  }, 30_000);
});

/** localStorage. */
class Box implements Store {
  map = new Map<string, string>();
  get length(): number { return this.map.size; }
  key(i: number): string | null { return [...this.map.keys()][i] ?? null; }
  getItem(k: string): string | null { return this.map.get(k) ?? null; }
  setItem(k: string, v: string): void { this.map.set(k, v); }
  removeItem(k: string): void { this.map.delete(k); }
}
let time = 1_000_000;
const begin = (seed: number, L: (typeof ALL)[number]): Game => { const g = new Game({ seed, choices: [] }, () => ++time, L); while (g.busy) g.step(50); return g; };
describe('a saved village', () => {
  const go = (g: Game): Game => { while (g.busy) g.step(50); return g; };
  const open = (box: Store, L: (typeof ALL)[number], id: string): Game => { const f = new Shelf(box, L.about.code).read(id); if (f.kind !== 'saved') throw new Error(f.kind); return new Game(f.saved, () => ++time, L); };
  /** As the editions wrote it that made another village of it in each language. */
  const old = (box: Store, g: Game, id: string, choices: string, played: number): void => {
    const { also: _, ...body } = JSON.parse(pack({ ...g.saved(), id, choices: readChoices(choices, 9) }).split('\n').slice(1).join('\n')) as Record<string, unknown>, text = JSON.stringify({ ...body, format: 2 });
    box.setItem(`village:game:${id}`, `${checksum(text)}\n${text}`);
    const x = JSON.parse(box.getItem('village:shelf') ?? '{"newest":0,"entries":[]}') as { entries: object[] };
    x.entries.push({ id, seed: g.seed, engine: g.book.engine, lang: g.L.about.code, choices, village: g.book.village, started: played, played, shown: 1, printed: 1, done: false });
    box.setItem('village:shelf', JSON.stringify({ ...x, last: id }));
  };
  it('is one village in every language, goes on in any of them, and keeps every paper as it was printed', () => {
    const box = new Box(), en = begin(73001, EVERY.en), id = en.book.id;
    new Shelf(box, 'en').write(en.saved(), 1, ++time);
    for (const code of ['en', 'fr', 'ja'] as const) expect([new Shelf(box, code).last, new Shelf(box, code).find(73001, en.book.engine, '')?.id]).toEqual([id, id]);
    const was = JSON.stringify(en.issue(1)), fr = open(box, EVERY.fr, id);
    // Nothing is printed in French yet, and then the same century is.
    expect([fr.printed, fr.busy]).toEqual([0, true]);
    go(fr); fr.play([null]); go(fr);
    expect(new Shelf(box, 'fr').write(fr.saved(), 2, ++time)).toBe('saved');
    expect(new Shelf(box, 'ja').list().map((e) => [e.id, e.choices, e.printed, e.langs!.sort()])).toEqual([[id, '-', 2, ['en', 'fr']]]);
    const back = go(open(box, EVERY.en, id));
    expect([back.choices, back.printed, JSON.stringify(back.issue(1))]).toEqual([[null], 2, was]);
    expect(back.issue(2)!.paper.voice).toBe(fr.issue(2)!.paper.voice);
    expect(JSON.stringify(back.issue(2))).not.toBe(JSON.stringify(fr.issue(2)));
    new Shelf(box, 'en').write(back.saved(), 2, ++time);
    expect(JSON.stringify(open(box, EVERY.fr, id).issue(2))).toBe(JSON.stringify(fr.issue(2)));
    expect(() => new Game(fr.saved(), () => ++time, EVERY.en)).toThrow(/another language/);
  });
  it('offers a road that was taken in another language', () => {
    const box = new Box(), en = begin(73008, EVERY.en);
    en.play([null]); go(en); en.play([{ object: 'duck', place: 0 }]); go(en);
    new Shelf(box, 'en').write(en.saved(), 2, ++time);
    const fr = go(open(box, EVERY.fr, en.book.id));
    expect(fr.others(1)).toEqual([[null]]);
    fr.play([null]); go(fr);
    expect(fr.issue(2)).not.toBeNull();
  });
  it('stays one village when two tabs read it in two languages at once', () => {
    const box = new Box(), en = begin(73009, EVERY.en), one = new Shelf(box, 'en'), id = en.book.id;
    one.write(en.saved(), 1, ++time);
    const fr = go(open(box, EVERY.fr, id)), two = new Shelf(box, 'fr'), put = (g: Game, s: Shelf, n: number): string => { const x = g.saved(), how = s.write(x, n, ++time); g.book.rev = x.rev; return how; };
    en.play([null]); go(en);
    expect(put(en, one, 2)).toBe('saved');
    // The French tab has not come as far, and brings only its papers.
    expect(put(fr, two, 1)).toBe('saved');
    expect(one.moved(id, en.book.rev)).toBe(true);
    const list = new Shelf(box, 'ja').list();
    expect(list.map((e) => [e.id, e.choices, e.shown, [...e.langs!].sort()])).toEqual([[id, '-', 2, ['en', 'fr']]]);
    expect(open(box, EVERY.fr, id).printed).toBe(1);
    expect(open(box, EVERY.en, id).printed).toBe(2);
  });
  it('is put together if it was one village for each language before, and nothing is lost', () => {
    const box = new Box(), en = begin(73010, EVERY.en), fr = begin(73010, EVERY.fr), ja = begin(73010, EVERY.ja), other = begin(73011, EVERY.ja);
    old(box, other, 'o', '', 5); old(box, fr, 'f', 'duck.4,-', 30); old(box, ja, 'j', 'key.1', 20); old(box, en, 'e', 'duck.4', 10);
    const s = new Shelf(box, 'en'), rows = (x: Shelf): unknown => x.list().map((e) => [e.id, e.choices, e.played]);
    // The Japanese one went another way, so it is another life.
    expect(rows(s)).toEqual([['f', 'duck.4,-', 30], ['j', 'key.1', 20], ['o', '', 5]]);
    expect([s.last, s.mended, box.getItem('village:game:e')]).toEqual(['f', false, null]);
    const words = (g: Game): string => JSON.stringify(g.saved().pages['']!.issue);
    expect(words(open(box, EVERY.en, 'f'))).toBe(words(en));
    expect(words(open(box, EVERY.fr, 'f'))).toBe(words(fr));
    expect(rows(new Shelf(box, 'ja'))).toEqual(rows(s));
  });
  it('is put together in a full browser as well, or else both stay as they were', () => {
    const en = begin(73010, EVERY.en), fr = begin(73010, EVERY.fr);
    for (const [spare, left] of [[2000, 1], [-20_000, 2]] as const) {
      const box = new Box();
      old(box, en, 'e', '', 10); old(box, fr, 'f', '', 30);
      const all = [...box.map].reduce((n, [k, v]) => n + k.length + v.length, 0), set = box.setItem.bind(box);
      box.setItem = (k, v) => { if ([...box.map].reduce((n, [a, b]) => n + (a === k ? 0 : a.length + b.length), 0) + k.length + v.length > all + spare && k.startsWith('village:game:') && !(box.map.size < 3 && left === 2 && v.includes('"format":2'))) throw new Error('QuotaExceededError'); set(k, v); };
      const s = new Shelf(box, 'en');
      expect(s.list()).toHaveLength(left);
      for (const e of s.list()) expect(s.read(e.id).kind).toBe('saved');
    }
  });
  it('of an older edition is only read in the languages it has papers in', () => {
    const box = new Box(), en = begin(73012, EVERY.en), s = { ...en.saved(), engine: '0.0.1' };
    new Shelf(box, 'en').write(s, 1, ++time);
    expect(new Shelf(box, 'en').last).toBe(s.id);
    const fr = new Shelf(box, 'fr');
    expect([fr.last, fr.list().length, fr.readable(fr.list()[0]!), fr.find(73012, '0.0.1', '')]).toEqual([null, 1, false, null]);
  });
  it('is found again by what was left in it, further on or not', () => {
    const box = new Box(), page = new Shelf(box, 'en'), engine = begin(73006, EVERY.en).book.engine, all = readChoices('duck.4,-,ball.8', 9);
    for (const [id, n] of [['none', 0], ['two', 2]] as const) page.write({ ...begin(73006, EVERY.en).saved(), id, choices: all.slice(0, n) }, 1, ++time);
    page.write({ ...begin(73006, EVERY.en).saved(), id: 'other', choices: readChoices('duck.4,-,clock.1', 9) }, 1, ++time);
    // Another life of the island is never taken for it.
    expect(page.find(73006, engine, 'duck.4,-,ball.8')).toBeNull();
    expect(page.behind(73006, engine, all)!.id).toBe('two');
    expect(page.behind(73006, engine, all.slice(0, 1))!.id).toBe('none');
    expect(page.behind(73006, '0.0.1', all)).toBeNull();
    expect(page.behind(73007, engine, all)).toBeNull();
  });
  it('is the one that was opened last, when another page looks for it', () => {
    // Two lives of one island that began alike, and a third village.
    const box = new Box(), page = new Shelf(box, 'en'), en = begin(73004, EVERY.en), one = begin(73005, EVERY.fr).saved(), two = { ...begin(73005, EVERY.fr).saved(), id: 'two' };
    new Shelf(box, 'fr').write(one, 1, ++time); new Shelf(box, 'fr').write(two, 1, ++time); page.write(en.saved(), 1, ++time);
    for (const id of [one.id, two.id, one.id]) {
      page.turnTo(id, 1, ++time);
      expect(new Shelf(box, 'fr').find(73005, one.engine, '')!.id).toBe(id);
      expect(page.last).toBe(id);
    }
  });
  it('takes its visits along when it is thrown out from the page of another language', () => {
    const box = new Box(), page = new Visits(box, EVERY.en), key = (l: 'en' | 'fr'): string => visitKey(5, '0.11.0', '', 1, l);
    box.setItem(key('en'), '{}'); box.setItem(key('fr'), '{}');
    page.forget(5, '0.11.0', 'fr');
    expect([box.getItem(key('en')), box.getItem(key('fr'))]).toEqual(['{}', null]);
  });
  it('from before there were languages is English, and stays word for word what it was', () => {
    const saved = begin(73002, EVERY.en).saved(), body = JSON.parse(pack(saved).split('\n').slice(1).join('\n')) as Record<string, unknown>;
    delete body['lang']; body['format'] = 1;
    const old = JSON.stringify(body), f = unpack(`${checksum(old)}\n${old}`);
    expect(f.kind).toBe('saved');
    if (f.kind === 'saved') { expect(f.saved.lang).toBe('en'); expect(f.saved.pages).toEqual(JSON.parse(JSON.stringify(saved.pages))); expect(new Game(f.saved, () => ++time, EVERY.en).issue(1)).toEqual(JSON.parse(JSON.stringify(saved.pages['']!.issue))); }
  });
  it('in a language this edition does not have is left alone', () => {
    const body = pack(begin(73003, EVERY.en).saved()).split('\n').slice(1).join('\n').replace('"lang":"en"', '"lang":"xx"');
    expect(unpack(`${checksum(body)}\n${body}`).kind).toBe('later');
  });
  it('has visits of its own in each language, and the old ones are where they were', () => {
    expect(visitKey(5, '0.11.0', 'duck.4', 2, 'en')).toBe('interview:visit:5:0.11.0:2:duck.4');
    expect(new Set(LANGUAGES.map((x) => visitKey(5, '0.11.0', 'duck.4', 2, x.code))).size).toBe(LANGUAGES.length);
  });
});

describe('what a model answers', () => {
  const same = (first: string, name: string, text: string): void => expect(tidyAnswer(text, first, name).text).toBe(text);
  it('comes through whole in every language', () => {
    same('Zern', 'Zern Reirnun', 'Vous voulez savoir\u202f? Moi aussi. C’était à la source\u00a0: «\u00a0ici, ça ira\u00a0».');
    same('Zern', 'Zern Reirnun', 'Zern (c’est moi) n’a rien vu. L’année était mauvaise\u202f!');
    same('ゼーン', 'ゼーン・レイーニュン', '「ここでいい」と言ったそうです。わたしは見ていません。海は、どうでしたか。');
    same('ゼーン', 'ゼーン・レイーニュン', 'ゼーンという名は祖父のものです。（たぶん、ですが。）');
    same('澤爾恩', '澤爾恩‧雷伊爾努恩', '她說：「就這裡吧。」我沒有看見。你呢？');
    same('澤爾恩', '澤爾恩‧雷伊爾努恩', '澤爾恩是我，《鯨魚見證》不是我印的。');
  });
  it('loses the name in front, the marks around it and the gestures', () => {
    expect(tidyAnswer('**Zern Reirnun\u00a0:** «\u00a0Bonjour.\u00a0»', 'Zern', 'Zern Reirnun').text).toBe('Bonjour.');
    expect(tidyAnswer('ゼーン・レイーニュン：「海を見てきたんですか。」', 'ゼーン', 'ゼーン・レイーニュン').text).toBe('海を見てきたんですか。');
    expect(tidyAnswer('*海のほうを見る* 風はいいですよ。', 'ゼーン', 'ゼーン・レイーニュン').text).toBe('風はいいですよ。');
    expect(tidyAnswer('澤爾恩‧雷伊爾努恩：「船呢？」', '澤爾恩', '澤爾恩‧雷伊爾努恩').text).toBe('船呢？');
    expect(tidyAnswer('（看著海）風向不錯。', '澤爾恩', '澤爾恩‧雷伊爾努恩').text).toBe('風向不錯。');
  });
  it('is cut after a sentence where words have no spaces between them', () => {
    const long = '海は静かでした。'.repeat(200), { text, full } = tidyAnswer(long, 'ゼーン');
    expect([full, text.endsWith('。'), long.startsWith(text)]).toEqual([true, true, true]);
    expect(tidyQuestion('  あの　絵図は\n何ですか？ ')).toBe('あの 絵図は 何ですか？');
  });
});
describe('gaps', () => { it('are never something that a language would write itself', () => { for (const L of [EVERY.en]) for (const x of Object.values(L.news.bank).flat()) expect(x).not.toMatch(GAP); }); });
describe('a name that is a word', () => {
  it('is written another way in English and French, and is still nobody else\'s', () => {
    checkNames(EVERY.en.names, /^[A-Z][a-z]+$/); checkBynames(EVERY.en.names);
    expect(['One', 'Her', 'None', 'Zern', 'Hope'].map(EVERY.en.names.given)).toEqual(['Onet', 'Herot', 'Nonet', 'Zern', 'Hope']);
    expect(['Une', 'Son', 'Zern'].map(EVERY.fr.names.given)).toEqual(['Unet', 'Sonot', 'Zern']);
  });
  it('is written so wherever English names somebody', () => {
    // Drecede told it about somebody the engine calls One.
    const { press } = playGame(138127, EVERY.en), w = press.world, one = w.people.find((p) => p.name === 'One')!;
    const all = JSON.stringify([press.issues, finaleOf(press, EVERY.en)]);
    expect(one).toBeDefined();
    expect(all).toMatch(/\bOnet\b/);
    expect(all).not.toMatch(new RegExp(`\\bOne ${w.families[one.family]!.name}\\b|\\babout One\\b|\\bfrom One\\b`));
  }, 20_000);
});
