/**
 * Checks that a browser produces exactly the same histories as Node.
 * Serves the source, types stripped, to a test page that replays the same seeds: the histories
 * without objects, and whole games with objects chosen by the seed, with all their newspapers.
 * Uses Playwright's Chromium if it is installed; `--open 1` waits for any browser instead.
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire, stripTypeScriptTypes } from 'node:module';
import { join, normalize } from 'node:path';
import { createWorld, runThrough, save } from '../engine/index.ts';
import { chronicle } from '../report/chronicle.ts';
import { legends, legendText } from '../report/legend.ts';
import { playGame } from '../news/play.ts';
import { args } from './args.ts';
import { language as en } from '../lang/en/index.ts';

const { from, runs, open } = args({ from: 1, runs: 6, open: 0 });
const root = join(import.meta.dirname, '..');
const digest = (s: string): string => createHash('sha256').update(s).digest('hex');
const seeds = Array.from({ length: runs }, (_, i) => from + i);

// A module that cannot be loaded never runs, so somebody else has to say so, or this would wait for ever.
const PAGE = `<!doctype html><meta charset="utf-8"><title>Engine check</title><pre id="out">Running...</pre><script>
addEventListener('error', (e) => { fetch('/done?error=' + encodeURIComponent(e.message ?? 'A module could not be loaded.'), { method: 'POST', body: '' }); }, true);
</script><script type="module">
import { createWorld, load, runThrough, save } from '/engine/index.ts';
import { chronicle } from '/report/chronicle.ts';
import { legends, legendText } from '/report/legend.ts';
import { playGame } from '/news/play.ts';
import { language as en } from '/lang/en/index.ts';
const post = (path, body) => fetch(path, { method: 'POST', body });
const report = (w) => chronicle(w) + legends(w).map((l) => legendText(w, l)).join('');
try {
  const seeds = await (await fetch('/seeds')).json();
  for (const s of seeds) {
    const t = performance.now(), w = runThrough(createWorld(s), 1000), ms = Math.round(performance.now() - t);
    await post('/result?kind=whole&seed=' + s + '&ms=' + ms, save(w));
    await post('/result?kind=report&seed=' + s, report(w));
    // A game saved in Node at year 500 must continue the same way here.
    await post('/result?kind=resumed&seed=' + s, save(runThrough(load(await (await fetch('/half?seed=' + s)).text()), 1000)));
    const g = playGame(s, en);
    await post('/result?kind=game&seed=' + s, save(g.press.world) + JSON.stringify([g.choices, g.press.issues]));
  }
  document.getElementById('out').textContent = await (await post('/done?agent=' + encodeURIComponent(navigator.userAgent), '')).text();
} catch (e) { document.getElementById('out').textContent = String(e); await post('/done?error=' + encodeURIComponent(String(e.stack ?? e)), ''); }
</script>`;

const half = new Map<number, string>(), want = new Map<string, string>(), size = new Map<number, number>();
for (const s of seeds) {
  const mid = runThrough(createWorld(s), 500);
  half.set(s, save(mid));
  const w = runThrough(createWorld(s), 1000), text = save(w);
  size.set(s, text.length);
  want.set(`whole ${s}`, digest(text));
  want.set(`resumed ${s}`, digest(text));
  const g = playGame(s, en);
  want.set(`game ${s}`, digest(save(g.press.world) + JSON.stringify([g.choices, g.press.issues])));
  want.set(`report ${s}`, digest(chronicle(w) + legends(w).map((l) => legendText(w, l)).join('')));
}

const got = new Map<string, string>(), times: number[] = [];
let finish: (text: string) => void = () => {};
const finished = new Promise<string>((done) => { finish = done; });

function summary(q: URLSearchParams): string {
  const bad = [...want].filter(([k, v]) => got.get(k) !== v).map(([k]) => k);
  const error = q.get('error');
  if (error || bad.length > 0) process.exitCode = 1;
  return [
    error ? `The page failed: ${error}` : bad.length > 0 ? `DIFFERENT from Node: ${bad.join(', ')}` : `Identical to Node: ${want.size} of ${want.size} checks over ${seeds.length} seeds (whole run, run resumed from a Node save, all reports, a game with objects and its ten issues).`,
    ...(q.get('agent') ? [`Browser: ${q.get('agent')}`] : []),
    ...(times.length > 0 ? [`1000 years in the browser: ${Math.min(...times)}-${Math.max(...times)} ms. Finished save: up to ${(Math.max(...size.values()) / 1e6).toFixed(1)} million characters.`] : []),
  ].join('\n');
}

const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost'), q = url.searchParams;
  const send = (type: string, body: string, code = 200): void => { res.writeHead(code, { 'content-type': type }); res.end(body); };
  if (req.method === 'POST') {
    const parts: Buffer[] = [];
    req.on('data', (b: Buffer) => parts.push(b)).on('end', () => {
      if (url.pathname === '/result') {
        got.set(`${q.get('kind')} ${q.get('seed')}`, digest(Buffer.concat(parts).toString('utf8')));
        if (q.get('ms')) times.push(Number(q.get('ms')));
        send('text/plain', 'ok');
      } else { const text = summary(q); send('text/plain; charset=utf-8', text); finish(text); }
    });
  } else if (url.pathname === '/') send('text/html', PAGE);
  else if (url.pathname === '/seeds') send('application/json', JSON.stringify(seeds));
  else if (url.pathname === '/half') send('application/json', half.get(Number(q.get('seed'))) ?? '');
  else if (/^\/(engine|report|news|island|finale|talk|lang)\/[\w/-]+\.ts$/.test(url.pathname)) {
    try { send('text/javascript', stripTypeScriptTypes(readFileSync(join(root, normalize(url.pathname)), 'utf8'))); } catch { send('text/plain', 'not found', 404); }
  } else send('text/plain', 'not found', 404);
});
await new Promise<void>((done) => { server.listen(0, '127.0.0.1', done); });
const address = server.address();
const link = `http://127.0.0.1:${typeof address === 'object' && address ? address.port : 0}/`;

interface Browser { newPage(): Promise<{ goto(url: string): Promise<unknown> }>; close(): Promise<void> }
let browser: Browser | null = null;
if (!open) {
  try {
    const { chromium } = createRequire(import.meta.url)('playwright') as { chromium: { launch(): Promise<Browser> } };
    browser = await chromium.launch();
  } catch { console.log('Playwright is not installed here, so open the page yourself.'); }
}
if (browser) await (await browser.newPage()).goto(link);
else console.log(`Open ${link} in the browser you want to test. Waiting...`);
console.log(await finished);
await browser?.close();
server.close();
server.closeAllConnections();
