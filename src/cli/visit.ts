/**
 * Goes through a visit in the finished page (`npm run build` first), in Chromium at the size of a phone and of a desk. Every
 * answer comes from a provider made up here: no real one is ever called, and a request to anywhere else fails the check.
 * Uses Playwright if it is installed. `--pictures dir` also saves what it sees, `--page file` checks another build.
 */
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync } from 'node:fs';
import { createServer, type IncomingHttpHeaders, type ServerResponse } from 'node:http';
import { createRequire } from 'node:module';
import { join } from 'node:path';

/* The types of Playwright are not installed here. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = any;
const option = (name: string): string | null => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] ?? null : null; };
const pictures = option('pictures');
if (pictures) mkdirSync(pictures, { recursive: true });
const html = readFileSync(option('page') ?? join(import.meta.dirname, '../../dist/index.html'), 'utf8');
const HOME = 'https://village.test/game/', GAME = '?seed=33006&left=duck.4,-,compass.8&century=4', KEY = 'sk-or-v1-0123456789abcdef0123456789abcdef';

// ---------- the provider ----------

interface Heard { url: string; method: string; headers: IncomingHttpHeaders; body: Any }
const heard: Heard[] = [];
const WORDS = 'My grandmother <b>swore</b> to it. <img src=x onerror="document.title=1"> <script>document.title=2</script> I was not there.';
const FAIL: Record<string, [number, Any]> = {
  key: [401, { error: { message: `Incorrect API key provided: ${KEY}`, code: 'invalid_api_key' } }], credit: [402, { error: { code: 402, message: 'Insufficient credits' } }],
  rate: [429, { error: { code: 429, message: 'Rate limit exceeded' } }], model: [404, { error: { message: 'model "model" not found' } }], busy: [503, { error: { message: 'overloaded' } }],
};
const cors = (origin: string | undefined): Record<string, string> => ({ 'access-control-allow-origin': origin ?? '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'POST', 'access-control-allow-private-network': 'true', vary: 'origin' });
const chunk = (content: string, finish: string | null = null): string => `data: ${JSON.stringify({ choices: [{ delta: { content }, finish_reason: finish }] })}\n\n`;
async function answer(h: Heard, res: ServerResponse): Promise<void> {
  const model = String(h.body.model), head = cors(h.headers.origin), fail = FAIL[model];
  const json = (n: number, x: unknown): void => { res.writeHead(n, { ...head, 'content-type': 'application/json' }); res.end(JSON.stringify(x)); };
  if (model === 'nocors') { res.writeHead(200, { 'content-type': 'application/json' }); res.end('{}'); return; }
  if (fail) { json(...fail); return; }
  if (model === 'whole') { json(200, { choices: [{ message: { content: WORDS }, finish_reason: 'stop' }] }); return; }
  res.writeHead(200, { ...head, 'content-type': 'text/event-stream' });
  res.write(': still here\n\n');
  if (model === 'endless') { res.write(chunk('It began when')); return; }
  if (model === 'silent') return;
  for (const w of WORDS.split(/(?<= )/)) { res.write(chunk(w)); await new Promise((r) => { setTimeout(r, 15); }); }
  res.end(`${chunk('', 'stop')}data: [DONE]\n\n`);
}
const server = createServer((req, res) => {
  if (req.method === 'GET') { res.writeHead(200, { 'content-type': 'text/html' }); res.end(html); return; }
  if (req.method === 'OPTIONS') { res.writeHead(204, cors(req.headers.origin)); res.end(); return; }
  let text = '';
  req.on('data', (b: Buffer) => { text += b.toString('utf8'); }).on('end', () => { const h = { url: req.url!, method: req.method!, headers: req.headers, body: JSON.parse(text) }; heard.push(h); void answer(h, res); });
});
await new Promise<void>((r) => { server.listen(0, '127.0.0.1', r); });
const port = (server.address() as { port: number }).port;

// ---------- the visitor ----------

let good = 0;
const bad: string[] = [];
const { chromium } = createRequire(import.meta.url)('playwright') as Any;
const browser: Any = await chromium.launch();

class Reader {
  static async come(name: string, size: { width: number; height: number }, at = HOME + GAME, more: Any = {}): Promise<Reader> {
    const context = await browser.newContext({ viewport: size, permissions: [], ...more });
    const r = new Reader(name, context);
    await r.house(context);
    r.page = await r.tab(at);
    return r;
  }
  page: Any;
  sent: { url: string; body: string | null; headers: Record<string, string> }[] = [];
  noise: string[] = [];
  stray: string[] = [];
  /** What openrouter.ai is to say, if it is called. */
  router: (url: string, body: Any) => { status: number; body: Any } = () => ({ status: 500, body: {} });
  readonly name: string; readonly context: Any;
  /** Everybody has an address of their own, so that nobody counts the questions of another. */
  get local(): string { return `http://127.0.0.1:${port}/${this.name}/v1`; }
  get heard(): Heard[] { return heard.filter((h) => h.url.startsWith(`/${this.name}/`)); }
  constructor(name: string, context: Any) { this.name = name; this.context = context; }
  private async house(context: Any): Promise<void> {
    await context.grantPermissions(['local-network-access'], { origin: new URL(HOME).origin }).catch(() => {});
    await context.route('**/*', async (route: Any) => {
      const q = route.request(), url = String(q.url());
      if (url.startsWith(HOME)) return route.fulfill({ contentType: 'text/html', body: html });
      if (url.startsWith('https://village.test/')) return route.fulfill({ status: 404, body: '' });
      if (url.startsWith(`http://127.0.0.1:${port}/`) || url.startsWith(`http://localhost:${port}/`) || /^(data|blob|file):/.test(url)) return route.continue();
      if (url.startsWith('https://openrouter.ai/')) {
        const head = cors(q.headers()['origin']);
        if (q.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: head });
        if (q.method() === 'GET') return route.fulfill({ contentType: 'text/html', body: '<title>OpenRouter, made up</title>' });
        const r = this.router(url, q.postDataJSON());
        return route.fulfill({ status: r.status, headers: head, contentType: 'application/json', body: JSON.stringify(r.body) });
      }
      this.stray.push(url);
      return route.abort();
    });
  }
  async tab(at: string): Promise<Any> {
    const page = await this.context.newPage();
    page.on('request', (q: Any) => { if (!/^(data|blob):/.test(q.url())) this.sent.push({ url: q.url(), body: q.postData(), headers: q.headers() }); });
    page.on('console', (m: Any) => { if (m.type() === 'error' || m.type() === 'warning') this.noise.push(m.text()); });
    page.on('pageerror', (e: Any) => this.noise.push(`PAGE ${String(e)}`));
    await page.goto(at);
    await page.waitForSelector('.visit', { timeout: 30_000 });
    return page;
  }
  ok(what: string, yes: unknown, more = ''): void { if (yes) good++; else { bad.push(`${this.name}: ${what}${more ? ` (${more})` : ''}`); } }
  has = async (sel: string): Promise<boolean> => (await this.page.locator(sel).count()) > 0;
  text = async (sel = '.visit'): Promise<string> => String(await this.page.locator(sel).first().innerText());
  async says(re: RegExp, sel = '.visit'): Promise<void> {
    try { await this.page.waitForFunction(([s, src]: [string, string]) => new RegExp(src).test((document.querySelector(s) as HTMLElement | null)?.innerText ?? ''), [sel, re.source], { timeout: 8000 }); good++; }
    catch { bad.push(`${this.name}: expected ${re} in ${sel}, and found: ${(await this.text().catch(() => 'nothing')).slice(0, 1500)}`); }
  }
  focus = async (): Promise<string> => String(await this.page.evaluate(() => document.activeElement?.id || document.activeElement?.tagName));
  async wide(what: string): Promise<void> { const w = await this.page.evaluate(() => document.documentElement.scrollWidth - innerWidth); this.ok(`${what} fits the width`, w <= 0, `${w} too wide`); }
  async shot(what: string): Promise<void> { if (pictures) await this.page.locator('.visit').screenshot({ path: join(pictures, `${this.name}-${what}.png`) }); }
  async knock(): Promise<void> {
    await this.page.click('#visit-see');
    await this.page.waitForSelector('#visit-who', { timeout: 60_000 });
    this.ok('the list has the focus', await this.focus() === 'visit-who');
    await this.shot('1-door');
    await this.page.click('.call button');
    this.ok('the name has the focus', await this.focus() === 'visit-name');
  }
  async settings(): Promise<void> { if (!await this.page.locator('.connection').evaluate((d: HTMLDetailsElement) => d.open)) await this.page.click('.connection > summary'); if (!await this.page.locator('.advanced').evaluate((d: HTMLDetailsElement) => d.open)) await this.page.click('.advanced > summary'); }
  async use(base: string, model: string): Promise<void> {
    await this.settings();
    await this.page.fill('#visit-base', base); await this.page.fill('#visit-model', model); await this.page.click('#visit-apply');
    if (!await this.page.locator('#visit-agree').isChecked()) await this.page.check('#visit-agree');
  }
  async ask(q: string): Promise<void> { await this.page.fill('#visit-question', q); await this.page.press('#visit-question', 'Enter'); }
  store = (which: string): Promise<Record<string, string>> => this.page.evaluate((w: string) => ({ ...(window as Any)[w] }), which);
  end = async (): Promise<void> => {
    this.ok('no request went astray', this.stray.length === 0, this.stray.join(' '));
    this.ok('the key is in no address', !this.sent.some((x) => x.url.includes('sk-or')));
    this.ok('the key is not in the console', !this.noise.some((x) => x.includes('sk-or')));
    const odd = this.noise.filter((x) => !/Failed to load resource|has been blocked by CORS policy/.test(x));
    this.ok('nothing odd in the console', odd.length === 0, odd.join(' | '));
    await this.context.close();
  };
}
const outside = (r: Reader): number => r.sent.filter((x) => !x.url.startsWith(HOME)).length;
const saves = async (r: Reader): Promise<string> => { const s = await r.store('localStorage'); return createHash('sha256').update(JSON.stringify(Object.entries(s).filter(([k]) => !k.startsWith('interview:')).sort())).digest('hex'); };

