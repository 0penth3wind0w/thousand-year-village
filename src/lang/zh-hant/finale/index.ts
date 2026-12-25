import type { Corrections } from '../../language.ts';
import { unfinished } from '../../missing.ts';

export const finale: Corrections = unfinished<Corrections>('zh-hant', 'finale', { lines: {}, objects: {}, marvels: {}, write: (line, value) => line.replace(/\{([^{}]+)\}/g, (_, h: string) => value(h)) });
