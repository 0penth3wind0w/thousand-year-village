import { describe, it } from 'vitest';
import { checkFinale, finaleFor } from './check-finale.ts';

describe('the finale of many villages, with more objects', () => {
  // In the last five a thing was once called holy, or never named, when it was not so.
  it.each([...Array.from({ length: 12 }, (_, i) => 45013 + i), 510029, 510038, 500001, 84004, 84006])('is true in seed %i', (seed) => { const { press, f } = finaleFor(seed); checkFinale(press, f); });
});