async function wholeVisit(name: string, size: { width: number; height: number }): Promise<void> {
  const r = await Reader.come(name, size), p = r.page;
  await r.says(/Visit a villager\s+Experimental/);
  const paper = await r.text('.sheet, main'), before = await saves(r);
  await r.knock();
  await r.wide('the profile'); await r.shot('2-profile');
  r.ok('a profile without a connection', (await r.text('.profile')).length > 300);
  r.ok('nothing was sent for it', outside(r) === 0);
  await p.click('.connection > summary');
  await r.wide('the connection');
  await r.says(/You pay the provider for every answer.*low spending limit/); await r.says(/go from this browser straight to openrouter\.ai/);
  await p.fill('#visit-key', KEY); await p.click('#visit-use');
  await r.says(/Tick the box first/);
  r.ok('no key before the box is ticked', !JSON.stringify(await r.store('sessionStorage')).includes(KEY));
  await p.check('#visit-agree');
  r.ok('what was typed is still there', await p.inputValue('#visit-key') === KEY);
  await p.click('.advanced > summary'); await r.wide('the advanced settings'); await r.shot('3-connect');
  await p.click('#visit-use');
  await r.says(/You have five questions left/); await r.says(/Connected to openrouter\.ai/);
  r.ok('the question has the focus', await r.focus() === 'visit-question');
  r.ok('the key is kept for this tab', (await r.store('sessionStorage'))['interview:key']?.includes(KEY));
  r.ok('and not on the device', !JSON.stringify(await r.store('localStorage')).includes(KEY));
  // Another address: the key is gone, from the page and from where it was kept.
  await r.use('http://example.com/v1', 'slow').catch(() => {});
  await r.says(/https/);
  await r.use(r.local, 'slow');
  r.ok('the key is gone with its address', !JSON.stringify(await r.store('sessionStorage')).includes(KEY));
  await r.says(/You have five questions left/);
  await p.click('.ideas button');
  r.ok('an idea is only written down', r.heard.length === 0 && (await p.inputValue('#visit-question')).length > 5);
  await p.press('#visit-question', 'Enter');
  await p.waitForSelector('#visit-stop');
  const seen = new Set<string>();
  for (let i = 0; i < 40 && await r.has('#visit-now .words'); i++) { seen.add(await p.locator('#visit-now .words').innerText().catch(() => '')); await p.waitForTimeout(12); }
  r.ok('the answer came piece by piece', seen.size > 1, String(seen.size));
  await r.says(/You have four questions left/);
  r.ok('markup is only text', await p.evaluate(() => document.querySelectorAll('.talk img, .talk script, .talk b').length) === 0 && !/^[12]$/.test(await p.title()) && (await r.text('.talk')).includes('<b>swore</b>'));
  r.ok('one request, without a key', r.heard.length === 1 && r.heard[0]!.headers.authorization === undefined && r.heard[0]!.headers.referer === undefined && r.heard[0]!.headers.cookie === undefined);
  await r.ask('Who told you?'); await r.says(/You have three questions left/);
  r.ok('the talk so far goes along', r.heard[1]?.body.messages.length === 4);
  await r.shot('4-talk'); await r.wide('the talk');
  // A key for this address, and an endless answer.
  await r.settings();
  await p.fill('#visit-key', 'home-key-123'); await p.check('#visit-remember'); await p.click('#visit-use'); await r.settings();
  await r.says(/is kept on this device, until you forget it/, '.connection');
  r.ok('remembered on the device', (await r.store('localStorage'))['interview:key']?.includes('home-key-123'));
  await r.use(r.local, 'endless'); await r.ask('How did it begin?');
  await r.says(/It began when/); await r.shot('5-asking'); await p.click('#visit-stop');
  await r.says(/You stopped the answer here/); await r.says(/You have two questions left/);
  r.ok('the key went only as a header', r.heard.at(-1)!.headers.authorization === 'Bearer home-key-123' && !JSON.stringify(r.heard.at(-1)!.body).includes('home-key'));
  // Once more after a reload: all of it is still there.
  await p.reload(); await p.waitForSelector('.talk');
  await r.says(/You have two questions left/); r.ok('three answers after a reload', await p.locator('.talk > li').count() === 3);
  await r.use(r.local, 'whole'); await r.ask('And then?'); await r.says(/You have one question left/);
  await r.ask('And after that?'); await r.says(/That was your fifth and last question/);
  r.ok('no sixth question', !await r.has('#visit-question'));
  await r.shot('6-done'); await r.wide('the whole talk');
  await r.settings(); r.ok('the key can still be forgotten', await r.has('#visit-forget'));
  await p.reload(); await p.waitForSelector('.talk'); r.ok('nor after a reload', !await r.has('#visit-question'));
  r.ok('the paper is as it was', await r.text('.sheet, main') === paper || (await r.text('.sheet, main')).slice(0, 2000) === paper.slice(0, 2000));
  r.ok('the saves are as they were', await saves(r) === before);
  await r.end();
}

