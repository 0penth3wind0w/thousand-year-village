import { describe, it } from 'vitest';
import { checkFinale, finaleFor } from './check-finale.ts';

describe('the finale of many villages, with nothing left', () => {
  it.each(Array.from({ length: 16 }, (_, i) => 45101 + i))('is true in seed %i', (seed) => { const { press, f } = finaleFor(seed, () => null); checkFinale(press, f); });
});
