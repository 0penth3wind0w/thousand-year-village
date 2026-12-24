import { describe, expect, it } from 'vitest';
import { createWorld, runThrough } from '../src/engine/index.ts';
import { ARRIVALS_PER_YEAR } from '../src/engine/systems/making.ts';
import { measure } from '../src/report/metrics.ts';

// A quick guard. The full check is `npm run batch -- --runs 100`.
describe('survival', () => {
  const runs = Array.from({ length: 12 }, (_, i) => runThrough(createWorld(5001 + i), 1000));
  it('most villages last 1,000 years, and none pass 200 people', () => {
    const m = runs.map(measure);
    expect(m.filter((x) => x.survived).length).toBeGreaterThanOrEqual(10);
    for (const x of m) expect(x.high).toBeLessThanOrEqual(200);
  });
  it('migrants stay rare', () => {
    for (const w of runs) {
      const came = w.people.filter((p) => p.origin === 'castaway' || p.origin === 'returner').length;
      expect(came).toBeLessThan(ARRIVALS_PER_YEAR * 1000 * 2 * 2);
      expect(came).toBeLessThan(w.people.length * 0.03);
    }
  });
});
