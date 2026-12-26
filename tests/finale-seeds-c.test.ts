import { describe, it } from 'vitest';
import { checkFinale, finaleFor } from './check-finale.ts';

describe('the finale of many villages, with more objects', () => {
  // In five of the last six a thing was once called holy, or never named, when it was not so. In 80040 a law was explained anew and given up in the year it began.
  it.each([...Array.from({ length: 12 }, (_, i) => 45013 + i), 510029, 510038, 500001, 84004, 84006, 80040])('is true in seed %i', (seed) => { const { press, f } = finaleFor(seed); checkFinale(press, f); });
});
