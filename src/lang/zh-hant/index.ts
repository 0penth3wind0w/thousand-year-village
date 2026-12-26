/** Traditional Chinese, as it is written in Taiwan. `docs/lang-zh-hant.md` says how it is written, and CLAUDE.md in which order it is translated. */
import type { Language } from '../language.ts';
import { about } from './about.ts';
import { finale } from './finale/index.ts';
import { names } from './names.ts';
import { news } from './news/index.ts';
import { pieces } from './pieces.ts';
import { report } from './report/index.ts';
import { talk } from './talk/index.ts';
import { ui } from './ui.ts';

export const language: Language = { about, names, report, news, finale, talk, ui, pieces };
