/** How each marvel is told in French, and what a faith in it is called. The engine decides which story grows into which. */
import type { Claim, WorldState } from '../../../engine/types.ts';
import { isFeminine, nameOf, sicknessNoun, withArticle } from '../names.ts';
import { after, several } from '../words.ts';
import { CRAFT, isF, melt, people, placeOf } from './nouns.ts';

const feminine = (w: WorldState, c: Claim): boolean => isFeminine(w.things[c.lore!.thing]!.kind, c.lore!.reading);
/** What somebody was carried past, by the feat. */
const PAST: Record<string, string> = { swim: 'tous les récifs', row: 'le bord du monde', climb: 'la plus haute falaise', winter: 'la plus longue nuit', stone: 'le poids d’une colline' };

/** The whole event as a marvel, as a clause. `a` and `b` are the two people, already named. */
export function marvelText(w: WorldState, c: Claim, a: string, b: string): string {
  const n = c.count ?? 0, they = people(n), some = n > 1, others = several(Math.max(1, n - 1), 'autre', 'autres'), f = isF(w, c.who), e = f ? 'e' : '', place = c.place === null ? 'le village' : placeOf(w, c.place), at = after('à', place);
  const sick = c.thing && c.act === 'plague' ? withArticle(sicknessNoun(c.thing)) : 'la maladie', craft = CRAFT[c.thing ?? ''] ?? 'un métier', it = c.lore ? nameOf(w.things[c.lore.thing]!.kind, c.lore.reading) : '', ofB = melt(w, 'de', b), toB = melt(w, 'à', b), pair = (c.thing ?? '').split(' and ').join(' et les ');
  const found = c.lore && feminine(w, c) ? 'trouvée' : 'trouvé';
  // Whoever is spoken of is dead of it, one or several.
  const died = `${some ? 'sont' : 'est'} ${some ? 'mortes' : 'morte'} ${after('de', sick)}`, starved = `${they} ${some ? 'sont mortes' : 'est morte'} de faim`;
  switch (c.marvel) {
    case 'whale-mouth': return `${a} a conduit ${they} hors de la gueule d’une baleine et fondé le village`;
    case 'walked-water': return `${a} est venu${e} à pied sur l’eau, avec ${people(Math.max(1, n - 1))} derrière, et a fondé le village`;
    case 'followed-bird': return `un oiseau blanc a parlé ${melt(w, 'à', a)} et mené ${they} jusqu’à l’île`;
    case 'grey-woman': return `une femme grise est sortie de la mer ${at} et a emmené ${they} par la main`;
    case 'sea-debt': return `la mer est venue réclamer une dette, et a pris ${they}`;
    case 'bell': return c.act === 'plague' ? `une cloche a sonné là où il n’y a pas de cloche, et ${they} ${died}` : `une cloche a sonné sous l’eau avant la tempête, et ${they} l’${some ? 'ont' : 'a'} suivie`;
    case 'seals': return n <= 1 ? `${a} a mis une peau de phoque ${at} et s’en est allé${e} à la nage` : `${a} et ${others} ont mis des peaux de phoque ${at} et s’en sont allés à la nage`;
    case 'sea-wedding': return `${a} est descendu${e} épouser la mer ${at}${n <= 1 ? '' : `, et ${others} ${n > 2 ? 'sont venus comme invités' : 'est venu comme invité'}`}`;
    case 'pale-guest': return `un invité pâle a frappé à toutes les portes, et ${they} ${some ? 'ont' : 'a'} fait entrer ${sick}`;
    case 'whispering-well': return `quelque chose dans la source a chuchoté des noms, et ${they} ${died}`;
    case 'counted': return `une voix, dehors, a compté les maisons une nuit, et dans les maisons comptées ${they} ${died}`;
    case 'moths': return `des papillons gris sont sortis de terre et se sont posés sur les gens, et ${they} ${died}`;
    case 'dream': return `tout le village a fait le même rêve, et au matin ${sick} avait pris ${they}`;
    case 'sea-stood': return `la mer s’est mise debout, a regardé par-dessus les toits et a pris ${they}`;
    case 'white-horses': return `des chevaux blancs sont sortis des vagues ${at} et ont emporté ${they}`;
    case 'grain-walked': return `le grain s’est levé une nuit et a marché jusque dans la mer${n > 0 ? `, et ${starved}` : ''}`;
    case 'stones-in-pots': return `le pain s’est changé en pierre dans tous les fours, et ${starved}`;
    case 'closed-earth': return n > 0 ? `la terre a fermé la bouche, et ${starved}` : 'la terre a fermé la bouche et n’a rien donné';
    case 'black-birds': return `des oiseaux noirs ont mangé l’été${n > 0 ? `, et ${starved}` : ''}`;
    case 'thin-man': return `un homme maigre s’est assis à toutes les tables, et ${starved}`;
    case 'hill-turned': return `${place} ${/^les /.test(place) ? 'se sont retournés en dormant et ont' : `s’est ${/^la /.test(place) ? 'retournée' : 'retourné'} en dormant et a`} enseveli ${they}`;
    case 'bare-ground': return `${a} a tué ${b} ${at}, et rien n’y a repoussé depuis`;
    case 'still-walks': return `${a} a tué ${b} ${at}, et ${b} y marche encore la nuit`;
    case 'blood-water': return `${a} a tué ${b} ${at}, et l’eau a coulé rouge pendant un an`;
    case 'luck': return `${a} a volé la chance du village dans la maison ${ofB}`;
    case 'spoke-fire': return `${a} a dit un seul mot, et la maison ${ofB} a brûlé`;
    case 'from-the-dead': return `${a} est descendu${e} chez les morts et en a ramené ${b}`;
    case 'endless-pot': return `${a} a nourri la maison ${ofB} avec une marmite qui ne se vidait pas`;
    case 'sea-gift': return `la mer a enseigné ${craft} ${melt(w, 'à', a)}, en rêve`;
    case 'shadow-price': return `${a} a vendu son ombre pour apprendre ${craft}, et n’en a plus jamais eu`;
    case 'stone-grew': return `${place} a poussé la nuit où ${a} est mort${e}`;
    case 'stone-turns': return `${place}, c’est ${a}, qui se tourne vers la mer une fois par an`;
    case 'giants': return `${a} et ${b} étaient des géants en ce temps-là, et leur combat ${at} a tué ${they}`;
    case 'spell': return `le chant d’un étranger a ensorcelé ${a}, qui en a oublié ${c.to ? b : 'sa maison et son mariage'}`;
    case 'crow': return `${a} a banni ${b}, et c’est une corneille qui s’est envolée`;
    case 'would-not-die': return c.act === 'martyred' ? `${b} a essayé trois fois de faire mourir ${a}, et trois fois ${a} a pardonné` : `${a} a dû faire mettre ${b} à mort trois fois avant que cela tienne`;
    case 'sleeper': return `${a} dort sous la mer, et reviendra quand le village en aura besoin`;
    case 'sealskin': return `${a} est sorti${e} de la mer avec une peau de phoque sous le bras, et l’a cachée`;
    case 'song': return `${a} a chanté trois jours de suite, jusqu’à ce que les ${pair} posent leurs couteaux`;
    case 'turned-stone': return `on a accusé ${a} d’un malheur, et ${a} s’est changé${e} en pierre avant que quiconque ait pu y toucher`;
    case 'watching-eye': return 'un œil s’est ouvert dans le ciel et a regardé le village';
    case 'sea-heart': return `le cœur de la mer est monté ${at} pour regarder le village`;
    case 'first-man': return `on a trouvé le tout premier homme endormi sous ${place}`;
    case 'fire-bird': return `un oiseau de feu a fait son nid ${at}`;
    case 'giant': return `un géant s’est couché ${at} et y est mort, et le village a mangé pendant un mois`;
    case 'dead-crew': return `un bateau mené par des morts est venu ${at}, et l’une des rames n’avait personne`;
    case 'helped-by-sea': return `${a} a conclu un marché avec la mer, et la mer lui a fait franchir ${PAST[(c.thing ?? '').replace('-died', '')] ?? 'tous les dangers'}`;
    case 'never-tired': return `${a} n’a ni dormi, ni mangé, ni bâillé pendant une année entière, pour prouver que c’était possible`;
    case 'grew-in-rows': return `${they} ${some ? 'ont' : 'a'} poussé hors de terre, bien en rang, et ${a} dépassait`;
    case 'sack-of-wind': return `quelqu’un a dénoué le sac où l’on gardait le vent, et le vent a tué ${they}`;
    case 'lamp-below': return n <= 1 ? `${a} a suivi une lampe jusque dans l’eau, ${at}` : `${a} et ${others} ont suivi une lampe jusque dans l’eau, ${at}`;
    case 'empty-coat': return `un manteau sans personne dedans est allé de porte en porte, et ${they} ${died}`;
    case 'mice': return `les souris ont emporté la récolte en une seule nuit, et ${starved}`;
    case 'footprints': return `${a} a tué ${b} ${at}, et les traces de pas ne sont jamais parties`;
    case 'fire-below': return `${a} a brûlé la maison ${ofB}, et le feu est entré dans la terre, où il brûle encore`;
    case 'whale-back': return `${a} a ramené ${b} à la maison sur le dos d’une baleine`;
    case 'talking-fish': return `${a} a relâché un poisson, et le poisson a payé avec le secret ${after('de', craft)}`;
    case 'two-shadows': return `${a} a trahi ${b}, et a eu deux ombres depuis ce jour-là`;
    case 'field-walked': return `${a} a pris un champ ${toB}, et dans la nuit le champ est rentré chez lui`;
    case 'fell-from-moon': return `${it} est ${feminine(w, c) ? 'tombée' : 'tombé'} de la lune ${at}, et ${a} se tenait dessous`;
    case 'walks': return `${a} a ramené ${it} à la maison, et la nuit cela se lève pour aller regarder la mer`;
    case 'grows': return `${it} grandit de l’épaisseur d’un cheveu par an depuis que ${a} l’a ${found}`;
    case 'three-times': return `${a} a jeté ${it} à la mer trois fois, et trois fois ${it} est ${feminine(w, c) ? 'rentrée' : 'rentré'} avant`;
    case 'chose': return `${it} a attendu ${at} que ${a} vienne, et n’a voulu de personne d’autre`;
    case 'warm': return `${it}, que ${a} a ${found}, tiédit la nuit d’avant une mort`;
    case 'keeps-young': return `${a} a dormi à côté ${after('de', it)} et n’a pas pris un jour en trente ans`;
    case 'older-than-island': return `${it} était ${at} avant l’île, et l’île a poussé autour`;
    case 'weeps': return `${it}, que ${a} a ${found}, verse une larme par an, et elle est salée`;
    case 'knows-names': return `${it}, que ${a} a ${found}, connaît le nom de chaque enfant avant sa naissance`;
    case 'hums': return `${it}, que ${a} a ${found}, s’entend la nuit dans des maisons sans y avoir jamais mis les pieds`;
    case 'twin': return `il y en a deux comme ${it}, et ${a} n’a jamais avoué en avoir trouvé plus d’un`;
    case 'heavier': return `${it}, que ${a} a ${found}, pèse plus lourd quand quelqu’un ment dans la pièce`;
    case 'dreamed-first': return `${a} a rêvé ${after('de', it)} neuf nuits de suite, et à la dixième est allé${e} ${feminine(w, c) ? 'la' : 'le'} chercher ${at}`;
    case 'no-shadow': return `${it}, que ${a} a ${found}, n’a jamais fait d’ombre`;
    default: return 'il est arrivé quelque chose que personne n’a su expliquer';
  }
}

