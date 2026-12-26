import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { language as L } from '../../../src/lang/ja/index.ts';
import { checkLast, checkPaper } from './deep.ts';

const dir = new URL('../../../src/lang/ja/', import.meta.url);
const files = readdirSync(dir, { recursive: true, encoding: 'utf8' }).filter((x) => /\.(ts|css)$/.test(x));
/** Every line of every file, notes for whoever works on it included: page, errors and what a screen reader says. */
const lines = files.flatMap((f) => readFileSync(new URL(f, dir), 'utf8').split('\n').map((text, i) => ({ at: `${f}:${i + 1}`, text })));
const where = (bad: RegExp): string[] => lines.flatMap(({ at, text }) => { const m = bad.exec(text); return m ? [`${at} ${m[0]}`] : []; });

/**
 * The characters a Japanese reader expects are those of JIS X 0208. A Chinese form of a character is mostly missing there, so writing the text
 * in Shift_JIS shows it. A few are in it as old forms, and are named one by one.
 */
const jis = new TextDecoder('shift_jis'), JIS = new Set<string>();
for (let a = 0x81; a <= 0xea; a++) if (a < 0xa0 || a >= 0xe0) for (let b = 0x40; b <= 0xfc; b++) if (b !== 0x7f) for (const c of jis.decode(Uint8Array.of(a, b))) JIS.add(c);

describe('the words of ja', () => {
  it('uses only characters that Japanese has', () => {
    expect(files.length).toBeGreaterThan(20);
    expect(JIS.size).toBeGreaterThan(6000);
    expect(lines.flatMap(({ at, text }) => [...text].filter((c) => /\p{Script=Han}/u.test(c) && !JIS.has(c)).map((c) => `${at} ${c}`))).toEqual([]);
  });
  it('has no old or Chinese form where Japanese writes another', () => {
    expect(where(/[國學會來對發變讀當實寫圖氣傳體關處舊戰數聲廣兩獨價樂藥鐵邊嶋淺豐轉輕戀樣總齒龍勞盡澤濱惡壞壓圍專醫斷續櫻鹽麥黃齋拂搖收飮]/u)).toEqual([]);
  });
  it('has no em dash, no half-width kana and no space between words', () => {
    expect(where(/\u2014|[\uff61-\uff9f]|\u3000/u)).toEqual([]);
  });
});
describe('the secret of the objects in ja', () => {
  // Somebody may be called キー or コーン. The lines themselves may not say so.
  it('is kept in every line of the paper', () => {
    const paper = lines.filter(({ at }) => /^news[/\\]bank/.test(at) && !at.includes('hints.ts'));
    expect(paper.length).toBeGreaterThan(3000);
    expect(paper.filter(({ text }) => /(?<![ァ-ヶー])(?:キー|コーン)(?![ァ-ヶー])/u.test(text))).toEqual([]);
  });
});
describe.runIf(L.about.finished)('whole villages in ja', () => {
  // Looks harder than the tests all languages share: what a filled hole did to its sentence, who can be named, and what is true.
  for (const [seed, objects] of [[64001, true], [64002, true], [64003, false], [43001, true]] as const) it(`stands up to a closer look in village ${seed}`, () => { checkLast(checkPaper(seed, objects).press); }, 60_000);
});