async function troubles(): Promise<void> {
  const r = await Reader.come('troubles', { width: 390, height: 800 }), p = r.page;
  await r.knock();
  for (const [model, re] of [['key', /wants a key, and none/], ['credit', /no credit left/], ['rate', /too many questions/], ['model', /does not know the model/], ['nocors', /could not get through.*OLLAMA_ORIGINS set to https:\/\/village\.test/], ['busy', /server on your computer could not answer.*overloaded/]] as const) {
    const n = r.heard.length;
    await r.use(r.local, model); await r.ask('What do you want?');
    await r.says(re, '.trouble'); await r.says(/You have five questions left/);
    r.ok(`${model}: one request and no second`, r.heard.length === n + 1, String(r.heard.length - n));
    r.ok(`${model}: the question is still written`, await p.inputValue('#visit-question') === 'What do you want?');
  }
  await r.shot('trouble'); await r.wide('trouble');
  await r.settings(); await p.fill('#visit-key', KEY); await p.click('#visit-use');
  await r.use(r.local, 'key'); await r.ask('Again?'); await r.says(/did not accept the key/, '.trouble');
  r.ok('the key is not shown', !(await p.content()).includes(KEY));
  await r.settings(); await p.click('#visit-forget'); await r.says(/The key has been removed from this browser/);
  r.ok('forgotten', !JSON.stringify([await r.store('localStorage'), await r.store('sessionStorage')]).includes(KEY));
  await r.use(r.local, 'silent'); await r.ask('Hello?'); await p.waitForSelector('#visit-stop'); await p.click('#visit-stop'); await r.says(/does not count/, '.trouble');
  // Leaving the paper in the middle of an answer, and coming back to it.
  await r.use(r.local, 'endless'); await r.ask('How did it begin?'); await r.says(/It began when/);
  await p.click('.turn button >> nth=0'); await r.says(/You may visit one person in year 300/);
  await p.goBack(); await r.says(/It began when/); await p.click('#visit-stop'); await r.says(/You stopped the answer here/); await r.says(/You have four questions left/);
  await r.use('http://127.0.0.1:9/v1', 'any'); await r.ask('Anybody?'); await r.says(/could not get through to 127\.0\.0\.1:9/, '.trouble');
  await r.use('https://provider.example/v1', 'any'); r.stray = [];
  await r.ask('Anybody?'); await r.says(/could not get through to provider\.example/, '.trouble'); r.stray = [];
  await r.context.setOffline(true); await r.says(/You are offline/); r.ok('offline: nothing to ask', !await r.has('#visit-question')); await r.shot('offline');
  await r.context.setOffline(false); await r.says(/You have four questions left/);
  await r.end();
}

