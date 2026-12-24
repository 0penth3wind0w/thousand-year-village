import type { TrueEvent, WorldState } from '../engine/types.ts';
import { highlights } from './chronicle.ts';
import { legends, traceable } from './legend.ts';

export const POPULATION_LIMIT = 200;
/** Events at or above this weight break a dull period. */
export const NOTABLE = 3.5;

export interface RunMetrics {
  seed: number; survived: boolean; ended: number | null; withinLimit: boolean;
  low: number; middle: number; high: number;
  /** Kinds of event among notable ones, and the effective number of kinds (1 = all the same). */
  kinds: number; variety: number;
  /** Share of chronicle entries of the same kind as another entry within 60 years before it. */
  repetition: number;
  dullest: number; dullestFrom: number;
  notable: number;
  /** Stories changed at least twice that were widely held or became customs, and how many trace back fully. */
  legends: number; traceable: number; customs: number;
}

export function measure(w: WorldState): RunMetrics {
  const c = w.census.filter((n) => n > 0).sort((a, b) => a - b);
  const big = w.events.filter((e) => e.weight >= NOTABLE);
  const counts: Record<string, number> = {};
  for (const e of big) counts[e.type] = (counts[e.type] ?? 0) + 1;
  let simpson = 0;
  for (const n of Object.values(counts)) simpson += (n / big.length) * (n / big.length);
  const last = w.census.length;
  let dullest = 0, dullestFrom = 0, before = 1;
  for (const y of [...big.map((e) => e.year), last]) {
    if (y - before > dullest) { dullest = y - before; dullestFrom = before; }
    before = y;
  }
  const shown: TrueEvent[] = [];
  for (let from = 1; from <= last; from += 100) shown.push(...highlights(w, from, Math.min(last, from + 99), 10));
  const repeats = shown.filter((e, i) => shown.slice(0, i).some((x) => x.type === e.type && e.year - x.year <= 60)).length;
  const told = legends(w);
  return {
    seed: w.seed, survived: w.over === null, ended: w.over, withinLimit: (c[c.length - 1] ?? 0) <= POPULATION_LIMIT,
    low: c[0] ?? 0, middle: c[c.length >> 1] ?? 0, high: c[c.length - 1] ?? 0,
    kinds: Object.keys(counts).length, variety: simpson > 0 ? 1 / simpson : 0,
    repetition: shown.length > 0 ? repeats / shown.length : 0, dullest, dullestFrom, notable: big.length,
    legends: told.length, traceable: told.filter((l) => traceable(w, l.version)).length, customs: w.customs.length,
  };
}
