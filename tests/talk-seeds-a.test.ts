import { describe, expect, it } from 'vitest';
import { checkTalk } from './check-talk.ts';

describe('nothing hidden is in any request', () => {
  for (let ten = 0; ten < 5; ten++) it(`seeds ${72001 + ten * 5} and the four after it`, () => {
    let requests = 0;
    for (let s = 0; s < 5; s++) requests += checkTalk(72001 + ten * 5 + s).requests;
    expect(requests).toBeGreaterThan(100);
  }, 120_000);
});