async function signIn(): Promise<void> {
  const r = await Reader.come('sign-in', { width: 1280, height: 900 }), p = r.page;
  await r.knock();
  const was = p.url();
  await p.click('.connection > summary'); await p.check('#visit-agree'); await p.click('#visit-signin');
  await p.waitForURL(/openrouter\.ai\/auth/);
  const q = new URL(p.url()).searchParams, back = q.get('callback_url')!;
  r.ok('asks for S256, a limit and an end', q.get('code_challenge_method') === 'S256' && q.get('limit') === '2' && q.get('expiration') === '30-days' && back === HOME, p.url());
  let traded: Any = null;
  r.router = (url, body) => { if (url.endsWith('/auth/keys')) { traded = body; return { status: 200, body: { key: KEY, user_id: 'x' } }; } return { status: 200, body: { choices: [{ message: { content: 'I never.' }, finish_reason: 'stop' }] } }; };
  await p.goto(`${back}?code=once-only`); await p.waitForSelector('.visit');
  await r.says(/You are signed in with OpenRouter|You have five questions left/);
  r.ok('the code has left the address, and the page is where it was', p.url() === was, p.url());
  r.ok('the secret fits', traded?.code === 'once-only' && createHash('sha256').update(traded.code_verifier).digest('base64url') === q.get('code_challenge'));
  r.ok('the secret is not kept', !JSON.stringify(await r.store('sessionStorage')).includes(traded?.code_verifier));
  r.ok('the key is kept for this tab only', JSON.stringify(await r.store('sessionStorage')).includes(KEY) && !JSON.stringify(await r.store('localStorage')).includes(KEY));
  await r.ask('Was it you?'); await r.says(/I never\./);
  const last = r.sent.at(-1)!;
  r.ok('asks OpenRouter with the key', last.url === 'https://openrouter.ai/api/v1/chat/completions' && last.headers['authorization'] === `Bearer ${KEY}` && !last.headers['referer']);
  await r.shot('signed-in');
  // A refusal, a code that is no longer good, and a code that nobody asked for.
  const again = async (): Promise<void> => { await r.settings(); if (await r.has('#visit-forget')) await p.click('#visit-forget'); await p.click('#visit-signin'); await p.waitForURL(/openrouter\.ai\/auth/); };
  await again(); await p.goto(`${back}?error=access_denied`); await p.waitForSelector('.visit'); await r.says(/The sign-in was not finished/); r.ok('no error in the address, and the same page', p.url() === was, p.url());
  await again(); await p.goto(back); await p.waitForSelector('.visit'); await r.says(/The sign-in was not finished/); r.ok('sent back with nothing, and the same page', p.url() === was, p.url());
  r.router = () => ({ status: 403, body: { error: { code: 403, message: 'Invalid code' } } });
  await again(); await p.goto(`${back}?code=stale`); await p.waitForSelector('.visit'); await r.says(/may have been used or have expired/); r.ok('no key from it', !JSON.stringify(await r.store('sessionStorage')).includes(KEY));
  const calls = r.sent.filter((x) => x.url.includes('/auth/keys')).length; await p.goto(`${back}?code=slipped-in`); await p.waitForSelector('.visit'); await r.says(/The sign-in was not finished/); r.ok('a foreign code is not used', r.sent.filter((x) => x.url.includes('/auth/keys')).length === calls);
  await r.end();
}

