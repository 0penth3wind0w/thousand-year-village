import type { Names } from '../language.ts';
import { gap } from '../missing.ts';

const same = (x: string): string => x;
export const names: Names = { full: (g, f, o) => `${g} ${f} ${o}`, given: same, family: same, place: same, village: same, island: same, sickness: same, item: same, food: same, reading: (k, r) => gap('zh-hant', `reading.${k}.${r}`) };
