/**
 * Names in French. People, families, the village and the island keep the letters the engine gives them: a French reader reads them
 * as they are, but for a few that are words, and no two can become one. Everything that means something is translated: places, sicknesses, heirlooms, food.
 */
import { OBJECTS } from '../../engine/objects.ts';
import type { Byname, Names, NAMING } from '../language.ts';
import { gap } from '../missing.ts';
import { respell } from '../respell.ts';
import { READINGS } from './objects.ts';
import { after, bare, capital, spaced } from './words.ts';

/** Masculine or feminine, one or several, and whether the article before it loses its vowel. */
export interface Noun { word: string; f?: boolean; many?: boolean; elide?: boolean }
type Forms = string | readonly [m: string, f: string];

const PLACE: Record<string, Noun> = {
  Cove: { word: 'crique', f: true }, Bay: { word: 'baie', f: true }, Landing: { word: 'débarcadère' }, Reef: { word: 'récif' }, Shoals: { word: 'hauts-fonds', many: true }, Field: { word: 'champ' }, Acre: { word: 'arpent', elide: true }, Furrows: { word: 'sillons', many: true },
  Wood: { word: 'bois' }, Copse: { word: 'bosquet' }, Spring: { word: 'source', f: true }, Well: { word: 'puits' }, Hill: { word: 'colline', f: true }, Marsh: { word: 'marais' }, Fen: { word: 'tourbière', f: true }, Cliff: { word: 'falaise', f: true }, Head: { word: 'cap' }, Stone: { word: 'pierre', f: true },
};
/** What follows the noun: the same for all, or masculine and feminine. In the plural an adjective gets its s. */
const WHICH: Record<string, Forms> = {
  Gull: 'aux Mouettes', Seal: 'aux Phoques', 'Broken Oar': 'de la Rame-Brisée', Quiet: ['Tranquille', 'Tranquille'], Kelp: 'au Varech', Sickle: 'de la Faucille', Lantern: 'de la Lanterne', Driftwood: 'du Bois-Flotté', Whale: 'de la Baleine', Cold: ['Froid', 'Froide'], Pebble: 'aux Galets', Heron: 'du Héron',
  Blackmussel: 'aux Moules-Noires', Tooth: 'de la Dent', Grey: ['Gris', 'Grise'], Singing: ['Chantant', 'Chantante'], Eel: 'de l’Anguille', Widow: 'de la Veuve', Hook: 'du Crochet', Low: 'de Basse-Mer', Cormorant: 'du Cormoran', Salt: 'du Sel',
  Long: ['Long', 'Longue'], Upper: 'd’En-Haut', Stony: 'aux Pierres', South: 'du Sud', Barley: 'à l’Orge', Lark: 'de l’Alouette', Red: ['Rouge', 'Rouge'], Hare: 'du Lièvre', Wind: 'du Vent', Far: 'du Bout', Old: 'd’Antan', Thistle: 'aux Chardons',
  Hollow: ['Creux', 'Creuse'], Crow: 'aux Corneilles', Alder: 'aux Aulnes', Dim: ['Sombre', 'Sombre'], Birch: 'aux Bouleaux', Owl: 'de la Chouette', Crooked: ['Tordu', 'Tordue'], Fern: 'aux Fougères', Tangle: 'du Fouillis',
  Clear: ['Clair', 'Claire'], Mossy: ['Moussu', 'Moussue'], Whispering: ['Murmurant', 'Murmurante'], Iron: 'du Fer', Twin: ['Jumeau', 'Jumelle'], Hidden: ['Caché', 'Cachée'], Deer: 'du Cerf',
  Bare: ['Pelé', 'Pelée'], Beacon: 'du Fanal', Goat: 'aux Chèvres', Round: ['Rond', 'Ronde'], Lookout: 'du Guet', Sleeping: ['Dormant', 'Dormante'], Raven: 'du Corbeau',
  Reed: 'aux Roseaux', Black: ['Noir', 'Noire'], Midge: 'aux Moucherons', 'Lost Boot': 'de la Botte-Perdue', Bittern: 'du Butor', Sour: ['Aigre', 'Aigre'],
  Storm: 'des Tempêtes', White: ['Blanc', 'Blanche'], Gannet: 'des Fous', Leaning: ['Penché', 'Penchée'], Split: ['Fendu', 'Fendue'], Echo: 'de l’Écho', Standing: ['Levé', 'Levée'],
};
const SICK: Record<string, Noun> = { cough: { word: 'toux', f: true }, fever: { word: 'fièvre', f: true }, pox: { word: 'vérole', f: true }, flux: { word: 'flux' }, ague: { word: 'quarte', f: true }, sickness: { word: 'mal' }, rash: { word: 'dartre', f: true } };
const SICK_WHICH: Record<string, Forms> = {
  grey: ['gris', 'grise'], red: 'rouge', sweating: ['suant', 'suante'], winter: 'd’hiver', shaking: ['tremblant', 'tremblante'], spotted: ['tacheté', 'tachetée'], yellow: 'jaune', dry: ['sec', 'sèche'], burning: ['brûlant', 'brûlante'], hollow: ['creux', 'creuse'], black: ['noir', 'noire'], weeping: ['larmoyant', 'larmoyante'], sleeping: ['dormant', 'dormante'], choking: ['étouffant', 'étouffante'],
};
const ITEM: Record<string, Noun> = {
  'whalebone comb': { word: 'peigne en os de baleine' }, 'carved oar': { word: 'rame sculptée', f: true }, 'copper bowl': { word: 'bol de cuivre' }, 'amber bead': { word: 'perle d’ambre', f: true }, 'horn cup': { word: 'gobelet de corne' }, 'blue cloak': { word: 'manteau bleu' }, 'bronze knife': { word: 'couteau de bronze' }, 'shell necklace': { word: 'collier de coquillages' }, 'oak chest': { word: 'coffre de chêne' },
  'painted drum': { word: 'tambour peint' }, 'stone lamp': { word: 'lampe de pierre', f: true }, 'silver ring': { word: 'anneau d’argent', elide: true }, 'bone flute': { word: 'flûte en os', f: true }, 'feather mantle': { word: 'cape de plumes', f: true }, 'iron kettle': { word: 'chaudron de fer' }, 'sealskin map': { word: 'carte en peau de phoque', f: true }, 'clay bird': { word: 'oiseau d’argile', elide: true }, 'driftwood mask': { word: 'masque de bois flotté' },
};
const FOOD: Record<string, string> = { eels: 'les anguilles', mussels: 'les moules', 'gull eggs': 'les œufs de mouette', 'seal meat': 'la viande de phoque', crabs: 'les crabes', herring: 'le hareng' };