async function tabs(): Promise<void> {
  const r = await Reader.come('tabs', { width: 1280, height: 900 }), one = r.page;
  await r.knock(); await one.click('.connection > summary'); await one.check('#visit-agree'); await one.fill('#visit-key', KEY); await one.check('#visit-remember'); await one.click('#visit-use');
  await r.says(/You have five questions left/);
  const two = await r.tab(HOME + GAME); r.page = two;
  await r.says(/You have five questions left/); r.ok('the other tab has the same visit', await two.locator('#visit-name').innerText() === await one.locator('#visit-name').innerText());
  await r.settings(); await two.click('#visit-forget');
  r.page = one; await r.says(/Connect a language model/); r.ok('forgotten in both', !JSON.stringify([await r.store('localStorage'), await r.store('sessionStorage')]).includes(KEY));
  // The rules of the page itself.
  const stopped = await one.evaluate(async () => { const out: string[] = []; document.addEventListener('securitypolicyviolation', (e) => out.push(e.effectiveDirective)); await fetch('http://example.com/').catch(() => {}); const i = new Image(); i.src = 'https://example.com/x.png'; try { document.createElement('div').innerHTML = '<b>x</b>'; } catch { out.push('markup'); } await new Promise((f) => { setTimeout(f, 200); }); return out.join(); });
  r.ok('the page may not', ['connect-src', 'img-src', 'markup'].every((x) => stopped.includes(x)), stopped); r.noise = [];
  await r.end();
}

