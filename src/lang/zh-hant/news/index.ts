import type { News } from '../../language.ts';
import { unfinished } from '../../missing.ts';
import { BANK } from './bank/index.ts';
import { HINTS, SPOTS } from './bank/objects/hints.ts';
import { grammar } from './holes.ts';

export const news: News = { ...grammar, bank: BANK, hints: unfinished<News['hints']>('zh-hant', 'hint', HINTS), spots: unfinished<News['spots']>('zh-hant', 'spot', SPOTS) };
