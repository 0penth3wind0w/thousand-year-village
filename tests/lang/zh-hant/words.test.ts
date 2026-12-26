import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { language as L } from '../../../src/lang/zh-hant/index.ts';
import { checkLast, checkPaper } from './deep.ts';
import { SIMPLIFIED } from './simplified.ts';

const dir = new URL('../../../src/lang/zh-hant/', import.meta.url);
const files = readdirSync(dir, { recursive: true, encoding: 'utf8' }).filter((x) => /\.(ts|css)$/.test(x));
/** Every line of every file, notes for whoever works on it included: page, errors and what a screen reader says. */
const lines = files.flatMap((f) => readFileSync(new URL(f, dir), 'utf8').split('\n').map((text, i) => ({ at: `${f}:${i + 1}`, text })));
const where = (bad: RegExp): string[] => lines.flatMap(({ at, text }) => { const m = bad.exec(text); return m ? [`${at} ${m[0]}`] : []; });

describe('the words of zh-hant', () => {
  it('has no simplified character anywhere', () => {
    expect(files.length).toBeGreaterThan(20);
    expect(where(new RegExp(`[${SIMPLIFIED}]`, 'u'))).toEqual([]);
  });
  it('has no character that is right elsewhere and wrong here', () => {
    expect(where(/以后|之后|然后|最后|后来|后面|這里|那里|哪里|家里|屋里|里面|村里|面包|面粉|头发|只能够|干净|餅干|松開|几個|台灣|舞臺|唸頭|想唸|紀唸|鈕釦/u)).toEqual([]);
  });
  it('speaks as people do in Taiwan', () => {
    expect(where(/視頻|信息|質量|默認|軟件|硬件|網絡|服務器|程序|打印|屏幕|鼠標|鏈接|登錄|賬|支持|激活|菜單|刷新|加載|緩存|數據|文檔|用戶|智能|土豆|西紅柿|酸奶|出租車|公交|地鐵|早上好|領導|老鄉|公安|小伙子|估摸|找平|處慣|守節|啥|咋|仨|甭/u)).toEqual([]);
  });
});
describe.runIf(L.about.finished)('whole villages in zh-hant', () => {
  // Looks harder than the tests all languages share: what a filled hole did to its sentence, who can be named, and what is true.
  for (const [seed, objects] of [[64001, true], [64002, true], [64003, false], [43001, true]] as const) it(`stands up to a closer look in village ${seed}`, () => { checkLast(checkPaper(seed, objects).press); }, 60_000);
});