const cut = (name: string): [string, string] => { const i = name.lastIndexOf(' '); return [name.slice(0, i), name.slice(i + 1)]; };
const form = (x: Forms, n: Noun): string => (typeof x === 'string' ? x : `${x[n.f ? 1 : 0]}${n.many && !/[sx]$/.test(x[n.f ? 1 : 0]) ? 's' : ''}`);
function compound(name: string, nouns: Record<string, Noun>, which: Record<string, Forms>): Noun | null {
  const [first, last] = cut(name), n = nouns[last], w = which[first];
  return n && w ? { ...n, word: `${n.word} ${form(w, n)}` } : null;
}
const missing = (sort: string, name: string): Noun => ({ word: gap('fr', `${sort}.${name}`) });
/** A place as a noun: "crique aux Mouettes", feminine. A stone that somebody set up goes by the place it stands at. */
export const placeNoun = (name: string): Noun => (name.startsWith('the stone at ') ? { word: `pierre dressée ${after('à', withArticle(placeNoun(name.slice(13))))}`, f: true } : compound(name, PLACE, WHICH) ?? missing('place', name));
export const sicknessNoun = (name: string): Noun => compound(name.replace(/^the /, ''), SICK, SICK_WHICH) ?? missing('sickness', name);
/** An heirloom. When it is an object from our world that was stolen, the story knows it only by its name in English. */
export const itemNoun = (name: string): Noun => {
  if (ITEM[name]) return ITEM[name];
  for (const o of OBJECTS) for (const r of o.readings) if (r.name === name) { const x = nameOf(o.id, r.key); return { word: bare(x), f: isFeminine(o.id, r.key), many: x.startsWith('les '), elide: x.startsWith('l’') }; }
  return missing('item', name);
};

