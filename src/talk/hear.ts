/**
 * What comes in from outside, made fit to be shown: a question from the reader, and an answer from a language model. The same rules serve
 * every language. A rule that rests on something only some scripts have, such as capitals or spaces, may leave a little too much standing
 * in the others, and never takes away what was said.
 */
import { LONGEST_ANSWER, LONGEST_QUESTION } from './visits.ts';

/** Control signs, marks that turn text around, and signs that cannot be seen. */
const HIDDEN = /[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]|[\u{e0000}-\u{e0fff}]/gu;
/** Spaces that hold a line together stay where French puts them: before high marks, inside its quotation marks, and between digits. */
const spaces = (s: string): string => s.replace(/[\u00a0\u202f]/g, (x, at: number) => (/[;:!?\u00bb%]/.test(s[at + 1] ?? '') || s[at - 1] === '\u00ab' || (/\d/.test(s[at - 1] ?? '') && /\d/.test(s[at + 1] ?? '')) ? x : ' '));
export const tidyQuestion = (s: string): string => [...spaces(s).replace(/[^\S\u00a0\u202f]+/g, ' ').replace(HIDDEN, '').trim()].slice(0, LONGEST_QUESTION).join('').trim();

const CJK = /[\u3000-\u30ff\u3400-\u9fff\uf900-\ufaff\uff00-\uffef]/;
/** `first (stage direction)` in stars, by a script without capitals: a space or the end of the line has to follow, or it is only leaned on. */
const CAPITALLESS = /^\p{Lo}/u;

/** `full` once there is as much as will be shown. The rest is not worth waiting for. `name` is the whole name, in the order of its language. */
export function tidyAnswer(raw: string, first: string, name = first): { text: string; full: boolean } {
  let s = spaces(raw.replace(/\r\n?|[\u2028\u2029]/g, '\n').replace(/\t/g, ' ')).replace(/<think(?:ing)?>[\s\S]*?(?:<\/think(?:ing)?>|$)/gi, '')
    // Some servers send the end of the thoughts without their beginning.
    .replace(/^[\s\S]*<\/think(?:ing)?>/i, '').replace(HIDDEN, '').trim();
  // Some write the name in front, as in a play: the whole of it or a part, and nothing else.
  const cue = /^\**([\p{L}\p{M} \u30fb\u00b7\u2027'\u2019-]{1,60})\**\s*[:\uff1a]\**\s*/u.exec(s), whole = cue?.[1]!.trim() ?? '', [called, ...more] = whole.split(' ');
  if (cue && (whole === name || whole === first || (called === first && more.every((x) => x === 'the' || /^\p{Lu}/u.test(x))))) s = s.slice(cue[0].length);
  // In a Chinese or Japanese story the name may stand before the opening mark with nothing between them.
  else for (const x of [name, first]) if (new RegExp(`^${x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\u300c[^\u300c\u300d]*\u300d$`, 'u').test(s)) { s = s.slice(x.length); break; }
  const quoted = /^["\u201c]([^"\u201c\u201d]*)["\u201d]$/.exec(s) ?? /^\u00ab([^\u00ab\u00bb]*)\u00bb$/.exec(s) ?? /^\u300c([^\u300c\u300d]*)\u300d$/.exec(s) ?? /^\u300e([^\u300e\u300f]*)\u300f$/.exec(s);
  if (quoted) s = quoted[1]!.trim();
  // Stage directions stand at the start of a line or after a sentence, and begin small with a new sentence behind them, or name the speaker
  // and have the line to themselves. Everything else in stars is only leaned on, like a name, and stays without them.
  s = s.replace(/\uff0a/g, '*').replace(/(^|\n)_([^_\n]+)_(?=\s|$)/g, '$1*$2*');
  s = s.replace(/(^|\n|[.!?\u2026]\s+|[\u3002\uff01\uff1f\u300d]\s*)\*(?=[^\s*])([^*\n]*)(?:\*(?!\*)|$)([ \t\u3000]*)(?=(.?))/gu, (all, before: string, x: string, gone: string, next: string) => {
    const ends = next === '' || next === '\n', alone = ends && !/[.!?\u2026][ \t]+$/.test(before);
    if (CAPITALLESS.test(x)) return ends || gone !== '' || next === '\u300c' ? before : all;
    return (/^\p{Ll}/u.test(x) && (ends || /[\p{Lu}\p{N}"'\u2018\u2019\u201c\u00ab\u2026.\u2013\u2014-]/u.test(next))) || (alone && x.startsWith(`${first} `)) ? before : all;
  });
  s = s.replace(/(^|\n)[([]\p{Ll}[^()[\]\n]*[)\]][ \t]*(?=$|[\p{Lu}\n"\u201c\u00ab])/gu, '$1').trim();
  // The same in full width. If there is nothing else, it is what was said.
  s = s.replace(/(^|\n)[(\uff08]\p{Lo}[^()\uff08\uff09\n]*[)\uff09]\s*(?=[^\s\u3001\u3002])/gu, '$1').trim();
  s = s.replace(/\*{1,3}([^\s*](?:[^*\n]*[^\s*])?)\*{1,3}/g, '$1');
  s = s.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n');
  return s.length <= LONGEST_ANSWER ? { text: s, full: false } : { text: shortened(s.slice(0, LONGEST_ANSWER)), full: true };
}
/** Cut between two words. Where words have no spaces between them, after the last sentence, or else between two signs. */
function shortened(s: string): string {
  const back = s.replace(/\s+\S*$/, '');
  if (!CJK.test(s.slice(back.length === s.length ? 0 : back.length))) return `${back}\u2026`;
  const end = /^[\s\S]*[\u3002\uff01\uff1f][\u300d\u300f\uff09]?/u.exec(s)?.[0] ?? '';
  return end.length > s.length / 2 ? end : `${s.replace(/[\ud800-\udbff]$/, '')}\u2026`;
}
