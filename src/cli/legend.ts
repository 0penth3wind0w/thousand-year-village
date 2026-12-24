import { createWorld, runThrough } from '../engine/index.ts';
import { legends, legendText } from '../report/legend.ts';
import { args } from './args.ts';

const { seed, years, rank } = args({ seed: 42, years: 1000, rank: 1 });
const w = runThrough(createWorld(seed), years);
const all = legends(w);
const chosen = all[rank - 1];
console.log(chosen ? legendText(w, chosen) : `Seed ${seed} has ${all.length} legends, so there is no number ${rank}.`);
