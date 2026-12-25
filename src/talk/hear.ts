/** What comes in from outside, made fit to be shown: a question from the reader, and an answer from a language model. */
import { LONGEST_ANSWER, LONGEST_QUESTION } from './visits.ts';

/** Control signs, marks that turn text around, and signs that cannot be seen. */
const HIDDEN = /[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202f\u2060-\u206f\ufeff]|[\u{e0000}-\u{e0fff}]/gu;
export const tidyQuestion = (s: string): string => [...s.replace(/\s+/g, ' ').replace(HIDDEN, '').trim()].slice(0, LONGEST_QUESTION).join('').trim();

/** `full` once there is as much as will be shown. The rest is not worth waiting for. */
export function tidyAnswer(raw: string, first: string): { text: string; full: boolean } {
  let s = raw.replace(/\r\n?|[\u2028\u2029]/g, '\n').replace(/[\t\u00a0\u202f]/g, ' ').replace(/<think(?:ing)?>[\s\S]*?(?:<\/think(?:ing)?>|$)/gi, '')
    // Some servers send the end of the thoughts without their beginning.
    .replace(/^[\s\S]*<\/think(?:ing)?>/i, '').replace(HIDDEN, '').trim();
  // Some write the name in front, as in a play.
  const cue = /^\**([\p{L} ]{1,60})\**\s*:\**\s*/u.exec(s);
  if (cue && cue[1]!.trim().split(' ')[0] === first) s = s.slice(cue[0].length);
  const quoted = /^["\u201c]([^"\u201c\u201d]*)["\u201d]$/.exec(s);
  if (quoted) s = quoted[1]!.trim();
  // Stage directions stand at the start of a line or after a sentence, and begin small with a new sentence behind them, or have the line
  // to themselves. Everything else in stars is only leaned on, like a name, and stays without them.
  s = s.replace(/(^|\n|[.!?\u2026]\s+)\*(?=[^\s*])([^*\n]*)(?:\*(?!\*)|$)[ \t]*(?=(.?))/gu, (all, before: string, x: string, next: string) => {
    const ends = next === '' || next === '\n', alone = ends && !/[.!?\u2026][ \t]+$/.test(before);
    return (/^\p{Ll}/u.test(x) && (ends || /[\p{Lu}\p{N}"\u201c\u2026]/u.test(next))) || (alone && x.includes(' ') && !/[.!?\u2026]$/.test(x)) ? before : all;
  }).trim();
  s = s.replace(/\*{1,3}([^\s*](?:[^*\n]*[^\s*])?)\*{1,3}/g, '$1');
  s = s.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n');
  if (s.length <= LONGEST_ANSWER) return { text: s, full: false };
  return { text: `${s.slice(0, LONGEST_ANSWER).replace(/\s+\S*$/, '')}\u2026`, full: true };
}
