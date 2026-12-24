import { describe, it } from 'vitest';
import { checkSeed } from './check-paper.ts';

describe('every issue of a game with objects is whole, and gives nothing away', () => {
  for (const seed of [42, 9301, 9302, 9303]) it(`seed ${seed}`, () => checkSeed(seed, true), 20_000);
});
