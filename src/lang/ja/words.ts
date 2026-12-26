/** How Japanese counts and lists, how its verbs bend, and what a printer does to a line. */
import { numeral } from './names.ts';

/** People are counted in kanji: 九人. Years and ages are in figures, as in a newspaper: 195年, 46歳. */
export const people = (n: number): string => `${numeral(n)}人`;
export const list = (xs: readonly string[]): string => xs.join('、');
/** Two names joined, as in "a and b". */
export const both = (a: string, b: string): string => `${a}と${b}`;
/** No spaces. And where a whole family stands for a person, "the house of the house of Benton" is one house. */
export const finish = (text: string): string => text.replace(/([ァ-ヴー])家の家/g, '$1家').replace(/\s+/g, (x) => (x.includes('\u3000') ? '\u3000' : '')).trim();
/** Fragments of two signs, to see whether two lines say the same. */
export function alike(a: string, b: string): boolean {
  const pairs = (t: string): Set<string> => { const s = [...t.replace(/[\p{P}\p{S}\s]/gu, '')]; return new Set(s.slice(1).map((x, i) => s[i]! + x)); };
  const x = pairs(a), y = pairs(b);
  return [...y].filter((q) => x.has(q)).length >= 0.6 * Math.min(x.size, y.size);
}

/** What people do is kept in the dictionary form, and a line may want another. */
export type Form = 'て' | 'ない' | 'た' | 'なければ';
/** Verbs in る that only lose it, by what stands before: 見る, 食べる. The others bend like 切る, and so do a few that look otherwise. */
const WEAK = /(?:[いきぎしじちにひびぴみりえけげせぜてでねへべぺめれ]|[見寝着出似煮得経居])る$/, YET = /(?:しゃべ|かじ|にぎ|いじ|すべ|ひね|ののし|ふけ|はい)る$/;
const ROW: Record<string, readonly [a: string, te: string]> = { う: ['わ', 'っ'], つ: ['た', 'っ'], る: ['ら', 'っ'], く: ['か', 'い'], ぐ: ['が', 'い'], す: ['さ', 'し'], ぬ: ['な', 'ん'], ぶ: ['ば', 'ん'], む: ['ま', 'ん'] };
export function form(verb: string, f: Form): string {
  const end = verb.at(-1)!, stem = verb.slice(0, -1);
  const [no, te, soft] = /(?:^|[^ゆ])する$/.test(verb) ? [`${verb.slice(0, -2)}し`, `${verb.slice(0, -2)}し`, false] as const
    : /(?:^|[てでにへをが])くる$/.test(verb) ? [`${verb.slice(0, -2)}こ`, `${verb.slice(0, -2)}き`, false] as const
      : end === 'る' && WEAK.test(verb) && !YET.test(verb) ? [stem, stem, false] as const
        : [stem + ROW[end]![0], stem + (/(?:行|[てで]い)く$/.test(verb) ? 'っ' : ROW[end]![1]), 'ぐぬぶむ'.includes(end)] as const;
  return f === 'て' ? `${te}${soft ? 'で' : 'て'}` : f === 'た' ? `${te}${soft ? 'だ' : 'た'}` : f === 'ない' ? `${no}ない` : `${no}なければ`;
}
