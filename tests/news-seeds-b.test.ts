import { describe, it } from 'vitest';
import { checkSeed } from './check-paper.ts';

describe('every issue has 3 to 5 whole stories, rests on something real, and gives nothing away', () => {
  for (const seed of [101, 1203, 5009, 90210]) it(`seed ${seed}`, () => checkSeed(seed), 20_000);
});