/** What a faith that came of it is a faith in. It has its article, and what tells it apart has a capital. */
export const MARVEL_FAITH: Record<string, string> = {
  'whale-mouth': 'la Baleine', 'walked-water': 'l’Eau Marchée', 'followed-bird': 'l’Oiseau Blanc', 'grey-woman': 'la Femme Grise', 'sea-debt': 'la Dette de la Mer', bell: 'la Cloche Noyée',
  seals: 'le Peuple Phoque', 'sea-wedding': 'la Noce de la Mer', 'pale-guest': 'l’Invité Pâle', 'whispering-well': 'la Source qui Chuchote', 'closed-earth': 'la Terre Close', 'black-birds': 'les Oiseaux Noirs',
  'thin-man': 'l’Homme Maigre', 'hill-turned': 'la Colline Endormie', 'bare-ground': 'la Terre Nue', 'still-walks': 'le Mort qui Marche', 'blood-water': 'l’Eau Rouge', luck: 'la Chance Volée', counted: 'la Voix qui Compte', moths: 'les Papillons Gris', dream: 'le Rêve Unique', 'sea-stood': 'la Mer Debout', 'white-horses': 'les Chevaux Blancs', 'grain-walked': 'le Grain Parti', 'stones-in-pots': 'le Pain de Pierre', 'spoke-fire': 'le Mot de Feu',
  'from-the-dead': 'le Retour', 'endless-pot': 'la Marmite sans Fond', 'sea-gift': 'le Don de la Mer', 'shadow-price': 'l’Ombre Vendue', 'stone-grew': 'la Pierre Poussée', 'stone-turns': 'la Pierre qui Tourne', giants: 'les Géants',
  spell: 'le Chant', crow: 'la Corneille', 'would-not-die': 'les Trois Morts', sleeper: 'la Personne qui Dort', sealskin: 'la Peau de Phoque', song: 'le Chant de Trois Jours', 'turned-stone': 'le Voisin de Pierre', 'watching-eye': 'l’Œil Ouvert',
  'sea-heart': 'le Cœur de la Mer', 'first-man': 'le Premier Homme', 'fire-bird': 'l’Oiseau de Feu', giant: 'le Géant', 'dead-crew': 'la Rame Vide', 'helped-by-sea': 'le Marché', 'never-tired': 'le Grand Éveil',
  'grew-in-rows': 'le Premier Rang', 'sack-of-wind': 'le Sac Dénoué', 'lamp-below': 'la Lampe d’en Bas', 'empty-coat': 'le Manteau Vide', mice: 'le Cortège Gris', footprints: 'les Traces de Pas',
  'fire-below': 'le Feu d’en Bas', 'whale-back': 'la Bonne Baleine', 'talking-fish': 'le Poisson qui Parle', 'two-shadows': 'la Deuxième Ombre', 'field-walked': 'le Champ Rentré',
  // Faiths about an object take its own name. These are only a fallback.
  'fell-from-moon': 'la Chose Tombée', walks: 'le Marcheur de Nuit', grows: 'la Chose qui Grandit', 'three-times': 'les Trois Retours', chose: 'le Choix', warm: 'la Nuit Tiède', 'keeps-young': 'les Trente Ans', 'older-than-island': 'la Première Chose',
  weeps: 'la Larme Salée', 'knows-names': 'les Noms Connus', hums: 'le Fredon', twin: 'l’Autre', heavier: 'la Pesée', 'dreamed-first': 'la Dixième Nuit', 'no-shadow': 'l’Ombre Manquante',
};
