import type { Bank } from '../../../../../news/types.ts';
import { COMMON } from './common.ts';
import { FIRST } from './first.ts';
import { SECOND } from './second.ts';

/** `thing.umbrella.look`, `thing.umbrella.wing.tell` and so on, beside the lines that fit any object. */
function slots(): Bank {
  const out: Record<string, readonly string[]> = { ...COMMON };
  for (const [id, o] of [...Object.entries(FIRST), ...Object.entries(SECOND)]) {
    out[`thing.${id}.short`] = o.short; out[`thing.${id}.look`] = o.look; out[`thing.${id}.quote`] = o.quotes;
    if (o.woke) out[`thing.${id}.woke`] = o.woke;
    for (const [key, r] of Object.entries(o.r)) for (const part of ['fresh', 'old', 'tell'] as const) out[`thing.${id}.${key}.${part}`] = r[part];
  }
  return out;
}
export const OBJECT_LINES: Bank = slots();
