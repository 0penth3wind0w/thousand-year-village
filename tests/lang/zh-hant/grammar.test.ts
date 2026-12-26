/** What Chinese does to words, apart from the lines themselves. */
import { describe, expect, it } from 'vitest';
import { language as L } from '../../../src/lang/zh-hant/index.ts';
import { playGame } from '../../../src/news/play.ts';

describe('numbers and headlines in zh-hant', () => {
  it('are not found inside larger ones', () => {
    expect(L.finale.counts('十三個人', 13)).toBe(true);
    expect(L.finale.counts('十三個人', 3)).toBe(false);
    expect(L.finale.counts('三個人', 3)).toBe(true);
  });
  it('are known again when they are quoted', () => expect(L.news.cites('200：『全村說「不」』', '全村說『不』')).toBe(true));
});

describe('where a headline may be broken in zh-hant', () => {
  const split = (line: string): string => L.pieces!(line).join('|');
  it('keeps words and names whole', () => {
    expect(split('寬肩膀亞迪娜‧特羅斯卡爾去看看外面有什麼')).toMatch(/^寬肩膀\|亞迪娜‧\|特羅斯卡爾\|去?\|?看看\|/);
    expect(split('頭人的椅子空了')).toMatch(/^頭人的\|/);
    expect(split('艾瑞娜‧鮑岑死在上壟，動手的是熟人')).toContain('|動手的是|');
    expect(split('荒年裡死了二十三個人')).toBe('荒年裡|死了|二十三個人');
    expect(split('拉尚德家和特羅斯卡爾家在紅坵打了一場，死了八個人')).toMatch(/^拉尚德家\|和\|特羅斯卡爾家\|在紅坵\|.*\|八個人$/);
  });
  it('does not take a part of a name for a word, or a word for a part of a name', () => {
    expect(split('汪登家和希亞爾潤家和好了')).toMatch(/^汪登家\|和\|希亞爾潤家\|/);
    expect(split('渡鴉崗出了人命：帕皮爾克死在那裡')).toContain('|帕皮爾克|死');
    expect(split('村裡給韋納爾騰出了位子')).toContain('韋納爾|騰出');
    expect(split('索潤提著燈，去找法淳二世')).toMatch(/^索潤\|提著.*\|法淳二世$/);
  });
  it('changes nothing in the line, and puts no mark where it may not stand', () => {
    const { press } = playGame(64001, L);
    for (const line of press.issues.flatMap((i) => (i ? [i.paper.name, ...i.stories.flatMap((s) => [s.headline, ...(s.deck ? [s.deck] : [])])] : []))) {
      const parts = L.pieces!(line);
      expect(parts.join('')).toBe(line);
      for (const x of parts) { expect(x, line).not.toMatch(/^[，。、：；！？」』》）‧]|[「『《（]$/); expect(x.length, line).toBeLessThan(13); }
    }
  });
});