async function elsewhere(): Promise<void> {
  // On this computer, through a server: Ollama needs nothing special.
  const r = await Reader.come('localhost', { width: 1280, height: 900 }, `http://localhost:${port}/${GAME}`);
  await r.knock(); await r.use(`http://localhost:${port}/v1`, 'whole'); await r.says(/accepts pages from this computer by default/); await r.ask('Well?'); await r.says(/I was not there/);
  await r.end();
  // Only with the keyboard.
  const k = await Reader.come('keyboard', { width: 1280, height: 900 }), p = k.page;
  const to = async (id: string): Promise<void> => { for (let i = 0; i < 60 && await k.focus() !== id; i++) await p.keyboard.press('Tab'); k.ok(`${id} can be reached`, await k.focus() === id); };
  await p.focus('#visit-see'); await p.keyboard.press('Enter'); await p.waitForSelector('#visit-who', { timeout: 60_000 });
  await p.keyboard.press('ArrowDown'); await p.keyboard.press('Tab'); await p.keyboard.press('Enter'); await p.waitForSelector('#visit-name');
  await p.keyboard.press('Tab'); await p.keyboard.press('Enter');
  await to('visit-agree'); await p.keyboard.press('Space'); k.ok('the box keeps the focus', await k.focus() === 'visit-agree');
  await to('visit-key'); await p.keyboard.type(KEY); await p.keyboard.press('Enter'); await k.says(/You have five questions left/); k.ok('on to the question', await k.focus() === 'visit-question');
  k.router = () => ({ status: 200, body: { choices: [{ message: { content: 'Aye.' }, finish_reason: 'stop' }] } });
  await p.keyboard.type('Is it so?'); await p.keyboard.press('Enter'); await k.says(/Aye\./); k.ok('and back to it', await k.focus() === 'visit-question'); k.ok('read out once', /said: Aye\./.test(await p.locator('#said').textContent()));
  await k.end();
}

