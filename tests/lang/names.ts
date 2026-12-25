/** Tries every name the engine can make in one language. */
import { readFileSync } from 'node:fs';
import { expect } from 'vitest';
import { kindly } from '../../src/engine/names.ts';
import { BYNAMES, NAMING, type Names } from '../../src/lang/language.ts';

/** The lists are not exported by the engine, which must not change, so they are read out of its source. */
const source = readFileSync(new URL('../../src/engine/names.ts', import.meta.url), 'utf8');
const list = (name: string): string[] => [...new Set((new Function(`return ${new RegExp(`const ${name}[^=]*= (\\[[^\\]]*\\])`).exec(source)![1]!}`) as () => string[])())];
const table = (name: string): Record<string, string[]> => (new Function(`return ${new RegExp(`const ${name}[^=]*= (\\{[^}]*\\})`).exec(source)![1]!}`) as () => Record<string, string[]>)();
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const all = (...parts: string[][]): string[] => parts.reduce((xs, p) => xs.flatMap((x) => p.map((y) => x + y)), ['']);

export function people(): { given: Set<string>; family: Set<string>; place: Set<string> } {
  const on = list('ONSETS'), vo = list('VOWELS'), co = list('CODAS'), first = (xs: string[]): string[] => [...new Set(xs.map((x) => x.charAt(0)))], short = first(vo), set = (xs: string[]): Set<string> => new Set(xs.filter((x) => x.length > 2).map((x) => kindly(cap(x))));
  const given = set([...all(on, short, ['', ...all(first(on), short)], co), ...all(['', ...on], short, [...new Set([...first(on), ...co])], ['', ...all(short, first(co))], ['a', 'e', 'i', 'ia'])]);
  return { given, family: set(all(on, vo, co, ['en', 'ow', 'ar', 'ick', 'and', 'un', 'ell'])), place: set(all(on, vo, co, ['a', 'ey', 'o', 'ay', 'holm'])) };
}
/** Everybody and every place by one name, which nobody else has. `fits` is what a name of this language looks like. */
export function checkNames(n: Names, fits: RegExp): void {
  const { given, family, place } = people(), seen = new Map<string, string>(), twice: string[] = [], odd: string[] = [];
  const put = (x: string, shown: string): void => { const y = seen.get(shown); if (y !== undefined && y !== x) twice.push(`${x} and ${y}: ${shown}`); seen.set(shown, x); if (!fits.test(shown)) odd.push(`${x}: ${shown}`); };
  for (const x of given) put(x, n.given(x));
  for (const x of family) put(x, n.family(x));
  for (const x of place) { put(x, n.village(x)); if (n.island(x) !== n.village(x)) odd.push(x); }
  expect(twice.slice(0, 20), `${twice.length} of ${seen.size}`).toEqual([]);
  expect(odd.slice(0, 20), `${odd.length}`).toEqual([]);
  expect(seen.size).toBeGreaterThan(200_000);
}
/** Every place, sickness, heirloom and food the engine can name, as this language says it. */
export function things(n: Names): string[] {
  const first = table('PLACE_FIRST'), last = table('PLACE_LAST'), places = [...new Set(Object.keys(first).flatMap((k) => all(first[k]!, [' '], last[k]!)))];
  return [...places.map((x) => n.place(x)), ...all(['the '], list('SICK_FIRST'), [' '], list('SICK_LAST')).map((x) => n.sickness(x)), ...list('ITEMS').map((x) => n.item(x)), ...FOODS.map((x) => n.food(x))];
}
const FOODS = ['eels', 'mussels', 'gull eggs', 'seal meat', 'crabs', 'herring'];
/** All that is translated: places, sicknesses, heirlooms, food. None is missing, and none is there twice. */
export function checkThings(n: Names): void {
  const first = table('PLACE_FIRST'), last = table('PLACE_LAST'), places = [...new Set(Object.keys(first).flatMap((k) => all(first[k]!, [' '], last[k]!)))];
  const sick = all(['the '], list('SICK_FIRST'), [' '], list('SICK_LAST')), items = list('ITEMS'), shown = things(n);
  expect(places.length).toBeGreaterThan(150); expect(sick.length).toBe(98); expect(items.length).toBe(18);
  expect(shown.filter((x) => /[\u27e6]|undefined/.test(x))).toEqual([]);
  expect(shown.filter((x, i) => shown.indexOf(x) !== i)).toEqual([]);
}
/** Somebody's whole name tells everybody apart: first name, family, number and byname. */
export function checkBynames(n: Names): void {
  for (const sex of ['f', 'm'] as const) {
    const bys = [null, ...Array.from({ length: BYNAMES }, (_, nth) => ({ nth })), ...NAMING.map((trait) => ({ trait }))];
    const shown = bys.flatMap((by) => [1, 2, 3, 12, 13, 24].map((ord) => n.full('Mika', 'Tremmick', ord, by, sex)));
    expect(new Set(shown).size).toBe(shown.length);
  }
}
