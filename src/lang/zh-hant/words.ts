/** How Chinese counts and lists, and what a printer does to a line. */
import { numeral } from './names.ts';

/** Before a measure word two is 兩, and so are the first two hundred: 兩個人, 兩百年. Years and ages are in figures, as in a newspaper. */
export const count = (n: number): string => (n === 2 ? '兩' : numeral(n).replace(/^二(?=[百千])/, '兩'));
export const people = (n: number): string => `${count(n)}個人`;
export const list = (xs: readonly string[]): string => (xs.length < 2 ? xs[0] ?? '' : `${xs.slice(0, -1).join('、')}和${xs.at(-1)!}`);
/** No spaces. */
export const finish = (text: string): string => text.replace(/\s+/g, '').trim();
/** Fragments of two signs, to see whether two lines say the same. */
export function alike(a: string, b: string): boolean {
  const pairs = (t: string): Set<string> => { const s = [...t.replace(/[\p{P}\p{S}\s]/gu, '')]; return new Set(s.slice(1).map((x, i) => s[i]! + x)); };
  const x = pairs(a), y = pairs(b);
  return [...y].filter((q) => x.has(q)).length >= 0.6 * Math.min(x.size, y.size);
}
