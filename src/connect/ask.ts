/**
 * One question to an OpenAI-compatible /chat/completions address. It is sent once and never again by itself: whether to
 * pay for a second try is for the reader to say. `fetch` is handed in, so that tests need no network.
 */
import { tidyAnswer } from '../talk/hear.ts';
import type { Message } from '../talk/prompt.ts';
import type { End } from '../talk/visits.ts';
import { DEFAULT_MODEL, isLocal, OPENROUTER } from './base.ts';
import { classify, errorIn, type Failure, type Trouble } from './trouble.ts';

/** Enough for four sentences, for the suggested model, which does not think first. Many others do, and what they think counts. */
export const LONGEST_REPLY = 400, LONGEST_THOUGHT = 1600;
/** Those who have given the limit its newer name, and refuse the old one. Most servers at home know only the old one. */
const RENAMED = /^https:\/\/(openrouter\.ai|([\w-]+\.)?api\.openai\.com|[\w-]+\.(openai|cognitiveservices|services\.ai)\.azure\.com)\//;
/** Milliseconds: without a sign of life, and in all. A model on a slow computer has to be loaded first. */
export const PATIENCE = { quiet: 60_000, all: 180_000 };
const MOST_BYTES = 1_000_000;

export interface Ask {
  base: string; key: string | null; model: string; messages: readonly Message[]; /** Do not ask for a stream. */ whole: boolean;
  /** The first name of whoever answers, and the whole of it, as an answer may begin with them. */ first: string; name: string;
  signal: AbortSignal; heard: (text: string) => void; fetch: typeof fetch; online: () => boolean; patience?: { quiet: number; all: number };
}
/** What was heard, even if something went wrong after it. */
export interface Reply { text: string; end: End; failure: Failure | null }

export function requestBody(a: Pick<Ask, 'base' | 'model' | 'messages' | 'whole'>): Record<string, unknown> {
  const plain = a.base === OPENROUTER && a.model === DEFAULT_MODEL;
  return {
    model: a.model, messages: a.messages.map(({ role, content }) => ({ role, content })), stream: !a.whole, [RENAMED.test(`${a.base}/`) ? 'max_completion_tokens' : 'max_tokens']: plain ? LONGEST_REPLY : LONGEST_REPLY + LONGEST_THOUGHT,
    // The suggested model would otherwise spend the whole length on thinking.
    ...(plain ? { reasoning: { effort: 'none' } } : {}),
  };
}

/** Server-sent events. Lines may be cut anywhere, and lines that begin with a colon only say that somebody is still there. */
export class Events {
  private rest = '';
  private data: string[] = [];
  /** The events that have become whole. `last` when nothing more will come. */
  push(text: string, last = false): string[] {
    const out: string[] = [];
    this.rest += text;
    // A line break may be cut in two as well.
    const lines = this.rest.split(!last && this.rest.endsWith('\r') ? /\r\n|\n|\r(?!$)/ : /\r\n|\n|\r/);
    this.rest = last ? '' : lines.pop()!;
    for (const line of last ? [...lines, ''] : lines) {
      if (line === '') { if (this.data.length > 0) out.push(this.data.join('\n')); this.data = []; } else if (line.startsWith('data:')) this.data.push(line.slice(5).replace(/^ /, ''));
    }
    return out;
  }
}

const record = (x: unknown): Record<string, unknown> => (typeof x === 'object' && x !== null ? x as Record<string, unknown> : {});
/** What one piece says. Some servers send the text in parts, and some send the whole message in a stream. */
function piece(body: unknown): { text: string; finish: string | null; refused: boolean } {
  const choices = record(body)['choices'], c = record(Array.isArray(choices) ? choices[0] : null), m = record(c['delta'] ?? c['message']), t = m['content'];
  const text = typeof t === 'string' ? t : Array.isArray(t) ? t.map((x) => { const s = record(x)['text']; return typeof s === 'string' ? s : ''; }).join('') : '';
  return { text, finish: typeof c['finish_reason'] === 'string' ? c['finish_reason'] : null, refused: typeof m['refusal'] === 'string' && m['refusal'] !== '' };
}

