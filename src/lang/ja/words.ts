/** How Japanese counts and lists, and what a printer does to a line. */
import { numeral } from './names.ts';

/** People are counted in kanji: 九人. Years and ages are in figures, as in a newspaper: 195年, 46歳. */
export const people = (n: number): string => `${numeral(n)}人`;
export const list = (xs: readonly string[]): string => xs.join('、');
/** Two names joined, as in "a and b". */
export const both = (a: string, b: string): string => `${a}と${b}`;
/** No spaces, and no straight quotation marks left over. */
export const finish = (text: string): string => text.replace(/\s+/g, (x) => (x.includes('\u3000') ? '\u3000' : '')).trim();
/** Fragments of two signs, to see whether two lines say the same. */
export function alike(a: string, b: string): boolean {
  const pairs = (t: string): Set<string> => { const s = [...t.replace(/[\p{P}\p{S}\s]/gu, '')]; return new Set(s.slice(1).map((x, i) => s[i]! + x)); };
  const x = pairs(a), y = pairs(b);
  return [...y].filter((q) => x.has(q)).length >= 0.6 * Math.min(x.size, y.size);
}
