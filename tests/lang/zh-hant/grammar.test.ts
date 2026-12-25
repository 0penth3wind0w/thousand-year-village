/** What Chinese does to words, apart from the lines themselves. */
import { describe, expect, it } from 'vitest';
import { language as L } from '../../../src/lang/zh-hant/index.ts';

describe('numbers and headlines in zh-hant', () => {
  it('are not found inside larger ones', () => {
    expect(L.finale.counts('十三個人', 13)).toBe(true);
    expect(L.finale.counts('十三個人', 3)).toBe(false);
    expect(L.finale.counts('三個人', 3)).toBe(true);
  });
  it('are known again when they are quoted', () => expect(L.news.cites('200：『全村說「不」』', '全村說『不』')).toBe(true));
});
