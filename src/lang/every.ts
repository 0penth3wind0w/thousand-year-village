/** All languages with all their words. For the terminal, the build and the tests. The page must never import this: it would carry every language. */
import type { Code } from './about.ts';
import type { Language } from './language.ts';
import { language as en } from './en/index.ts';
import { language as fr } from './fr/index.ts';
import { language as ja } from './ja/index.ts';
import { language as zh } from './zh-hant/index.ts';

export const EVERY: Readonly<Record<Code, Language>> = { en, fr, 'zh-hant': zh, ja };
