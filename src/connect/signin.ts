/**
 * "Sign in with OpenRouter": OAuth with PKCE. The page makes up a secret and sends only its SHA-256. OpenRouter sends the
 * reader back with a code, and the code can be changed for a key only by whoever has the secret, which is this tab.
 * That is also why no `state` is sent: a code slipped in by somebody else does not fit the secret, and gives nothing.
 */
import type { Store } from '../save/shelf.ts';
import { OPENROUTER } from './base.ts';
import { readKey } from './keys.ts';
import { classify, type Failure } from './trouble.ts';

export const AUTHORIZE = 'https://openrouter.ai/auth', EXCHANGE = `${OPENROUTER}/auth/keys`;
/** In dollars and days. OpenRouter fills them in on its form, where the reader can change them. Left out, there would be no limit and no end. */
export const LIMIT = 2, DAYS = 30;
/** What the key is called in the reader's account, so that it can be found there and thrown out. */
export const LABEL = 'The 1,000-Year Village';
const KEY = 'interview:signin', PATIENCE = 30_000;

export interface Pending { verifier: string; remember: boolean; /** Where the reader was: the end of the address, and what the browser had noted with it. */ search: string; state: unknown }
type Crypt = Pick<Crypto, 'getRandomValues'> & { subtle: Pick<SubtleCrypto, 'digest'> };

const base64url = (b: Uint8Array): string => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const makeVerifier = (c: Crypt): string => base64url(c.getRandomValues(new Uint8Array(32)));
export const challengeOf = async (verifier: string, c: Crypt): Promise<string> => base64url(new Uint8Array(await c.subtle.digest('SHA-256', new TextEncoder().encode(verifier))));

/** OpenRouter sends people back only to HTTPS, or to this computer. Browsers give no SHA-256 to other pages either. */
export const canSignIn = (page: { protocol: string; hostname: string }, tab: Store | null): boolean => tab !== null && (page.protocol === 'https:' || (page.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(page.hostname)));

/** Notes where the reader is, and gives the address to send them to. Null if the browser keeps nothing. */
export async function setOut(tab: Store | null, c: Crypt, callback: string, p: Omit<Pending, 'verifier'>): Promise<string | null> {
  const verifier = makeVerifier(c), url = new URL(AUTHORIZE);
  url.searchParams.set('callback_url', callback);
  url.searchParams.set('code_challenge', await challengeOf(verifier, c));
  url.searchParams.set('code_challenge_method', 'S256');
  url.searchParams.set('limit', String(LIMIT));
  url.searchParams.set('expiration', `${DAYS}-days`);
  url.searchParams.set('key_label', LABEL);
  try { if (!tab) return null; tab.setItem(KEY, JSON.stringify({ verifier, ...p } satisfies Pending)); } catch { return null; }
  return url.href;
}

export type Return = { kind: 'none' } | { kind: 'refused'; pending: Pending | null } | { kind: 'code'; code: string; pending: Pending };
/** What an address says after OpenRouter has sent somebody back to it. The note is used once, whatever comes of it. */
export function comeBack(search: string, tab: Store | null, state: unknown = null): Return {
  const q = new URLSearchParams(search), code = q.get('code');
  // How OpenRouter sends back somebody who said no is not written anywhere. It may be with nothing at all.
  const bare = code === null && !q.has('error');
  // The page itself always notes something with an address, so one with a note is not from there.
  if (bare && (search !== '' || state !== null)) return { kind: 'none' };
  let pending: Pending | null = null;
  try {
    const x = JSON.parse(tab?.getItem(KEY) ?? 'null') as Pending | null;
    if (x && typeof x.verifier === 'string' && typeof x.search === 'string') pending = { verifier: x.verifier, remember: x.remember === true, search: x.search, state: x.state ?? null };
    if (bare && !pending?.search) return { kind: 'none' };
    tab?.removeItem(KEY);
  } catch { if (bare) return { kind: 'none' }; /* there was none that could be read */ }
  return code && pending ? { kind: 'code', code, pending } : { kind: 'refused', pending };
}

/** Change the code for a key. */
export async function exchange(code: string, verifier: string, o: { fetch: typeof fetch; online: () => boolean }): Promise<{ key: string } | { failure: Failure }> {
  const fail = (kind: Failure['kind']): { failure: Failure } => ({ failure: { kind, detail: '' } }), gate = new AbortController(), late = setTimeout(() => gate.abort(), PATIENCE);
  try {
    if (!o.online()) return fail('offline');
    const res = await o.fetch(EXCHANGE, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code, code_verifier: verifier, code_challenge_method: 'S256' }),
      signal: gate.signal, redirect: 'error', credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store',
    });
    const body = await res.json().catch(() => null) as { key?: unknown } | null;
    if (!res.ok) return { failure: classify(res.status, body, null) };
    const key = typeof body?.key === 'string' ? readKey(body.key) : null;
    return key ? { key } : fail('garbled');
  } catch { return fail(gate.signal.aborted ? 'timeout' : o.online() ? 'blocked' : 'offline'); } finally { clearTimeout(late); }
}
export function explainSignIn(f: Failure): string {
  switch (f.kind) {
    case 'offline': return 'You are offline, so the sign-in could not be finished. Sign in again when you are back.';
    case 'blocked': return 'The browser could not get through to openrouter.ai to finish the sign-in. Try again, or enter a key by hand.';
    case 'timeout': case 'busy': case 'rate': return 'OpenRouter took too long to finish the sign-in. Try again in a minute.';
    default: return 'OpenRouter did not finish the sign-in. The code it gave may have been used or have expired. Sign in once more, or enter a key by hand.';
  }
}
