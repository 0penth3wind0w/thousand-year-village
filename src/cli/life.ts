import { createWorld, runThrough } from '../engine/index.ts';
import { lifeLines, lives } from '../report/lives.ts';
import { args } from './args.ts';

const { seed, years, rank } = args({ seed: 42, years: 1000, rank: 1 });
const w = runThrough(createWorld(seed), years);
const life = lives(w)[rank - 1];
console.log(life ? `A LIFE IN ${w.village.toUpperCase()}  (seed ${seed})\n\n${lifeLines(w, life, 12).join('\n')}` : 'No such life.');
