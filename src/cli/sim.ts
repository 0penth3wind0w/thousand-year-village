import { createWorld, runThrough } from '../engine/index.ts';
import { chronicle } from '../report/chronicle.ts';
import { args } from './args.ts';

const { seed, years, events } = args({ seed: 42, years: 1000, events: 10 });
console.log(chronicle(runThrough(createWorld(seed), years), events));
