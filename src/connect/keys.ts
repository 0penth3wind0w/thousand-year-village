/**
 * The one place that holds the reader's key. It is kept together with the address it was entered for, and is given out for
 * that address only. Normally it lasts as long as the tab (sessionStorage). Only if asked for is it kept on the device.
 */
import type { Store } from '../save/shelf.ts';

export const KEY = 'interview:key';
/** Written and taken away again, so that other tabs hear of it. It holds no key. */
export const FORGOTTEN = 'interview:forgotten';
interface Held { base: string; key: string }

/** A key goes into a header, so it has to be one word of ordinary signs. Null if it is not. */
export function readKey(text: string): string | null {
  const key = text.trim().replace(/^Bearer\s+/i, '');
  return /^[\x21-\x7e]{1,512}$/.test(key) ? key : null;
}

export class Keyring {
  private readonly tab: Store | null;
  private readonly device: Store | null;
  /** Where the browser keeps nothing at all, the key lasts until the page is closed. */
  private page: Held | null = null;
  constructor(tab: Store | null, device: Store | null) { this.tab = tab; this.device = device; }

  put(base: string, key: string, remember: boolean): void {
    this.forget();
    const held: Held = { base, key }, text = JSON.stringify(held);
    if (remember && write(this.device, text)) return;
    if (!write(this.tab, text)) this.page = held;
  }
  /** The key for this address, and never one that was entered for another. */
  get(base: string): string | null { return [read(this.tab), read(this.device), this.page].find((h) => h?.base === base)?.key ?? null; }
  remembered(base: string): boolean { return read(this.tab)?.base !== base && read(this.device)?.base === base; }
  /** Throw away what was entered for any other address. Not while turning pages: another tab may just have moved on. */
  keepOnly(base: string): void {
    for (const s of [this.tab, this.device]) { const h = read(s); if (h && h.base !== base) try { s?.removeItem(KEY); } catch { /* it is not given out in any case */ } }
    if (this.page?.base !== base) this.page = null;
  }
  forget(): void {
    this.page = null;
    for (const s of [this.tab, this.device]) try { s?.removeItem(KEY); } catch { /* then it could not be written either */ }
  }
  /** Forget it here, and have the other tabs do the same. */
  forgetEverywhere(now: number): void {
    this.forget();
    try { this.device?.setItem(FORGOTTEN, String(now)); this.device?.removeItem(FORGOTTEN); } catch { /* the other tabs keep theirs until they are closed */ }
  }
}
function write(s: Store | null, text: string): boolean { try { s?.setItem(KEY, text); return s !== null; } catch { return false; } }
function read(s: Store | null): Held | null {
  try {
    const x = JSON.parse(s?.getItem(KEY) ?? 'null') as Held | null;
    return x && typeof x.base === 'string' && typeof x.key === 'string' && readKey(x.key) === x.key ? { base: x.base, key: x.key } : null;
  } catch { return null; }
}
