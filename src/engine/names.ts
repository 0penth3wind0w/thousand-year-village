import { chance, int, pick, shuffle, type RngState } from './rng.ts';
import type { PlaceKind, WorldState } from './types.ts';

const ONSETS = ['b', 'br', 'd', 'dr', 'f', 'g', 'gr', 'h', 'j', 'k', 'kr', 'l', 'm', 'n', 'p', 'r', 's', 'sk', 'st', 't', 'th', 'tr', 'v', 'w', 'y', 'z', 'sh', 'ch'];
const VOWELS = ['a', 'e', 'i', 'o', 'u', 'a', 'e', 'i', 'o', 'ai', 'ei', 'ia', 'ae', 'ou'];
const CODAS = ['n', 'r', 'l', 's', 'k', 'm', 'th', 'nd', 'rn', 'sk', 'lt', 'rr', 'd', 'v', 'sh', 'rk'];

/** Each seed gets its own small sound system, so its names feel related. */
export function makeTongue(rng: RngState): WorldState['tongue'] {
  // At most one sound per starting letter, so names stay easy to tell apart.
  const distinct = (xs: string[]): string[] => xs.filter((x, i) => xs.findIndex((y) => y.charAt(0) === x.charAt(0)) === i);
  return {
    onsets: distinct(shuffle(rng, ONSETS)).slice(0, 12),
    vowels: shuffle(rng, VOWELS).slice(0, 7),
    codas: shuffle(rng, CODAS).slice(0, 5),
  };
}

const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

/** Random syllables sometimes land on a word nobody should be called. One vowel is changed, and no random number is used. */
const UNKIND = /^(Fu[ck]|Nig|Neg[re]|Kike|Kok$|Rap(e|i[ns])|Penis|Pub[ei]|Porn|Dik(e|es)?$|Tit(i|ia|e|es)?$|Shit|Nazis?$|Satan|Pak[ie]|Wog|Jew|Yid|Sod$|Sodom|Pis(is)?$|Pus$|Ana[ls]|Anus|Vagi|Kunt|Kut$|Homo|Jap$|Semen|Fag|Bum$|Retar|Hores?$|Jesus|Trana?$|Dago)/;
export const kindly = (name: string): string => (UNKIND.test(name) ? name.replace(/[AEIOUaeiou]/, (v) => ({ A: 'O', o: 'a', O: 'A' })[v] ?? 'o') : name);

type Named = Pick<WorldState, 'rng' | 'tongue' | 'names'>;

const rawName = (w: Named, style: 'f' | 'm' | 'family' | 'place'): string => kindly(spell(w, style));

function spell(w: Named, style: 'f' | 'm' | 'family' | 'place'): string {
  const { onsets, vowels, codas } = w.tongue;
  const on = (): string => pick(w.rng, onsets);
  const vo = (): string => pick(w.rng, vowels);
  const shortVowel = (): string => vo().charAt(0);
  if (style === 'f') return cap((chance(w.rng, 0.3) ? '' : on()) + shortVowel() + (chance(w.rng, 0.55) ? on().charAt(0) : pick(w.rng, codas)) + (chance(w.rng, 0.3) ? shortVowel() + pick(w.rng, codas).charAt(0) : '') + pick(w.rng, ['a', 'e', 'i', 'a', 'ia']));
  if (style === 'm') return cap(on() + shortVowel() + (chance(w.rng, 0.6) ? on().charAt(0) + shortVowel() : '') + pick(w.rng, codas));
  if (style === 'family') return cap(on() + vo() + pick(w.rng, codas) + pick(w.rng, ['en', 'ow', 'ar', 'ick', 'and', 'un', 'ell']));
  return cap(on() + vo() + pick(w.rng, codas) + pick(w.rng, ['a', 'ey', 'o', 'ay', 'holm']));
}

/** An unused name where possible; `ord` counts bearers. Of several, the one least like the names in `near` is taken. */
export function newName(w: Named, style: 'f' | 'm' | 'family' | 'place', near: string[] = []): { name: string; ord: number } {
  const fresh = (): string => {
    let name = rawName(w, style);
    for (let i = 0; i < 30 && (w.names[name] !== undefined || name.length < 3); i++) name = rawName(w, style);
    return name;
  };
  let best = fresh(), least = likeness(best, near);
  for (let i = 0; i < 7 && least > 0; i++) {
    const other = fresh(), n = likeness(other, near);
    if (n < least) { best = other; least = n; }
  }
  return claimName(w, best);
}

