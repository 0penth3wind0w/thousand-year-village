import { describe, it } from 'vitest';
import { checkFinale, finaleFor } from './check-finale.ts';

describe('the finale of many villages, with more objects', () => {
  it.each(Array.from({ length: 12 }, (_, i) => 45013 + i))('is true in seed %i', (seed) => { const { press, f } = finaleFor(seed); checkFinale(press, f); });
});
