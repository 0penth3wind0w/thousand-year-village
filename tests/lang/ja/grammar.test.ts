/** What Japanese does to words, apart from the lines themselves. */
import { describe, expect, it } from 'vitest';
import { language as L } from '../../../src/lang/ja/index.ts';

describe('numbers and headlines in ja', () => {
  it('are not found inside larger ones', () => {
    expect(L.finale.counts('十三人', 13)).toBe(true);
    expect(L.finale.counts('十三人', 3)).toBe(false);
    expect(L.finale.counts('三人', 3)).toBe(true);
  });
  it('are known again when they are quoted', () => expect(L.news.cites('200：『村が「いや」』', '村が『いや』')).toBe(true));
});
