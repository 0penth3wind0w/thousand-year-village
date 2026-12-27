/** What Japanese does to words, apart from the lines themselves. */
import { describe, expect, it } from 'vitest';
import { language as L } from '../../../src/lang/ja/index.ts';
import { READINGS } from '../../../src/lang/ja/objects.ts';
import { HABIT } from '../../../src/lang/ja/report/tell.ts';
import { finish, form } from '../../../src/lang/ja/words.ts';
import { playGame } from '../../../src/news/play.ts';
import { FILLED } from './deep.ts';

describe('what is taken for a slip in ja', () => {
  it('is a word that got in twice, and not a word that looks like it', () => {
    expect('去年だだった。').toMatch(FILLED);
    expect('もう終わったかと訊いたので、まだだと答えたという。').not.toMatch(FILLED);
  });
});

describe('numbers and headlines in ja', () => {
  it('are not found inside larger ones', () => {
    expect(L.finale.counts('十三人', 13)).toBe(true);
    expect(L.finale.counts('十三人', 3)).toBe(false);
    expect(L.finale.counts('三人', 3)).toBe(true);
  });
  it('are known again when they are quoted', () => expect(L.news.cites('200：『村が「いや」』', '村が『いや』')).toBe(true));
});

describe('verbs in ja', () => {
  it('bend as they should', () => {
    for (const [verb, te, no, past] of [
      ['手を振る', '手を振って', '手を振らない', '手を振った'], ['のぞきこむ', 'のぞきこんで', 'のぞきこまない', 'のぞきこんだ'], ['水をやる', '水をやって', '水をやらない', '水をやった'], ['隣を空けておく', '隣を空けておいて', '隣を空けておかない', '隣を空けておいた'],
      ['泉まで跳んでいく', '泉まで跳んでいって', '泉まで跳んでいかない', '泉まで跳んでいった'], ['喝采する', '喝采して', '喝采しない', '喝采した'], ['一度ゆする', '一度ゆすって', '一度ゆすらない', '一度ゆすった'], ['紙をめくる', '紙をめくって', '紙をめくらない', '紙をめくった'],
      ['夕飯に食べる', '夕飯に食べて', '夕飯に食べない', '夕飯に食べた'], ['うつむいて寝る', 'うつむいて寝て', 'うつむいて寝ない', 'うつむいて寝た'], ['礼を言う', '礼を言って', '礼を言わない', '礼を言った'], ['浜で待つ', '浜で待って', '浜で待たない', '浜で待った'],
      ['花を渡す', '花を渡して', '花を渡さない', '花を渡した'], ['走る', '走って', '走らない', '走った'], ['帽子を脱ぐ', '帽子を脱いで', '帽子を脱がない', '帽子を脱いだ'], ['水に浮かべる', '水に浮かべて', '水に浮かべない', '水に浮かべた'], ['正しくなる', '正しくなって', '正しくならない', '正しくなった'],
    ] as const) { expect(form(verb, 'て')).toBe(te); expect(form(verb, 'ない')).toBe(no); expect(form(verb, 'た')).toBe(past); expect(form(verb, 'なければ')).toBe(`${no.slice(0, -2)}なければ`); }
  });
  it('stand in their plain form wherever one is kept to be bent', () => {
    const kept = [...Object.values(READINGS).flatMap((r) => Object.values(r).flatMap((x) => [x.ban, x.duty, x.feast?.act])), ...Object.values(HABIT)].filter((x) => x !== undefined);
    expect(kept.length).toBeGreaterThan(100);
    for (const x of kept) expect(x).toMatch(/[うくぐすつぬぶむる]$/);
  });
});
describe('sentences in ja', () => {
  it('end before another begins', () => expect(L.news.join(['「さあね」と母は言う。「知らないよ」', '雨だった。'])).toBe('「さあね」と母は言う。「知らないよ」。雨だった。'));
  it('have no spaces, and one house for one family', () => { expect(finish('キアリィック家の家の戸口')).toBe('キアリィック家の戸口'); expect(finish('ガネ・ベントンの家の戸口')).toBe('ガネ・ベントンの家の戸口'); expect(finish('雨 が降る')).toBe('雨が降る'); });
});

describe('names of what an object is taken for in ja', () => {
  it('never begin with a の that doubles the one before it', () => {
    const names = Object.values(READINGS).flatMap((x) => Object.values(x)).flatMap((r) => [r.name, r.feast?.name ?? '']);
    expect(names.filter((x) => x.startsWith('の'))).toEqual([]);
  });
});

describe('where a headline may be broken in ja', () => {
  const split = (line: string): string => L.pieces!(line).join('|');
  it('keeps names and phrases whole, and no particle begins a line', () => {
    expect(split('ガンディア・ゼンダンド、村おさのサフュケ・ヒュクンを椅子から引きずりおろす')).toBe('ガンディア・|ゼンダンド、|村おさの|サフュケ・|ヒュクンを|椅子から|引きずりおろす');
    expect(split('ワリック家とナエーカー家、仲直りのようなもの')).toBe('ワリック家と|ナエーカー家、|仲直りのようなもの');
    expect(split('灯籠の船着き場に星')).toBe('灯籠の船着き場に|星');
    expect(split('飢えて死んだ者、十二人')).toMatch(/、\|十二人$/);
    expect(split('壁の後ろにあった。やったのは壁である')).toMatch(/あった。\|やったのは\|壁である$/);
  });
  it('changes nothing in the line, and puts no mark where it may not stand', () => {
    const { press } = playGame(64001, L);
    for (const line of press.issues.flatMap((i) => (i ? [i.paper.name, ...i.stories.flatMap((s) => [s.headline, ...(s.deck ? [s.deck] : [])])] : []))) {
      const parts = L.pieces!(line);
      expect(parts.join('')).toBe(line);
      for (const x of parts) { expect(x, line).not.toMatch(/^[、。：；！？」』）・ーぁぃぅぇぉっゃゅょァィゥェォッャュョ]|[「『（]$/); expect(x.length, line).toBeLessThan(20); }
    }
  });
});
