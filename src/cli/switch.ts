/**
 * Changes the language in the finished pages (`npm run build` first), in Chromium at the size of a phone and of a desk: does the
 * village come along, is the choice kept, is nothing saved twice, and does a language that is finished one day appear by itself?
 * And "How to play": who is shown it, and does the reader come back to where they were?
 * Uses Playwright if it is installed. `--pictures dir` also saves what it sees.
 */
import { mkdirSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { LANGUAGES } from '../lang/all.ts';

/* The types of Playwright are not installed here. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = any;
const at = process.argv.indexOf('--pictures'), pictures = at > 0 ? process.argv[at + 1]! : null;
if (pictures) mkdirSync(pictures, { recursive: true });
const file = (path: string): string => readFileSync(join(import.meta.dirname, '../../dist', path, 'index.html'), 'utf8'), pages = new Map(LANGUAGES.map((x) => [`/${x.path}`, file(x.path)]));
/** `/later/` is the same site on the day when every language is finished. */
const later = (html: string): string => html.replaceAll('finished:!1', 'finished:!0');
const server = createServer((req, res) => {
  const path = req.url!.split('?')[0]!, soon = path.startsWith('/later/'), html = pages.get(soon ? path.slice(6) : path);
  res.writeHead(html ? 200 : 404, { 'content-type': 'text/html' }).end(html && (soon ? later(html) : html));
});
await new Promise<void>((r) => { server.listen(0, '127.0.0.1', r); });
const HOME = `http://127.0.0.1:${(server.address() as { port: number }).port}/`, GAME = '?seed=33006&left=duck.4,-,compass.8&century=4';

/** Somebody new gets the introduction first. Then the paper, or the paper at once. */
const paper = async (p: Any): Promise<void> => {
  await p.waitForSelector('#intro-close, #paper[aria-busy="false"]', { timeout: 60_000 });
  if (await p.locator('#intro').isVisible()) await p.click('#intro-close');
  await p.waitForSelector('#paper[aria-busy="false"]', { timeout: 60_000 });
};
/** A new village can be any. Here it is one that is known, or a check would fail on one day and not on the next. `strangers` and `twins` have it as it is. */
const settled = async (context: Any): Promise<Any> => {
  await context.addInitScript(() => {
    const real = crypto.getRandomValues.bind(crypto);
    crypto.getRandomValues = (<T extends ArrayBufferView | null>(box: T): T => { if (box instanceof Uint32Array && box.length === 1) { box[0] = 33006; return box; } return real(box as Uint8Array<ArrayBuffer>) as unknown as T; }) as typeof crypto.getRandomValues;
  });
  return context;
};
let good = 0;
const bad: string[] = [];
const is = (what: string, seen: unknown, want: unknown): void => { if (JSON.stringify(seen) === JSON.stringify(want)) good++; else bad.push(`${what}: ${JSON.stringify(seen)} instead of ${JSON.stringify(want)}`); };
const { chromium } = createRequire(import.meta.url)('playwright') as Any;
const browser: Any = await chromium.launch();

const visit = async (name: string, viewport: { width: number; height: number }): Promise<void> => {
  const context = await settled(await browser.newContext({ viewport, bypassCSP: name === 'later' })), p: Any = await context.newPage(), noise: string[] = [];
  p.on('pageerror', (e: Error) => noise.push(e.message));
  const printed = async (): Promise<void> => { await p.waitForSelector('#paper[aria-busy="false"]', { timeout: 60_000 }); };
  const go = async (to: string): Promise<void> => { await p.goto(HOME + to); await paper(p); };
  const pick = async (word: string): Promise<void> => { await p.click('#languages summary'); await p.click(`#languages a:text-is("${word}")`); };
  const change = async (word: string, path: string): Promise<void> => { await pick(word); await p.waitForURL((u: URL) => u.pathname === `/${path}`); await printed(); };
  const here = async (): Promise<string> => { const u = new URL(p.url()); return u.pathname + u.search.replace(/&engine=[\d.]+/, ''); };
  const shelf = async (): Promise<string[]> => (await p.evaluate(() => JSON.parse(localStorage.getItem('village:shelf') ?? '{"entries":[]}').entries)).map((e: Any) => `${e.seed} ${e.choices}`).sort();
  const picture = async (what: string): Promise<void> => { if (pictures) await p.screenshot({ path: join(pictures, `${name}-${what}.png`) }); };
  const wide = async (): Promise<number> => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);

  if (name === 'later') {
    await go('later/');
    is('every finished language is offered', await p.locator('#languages a').allTextContents(), LANGUAGES.map((x) => x.name));
    await p.click('#languages summary'); await picture('list');
    await context.close();
    return;
  }
  await go('');
  is(`${name}: the page begins in English`, await here(), '/?seed=33006&century=1');
  is(`${name}: finished languages, and no others`, await p.locator('#languages a').allTextContents(), LANGUAGES.filter((x) => x.finished).map((x) => x.name));
  // A village of one's own, two centuries on.
  for (let i = 0; i < 2; i++) { await p.click('#next'); await p.click('.leave button[type="submit"], .leave .buttons button >> nth=-1'); await printed(); }
  const mine = await here(), left = new URL(p.url()).searchParams.get('left');
  await p.click('#languages summary'); await picture('open');
  // A device without a 明體 would show the Chinese name in 黑體.
  is(`${name}: the Chinese name has its face with it`, await p.evaluate(async () => {
    const a = [...document.querySelectorAll('#languages li a')].find((x) => x.textContent === '繁體中文')!, face = getComputedStyle(a).fontFamily.split(',')[0]!;
    await document.fonts.ready;
    return [face.replaceAll('"', ''), (await document.fonts.load(`16px ${face}`, a.textContent!)).length > 0];
  }), ['Noto Serif TC', true]);
  is(`${name}: the list fits`, await wide(), 0);
  is(`${name}: the list is on the page`, await p.evaluate(() => { const r = document.querySelector('#languages ul')!.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }), true);
  await p.keyboard.press('Escape');
  is(`${name}: Escape shuts it`, await p.evaluate(() => [document.querySelector('details')!.open, document.activeElement!.tagName]), [false, 'SUMMARY']);
  await p.click('#languages summary'); await p.mouse.click(5, 300);
  is(`${name}: so does a click beside it`, await p.evaluate(() => document.querySelector('details')!.open), false);

  await change('繁體中文', 'zh-hant/');
  is(`${name}: the village comes along`, await here(), `/zh-hant/${mine.slice(1)}&lang=zh-hant`);
  is(`${name}: it is still the only one on the shelf, and says nothing of a link`, [await shelf(), await p.locator('#shelf li').count(), await p.locator('#notes aside').count()], [[`33006 ${left}`], 1, 0]);
  await picture('chinese');
  await p.reload(); await printed();
  is(`${name}: and is still there after a reload`, [await p.locator('#notes aside').count(), (await shelf()).length], [0, 1]);
  await p.click('#next'); await p.click('.leave button[type="submit"], .leave .buttons button >> nth=-1'); await printed();
  const on = new URL(p.url()).searchParams.get('left');
  await change('English', '');
  is(`${name}: back again it goes on with the same one`, [await here(), await shelf(), await p.locator('#notes aside').count()], [`/?seed=33006&left=${on}&century=4`, [`33006 ${on}`], 0]);
  await change('繁體中文', 'zh-hant/');
  is(`${name}: and there is still only one`, await shelf(), [`33006 ${on}`]);
  // An English page as it was left, from before the village went on in Chinese.
  await p.goBack(); await p.waitForURL((u: URL) => u.pathname === '/'); await printed();
  is(`${name}: the Back button finds the village as far as it has come`, [await shelf(), await p.locator('#notes aside').count(), await p.locator('#shelf li').innerText().then((x: string) => /Year (\d+)/.exec(x)?.[1])], [[`33006 ${on}`], 0, '400']);
  await go('zh-hant/');

  await go('');
  is(`${name}: the address of the game remembers the choice`, (await here()).startsWith('/zh-hant/'), true);
  await go(GAME);
  is(`${name}: a link opens in its own language`, [(await here()).startsWith('/?'), await p.locator('#note-visit').count()], [true, 1]);
  await change('繁體中文', 'zh-hant/');
  is(`${name}: a link that was not kept is not saved elsewhere either`, [await p.locator('#note-visit').count(), (await shelf()).length], [1, 1]);
  // The village from the shelf, on the Chinese page, although it began in English.
  await p.locator('#shelf li button').first().click();
  await p.waitForFunction(() => !location.search.includes('duck')); await printed();
  is(`${name}: a village opened from the shelf is read in the language of the page`, (await here()).startsWith(`/zh-hant/?seed=33006&left=${on}`), true);
  // Without leaving the page, the current language can be made the one for next time.
  await pick('English');
  await go('');
  is(`${name}: the current language can be chosen as well`, (await here()).startsWith('/?'), true);
  await p.goto(`${HOME}?seed=33006&century=end&left=${on}`); await printed();
  await p.click('#languages summary'); await picture('last');
  is(`${name}: no errors`, noise, []);
  await context.close();
};
/** The bar at the bottom stays in sight, so it has to fit: one line of buttons, no wider than the screen, in every finished language. */
const bars = async (): Promise<void> => {
  await Promise.all(LANGUAGES.filter((x) => x.finished).map(async (x) => {
    const context = await browser.newContext({ viewport: { width: 320, height: 640 } }), p: Any = await context.newPage();
    for (const century of ['2', '10', 'end']) {
      await p.goto(`${HOME}${x.path}?seed=33006&left=duck.4,-,-,-,-,-,-,-,-&century=${century}${x.code === 'en' ? '' : `&lang=${x.code}`}`);
      await p.waitForSelector('#paper[aria-busy="false"]', { timeout: 60_000 });
      for (const width of [320, 340, 360, 390]) {
        await p.setViewportSize({ width, height: 640 });
        const [over, high] = await p.evaluate(() => [document.documentElement.scrollWidth - innerWidth, document.querySelector('.turn')!.getBoundingClientRect().height]);
        is(`${x.code}, century ${century}, ${width} wide: the page fits`, over, 0);
        // As much as the page keeps free below what the Tab key comes to (`scroll-padding-bottom`).
        if (high > 80) bad.push(`${x.code}, century ${century}, ${width} wide: the bar is ${Math.round(high)} high`); else good++;
      }
    }
    await context.close();
  }));
};
/** What may not become a village, and two villages that only their language tells apart. */
const corners = async (): Promise<void> => {
  const context = await settled(await browser.newContext()), p: Any = await context.newPage();
  const go = async (to: string): Promise<void> => { await p.goto(HOME + to); await p.waitForSelector('#paper[aria-busy="false"]', { timeout: 60_000 }); };
  const choices = async (): Promise<string[]> => (await p.evaluate(() => JSON.parse(localStorage.getItem('village:shelf') ?? '{"entries":[]}').entries)).map((e: Any) => e.choices);
  await go('?seed=abc&left=duck.4,key.3');
  is('a broken link leaves nothing in the village it opens', [await choices(), await p.locator('#note-address').count()], [[''], 1]);
  await go('?seed=33006&century=1');
  await p.click('#next'); await p.click('.leave .buttons button >> nth=-1');
  await p.waitForSelector('#paper[aria-busy="false"]');
  await p.click('#languages summary'); await p.click('#languages a:text-is("Français")');
  await p.waitForURL((u: URL) => u.pathname === '/fr/'); await p.waitForSelector('#paper[aria-busy="false"]');
  await go('?seed=33006&left=duck.4&century=2');
  await p.click('#note-visit button');
  is('the button that was pressed is gone, and the focus is on the shelf', await p.evaluate(() => document.activeElement!.id), 'shelf-title');
  const said: string[] = await p.locator('#shelf li button').evaluateAll((b: Element[]) => b.map((x) => x.getAttribute('aria-label')));
  is('no two buttons on the shelf are called the same', [said.length, new Set(said).size], [4, 4]);
  await context.close();
};
const seedOf = (p: Any): string => new URL(p.url()).searchParams.get('seed') ?? 'none';
/** Everybody gets a village of their own, and keeps it. */
const strangers = async (): Promise<void> => {
  const seeds: string[] = [];
  for (let i = 0; i < 3; i++) {
    const context = await browser.newContext(), p: Any = await context.newPage(), ready = (): Promise<void> => p.waitForSelector('#paper[aria-busy="false"]', { timeout: 60_000 });
    if (i === 2) await p.addInitScript(() => { for (const k of ['localStorage', 'sessionStorage']) Object.defineProperty(window, k, { get() { throw new DOMException('no', 'SecurityError'); } }); });
    const map = async (): Promise<string> => { await p.waitForSelector('#intro-close'); return p.innerHTML('#intro svg'); };
    await p.goto(HOME); const was = await map();
    await p.reload(); is(`stranger ${i}: a reload of the introduction keeps the village`, await map() === was, true);
    if (i === 1) {
      await p.click('#languages summary'); await p.click('#languages a:text-is("Français")'); await p.waitForURL((u: URL) => u.pathname === '/fr/'); await map();
      await p.click('#languages summary'); await p.click('#languages a:text-is("English")'); await p.waitForURL((u: URL) => u.pathname === '/');
      is('so does a change of the language, there and back', await map() === was, true);
    }
    await p.click('#intro-close'); await ready();
    const mine = seedOf(p); seeds.push(mine);
    await p.reload(); await ready();
    is(`stranger ${i}: and so does a reload of the paper`, seedOf(p), mine);
    if (i === 2) { await context.close(); continue; }
    const tab: Any = await context.newPage(); await tab.goto(HOME); await paper(tab);
    is(`stranger ${i}: a second tab, later, has the same village`, seedOf(tab), mine);
    await p.locator('#shelf button').last().click(); await p.waitForFunction((x: string) => new URLSearchParams(location.search).get('seed') !== x, mine); await ready(); seeds.push(seedOf(p));
    await context.close();
  }
  is(`all these villages are different: ${seeds.join(' ')}`, new Set(seeds).size, seeds.length);
};
/** A browser with nothing in it yet, and two tabs at the same moment. Neither can know of the other. */
const twins = async (): Promise<void> => {
  for (const [path, second] of [['', ''], ['', ''], ['fr/', 'fr/'], ['', 'fr/'], ['ja/', '']] as const) {
    const context = await browser.newContext(), tabs: Any[] = await Promise.all([context.newPage(), context.newPage()]);
    await Promise.all(tabs.map(async (p, i) => { await p.goto(HOME + (i === 0 ? path : second)); await paper(p); }));
    const kept = await tabs[0].evaluate(() => [JSON.parse(localStorage.getItem('village:shelf')!).entries.length, Object.keys(localStorage).filter((k) => k.startsWith('village:game:')).length]);
    is(`two tabs opened at once on /${path} and /${second} found one village`, [...kept, new Set(tabs.map(seedOf)).size], [1, 1, 1]);
    await context.close();
  }
};
/** "How to play", before the first paper and in the middle of a game. */
const primer = async (name: string, viewport: { width: number; height: number }): Promise<void> => {
  const context = await settled(await browser.newContext({ viewport })), p: Any = await context.newPage(), noise: string[] = [];
  p.on('pageerror', (e: Error) => noise.push(e.message));
  /** What is on the page, the address without the engine, and where the focus is. */
  const seen = async (): Promise<unknown[]> => p.evaluate(() => {
    const there = (id: string): boolean => document.getElementById(id)!.getClientRects().length > 0;
    return [['intro', 'paper', 'turn', 'shelf', 'how'].filter(there).join(' '), (location.pathname + location.search).replace(/&engine=[\d.]+/, ''), document.activeElement!.id];
  });
  const until = async (id: string): Promise<void> => { await p.waitForSelector(`#${id}`, { timeout: 60_000 }); }, ready = (): Promise<void> => p.waitForSelector('#paper[aria-busy="false"]', { timeout: 60_000 });
  const pick = async (word: string): Promise<void> => { await p.click('#languages summary'); await p.click(`#languages a:text-is("${word}")`); };
  const is2 = async (what: string, want: unknown[]): Promise<void> => is(`${name}, how to play: ${what}`, (await seen()).slice(0, want.length), want);
  const AROUND = 'paper turn shelf how';

  await p.goto(HOME); await until('intro-close');
  await is2('somebody new sees it, at the address of the game', ['intro', '/']);
  is(`${name}, how to play: it has the name of the game`, [await p.title(), await p.innerText('#intro-name')], ['The 1,000-Year Village', 'The 1,000-Year Village']);
  is(`${name}, how to play: the way on is in sight`, await p.evaluate(() => document.getElementById('intro-close')!.getBoundingClientRect().bottom <= innerHeight), true);
  for (const x of LANGUAGES.filter((l) => l.finished)) {
    if (x.code !== 'en') { await pick(x.name); await p.waitForURL((u: URL) => u.pathname === `/${x.path}`); await until('intro-close'); }
    await is2(`${x.code} begins with it as well`, ['intro', `/${x.path}`]);
    is(`${name}, how to play in ${x.code}: it fits`, await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0);
    if (pictures) await p.screenshot({ path: join(pictures, `${name}-how-${x.code}.png`), fullPage: true });
  }
  await pick('English'); await p.waitForURL((u: URL) => u.pathname === '/'); await until('intro-close');
  await p.keyboard.press('ArrowRight');
  await is2('the arrows turn nothing behind it', ['intro', '/']);
  await p.reload(); await until('intro-close');
  await is2('it is still there after a reload', ['intro', '/']);
  await p.click('#intro-close'); await ready();
  await is2('then comes the first paper', [AROUND, '/?seed=33006&century=1', 'name']);
  await p.goBack(); await until('intro-close');
  await is2('Back leads to it', ['intro', '/', 'intro-name']);
  await p.goForward(); await ready();
  await is2('and Forward out of it', [AROUND, '/?seed=33006&century=1']);

  await p.click('#next'); await p.click('.leave .buttons button >> nth=-1'); await ready();
  await p.click('.option >> nth=1'); await p.evaluate(() => scrollTo(0, 700));
  // Something the reader has not finished with has to be there afterward.
  const place = async (): Promise<unknown> => p.evaluate(() => [Math.round(scrollY), document.querySelectorAll('.leave input[name=object]:checked').length]);
  const was = await place(), at = '/?seed=33006&left=-&century=2', length = await p.evaluate(() => history.length);
  await p.evaluate(() => document.getElementById('how')!.click()); await until('intro-close');
  await is2('it can be asked for', ['intro', at, 'intro-name']);
  await p.reload(); await until('intro-close');
  await is2('and is there after a reload', ['intro', at]);
  await p.click('#intro-close'); await ready();
  await is2('and leads back to the same paper', [AROUND, at]);
  await p.click('.option >> nth=1'); await p.evaluate(() => scrollTo(0, 700));
  for (const how of ['button', 'Back']) {
    await p.evaluate(() => document.getElementById('how')!.click()); await until('intro-close');
    if (how === 'Back') await p.goBack(); else await p.click('#intro-close');
    await ready(); await p.waitForTimeout(100);
    await is2(`the ${how} leads out of it`, [AROUND, at, 'how']);
    is(`${name}, how to play: the ${how} leaves the reader where they were`, await place(), was);
  }
  is(`${name}, how to play: it leaves nothing behind the Back button`, await p.evaluate(() => history.length) <= length + 1, true);
  await p.evaluate(() => document.getElementById('how')!.click()); await until('intro-close');
  await pick('Français'); await p.waitForURL((u: URL) => u.pathname === '/fr/'); await until('intro-close');
  await is2('it stays open when the language changes', ['intro', '/fr/?seed=33006&left=-&century=2&lang=fr']);
  await p.click('#intro-close'); await ready();
  await is2('with the same village behind it', [AROUND, '/fr/?seed=33006&left=-&century=2&lang=fr']);
  await pick('English'); await p.waitForURL((u: URL) => u.pathname === '/'); await ready();
  await p.goto(HOME); await ready();
  await is2('nobody sees it twice', [AROUND, at]);
  is(`${name}, how to play: no errors`, noise, []);
  await context.close();

  // By a link, before anything else.
  const guest = await browser.newContext({ viewport }), q: Any = await guest.newPage();
  await q.goto(HOME + GAME); await q.waitForSelector('#paper[aria-busy="false"]', { timeout: 60_000 });
  is(`${name}, how to play: a link leads to its paper`, [await q.locator('#intro').isVisible(), await q.locator('#how').isVisible()], [false, true]);
  await guest.close();
  // Somebody who played before there was an introduction.
  const old = await browser.newContext({ viewport }), r: Any = await old.newPage();
  await r.goto(`${HOME}?seed=33006&century=1`); await r.waitForSelector('#paper[aria-busy="false"]', { timeout: 60_000 });
  await r.click('#next'); await r.click('.leave .buttons button >> nth=-1'); await r.waitForSelector('#paper[aria-busy="false"]', { timeout: 60_000 });
  await r.goto(HOME); await r.waitForSelector('#intro-close, #paper[aria-busy="false"]', { timeout: 60_000 });
  is(`${name}, how to play: whoever has a village goes on with it`, await r.locator('#intro').isVisible(), false);
  await old.close();
  // A browser that keeps nothing.
  const strict = await browser.newContext({ viewport }), s: Any = await strict.newPage();
  await s.addInitScript(() => { for (const k of ['localStorage', 'sessionStorage']) Object.defineProperty(window, k, { get() { throw new DOMException('no', 'SecurityError'); } }); });
  await s.goto(HOME); await s.waitForSelector('#intro-close');
  is(`${name}, how to play: it promises no saving where there is none`, [/progress is saved/.test(await s.innerText('#intro')), await s.locator('#notes').isVisible()], [false, false]);
  await s.click('#languages summary'); await s.click('#languages a:text-is("日本語")'); await s.waitForURL((u: URL) => u.pathname === '/ja/'); await s.waitForSelector('#intro-close');
  await s.click('#intro-close'); await s.waitForSelector('#paper[aria-busy="false"]', { timeout: 60_000 });
  is(`${name}, how to play: and the note about it comes with the paper`, await s.locator('#note-blocked').isVisible(), true);
  await strict.close();
};
await Promise.all([primer('phone', { width: 390, height: 844 }), primer('small', { width: 320, height: 640 }), primer('desk', { width: 1280, height: 800 }), bars(), corners(), strangers(), twins(), visit('phone', { width: 390, height: 844 }), visit('desk', { width: 1360, height: 900 }), visit('small', { width: 320, height: 640 }), visit('later', { width: 800, height: 900 })]).catch((e: Error) => bad.push(e.message));
await browser.close();
server.close();
console.log(`${good} as they should be, ${bad.length} not`);
for (const x of bad) console.log(`  ${x}`);
if (bad.length > 0) process.exitCode = 1;