export async function ask(a: Ask): Promise<Reply> {
  const gate = new AbortController(), given = a.patience ?? PATIENCE;
  // Nothing is heard of a whole answer until it is there, nor of a model that is still being loaded on this computer.
  const patience = a.whole || isLocal(a.base) ? { ...given, quiet: given.all } : given;
  let why: 'stopped' | 'timeout' | 'full' | null = null, raw = '', finish: string | null = null, refused = false;
  const stop = (x: 'stopped' | 'timeout' | 'full'): void => { why ??= x; gate.abort(); };
  const onStop = (): void => stop('stopped'), all = setTimeout(() => stop('timeout'), patience.all);
  let quiet = setTimeout(() => stop('timeout'), patience.quiet);
  const alive = (): void => { clearTimeout(quiet); quiet = setTimeout(() => stop('timeout'), patience.quiet); };
  const heard = (): string => tidyAnswer(raw, a.first, a.name).text;
  const failed = (f: Failure): Reply => { const text = heard(); return { text, end: text ? 'lost' : 'whole', failure: f }; };
  const only = (kind: Trouble): Reply => failed({ kind, detail: '' });
  const add = (body: unknown): Failure | null => {
    const p = piece(body);
    raw += p.text; finish = p.finish ?? finish; refused ||= p.refused;
    const t = p.text ? tidyAnswer(raw, a.first, a.name) : null;
    if (t?.text) a.heard(t.text);
    // Bad news can come with a last piece of the answer.
    if (errorIn(body)) return classify(200, body, a.key, a.model);
    if (p.finish === 'error') return { kind: 'busy', detail: '' };
    // OpenRouter keeps thoughts apart from the answer. Elsewhere they may have come first, and only their end tells.
    if (t?.full && a.base === OPENROUTER) stop('full');
    return null;
  };
  a.signal.addEventListener('abort', onStop);
  try {
    if (a.signal.aborted) return { text: '', end: 'stopped', failure: null };
    if (!a.online()) return only('offline');
    const res = await a.fetch(`${a.base}/chat/completions`, {
      method: 'POST', body: JSON.stringify(requestBody(a)), headers: { 'Content-Type': 'application/json', ...(a.key ? { Authorization: `Bearer ${a.key}` } : {}) }, signal: gate.signal,
      // Never on to another address, with nothing of the browser's own, and leaving nothing behind.
      redirect: 'error', credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store',
    });
    alive();
    const streamed = res.ok && /event-stream/i.test(res.headers.get('content-type') ?? ''), events = new Events(), decoder = new TextDecoder();
    let text = '', bytes = 0, done = false;
    /** True when there is nothing more to wait for. */
    const take = (more: string, last: boolean): Failure | null => {
      for (const data of events.push(more, last)) {
        if (data.trim() === '[DONE]') { done = true; return null; }
        let body: unknown;
        try { body = JSON.parse(data); } catch { continue; }
        const f = add(body);
        if (f) return f;
        if (finish) done = true;
      }
      return null;
    };
    const reader = res.body?.getReader();
    while (reader && !done) {
      const { value, done: over } = await reader.read();
      alive();
      if (over) break;
      bytes += value.length;
      const more = decoder.decode(value, { stream: true });
      if (streamed) { const f = take(more, false); if (f) { stop('full'); return failed(f); } } else text += more;
      if (bytes > MOST_BYTES) { stop('full'); break; }
    }
    if (done) void reader?.cancel().catch(() => {});
    else if (streamed) { const f = take(decoder.decode(), true); if (f) return failed(f); }
    if (!streamed) {
      text += decoder.decode();
      let body: unknown = null;
      try { body = JSON.parse(text); } catch { if (res.ok) return only('garbled'); }
      if (!res.ok) return failed(classify(res.status, body, a.key, a.model));
      if (!Array.isArray(record(body)['choices']) && !errorIn(body)) return only('garbled');
      const f = add(body);
      if (f) return failed(f);
    }
  } catch {
    // The browser does not say whether a server was missing or did not allow this page.
    if (why === null) return only(a.online() ? (raw ? 'busy' : 'blocked') : 'offline');
  } finally {
    clearTimeout(all); clearTimeout(quiet);
    a.signal.removeEventListener('abort', onStop);
  }
  const { text, full } = tidyAnswer(raw, a.first, a.name);
  if (why === 'stopped') return { text, end: 'stopped', failure: null };
  if (why === 'timeout') return only('timeout');
  if (!text) return only(refused || finish === 'content_filter' ? 'refused' : 'empty');
  return { text, end: full || why === 'full' || finish === 'length' || (finish === null && !/[.!?\u2026"\u201d\u00bb\u3002\uff01\uff1f\u300d\u300f\uff09]\s*$/.test(text)) ? 'cut' : 'whole', failure: null };
}
