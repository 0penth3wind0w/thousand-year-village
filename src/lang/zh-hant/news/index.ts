import type { News } from '../../language.ts';
import { unfinished } from '../../missing.ts';
import { BANK } from './bank/index.ts';

export const news: News = unfinished<News>('zh-hant', 'news', { bank: BANK, hints: {}, join: (xs) => xs.join(' '), finish: (x) => x, title: (x) => x, keepsTitle: () => true, mentions: () => false, echoes: () => false, uses: (t, x) => t.includes(x), cites: () => false });
