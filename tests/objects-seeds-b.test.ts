import { describe, it } from 'vitest';
import { checkSeed } from './check-paper.ts';

describe('every issue of a game with objects is whole, and gives nothing away', () => {
  for (const seed of [9304, 9305, 9306, 9307]) it(`seed ${seed}`, () => checkSeed(seed, true), 20_000);
});
