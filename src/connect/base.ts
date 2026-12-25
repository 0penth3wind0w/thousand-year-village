/** Which address the questions go to, and with which model. */
import type { Store } from '../save/shelf.ts';

export const OPENROUTER = 'https://openrouter.ai/api/v1';
/** Seen on OpenRouter's own pages in December 2026, at about $0.20 for a million tokens in and $1.20 for a million out. */
export const DEFAULT_MODEL = 'openai/gpt-5.6-luna';

const LOCAL = ['localhost', '127.0.0.1'];
export type Read = { base: string } | { wrong: string };
/**
 * An address as somebody typed or pasted it. HTTPS only, except for this computer. The page's own rules (`vite.config.ts`) say the
 * same. What people copy from a manual is often a little more than the address, or a little less.
 */
export function readBase(text: string): Read {
  let url: URL;
  const typed = text.trim(), whole = /^(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(typed) ? `http://${typed}` : typed;
  try { url = new URL(whole); } catch { return { wrong: 'That is not a whole address. It should look like https://example.com/v1, or http://localhost:11434/v1.' }; }
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && LOCAL.includes(url.hostname))) {
    return { wrong: 'The address has to begin with https://. Only a server on this computer may use http://, as http://localhost or http://127.0.0.1.' };
  }
  if (url.username || url.password || url.search || url.hash) return { wrong: 'Leave out names, passwords and anything after a question mark. The key has a box of its own.' };
  const path = url.pathname.replace(/\/+$/, '').replace(/\/(chat\/completions|completions|models)$/, '').replace(/\/+$/, '');
  // Every server for one's own computer that speaks this language speaks it here.
  return { base: `${url.origin}${path || (LOCAL.includes(url.hostname) ? '/v1' : '')}` };
}
export const isLocal = (base: string): boolean => LOCAL.includes(new URL(base).hostname);
export const hostOf = (base: string): string => new URL(base).host;

export interface Settings {
  base: string; model: string;
  /** The server cannot send an answer piece by piece. */
  whole: boolean;
  /** The address for which the reader has read where the questions go. Another address has to be agreed to anew. */
  agreed: string | null;
}
/** Where the settings are kept. Other tabs are told when they change. */
export const SETTINGS = 'interview:settings';
const LONGEST_MODEL = 200;
const fresh = (): Settings => ({ base: OPENROUTER, model: DEFAULT_MODEL, whole: false, agreed: null });
export const readModel = (text: string): string => text.replace(/[\u0000-\u0020\u007f]+/g, '').slice(0, LONGEST_MODEL);

/** There is no key in the settings. See `keys.ts`. */
export function loadSettings(store: Store | null): Settings {
  try {
    const x = JSON.parse(store?.getItem(SETTINGS) ?? 'null') as Partial<Settings> | null, read = typeof x?.base === 'string' ? readBase(x.base) : null;
    if (!x || !read || !('base' in read) || typeof x.model !== 'string') return fresh();
    return { base: read.base, model: readModel(x.model), whole: x.whole === true, agreed: x.agreed === read.base ? read.base : null };
  } catch { return fresh(); }
}
export function saveSettings(store: Store | null, s: Settings): void {
  try { store?.setItem(SETTINGS, JSON.stringify({ base: s.base, model: s.model, whole: s.whole, agreed: s.agreed })); } catch { /* they hold until the page is closed */ }
}
/** Another address knows nothing of what was agreed, chosen or found out for the last one. */
export function moveTo(s: Settings, base: string, model: string): Settings {
  if (base === s.base) return { ...s, model, whole: model === s.model && s.whole };
  return { base, model: base !== OPENROUTER && model === DEFAULT_MODEL ? '' : model, whole: false, agreed: null };
}