/** A noun with its article. `after` in words.ts melts it into `de` or `à`. */
export const withArticle = (n: Noun): string => (n.many ? `les ${n.word}` : n.elide ? `l’${n.word}` : `${n.f ? 'la' : 'le'} ${n.word}`);

const BYNAMES: readonly (readonly [m: string, f: string])[] = [['Roux', 'Rousse'], ['Long', 'Longue'], ['Petit', 'Petite'], ['Grand', 'Grande'], ['Vif', 'Vive'], ['Tordu', 'Tordue'], ['Pieds-Nus', 'Pieds-Nus'], ['Bruyant', 'Bruyante'], ['Gaucher', 'Gauchère'], ['Tacheté', 'Tachetée'], ['Siffleur', 'Siffleuse'], ['Court', 'Courte'],
  ['Bigle', 'Bigle'], ['Matinal', 'Matinale'], ['Chantonneur', 'Chantonneuse'], ['Gros', 'Grosse'], ['Blond', 'Blonde'], ['Maigre', 'Maigre'], ['Dormeur', 'Dormeuse'], ['Carré', 'Carrée'], ['Venteux', 'Venteuse'], ['Poussiéreux', 'Poussiéreuse'], ['Droit', 'Droite'], ['Gris', 'Grise']];
const NAMED: Record<(typeof NAMING)[number], readonly [string, string]> = { wrathful: ['Colérique', 'Colérique'], bold: ['Brave', 'Brave'], generous: ['Généreux', 'Généreuse'], pious: ['Grave', 'Grave'], curious: ['Curieux', 'Curieuse'], proud: ['Fier', 'Fière'], stern: ['Raide', 'Raide'], sly: ['Rusé', 'Rusée'], restless: ['Marcheur', 'Marcheuse'], boastful: ['Vantard', 'Vantarde'], greedy: ['Compteur', 'Compteuse'] };
const byname = (by: Byname, f: boolean): string => `${f ? 'la' : 'le'} ${('nth' in by ? BYNAMES[by.nth]! : NAMED[by.trait as keyof typeof NAMED])[f ? 1 : 0]}`;
export function roman(n: number): string {
  let out = '';
  for (const [v, s] of [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']] as const) while (n >= v) { out += s; n -= v; }
  return out;
}

/** Does a name for an object want né or née? */
export const isFeminine = (kind: string, reading: string): boolean => { const r = READINGS[kind]?.[reading]; return r !== undefined && (r.f === true || r.name.startsWith('la ')); };
/** With its article. */
export const nameOf = (kind: string, reading: string): string => spaced(READINGS[kind]?.[reading]?.name ?? gap('fr', `reading.${kind}.${reading}`));

const same = (name: string): string => name;
/** "Une a tué Son" ne se lit pas. */
const given = respell('Une Les Des Mon Ton Son Mes Tes Ses Nos Vos Tel Pas Par Sur Non Ici Mari Sire Dame Dire '
  + 'Mis Mal Bon Bas Dur Dure Gros Grand Grande Petite Vide Vite Demi Fini Finir Facile Chose Choses Chacun Chacune Selon Sera Fera Dira Verra Venir Tenir Rire Lire Dis Dise Dites');
export const names: Names = {
  full: (first, family, ord, by, sex) => `${given(first)} ${family}${ord > 1 ? ` ${roman(ord)}` : ''}${by ? ` ${byname(by, sex === 'f')}` : ''}`,
  given, family: same, village: same, island: same,
  place: (name) => capital(placeNoun(name).word), sickness: (name) => withArticle(sicknessNoun(name)), item: (name) => withArticle(itemNoun(name)), food: (name) => FOOD[name] ?? gap('fr', `food.${name}`),
  reading: (kind, reading) => bare(nameOf(kind, reading)),
};
