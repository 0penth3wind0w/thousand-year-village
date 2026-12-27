import { describe, expect, it, vi } from 'vitest';
import { ask, Events, requestBody, type Ask } from '../src/connect/ask.ts';
import { DEFAULT_MODEL, loadSettings, moveTo, OPENROUTER, readBase, saveSettings, whereOf } from '../src/connect/base.ts';
import { FORGOTTEN, Keyring, readKey } from '../src/connect/keys.ts';
import { AUTHORIZE, canSignIn, challengeOf, comeBack, exchange, EXCHANGE, setOut } from '../src/connect/signin.ts';
import { classify, redact, type Trouble } from '../src/connect/trouble.ts';
import type { Store } from '../src/save/shelf.ts';
import { tidyQuestion } from '../src/talk/hear.ts';
import { explain, explainSignIn, tidyAnswer } from './en.ts';

class Box implements Store {
  map = new Map<string, string>(); shut = false;
  get length(): number { return this.map.size; }
  key(i: number): string | null { return [...this.map.keys()][i] ?? null; }
  getItem(k: string): string | null { return this.map.get(k) ?? null; }
  setItem(k: string, v: string): void { if (this.shut) throw new Error('QuotaExceededError'); this.map.set(k, v); }
  removeItem(k: string): void { this.map.delete(k); }
  get text(): string { return JSON.stringify([...this.map]); }
}
const KEY = 'sk-or-v1-0123456789abcdef0123456789abcdef', HOME = 'http://localhost:11434/v1';
const json = (status: number, body: unknown): Response => new Response(typeof body === 'string' ? body : JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const chunk = (content: string, finish: string | null = null): string => `data: ${JSON.stringify({ choices: [{ delta: { content }, finish_reason: finish }] })}\n\n`;
/** A stream in these pieces, which ends, breaks or never ends, and lets go when it is aborted, as a browser's would. */
function stream(parts: (string | Uint8Array)[], then: 'end' | 'break' | 'hang' = 'end'): typeof fetch & { calls: { url: string; init: RequestInit }[]; aborted: () => boolean } {
  const calls: { url: string; init: RequestInit }[] = [];
  let aborted = false;
  const f = (async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    let i = 0;
    const body = new ReadableStream<Uint8Array>({
      start(c) { init.signal!.addEventListener('abort', () => { aborted = true; try { c.error(new DOMException('Aborted', 'AbortError')); } catch { /* it was over */ } }); },
      pull(c) {
        const p = parts[i++];
        if (p !== undefined) c.enqueue(typeof p === 'string' ? new TextEncoder().encode(p) : p);
        else if (then === 'end') c.close(); else if (then === 'break') c.error(new TypeError('network error'));
        else return new Promise<void>(() => {});
        return undefined;
      },
    }, { highWaterMark: 0 });
    return new Response(body, { status: 200, headers: { 'content-type': 'text/event-stream; charset=utf-8' } });
  }) as unknown as typeof fetch;
  return Object.assign(f, { calls, aborted: () => aborted });
}
const base = (over: Partial<Ask> & Pick<Ask, 'fetch'>): Ask => ({ base: OPENROUTER, key: KEY, model: DEFAULT_MODEL, messages: [{ role: 'user', content: 'Who are you?' }], whole: false, first: 'Gur', name: 'Gur', signal: new AbortController().signal, heard: () => {}, online: () => true, ...over });
const one = (r: Response | Error): typeof fetch => (async () => { if (r instanceof Error) throw r; return r; }) as unknown as typeof fetch;

