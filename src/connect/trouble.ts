/** What can go wrong between the page and a provider. How to say it is up to the language (`ui.trouble`). A key never gets into any of it. */

export type Trouble =
  | 'key' | 'credit' | 'rate' | 'model' | 'blocked' | 'offline' | 'timeout' | 'busy' | 'refused' | 'stream' | 'empty' | 'garbled' | 'other';
export interface Failure { kind: Trouble; /** What the provider said, without anything that looks like a key. */ detail: string }

/** Some providers repeat the key, or part of it, when they turn it down. */
export function redact(text: string, key: string | null, model = ''): string {
  const clean = (key ? text.split(key).join('[key]') : text).replace(/\b(?:sk|pk|key|gsk|xai|AIza)[-_][^\s"',]*/gi, '[key]').replace(/Bearer\s+\S+/gi, '[key]').replace(/[A-Za-z0-9_*.-]{32,}/g, (x) => (model.includes(x) ? x : '[key]'));
  const plain = clean.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]+/g, ' ').replace(/\s+/g, ' ').trim();
  return plain.length > 200 ? `${plain.slice(0, 200)}\u2026` : plain;
}

const record = (x: unknown): Record<string, unknown> => (typeof x === 'object' && x !== null ? x as Record<string, unknown> : {});
/**
 * The error in an answer, in the shape that OpenAI, OpenRouter and Ollama share. `source` is OpenRouter's word for which limit
 * was reached. It may also put the error beside a part of the answer, instead of around it.
 */
export function errorIn(body: unknown): { code: string; type: string; message: string; source: string } | null {
  // Gemini puts it in a list. Mistral, and whatever is built with FastAPI, puts nothing around it.
  const b = record(Array.isArray(body) ? body[0] : body), choices = b['choices'], detail = b['detail'], bare = !Array.isArray(choices) && (b['object'] === 'error' || typeof b['message'] === 'string');
  const e = b['error'] ?? record(Array.isArray(choices) ? choices[0] : null)['error'] ?? (bare ? b : Array.isArray(detail) ? record(detail[0])['msg'] : detail);
  if (e === undefined || e === null || e === '') return null;
  if (typeof e === 'string') return { code: '', type: '', message: e, source: '' };
  const x = record(e), meta = record(x['metadata']);
  return { code: String(x['code'] ?? ''), type: String(meta['error_type'] ?? x['type'] ?? x['status'] ?? ''), message: String(x['message'] ?? ''), source: String(meta['limit_source'] ?? '') };
}

export function classify(status: number, body: unknown, key: string | null, model = ''): Failure {
  const e = errorIn(body) ?? { code: '', type: '', message: '', source: '' }, said = `${e.code} ${e.type} ${e.message}`;
  const as = (kind: Trouble): Failure => ({ kind, detail: redact(e.message, key, model) });
  // An error in the middle of a stream comes with its own number.
  const n = status === 200 ? Number(e.code) || 0 : status;
  if (n === 401 || /\bauthentication\b/i.test(e.type) || /invalid_api_key/i.test(e.code) || (n === 400 && /api[ _-]?key/i.test(said))) return as('key');
  // Several questions at once, or shortly after each other, can hold all of a small credit for a moment.
  if (e.source === 'openrouter_in_flight_budget') return as('rate');
  if (n === 402 || /_(key_limit|credits|budget)$/.test(e.source) || /payment_required|insufficient_quota|insufficient (credit|balance|funds)/i.test(said) || /billing/i.test(n === 429 ? `${e.code} ${e.type}` : said) || (n === 403 && /\b(budget|credits?|(spend|key)(ing)? limit|limit exceeded)\b/i.test(said))) return as('credit');
  if (n === 429 || /rate_limit/i.test(said)) return as('rate');
  // The name of the model is right, and only the provider can say what is in the way.
  if (/data policy|allowed providers|parameter/i.test(e.message) && [0, 400, 404, 422].includes(n) && !/\bstream/i.test(said)) return as('other');
  if (n === 404 || e.type === 'not_found' || ((n === 400 || n === 422 || n === 0) && /model/i.test(said) && /not[ _](a valid|found|exist|available|supported)|no such|unknown|invalid model|does not exist|no longer|decommissioned/i.test(said))) return as('model');
  if ((n === 400 || n === 422) && /\bstream/i.test(said) && /support|allow|must be false|unrecogni[sz]ed|unknown/i.test(said)) return as('stream');
  if (n === 408 || n === 504 || n === 524 || e.type === 'timeout') return as('timeout');
  if (n >= 500 || /overloaded|unavailable|server_error/i.test(said)) return as('busy');
  if (n === 403 || /content_policy|refusal|permission_denied/i.test(e.type)) return as('refused');
  return as('other');
}

/** What a language needs to know to say what went wrong. */
export interface Where {
  host: string; /** OpenRouter, which the game suggests. */ own: boolean; /** A server on this computer. */ local: boolean; model: string; hasKey: boolean; /** Where the page itself is, as a browser tells a server. */ origin: string;
}
/** An address that cannot be used: not an address at all, not a safe one, or more than an address. */
export type WrongAddress = 'incomplete' | 'insecure' | 'extra';
