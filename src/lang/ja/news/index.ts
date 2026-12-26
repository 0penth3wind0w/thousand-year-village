import type { News } from '../../language.ts';
import { BANK } from './bank/index.ts';
import { HINTS, SPOTS } from './bank/objects/hints.ts';
import { grammar } from './holes.ts';

export const news: News = { ...grammar, bank: BANK, hints: HINTS, spots: SPOTS };
