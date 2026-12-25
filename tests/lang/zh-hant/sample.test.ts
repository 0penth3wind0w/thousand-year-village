import { describe, it } from 'vitest';
import { language as L } from '../../../src/lang/zh-hant/index.ts';
import { nextIssue, openPress } from '../../../src/news/press.ts';
import { leave } from '../../../src/news/play.ts';
import { checkBank, checkNamesInPrint, checkSample, checkVisit, checkWhole } from '../sample.ts';
import { rules } from './rules.ts';

describe('the sample in zh-hant', () => {
  it('prints an issue and an entry of the finale without a gap or a slip', () => checkSample(L, rules));
  it('knows one villager, and says who a language model is to be', () => {
    const press = openPress(910071);
    nextIssue(press, L); leave(press.world, 1, { object: 'cube', place: 7 });
    checkVisit(L, rules, press.world, nextIssue(press, L)!);
  });
  it('never says what an object is', () => checkBank(L, rules));
  it('prints the name of a thing as it is', () => checkNamesInPrint(L, rules));
});
describe.runIf(L.about.finished)('all of zh-hant', () => {
  // Seeds of its own, so that no two languages are only good at the same villages.
  for (const seed of [63001, 63002, 63003, 63004, 63005, 63006]) it(`reads without a fault in village ${seed}`, () => checkWhole(L, rules, [seed]), 30_000);
});