/** Two tabs, half-finished settings, and pages left in the middle of something. */
async function hurry(): Promise<void> {
  const r = await Reader.come('hurry', { width: 390, height: 800 }), one = r.page;
  // A connection that comes and goes does not change who was chosen.
  await one.click('#visit-see'); await one.waitForSelector('#visit-who', { timeout: 60_000 });
  await one.selectOption('#visit-who', { index: 5 }); const chosen = await one.inputValue('#visit-who');
  await r.context.setOffline(true); await one.waitForTimeout(100); await r.context.setOffline(false); await one.waitForTimeout(100);
  r.ok('the choice is still made', await one.inputValue('#visit-who') === chosen);
  // Two knocks on two doors: the first one counts, in both tabs.
  const two = await r.tab(HOME + GAME);
  await two.click('#visit-see'); await two.waitForSelector('#visit-who', { timeout: 60_000 });
  await one.click('.call button'); const name = await one.locator('#visit-name').innerText();
  await r.says(/Ask \S+ something/); r.page = two; await r.says(new RegExp(name)); r.page = one;
  // A key goes to the address in sight, or nowhere.
  await r.settings(); await one.fill('#visit-key', KEY); await one.fill('#visit-base', r.local); await one.check('#visit-agree'); await one.click('#visit-use');
  await r.says(/Save that first/); r.ok('no key is kept', !JSON.stringify(await r.store('sessionStorage')).includes(KEY));
  await one.click('#visit-apply'); await r.says(/Questions now go to 127/); r.ok('nor carried along', await one.inputValue('#visit-key') === '');
  await one.check('#visit-agree'); await one.fill('#visit-key', 'home-key'); await one.click('#visit-use');
  await r.says(/enter the name of a model/); r.ok('the box stays open, at the model', await r.focus() === 'visit-model');
  await one.fill('#visit-model', 'slow'); await one.press('#visit-model', 'Enter'); await r.says(/You have five questions left/);
  r.page = two; await r.says(/127\.0\.0\.1/); r.page = one;
  // Both ask at once. Both answers are paid for, and both are kept.
  await two.waitForTimeout(100); r.page = two; if (!await r.has('#visit-question')) { await r.settings(); await two.fill('#visit-key', 'home-key'); await two.click('#visit-use'); await two.waitForSelector('#visit-question'); }
  await Promise.all([one, two].map(async (p, i) => { await p.fill('#visit-question', `Number ${i}?`); await p.press('#visit-question', 'Enter'); }));
  for (const p of [one, two]) { r.page = p; await r.says(/You have three questions left/); await r.says(/Number 0\?/); await r.says(/Number 1\?/); }
  r.page = one; await two.close();
  // Another tab moves the address while a key is typed here.
  const three = await r.tab(HOME + GAME);
  await r.settings(); if (!await r.has('#visit-key')) await one.click('#visit-forget'); await one.fill('#visit-key', KEY); r.page = three; await three.waitForSelector('.connection'); await r.settings(); await three.fill('#visit-base', 'https://other.example/v1'); await three.fill('#visit-model', 'any'); await three.click('#visit-apply'); await r.says(/Questions now go to other/); r.page = one;
  await r.says(/Another tab has changed/); r.ok('a typed key does not move along', await one.locator('#visit-key').evaluateAll((xs: HTMLInputElement[]) => xs.every((x) => x.value === '')));
  await three.close(); await r.use(r.local, 'slow');
  // A question half written is there after a reload.
  await one.fill('#visit-question', 'Half a question'); await one.reload(); await one.waitForSelector('#visit-question'); r.ok('the half question is still there', await one.inputValue('#visit-question') === 'Half a question');
  // Whoever scrolls away while waiting is not pulled back.
  await r.ask('Slowly?'); await one.waitForSelector('#visit-stop'); await one.evaluate(() => scrollTo(0, 0)); await r.says(/You have two questions left/); r.ok('the page stays where the reader is', await one.evaluate(() => scrollY) < 50);
  // Leaving something, so that there is a village to throw out, in the middle of an answer.
  await r.use(r.local, 'endless'); await r.ask('How did it begin?'); await r.says(/It began when/);
  const keep = one.getByRole('button', { name: 'Keep it', exact: true }); if (await keep.count()) await keep.first().click();
  await one.getByRole('button', { name: /^Throw out/ }).first().click(); await one.getByRole('button', { name: 'Throw it out' }).click();
  await one.waitForTimeout(300);
  r.ok('its visits are gone, and stay gone', !Object.keys(await r.store('localStorage')).some((k) => k.startsWith('interview:visit:')));
  await r.says(/You may visit one person/);
  await r.end();

  // Two looks at once, in a village that has to live again.
  const q = await Reader.come('two looks', { width: 1280, height: 900 }), p = q.page;
  const own = p.getByRole('button', { name: 'Keep it', exact: true }); if (await own.count()) await own.first().click();
  await p.reload(); await p.waitForSelector('#visit-see'); await p.click('#visit-see'); await p.click('.turn button >> nth=0'); await q.says(/in year 300/);
  await p.click('#visit-see'); await p.waitForSelector('#visit-who', { timeout: 20_000 }).then(() => q.ok('the second look ends', true), () => q.ok('the second look ends', false));
  // A sign-in given up, and then something else altogether.
  await p.click('.call button'); await p.click('.connection > summary'); await p.check('#visit-agree'); await p.click('#visit-signin'); await p.waitForURL(/openrouter\.ai/); await p.goBack(); await p.waitForSelector('.visit');
  const other = p.getByRole('button', { name: /^Open/ }); if (await other.count()) { await other.first().click(); await p.waitForTimeout(1500); await p.waitForSelector('.visit'); q.ok('a sign-in given up is not in the way', !(await q.text()).includes('was not finished')); }
  await q.end();
}

const parts = [hurry(), wholeVisit('phone', { width: 390, height: 844 }), wholeVisit('desk', { width: 1280, height: 900 }), troubles(), signIn(), tabs(), elsewhere()];
for (const x of await Promise.allSettled(parts)) if (x.status === 'rejected') bad.push(String(x.reason).slice(0, 1200));
await browser.close();
server.close(); server.closeAllConnections();
console.log(`${good} things as they should be, ${bad.length} not.${bad.map((x) => `\n- ${x}`).join('')}`);
if (bad.length > 0) process.exitCode = 1;
