/**
 * Changes the language in the finished pages (`npm run build` first), in Chromium at the size of a phone and of a desk: does the
 * village come along, is the choice kept, is nothing saved twice, and does a language that is finished one day appear by itself?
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

let good = 0;
const bad: string[] = [];
const is = (what: string, seen: unknown, want: unknown): void => { if (JSON.stringify(seen) === JSON.stringify(want)) good++; else bad.push(`${what}: ${JSON.stringify(seen)} instead of ${JSON.stringify(want)}`); };
const { chromium } = createRequire(import.meta.url)('playwright') as Any;
const browser: Any = await chromium.launch();

const visit = async (name: string, viewport: { width: number; height: number }): Promise<void> => {
  const context = await browser.newContext({ viewport, bypassCSP: name === 'later' }), p: Any = await context.newPage(), noise: string[] = [];
  p.on('pageerror', (e: Error) => noise.push(e.message));
  const printed = async (): Promise<void> => { await p.waitForSelector('#paper[aria-busy="false"]', { timeout: 60_000 }); };
  const go = async (to: string): Promise<void> => { await p.goto(HOME + to); await printed(); };
  const pick = async (word: string): Promise<void> => { await p.click('#languages summary'); await p.click(`#languages a:text-is("${word}")`); };
  const change = async (word: string, path: string): Promise<void> => { await pick(word); await p.waitForURL((u: URL) => u.pathname === `/${path}`); await printed(); };
  const here = async (): Promise<string> => { const u = new URL(p.url()); return u.pathname + u.search.replace(/&engine=[\d.]+/, ''); };
  const shelf = async (): Promise<string[]> => (await p.evaluate(() => JSON.parse(localStorage.getItem('village:shelf') ?? '{"entries":[]}').entries)).map((e: Any) => `${e.lang} ${e.seed} ${e.choices}`).sort();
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
  is(`${name}: the list fits`, await wide(), 0);
  is(`${name}: the list is on the page`, await p.evaluate(() => { const r = document.querySelector('#languages ul')!.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }), true);
  await p.keyboard.press('Escape');
  is(`${name}: Escape shuts it`, await p.evaluate(() => [document.querySelector('details')!.open, document.activeElement!.tagName]), [false, 'SUMMARY']);
  await p.click('#languages summary'); await p.mouse.click(5, 300);
  is(`${name}: so does a click beside it`, await p.evaluate(() => document.querySelector('details')!.open), false);

  await change('繁體中文', 'zh-hant/');
  is(`${name}: the village comes along`, await here(), `/zh-hant/${mine.slice(1)}&lang=zh-hant`);
  is(`${name}: it is saved, and says nothing of a link`, [await shelf(), await p.locator('#notes aside').count()], [[`en 33006 ${left}`, `zh-hant 33006 ${left}`], 0]);
  await picture('chinese');
  await p.reload(); await printed();
  is(`${name}: and is still there after a reload`, [await p.locator('#notes aside').count(), (await shelf()).length], [0, 2]);
  await p.click('#next'); await p.click('.leave button[type="submit"], .leave .buttons button >> nth=-1'); await printed();
  const on = new URL(p.url()).searchParams.get('left');
  await change('English', '');
  is(`${name}: back again it goes on with the same one`, [await here(), await shelf(), await p.locator('#notes aside').count()], [`/?seed=33006&left=${on}&century=4`, [`en 33006 ${on}`, `zh-hant 33006 ${on}`], 0]);
  await change('繁體中文', 'zh-hant/');
  is(`${name}: and there is still one in each language`, await shelf(), [`en 33006 ${on}`, `zh-hant 33006 ${on}`]);

  await go('');
  is(`${name}: the address of the game remembers the choice`, (await here()).startsWith('/zh-hant/'), true);
  await go(GAME);
  is(`${name}: a link opens in its own language`, [(await here()).startsWith('/?'), await p.locator('#note-visit').count()], [true, 1]);
  await change('繁體中文', 'zh-hant/');
  is(`${name}: a link that was not kept is not saved elsewhere either`, [await p.locator('#note-visit').count(), (await shelf()).length], [1, 2]);
  // An English village from the shelf, for somebody who has chosen Chinese.
  await p.locator('#shelf li', { hasText: 'English' }).locator('button').first().click();
  await p.waitForURL((u: URL) => u.pathname === '/'); await printed();
  is(`${name}: a village opened from the shelf is read in its own language`, (await here()).startsWith('/?seed=33006'), true);
  await p.reload(); await printed();
  is(`${name}: also after a reload`, (await here()).startsWith('/?seed=33006'), true);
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
  const context = await browser.newContext(), p: Any = await context.newPage();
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
  is('no two buttons on the shelf are called the same', [said.length, new Set(said).size], [6, 6]);
  await context.close();
};
/** A browser with nothing in it yet, and two tabs at the same moment. Neither can know of the other. */
const twins = async (): Promise<void> => {
  for (const path of ['', '', '', 'fr/', 'fr/']) {
    const context = await browser.newContext(), tabs: Any[] = await Promise.all([context.newPage(), context.newPage()]);
    await Promise.all(tabs.map(async (p) => { await p.goto(HOME + path); await p.waitForSelector('#paper[aria-busy="false"]', { timeout: 60_000 }); }));
    const kept = await tabs[0].evaluate(() => [JSON.parse(localStorage.getItem('village:shelf')!).entries.length, Object.keys(localStorage).filter((k) => k.startsWith('village:game:')).length]);
    is(`two tabs opened at once on /${path} found one village`, kept, [1, 1]);
    await context.close();
  }
};
await Promise.all([bars(), corners(), twins(), visit('phone', { width: 390, height: 844 }), visit('desk', { width: 1360, height: 900 }), visit('small', { width: 320, height: 640 }), visit('later', { width: 800, height: 900 })]).catch((e: Error) => bad.push(e.message));
await browser.close();
server.close();
console.log(`${good} as they should be, ${bad.length} not`);
for (const x of bad) console.log(`  ${x}`);
if (bad.length > 0) process.exitCode = 1;
