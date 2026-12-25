/** English: the language the game was written in, and the one the others are measured against. */
import type { Language } from '../language.ts';
import { about } from './about.ts';
import { names } from './names.ts';
import { BANK } from './news/bank/index.ts';
import { HINTS, SPOTS } from './news/bank/objects/hints.ts';
import { grammar } from './news/holes.ts';
import { ui } from './ui.ts';
import { talk } from './talk/index.ts';
import { finale } from './finale/index.ts';
import { report } from './report/index.ts';

export const language: Language = {
  about, names,
  report, finale, talk, ui,
  news: { bank: BANK, hints: HINTS, spots: SPOTS, ...grammar },
};
