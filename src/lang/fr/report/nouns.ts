/** Single words for what the engine names, and how they stand in a sentence. Used by the reports, the paper and the finale. People are marks. */
import type { Claim, Figure, WorldState } from '../../../engine/types.ts';
import { mark } from '../../facts.ts';
import { itemNoun, names, placeNoun, withArticle } from '../names.ts';
import { after, several } from '../words.ts';

/** With its article: "la source Claire". */
export const placeOf = (w: WorldState, id: number): string => withArticle(placeNoun(w.places[id]!.name));
/** `de`, `à` or `que` before somebody. The mark becomes a name later, but the little word has to know now how that name begins. */
export function before(w: WorldState, word: 'de' | 'à' | 'que', id: number): string {
  const name = names.given(w.people[id]!.name);
  return after(word, name).replace(name, mark(id));
}
/** The same before any words. They may begin with somebody: "on dit qu’Ororia ...". */
export function melt(w: WorldState, word: 'de' | 'à' | 'que', text: string): string {
  const m = /^\u0001(\d+)\u0002/.exec(text);
  return m ? before(w, word, Number(m[1])) + text.slice(m[0].length) : after(word, text);
}
export const family = (name: string): string => `la famille ${names.family(name)}`;
export const who = (w: WorldState, f: Figure | null, unknown = 'on ne sait qui'): string => (f?.person !== undefined ? mark(f.person) : f?.family !== undefined ? family(w.families[f.family]!.name) : unknown);
/** Is it a woman, or a family? */
export const isF = (w: WorldState, f: Figure | null): boolean => (f?.person !== undefined ? w.people[f.person]!.sex === 'f' : f?.family !== undefined);
export const people = (n: number): string => several(n, 'personne', 'personnes', true);
export const goods = (what: string): string => (what === 'food' ? 'des vivres' : what === 'land' ? 'une bande de terre' : withArticle(itemNoun(what)));

/** With their article: "connaître les filets noués", "le secret des filets noués". */
export const CRAFT: Record<string, string> = {
  nets: 'les filets noués', traps: 'les pièges à poissons en pierre', keel: 'les bateaux à quille', stars: 'la route par les étoiles', salting: 'le poisson salé', jars: 'les jarres bouchées', manure: 'le fumier d’algues', plough: 'la charrue', resting: 'la jachère', terraces: 'les terrasses',
  ditches: 'les rigoles', acorns: 'le pain de glands', goats: 'l’élevage des chèvres', bark: 'l’écorce contre la fièvre', midwife: 'l’art des sages-femmes', boiling: 'l’eau bouillie', bones: 'l’art de remettre les os', knots: 'les cordes à compter', songs: 'les chants qui se souviennent',
};
export const FEMININE_CRAFTS: readonly string[] = ['stars', 'plough', 'resting', 'terraces', 'ditches', 'jars', 'bark', 'boiling', 'knots'];
/** One of them, for those that leave a thing behind. */
export const TOOL: Record<string, string> = { nets: 'un filet', jars: 'une jarre', plough: 'une charrue', knots: 'une corde à compter', keel: 'un bateau à quille' };
/** How somebody came upon it: after the name. */
export const FIRST: Record<string, string> = {
  nets: 'a noué un filet assez large pour tout un banc de poissons', traps: 'a monté un cercle de pierres qui retenait le poisson à marée basse', keel: 'a construit un bateau à quille profonde, qui refusait de se retourner', stars: 'a appris à rentrer en suivant les étoiles',
  salting: 'a découvert que le poisson couché dans le sel de mer se gardait tout l’hiver', jars: 'a cuit des jarres d’argile où n’entraient ni l’humidité ni les souris', manure: 'a enfoui des algues dans une terre fatiguée, et l’a vue se remettre', plough: 'a traîné une branche crochue dans la terre et fait la première charrue',
  resting: 'a montré qu’un champ laissé tranquille un an donne davantage l’année d’après', terraces: 'a taillé des marches dans la colline et les a plantées', ditches: 'a mené l’eau jusqu’aux champs par des rigoles', acorns: 'a lavé l’amertume des glands et les a mis au four',
  goats: 'a enfermé les chèvres sauvages et en a tiré du lait', bark: 'a fait bouillir une écorce qui calmait la fièvre', midwife: 'a appris à retourner un enfant dans le ventre de sa mère', boiling: 'a remarqué que ceux qui faisaient bouillir leur eau restaient en bonne santé',
  bones: 'a remis une jambe cassée si bien qu’elle a de nouveau porté son poids', knots: 'a commencé à garder les dettes et les dates dans une corde à nœuds', songs: 'a mis les vieilles histoires en chansons, pour qu’on ait plus de mal à les oublier',
};
export const CRIME: Record<string, string> = { murder: 'meurtre', theft: 'vol', arson: 'incendie', 'deadly-arson': 'incendie mortel', beating: 'coups et blessures' };
/** What became of the bad year, by the act of the story about it. */
export const BLOW: Partial<Record<Claim['act'], string>> = { starved: 'la famine', storm: 'la tempête', drowned: 'le naufrage', plague: 'la maladie', 'failed-harvest': 'la mauvaise récolte', buried: 'l’éboulement' };
export const DISASTER: Record<string, string> = { plague: 'la maladie', storm: 'la tempête', famine: 'la famine', 'boat-lost': 'le naufrage' };
/** A sign in the sky or the sea. */
const SIGN: Record<string, string> = { comet: 'l’étoile à queue', eclipse: 'le midi noir', glow: 'la mer qui brillait', 'red-moon': 'la lune rouge', 'old-bones': 'les vieux os', 'red-sea': 'la mer rouge', fire: 'le grand feu' };
export const signName = (s: string | null | undefined): string => SIGN[s ?? ''] ?? 'le signe';
