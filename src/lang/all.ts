/**
 * Which languages there are, and which of them are finished. Only a language's own `about.ts` says so: whoever finishes a language
 * changes that, and nothing here. A page brings the words of its own language only, and knows the others by this list.
 */
import type { About, Code } from './about.ts';
import { about as en } from './en/about.ts';
import { about as fr } from './fr/about.ts';
import { about as ja } from './ja/about.ts';
import { about as zh } from './zh-hant/about.ts';

export const LANGUAGES: readonly About[] = [en, fr, zh, ja];
export const languageOf = (code: string | null): About | null => LANGUAGES.find((x) => x.code === code) ?? null;
export const isCode = (x: unknown): x is Code => typeof x === 'string' && languageOf(x) !== null;

/** The way from the page of one language to that of another. Opened as a file, a folder shows no page by itself. */
export const wayTo = (from: About, to: About, file: boolean): string => `./${from.path === '' ? '' : '../'}${to.path}${file ? 'index.html' : ''}`;