const LABEL = 'The 1,000-Year Village';
describe('a question', () => {
  it('is sent once, to the right place, with the key in the header only', async () => {
    const f = stream([chunk('Gur.', 'stop'), 'data: [DONE]\n\n']);
    expect(await ask(base({ fetch: f }))).toEqual({ text: 'Gur.', end: 'whole', failure: null });
    expect(f.calls).toHaveLength(1);
    const { url, init } = f.calls[0]!;
    expect(url).toBe('https://openrouter.ai/api/v1/chat/completions');
    expect(init.headers).toEqual({ 'Content-Type': 'application/json', Authorization: `Bearer ${KEY}` });
    expect(init).toMatchObject({ method: 'POST', redirect: 'error', credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' });
    expect(url + String(init.body)).not.toContain(KEY);
    expect(JSON.parse(String(init.body))).toMatchObject({ model: DEFAULT_MODEL, stream: true, max_completion_tokens: 400, reasoning: { effort: 'none' } });
  });
  it('goes to a server at home without a key, and with the older name of the limit', async () => {
    const f = stream([chunk('Aye.', 'stop')]);
    await ask(base({ fetch: f, base: HOME, key: null, model: 'llama' }));
    expect(f.calls[0]!.url).toBe('http://localhost:11434/v1/chat/completions');
    expect(f.calls[0]!.init.headers).toEqual({ 'Content-Type': 'application/json' });
    expect(JSON.parse(String(f.calls[0]!.init.body))).toEqual({ model: 'llama', messages: [{ role: 'user', content: 'Who are you?' }], stream: true, max_tokens: 2000 });
    // Whatever else hangs on a message stays here.
    const note = { role: 'user' as const, content: 'Who are you?', secret: 'murder' };
    expect(requestBody({ base: OPENROUTER, model: 'other/model', messages: [note], whole: true })['messages']).toEqual([{ role: 'user', content: 'Who are you?' }]);
    expect(requestBody({ base: OPENROUTER, model: 'other/model', messages: [], whole: true })).toEqual({ model: 'other/model', messages: [], stream: false, max_completion_tokens: 2000 });
    for (const [at, name] of [['https://eu.api.openai.com/v1', 'max_completion_tokens'], ['https://x.openai.azure.com/openai/v1', 'max_completion_tokens'], ['https://api.groq.com/openai/v1', 'max_tokens'], ['https://api.openai.com.example/v1', 'max_tokens']] as const) expect(requestBody({ base: at, model: 'm', messages: [], whole: false }), at).toHaveProperty(name);
  });
  it('is not sent at all without a connection', async () => {
    const f = stream([]);
    expect((await ask(base({ fetch: f, online: () => false }))).failure?.kind).toBe('offline');
    expect(f.calls).toHaveLength(0);
  });
});

describe('an answer', () => {
  it('comes piece by piece, wherever the pieces are cut', async () => {
    const whole = `: OPENROUTER PROCESSING\r\n\r\n${chunk('The s\u00f8up').replaceAll('\n', '\r\n')}${chunk(' is \u{1f41f}')}: still here\n\n${chunk(' good.', 'stop')}data: [DONE]\n\n`, bytes = new TextEncoder().encode(whole);
    for (const size of [1, 2, 3, 7, 50, 5000]) {
      const heard: string[] = [], parts = Array.from({ length: Math.ceil(bytes.length / size) }, (_, i) => bytes.slice(i * size, (i + 1) * size));
      expect(await ask(base({ fetch: stream(parts), heard: (t) => heard.push(t) })), String(size)).toEqual({ text: 'The s\u00f8up is \u{1f41f} good.', end: 'whole', failure: null });
      expect(heard).toEqual(['The s\u00f8up', 'The s\u00f8up is \u{1f41f}', 'The s\u00f8up is \u{1f41f} good.']);
    }
  });
  it('may come all at once, in either shape', async () => {
    expect(await ask(base({ whole: true, fetch: one(json(200, { choices: [{ message: { content: 'All of it.' }, finish_reason: 'stop' }] })) }))).toEqual({ text: 'All of it.', end: 'whole', failure: null });
    // A server that was asked for a stream and does not know what that is.
    expect((await ask(base({ fetch: one(json(200, { choices: [{ message: { content: [{ type: 'text', text: 'In ' }, { type: 'text', text: 'parts.' }] } }] })) }))).text).toBe('In parts.');
  });
  it('has a longest length, and then the rest is not waited for', async () => {
    const goats = Array.from({ length: 500 }, () => chunk('goats and more goats, ')), f = stream(goats, 'hang'), r = await ask(base({ fetch: f }));
    expect(r.text.length).toBeLessThanOrEqual(1201);
    expect(r).toMatchObject({ end: 'cut', failure: null });
    expect(f.aborted()).toBe(true);
    expect((await ask(base({ fetch: stream([chunk('And then the', 'length')]) }))).end).toBe('cut');
    // At other addresses all of it may turn out to have been thoughts.
    expect(await ask(base({ base: HOME, model: 'r1', fetch: stream([...goats, chunk('</think>Aye.', 'stop')]) }))).toEqual({ text: 'Aye.', end: 'whole', failure: null });
    expect(await ask(base({ base: HOME, model: 'm', fetch: stream([...goats, chunk('', 'stop')]) }))).toMatchObject({ end: 'cut', failure: null });
  });
  it('is not read for ever when it says nothing, and only goes on', async () => {
    let sent = 0;
    const f = stream([]), endless = (async (url: string, init: RequestInit) => {
      await f(url, init);
      return new Response(new ReadableStream<Uint8Array>({ pull(c) { if (sent >= 5_000_000) c.close(); else { sent += 100_000; c.enqueue(new TextEncoder().encode(`: ${' '.repeat(99_997)}\n`)); } } }, { highWaterMark: 0 }), { status: 200, headers: { 'content-type': 'text/event-stream' } });
    }) as unknown as typeof fetch;
    await ask(base({ fetch: endless }));
    expect(sent).toBeLessThan(1_500_000);
    expect(f.aborted()).toBe(true);
  });
  it('can be stopped, and what was heard stays', async () => {
    const stop = new AbortController(), f = stream([chunk('Well, '), chunk('it began')], 'hang');
    const r = await ask(base({ fetch: f, signal: stop.signal, heard: (t) => { if (t.includes('began')) stop.abort(); } }));
    expect(r).toEqual({ text: 'Well, it began', end: 'stopped', failure: null });
    expect(f.aborted()).toBe(true);
    const early = new AbortController();
    early.abort();
    const none = stream([], 'hang');
    expect(await ask(base({ fetch: none, signal: early.signal }))).toEqual({ text: '', end: 'stopped', failure: null });
    expect(none.calls).toHaveLength(0);
    const soon = new AbortController();
    setTimeout(() => soon.abort(), 10);
    expect(await ask(base({ fetch: stream([], 'hang'), signal: soon.signal }))).toEqual({ text: '', end: 'stopped', failure: null });
  });
  it('is given up after a while without a sign of life, and in any case after a longer while', async () => {
    expect((await ask(base({ fetch: stream([], 'hang'), patience: { quiet: 20, all: 5000 } }))).failure?.kind).toBe('timeout');
    expect(await ask(base({ fetch: stream([chunk('Half')], 'hang'), patience: { quiet: 20, all: 5000 } }))).toMatchObject({ text: 'Half', end: 'lost', failure: { kind: 'timeout' } });
    // A whole answer, or a model at home that is being loaded, is not heard of for a long time.
    for (const over of [{ whole: true }, { base: HOME }]) { const t = Date.now(); await ask(base({ ...over, fetch: stream([], 'hang'), patience: { quiet: 1, all: 80 } })); expect(Date.now() - t).toBeGreaterThan(60); }
    // Signs of life alone do not keep it going for ever.
    const forever = (async (_: string, init: RequestInit) => new Response(new ReadableStream({ async pull(c) { await new Promise((d) => setTimeout(d, 5)); if (init.signal!.aborted) c.error(new Error('gone')); else c.enqueue(new TextEncoder().encode(': waiting\n\n')); } }), { headers: { 'content-type': 'text/event-stream' } })) as unknown as typeof fetch;
    expect((await ask(base({ fetch: forever, patience: { quiet: 1000, all: 60 } }))).failure?.kind).toBe('timeout');
  });
  it('can break off, or bring bad news halfway', async () => {
    expect(await ask(base({ fetch: stream([chunk('It was')], 'break') }))).toMatchObject({ text: 'It was', end: 'lost', failure: { kind: 'busy' } });
    const bad = `data: ${JSON.stringify({ error: { code: 429, message: 'slow down', metadata: { error_type: 'rate_limit_exceeded' } }, choices: [{ delta: { content: '' }, finish_reason: 'error' }] })}\n\n`;
    expect(await ask(base({ fetch: stream([chunk('It was'), bad]) }))).toMatchObject({ text: 'It was', end: 'lost', failure: { kind: 'rate' } });
    expect((await ask(base({ fetch: stream([chunk('', 'error')]) }))).failure?.kind).toBe('busy');
    for (const [error, kind] of [[{ code: 'server_error', message: 'Oh' }, 'busy'], [{ code: 'rate_limit_exceeded', type: 'tokens', message: 'Oh' }, 'rate']] as const) expect((await ask(base({ fetch: stream([`data: ${JSON.stringify({ error })}\n\n`]) }))).failure?.kind).toBe(kind);
    // As OpenRouter documents it: around a part of the answer, or beside it.
    const error = { code: 502, message: 'Provider disconnected', metadata: { error_type: 'provider_unavailable' } }, part = { message: { content: 'It was' }, finish_reason: 'error' };
    for (const body of [{ error, choices: [part] }, { choices: [{ ...part, error }] }]) expect(await ask(base({ whole: true, fetch: one(json(200, body)) }))).toMatchObject({ text: 'It was', end: 'lost', failure: { kind: 'busy' } });
  });
  it('can be nothing, or nonsense', async () => {
    expect((await ask(base({ fetch: stream([chunk('', 'stop')]) }))).failure?.kind).toBe('empty');
    expect((await ask(base({ fetch: stream([chunk('<think>What would Gur say', 'length')]) }))).failure?.kind).toBe('empty');
    expect((await ask(base({ fetch: stream([chunk('', 'content_filter')]) }))).failure?.kind).toBe('refused');
    expect((await ask(base({ fetch: stream(['data: {broken\n\n']) }))).failure?.kind).toBe('empty');
    expect((await ask(base({ fetch: one(new Response('<html>Hello</html>', { status: 200, headers: { 'content-type': 'text/html' } })) }))).failure?.kind).toBe('garbled');
    expect((await ask(base({ fetch: one(json(200, { hello: 1 })) }))).failure?.kind).toBe('garbled');
  });
  it('leaves no timer behind', async () => {
    vi.useFakeTimers();
    try { await ask(base({ fetch: one(json(500, {})) })); expect(vi.getTimerCount()).toBe(0); } finally { vi.useRealTimers(); }
  });
});

describe('what goes wrong', () => {
  const cases: [Trouble, number, unknown, RegExp][] = [
    ['key', 401, { error: { code: 401, message: 'User not found.' } }, /did not accept the key/],
    ['key', 400, { error: { message: 'API key not valid. Please pass a valid API key.' } }, /did not accept the key/],
    ['credit', 402, { error: { code: 402, message: 'Insufficient credits' } }, /no credit left/],
    ['credit', 403, { error: { code: 403, message: 'Key limit exceeded (total limit).' } }, /spending limit/],
    ['credit', 429, { error: { type: 'insufficient_quota', message: 'You exceeded your current quota' } }, /no credit left/],
    ['credit', 403, { error: { code: 403, message: 'Nope', metadata: { limit_source: 'openrouter_key_limit' } } }, /spending limit/],
    ['credit', 402, { error: { code: 402, message: 'Too much', metadata: { reason: 'weight_exceeds_budget', limit_source: 'openrouter_credits' } } }, /no credit left/],
    ['rate', 402, { error: { code: 402, message: 'This request would exceed your available credits given your current in-flight requests.', metadata: { limit_source: 'openrouter_in_flight_budget' } } }, /Wait a minute/],
    ['refused', 403, { error: { code: 403, message: 'Request blocked: prompt injection patterns detected', metadata: { patterns: ['x'] } } }, /would not answer this/],
    ['rate', 429, { error: { code: 429, message: 'Rate limit exceeded' } }, /too many questions/],
    ['model', 404, { error: { message: 'model "x" not found, try pulling it first' } }, /does not know the model/],
    ['model', 400, { error: { code: 400, message: 'x/y is not a valid model ID' } }, /does not know the model/],
    ['model', 400, { error: { code: 'model_not_found', message: 'Nope' } }, /does not know the model/],
    ['stream', 400, { error: { message: 'stream is not supported' } }, /all at once/],
    ['timeout', 408, { error: { message: 'timed out' } }, /too long/],
    ['busy', 503, { error: { message: 'No provider' } }, /has a problem at the moment/],
    ['busy', 502, '<html>Bad gateway</html>', /has a problem at the moment/],
    ['key', 400, [{ error: { code: 400, message: 'API key not valid. Please pass a valid API key.', status: 'INVALID_ARGUMENT' } }], /did not accept the key/],
    ['model', 400, { object: 'error', message: 'Invalid model: x', type: 'invalid_model', code: '1500' }, /does not know the model/],
    ['other', 422, { detail: [{ loc: ['body'], msg: 'Field required' }] }, /Field required/],
    ['other', 404, { error: { code: 404, message: 'No endpoints found matching your data policy.' } }, /data policy/],
    ['rate', 429, { error: { code: 429, message: 'Rate limit exceeded: free-models-per-day. Add 10 credits.' } }, /Add 10 credits/],
    ['rate', 429, { error: { code: 429, status: 'RESOURCE_EXHAUSTED', message: 'You exceeded your current quota, please check your plan and billing details. Please retry in 34s.' } }, /too many questions.*retry in 34s/],
    ['other', 400, { error: { message: 'Unknown error from upstream provider' } }, /upstream/],
    ['credit', 429, { error: { type: 'billing_not_active', message: 'Your account is not active.' } }, /no credit left/],
    ['other', 400, { error: { code: 'unsupported_parameter', message: "Unsupported parameter: 'max_tokens' is not supported with this model." } }, /Unsupported parameter/],
    ['other', 400, { error: { code: 'model_terms_required', message: 'The model x requires terms acceptance.' } }, /terms acceptance/],
    ['busy', 500, { error: { message: 'model requires more system memory (8.4 GiB)' } }, /8\.4 GiB/],
    ['refused', 403, { error: { code: 403, message: 'Flagged by moderation' } }, /would not answer this/],
    ['other', 418, { error: 'I am a teapot' }, /did not take the question.*teapot/],
  ];
  for (const [kind, status, body, says] of cases) it(`${status}: ${kind}, ${JSON.stringify(body).slice(0, 60)}`, async () => {
    const fetch = vi.fn(one(json(status, body))), r = await ask(base({ fetch }));
    expect(r).toMatchObject({ text: '', failure: { kind } });
    expect(explain(r.failure!, whereOf(OPENROUTER, 'x/y', true, 'https://a.example'))).toMatch(says);
    // Whether to pay for a second try is for the reader to say.
    expect(fetch).toHaveBeenCalledTimes(1);
  });
  it('a browser that would not send it, or could not', async () => {
    const blocked = await ask(base({ fetch: one(new TypeError('Failed to fetch')) }));
    expect(blocked.failure?.kind).toBe('blocked');
    let calls = 0;
    expect((await ask(base({ fetch: one(new TypeError('Failed to fetch')), online: () => calls++ === 0 }))).failure?.kind).toBe('offline');
    const at = (base: string, origin: string): string => explain(blocked.failure!, whereOf(base, 'm', true, origin));
    expect(at(OPENROUTER, 'https://a.example')).not.toMatch(/Ollama/);
    expect(at(HOME, 'https://a.example')).toMatch(/OLLAMA_ORIGINS set to https:\/\/a\.example/);
    expect(at(HOME, 'null')).toMatch(/opened as a file/);
    expect(explain({ kind: 'offline', detail: '' }, whereOf(OPENROUTER, 'm', true, ''))).toMatch(/You are offline/);
    expect(explain({ kind: 'key', detail: '' }, whereOf(OPENROUTER, 'm', false, ''))).toMatch(/none has been entered/);
  });
  it('never says the key, even when the provider does', async () => {
    for (const said of [`Bad key ${KEY}`, 'Incorrect key: sk-or-v1-0123*****cdef', `Bearer ${KEY}`, `abc${KEY}`, 'x'.repeat(60)]) for (const status of [400, 401, 403, 418, 500]) {
      const r = await ask(base({ fetch: one(json(status, { error: { message: said } })) }));
      const all = JSON.stringify(r) + explain(r.failure!, whereOf(OPENROUTER, 'm', true, ''));
      expect(all).not.toMatch(/0123|sk-or|x{40}/);
    }
    // Keys of small providers look like nothing in particular.
    expect(redact('No such key: tulip-7. Try another.', 'tulip-7')).toBe('No such key: [key]. Try another.');
    expect(redact('Got Bearer tulip7 instead', null)).toBe('Got [key] instead');
    expect(redact('a \u202e b\u0000c', null)).toBe('a b c');
    expect(redact(`No ${'Meta-Llama-3.1-8B-Instruct-Q4_K_M.gguf'} and ${'y'.repeat(40)}`, null, 'Meta-Llama-3.1-8B-Instruct-Q4_K_M.gguf')).toBe('No Meta-Llama-3.1-8B-Instruct-Q4_K_M.gguf and [key]');
    expect(classify(418, { error: { message: 'word '.repeat(100) } }, null).detail.length).toBeLessThanOrEqual(201);
  });
});

describe('the address', () => {
  it('has to be HTTPS, except on this computer', () => {
    for (const x of ['http://example.com/v1', 'http://192.168.1.5:11434/v1', 'http://localhost.example.com', 'ftp://example.com', 'javascript:alert(1)', 'file:///etc', 'openrouter.ai', '', 'http://[::1]:11434/v1', 'https://user:pass@example.com', 'https://example.com/?key=1', 'https://example.com/#x']) expect(readBase(x), x).toHaveProperty('wrong');
    expect(readBase(' https://example.com/v1/ ')).toEqual({ base: 'https://example.com/v1' });
    expect(readBase('https://example.com/v1/chat/completions')).toEqual({ base: 'https://example.com/v1' });
    expect(readBase('http://localhost:11434/v1')).toEqual({ base: HOME });
    for (const x of ['localhost:11434', 'localhost:11434/', 'http://localhost:11434', 'http://localhost:11434/v1/chat/completions/', 'localhost:11434/v1/models']) expect(readBase(x), x).toEqual({ base: HOME });
    // What is kept is read the same way again.
    for (const x of ['https://example.com/v1//chat/completions', 'https://example.com//', 'localhost:1']) { const r = readBase(x) as { base: string }; expect(readBase(r.base), x).toEqual(r); }
    expect(readBase(OPENROUTER)).toEqual({ base: OPENROUTER });
  });
  it('is remembered without a key, and another one has to be agreed to anew', () => {
    const s = new Box(), start = loadSettings(s);
    expect(start).toEqual({ base: OPENROUTER, model: DEFAULT_MODEL, whole: false, agreed: null });
    const moved = moveTo({ ...start, agreed: OPENROUTER, whole: true }, HOME, DEFAULT_MODEL);
    // The model suggested for one address means nothing at another.
    expect(moved).toEqual({ base: HOME, model: '', whole: false, agreed: null });
    saveSettings(s, { ...moved, model: 'llama', agreed: HOME });
    expect(loadSettings(s)).toEqual({ base: HOME, model: 'llama', whole: false, agreed: HOME });
    for (const bad of ['{', '{"base":"http://evil.example","model":"m"}', '[]', 'null', '{"base":5}']) { s.map.set('interview:settings', bad); expect(loadSettings(s)).toEqual(start); }
    s.shut = true;
    saveSettings(s, start);
    expect(loadSettings(null)).toEqual(start);
  });
});

describe('the key', () => {
  it('stays in the tab unless it is to be remembered', () => {
    const tab = new Box(), device = new Box(), ring = new Keyring(tab, device);
    ring.put(OPENROUTER, KEY, false);
    expect(tab.text).toContain(KEY); expect(device.text).not.toContain(KEY);
    expect(ring.get(OPENROUTER)).toBe(KEY); expect(ring.remembered(OPENROUTER)).toBe(false);
    expect(new Keyring(new Box(), device).get(OPENROUTER)).toBeNull();
    ring.put(OPENROUTER, KEY, true);
    expect(tab.text).not.toContain(KEY); expect(device.text).toContain(KEY);
    expect(ring.remembered(OPENROUTER)).toBe(true);
    expect(new Keyring(new Box(), device).get(OPENROUTER)).toBe(KEY);
    // Not remembering it any more takes it off the device.
    ring.put(OPENROUTER, KEY, false);
    expect(device.text).not.toContain(KEY);
  });
  it('is forgotten everywhere at once', () => {
    const tab = new Box(), device = new Box(), ring = new Keyring(tab, device), told: string[] = [];
    device.setItem = (k, v): void => { told.push(`${k}=${v}`); device.map.set(k, v); };
    ring.put(OPENROUTER, KEY, true);
    ring.forgetEverywhere(5);
    expect(ring.get(OPENROUTER)).toBeNull(); expect(tab.text + device.text).toBe('[][]');
    expect(told.at(-1)).toBe(`${FORGOTTEN}=5`);
  });
  it('is given out only for the address it was entered for, and is thrown away when that changes', () => {
    for (const remember of [false, true]) for (const other of [HOME, 'https://openrouter.ai/api/v2', 'https://openrouter.ai.example/api/v1', `${OPENROUTER}/`]) {
      const tab = new Box(), device = new Box(), ring = new Keyring(tab, device);
      ring.put(OPENROUTER, KEY, remember);
      expect(ring.get(other)).toBeNull(); expect(ring.remembered(other)).toBe(false);
      // Only asking does not lose it: another tab may be at another address.
      expect(ring.get(OPENROUTER)).toBe(KEY);
      ring.keepOnly(OPENROUTER); expect(ring.get(OPENROUTER)).toBe(KEY);
      ring.keepOnly(other); expect(tab.text + device.text).not.toContain(KEY); expect(ring.get(OPENROUTER)).toBeNull();
    }
  });
  it('lasts as long as the page where the browser keeps nothing', () => {
    const shut = new Box(); shut.shut = true;
    for (const [a, b] of [[null, null], [shut, shut]] as const) {
      const ring = new Keyring(a, b);
      ring.put(OPENROUTER, KEY, true);
      expect(ring.get(OPENROUTER)).toBe(KEY); expect(ring.remembered(OPENROUTER)).toBe(false);
      ring.forget();
      expect(ring.get(OPENROUTER)).toBeNull();
    }
    const damaged = new Box(); damaged.map.set('interview:key', '{"base":');
    expect(new Keyring(damaged, null).get(OPENROUTER)).toBeNull();
  });
  it('has to be fit for a header', () => {
    expect(readKey(`  ${KEY}\n`)).toBe(KEY); expect(readKey(`Bearer ${KEY}`)).toBe(KEY);
    for (const x of ['', ' ', 'two words', 'a\r\nX-Evil: 1', '\u0141', 'x'.repeat(513)]) expect(readKey(x), x).toBeNull();
  });
});

describe('signing in with OpenRouter', () => {
  const trip = { remember: true, search: '?seed=5&century=3', state: { id: '5-abc' } };
  it('makes the challenge that RFC 7636 gives as its example', async () => {
    expect(await challengeOf('dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk', crypto)).toBe('E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM');
  });
  it('sends the challenge and keeps the secret', async () => {
    const tab = new Box(), url = new URL((await setOut(tab, crypto, 'https://a.example/game/', LABEL, trip))!), kept = JSON.parse(tab.getItem('interview:signin')!) as { verifier: string };
    expect(url.origin + url.pathname).toBe(AUTHORIZE);
    expect(Object.fromEntries(url.searchParams)).toEqual({ callback_url: 'https://a.example/game/', code_challenge: await challengeOf(kept.verifier, crypto), code_challenge_method: 'S256', limit: '2', expiration: '30-days', key_label: 'The 1,000-Year Village' });
    expect(kept.verifier).toMatch(/^[\w-]{43}$/); expect(url.href).not.toContain(kept.verifier);
    const other = new Box(); await setOut(other, crypto, 'https://a.example/', LABEL, trip);
    expect(other.text).not.toContain(kept.verifier);
    const shut = new Box(); shut.shut = true;
    expect(await setOut(shut, crypto, 'https://a.example/', LABEL, trip)).toBeNull(); expect(await setOut(null, crypto, 'https://a.example/', LABEL, trip)).toBeNull();
  });
  it('comes back once with a code, to where the reader was', async () => {
    const tab = new Box(); await setOut(tab, crypto, 'https://a.example/', LABEL, trip);
    expect(comeBack('?seed=5', tab)).toEqual({ kind: 'none' }); expect(tab.map.size).toBe(1);
    const back = comeBack('?code=abc', tab);
    expect(back).toMatchObject({ kind: 'code', code: 'abc', pending: trip });
    // The secret is used up, so the same address does nothing the second time. Nor does a code that nobody here asked for.
    expect(tab.map.size).toBe(0);
    expect(comeBack('?code=abc', tab)).toEqual({ kind: 'refused', pending: null }); expect(comeBack('?code=abc', null)).toEqual({ kind: 'refused', pending: null });
    await setOut(tab, crypto, 'https://a.example/', LABEL, trip);
    expect(comeBack('?error=access_denied', tab)).toMatchObject({ kind: 'refused', pending: trip });
    // The page's own addresses come with a note.
    await setOut(tab, crypto, 'https://a.example/', LABEL, trip); expect(comeBack('', tab, { id: 'x' })).toEqual({ kind: 'none' }); tab.map.clear();
    // Sent back with nothing at all: still to where the reader was. Without a sign-in under way, a bare address is only an address.
    expect(comeBack('', tab)).toEqual({ kind: 'none' }); expect(comeBack('', null)).toEqual({ kind: 'none' });
    await setOut(tab, crypto, 'https://a.example/', LABEL, trip);
    expect(comeBack('', tab)).toMatchObject({ kind: 'refused', pending: trip }); expect(tab.map.size).toBe(0);
    await setOut(tab, crypto, 'https://a.example/', LABEL, { ...trip, search: '' });
    expect(comeBack('', tab)).toEqual({ kind: 'none' }); expect(comeBack('?code=abc', tab)).toMatchObject({ kind: 'code' });
  });
  it('changes the code for a key', async () => {
    const f = vi.fn(one(json(200, { key: KEY, user_id: null })));
    expect(await exchange('abc', 'secret', { fetch: f, online: () => true })).toEqual({ key: KEY });
    const [url, init] = f.mock.calls[0]!;
    expect(url).toBe(EXCHANGE); expect(EXCHANGE).toBe('https://openrouter.ai/api/v1/auth/keys');
    expect(JSON.parse(String(init!.body))).toEqual({ code: 'abc', code_verifier: 'secret', code_challenge_method: 'S256' });
    expect(init).toMatchObject({ method: 'POST', redirect: 'error', credentials: 'omit', referrerPolicy: 'no-referrer' });
  });
  it('says so when that does not work', async () => {
    const go = async (f: typeof fetch, up = true): Promise<string> => { const r = await exchange('abc', 'secret', { fetch: f, online: () => up }); return 'failure' in r ? explainSignIn(r.failure) : 'signed in'; };
    for (const [r, says] of [[json(400, { error: { code: 400, message: 'Invalid code' } }), /once more/], [json(403, { error: { code: 403, message: 'Invalid code_verifier' } }), /once more/], [json(500, {}), /in a minute/], [json(200, { nokey: 1 }), /once more/], [json(200, { key: 'two words' }), /once more/], [new TypeError('no'), /could not get through/]] as const) expect(await go(one(r))).toMatch(says);
    expect(await go(one(json(200, {})), false)).toMatch(/offline/);
  });
  it('is offered only where OpenRouter can send somebody back to', () => {
    const tab = new Box();
    expect(canSignIn({ protocol: 'https:', hostname: 'a.example' }, tab)).toBe(true); expect(canSignIn({ protocol: 'http:', hostname: 'localhost' }, tab)).toBe(true);
    expect(canSignIn({ protocol: 'http:', hostname: 'a.example' }, tab)).toBe(false); expect(canSignIn({ protocol: 'file:', hostname: '' }, tab)).toBe(false); expect(canSignIn({ protocol: 'https:', hostname: 'a.example' }, null)).toBe(false);
  });
});

describe('text from outside', () => {
  it('loses whatever cannot be seen, and nothing else', () => {
    expect(tidyQuestion('  Who\tare\n\nyou\u202e?\u200b ')).toBe('Who are you?'); expect(tidyQuestion('\u{1f41f}'.repeat(400))).toBe('\u{1f41f}'.repeat(300));
    const say = (x: string): string => tidyAnswer(x, 'Gur').text;
    expect(say('<b onclick="x()">Hi</b> <script>alert(1)</script>')).toBe('<b onclick="x()">Hi</b> <script>alert(1)</script>');
    expect(say('<think>He is stern.</think>\n\nNo.')).toBe('No.'); expect(say('<think>He is')).toBe('');
    expect(say('**Gur Staikar:** No.')).toBe('No.'); expect(say('Gur: "No."')).toBe('No.'); expect(say('Listen: no.')).toBe('Listen: no.');
    expect(say('\u201cNo.\u201d')).toBe('No.'); expect(say('"No," she said, "never."')).toBe('"No," she said, "never."');
    expect(say('a\u202eb\u{e0041}c\u0007')).toBe('abc'); expect(say('One.\n\n\n\nTwo.')).toBe('One.\n\nTwo.');
    expect(say('Two\u202fgoats.\u2028Three.')).toBe('Two goats.\nThree.'); expect(say('He is stern.</think>\nNo.')).toBe('No.');
    // What a villager does is not what a villager says.
    for (const [x, y] of [['*wipes hands* Aye.', 'Aye.'], ['Aye. *looks away* No.', 'Aye. No.'], ['*sighs', ''], ['*Aye.*', 'Aye.'], ['It was *very* good.', 'It was very good.'], ['I **never** said *that thing*.', 'I never said that thing.'], ['*shrugs*\nWell. *He* knows.', 'Well. He knows.'], ['2 * 3', '2 * 3'], ['* one\n* two', '* one\n* two'],
      ['*The Griavey Register* says otherwise.', 'The Griavey Register says otherwise.'], ['**Ega Thovun** killed her.', 'Ega Thovun killed her.'], ['Ask the elder. **Nun Grunand** will tell you.', 'Ask the elder. Nun Grunand will tell you.'], ['No. *Nobody here* asks.', 'No. Nobody here asks.'],
      ['The Tooth. *that* is what I mean.', 'The Tooth. that is what I mean.'], ['*sighs* Aye.', 'Aye.'], ['Aye.\n*Gur looks at the sea*', 'Aye.'], ['**Aye**', 'Aye'],
      ['*The Yellow Witness*', 'The Yellow Witness'], ['We had one law.\n*Nobody eats the gull*\nThat was it.', 'We had one law.\nNobody eats the gull\nThat was it.'], ["*sighs* 'Twas my mother.", "'Twas my mother."], ['*sighs* ...Aye.', '...Aye.'],
      ['(sighs) Aye.', 'Aye.'], ['[looks away]\nNo.', 'No.'], ['_sighs_ Aye.', 'Aye.'], ['(or so they say) it was cold.', '(or so they say) it was cold.'],
      ['Gur said it plainly: never go.', 'Gur said it plainly: never go.'], ['Gur Staikar the Second: Aye.', 'Aye.']] as const) expect(say(x)).toBe(y);
  });
  it('is cut into events the way the standard says', () => {
    const e = new Events();
    expect([...e.push('data: a\r'), ...e.push('\ndata:b\n'), ...e.push('\r\n')]).toEqual(['a\nb']); expect(e.push('event: x\nid: 1\ndata: c', true)).toEqual(['c']);
  });
});
