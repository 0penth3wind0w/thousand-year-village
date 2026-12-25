import type { News } from '../../language.ts';
import { unfinished } from '../../missing.ts';
import { BANK } from './bank/index.ts';
import { HINTS, SPOTS } from './bank/objects/hints.ts';
import { spacedAll } from '../words.ts';
import { grammar } from './holes.ts';

export const news: News = { ...grammar, bank: spacedAll(BANK), hints: unfinished<News['hints']>('fr', 'hint', spacedAll(HINTS)), spots: unfinished<News['spots']>('fr', 'spot', spacedAll(SPOTS)) };