/** Readers confuse names that begin alike, more so with each letter. */
function likeness(name: string, near: string[]): number {
  let sum = 0;
  for (const o of near) {
    if (o.charAt(0) !== name.charAt(0)) continue;
    sum += o.charAt(1) !== name.charAt(1) ? 1 : o.charAt(2) !== name.charAt(2) ? 6 : 20;
  }
  return sum;
}

export function claimName(w: Named, name: string): { name: string; ord: number } {
  const ord = (w.names[name] ?? 0) + 1;
  w.names[name] = ord;
  return { name, ord };
}

const PLACE_FIRST: Record<PlaceKind, string[]> = {
  cove: ['Gull', 'Seal', 'Broken Oar', 'Quiet', 'Kelp', 'Sickle', 'Lantern', 'Driftwood', 'Whale', 'Cold', 'Pebble', 'Heron'],
  reef: ['Blackmussel', 'Tooth', 'Grey', 'Singing', 'Eel', 'Widow', 'Hook', 'Low', 'Cormorant', 'Salt'],
  field: ['Long', 'Upper', 'Stony', 'South', 'Barley', 'Lark', 'Red', 'Hare', 'Wind', 'Far', 'Old', 'Thistle'],
  wood: ['Hollow', 'Crow', 'Alder', 'Dim', 'Birch', 'Owl', 'Crooked', 'Fern', 'Tangle'],
  spring: ['Clear', 'Mossy', 'Whispering', 'Iron', 'Twin', 'Hidden', 'Cold', 'Deer'],
  hill: ['Bare', 'Beacon', 'Goat', 'Round', 'Lookout', 'Sleeping', 'Raven'],
  marsh: ['Reed', 'Black', 'Midge', 'Lost Boot', 'Bittern', 'Sour'],
  cliff: ['Storm', 'White', 'Gannet', 'Leaning', 'Split', 'Echo'],
  stone: ['Standing'],
};
const PLACE_LAST: Record<PlaceKind, string[]> = {
  cove: ['Cove', 'Bay', 'Landing'], reef: ['Reef', 'Shoals'], field: ['Field', 'Acre', 'Furrows'],
  wood: ['Wood', 'Copse'], spring: ['Spring', 'Well'], hill: ['Hill'], marsh: ['Marsh', 'Fen'],
  cliff: ['Cliff', 'Head'], stone: ['Stone'],
};
export function placeName(rng: RngState, kind: PlaceKind, used: Set<string>): string {
  for (let i = 0; ; i++) {
    const n = `${pick(rng, PLACE_FIRST[kind])} ${pick(rng, PLACE_LAST[kind])}`;
    if (!used.has(n) || i > 30) { used.add(n); return n; }
  }
}

const SICK_FIRST = ['grey', 'red', 'sweating', 'winter', 'shaking', 'spotted', 'yellow', 'dry', 'burning', 'hollow', 'black', 'weeping', 'sleeping', 'choking'];
const SICK_LAST = ['cough', 'fever', 'pox', 'flux', 'ague', 'sickness', 'rash'];
export function diseaseName(rng: RngState, used: string[]): string {
  let n = '';
  for (let i = 0; i < 20; i++) {
    n = `the ${pick(rng, SICK_FIRST)} ${pick(rng, SICK_LAST)}`;
    if (!used.includes(n)) break;
  }
  return n;
}

const ITEMS = ['whalebone comb', 'carved oar', 'copper bowl', 'amber bead', 'horn cup', 'blue cloak', 'bronze knife', 'shell necklace', 'oak chest', 'painted drum', 'stone lamp', 'silver ring', 'bone flute', 'feather mantle', 'iron kettle', 'sealskin map', 'clay bird', 'driftwood mask'];
export const itemName = (rng: RngState): string => ITEMS[int(rng, 0, ITEMS.length - 1)]!;
