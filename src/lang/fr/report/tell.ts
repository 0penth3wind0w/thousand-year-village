/** The villagers' voice in French: stories as they are told, and the customs that grew from them. People are marks. */
import { GOOD_DEEDS } from '../../../engine/memory/claims.ts';
import { OBJECTS } from '../../../engine/objects.ts';
import type { Because, Claim, Custom, Deed, Figure, Moral, TurnKind, WorldState } from '../../../engine/types.ts';
import { asked, type Asked } from '../../acts.ts';
import { mark, type Called } from '../../facts.ts';
import { nameOf, names, sicknessNoun, withArticle } from '../names.ts';
import { READINGS } from '../objects.ts';
import { after, beforeAct, capital, several, type Sort, sortOf } from '../words.ts';
import { MARVEL_FAITH, marvelText } from './marvels.ts';
import { BLOW, CRAFT, CRIME, DISASTER, goods, isF, melt, people, placeOf, signName, who } from './nouns.ts';

const FEATS: Record<string, readonly [did: string, died: string]> = {
  swim: ['a fait le tour de l’île à la nage', 'a péri en faisant le tour de l’île à la nage'], row: ['a ramé sans personne jusqu’à perdre la terre de vue, puis dans l’autre sens', 'a ramé jusqu’à perdre la terre de vue, et n’est jamais rentré{e}'],
  climb: ['a grimpé en haut {de}', 'est mort{e} en grimpant en haut {de}'], winter: ['a passé tout un hiver sans personne {à}', 'est mort{e} {à} en voulant y passer l’hiver sans personne'], stone: ['a porté un gros rocher en haut {de}', 'est mort{e} en portant un gros rocher en haut {de}'],
};
const ORIGIN: Record<string, string> = { wreck: 'au sortir d’un bateau brisé', war: 'pour fuir une guerre', banished: 'après avoir été chassés d’ailleurs', hunger: 'au départ d’un pays affamé', drifted: 'après des jours à la dérive', debt: 'pour fuir des dettes' };
const FAILED: Record<string, string> = { frost: 'le gel', drought: 'la sécheresse', rain: 'la pluie', blight: 'la rouille' };

function clause(w: WorldState, c: Claim): string {
  const a = who(w, c.who), b = who(w, c.to), place = c.place === null ? '' : placeOf(w, c.place), at = place && ` ${after('à', place)}`, n = c.count ?? 0, e = isF(w, c.who) ? 'e' : '', fb = isF(w, c.to) ? 'e' : '', crime = CRIME[c.thing ?? ''] ?? 'un crime';
  const ofB = melt(w, 'de', b), toB = melt(w, 'à', b);
  if (c.marvel) return marvelText(w, c, a, b);
  switch (c.act) {
    case 'founded': return `${a} a conduit ${people(n)} à terre${at}, ${ORIGIN[c.thing ?? ''] ?? 'de très loin'}, et a fondé le village`;
    case 'starved': return `une famine a emporté ${people(n)}`;
    case 'storm': return `une tempête a éclaté${place && ` sur ${place}`} et emporté ${people(n)}`;
    case 'drowned': return n <= 1 ? `${a} s’est noyé${e}${at}` : `${a} et ${several(n - 1, 'autre', 'autres')} se sont noyés${at}`;
    case 'plague': { const x = c.thing ? sicknessNoun(c.thing) : null; return `${x ? withArticle(x) : 'une maladie'} a emporté ${people(n)}${c.to ? `, et c’est ${b} qui l’avait ${x && !x.f ? 'apporté' : 'apportée'}` : ''}`; }
    case 'failed-harvest': return `${FAILED[c.thing ?? ''] ?? 'le mauvais temps'} a pris toute la récolte`;
    case 'stole': return `${c.who ? a : 'on ne sait qui'} a volé ${goods(c.thing ?? 'food')} ${toB}`;
    case 'killed': return `${a} a tué ${b}${at}`;
    case 'burned': return `${a} a brûlé la maison ${ofB}`;
    case 'fed': return `${a} a nourri la maison ${ofB}, qui mourait de faim, et n’a rien demandé`;
    case 'saved': return `${a} a arraché ${b} à la mort${at}`;
    case 'wed': return `${a} et ${b} se sont marié${e && fb}s contre l’avis de tout le monde`;
    case 'betrayed': return c.to ? `${a} a trompé ${b}` : `${a} avait quelqu’un en plus de son mariage`;
    case 'banished': return `${a} a banni ${b} pour ${crime}`;
    case 'put-to-death': return `${a} a fait mettre ${b} à mort pour ${crime}`;
    case 'spared': return `${a} a laissé partir ${b}, coupable, mais de la famille`;
    case 'warred': return `${a} et ${b} se sont ${isF(w, c.who) && isF(w, c.to) ? 'battues' : 'battus'}${at}, et ${people(n)} ${n > 1 ? 'y sont restées' : 'y est restée'}`;
    case 'made-peace': return `${a} a fait la paix entre les ${(c.thing ?? '').split(' and ').join(' et les ')}`;
    case 'taught': return `${a} a donné au village ${CRAFT[c.thing ?? ''] ?? 'un nouveau métier'}`;
    case 'raised-stone': return `${a} a dressé ${place.replace(/^la pierre dressée/, 'une pierre') || 'une pierre'}`;
    case 'arrived': return c.to ? `${a} est revenu${e} par la mer, enfant ${ofB} qu’on croyait perdu${fb}` : `${a} est sorti${e} de la mer${at}`;
    case 'left': return `${a} a pris la mer${place && ` ${after('à', place)}`} et n’est jamais revenu${e}`;
    case 'overthrew': return `${a} a fait tomber ${b} de la chaise d’ancien`;
    case 'split': return `${a} a claqué la porte de la famille ${names.family(c.thing ?? '')} et en a commencé une autre`;
    case 'sign': switch (c.thing) {
      case 'comet': return 'une étoile à queue s’est arrêtée au-dessus du village';
      case 'eclipse': return 'le soleil s’est éteint à midi';
      case 'glow': return `la mer a brillé la nuit${at}`;
      case 'red-moon': return 'la lune s’est levée rouge';
      case 'old-bones': return `on a déterré${at} des os plus vieux que le village`;
      case 'red-sea': return `la mer est devenue rouge${at}`;
      case 'fire': return `les bois ont brûlé${at}`;
      default: return 'on a vu un signe';
    }
    case 'ashore': return c.thing === 'whale' ? `une baleine s’est échouée${at}` : `un bateau s’est échoué${at}, sans personne à bord`;
    case 'feat': { const what = (c.thing ?? '').replace('-died', ''), x = FEATS[what]?.[(c.thing ?? '').endsWith('-died') ? 1 : 0] ?? 'a fait ce que personne n’avait fait'; return `${a} ${x.replace('{e}', e).replace('{de}', after('de', place || 'la colline')).replace('{à}', after('à', place || 'la colline'))}${c.to ? `, par amour pour ${b}` : ''}`; }
    case 'buried': return `un pan de terrain s’est écroulé${at} et a enseveli ${people(n)}`;
    case 'sacrificed': return `${a} a donné ${b} à l’île${at}, pour que le village vive`;
    case 'martyred': return `${a} est mort${e} d’avoir dit la vérité, sur un mot ${ofB}`;
    case 'guarded': return `${a} a caché les dernières semences pour qu’il y ait une autre récolte`;
    case 'took-for-poor': return `${a} a pris des vivres dans la maison pleine ${ofB} et les a donnés aux affamés`;
    case 'seized': return c.thing === 'stones' ? `${a} a déplacé de nuit les bornes ${ofB}` : `${a} a pris ${goods(c.thing ?? 'land')} ${toB}, pour une dette impayée`;
    case 'hoarded': return `${a} a caché des vivres pendant que d’autres mouraient de faim`;
    case 'abandoned': return `${a} a laissé ${b} se noyer${at}`;
    case 'broke-taboo': return `${a} a enfreint un interdit${at}`;
    case 'blamed': return `on a rendu ${a} responsable ${after('de', DISASTER[c.thing ?? ''] ?? 'le malheur')}`;
    case 'found': return `${a} a trouvé quelque chose`;
  }
}

/** After "a" and "avait". */
const DID: Record<Deed, string> = {
  'stole-food': 'volé des vivres à un voisin', 'shed-blood': 'tué un voisin', 'broke-oath': 'rompu un serment', 'turned-away-guest': 'refusé la porte à un étranger', 'fouled-spring': 'souillé la source', cursed: 'maudit le village', 'hid-food': 'caché des vivres', 'crossed-taboo': 'enfreint un interdit',
  'burned-house': 'brûlé la maison d’un voisin', 'left-to-drown': 'laissé quelqu’un se noyer', 'took-land': 'pris la terre d’un voisin pauvre', 'shared-food': 'partagé les derniers vivres', 'made-peace': 'fait la paix', 'saved-life': 'tout risqué pour sauver quelqu’un', 'gave-craft': 'appris au village un nouveau métier',
  omen: 'tout annoncé', nursed: 'veillé les malades quand plus personne ne voulait', 'gave-self': 'marché jusque dans la mer, en échange des autres', 'stood-watch': 'veillé neuf nuits sur le rivage, sans dormir', 'woke-thing': 'apporté une chose étrange au village', 'raised-thing': 'apporté une chose étrange au village',
};
const did = (w: WorldState, b: Because): string => (b.thing !== undefined ? `apporté ${nameOf(w.things[b.thing]!.kind, b.reading!)} au village` : b.craft ? `appris au village ${CRAFT[b.craft]}` : DID[b.deed]);
function because(w: WorldState, c: Claim): string {
  const b = c.because!, f = who(w, b.who);
  if (b.deed === 'omen') return `${signName(b.sign)} ${/^les /.test(signName(b.sign)) ? 'l’avaient' : 'l’avait'} annoncé`;
  if (GOOD_DEEDS.has(b.deed)) return `cela n’a pris fin que le jour où ${f} a ${did(w, b)}`;
  return ['banished', 'put-to-death', 'blamed'].includes(c.act) ? `c’était mérité : ${f} avait ${did(w, b)}` : `c’est arrivé parce ${melt(w, 'que', f)} avait ${did(w, b)}`;
}

/** The last turn of an object's story. `x` is the object, which is "le" or "la", and "il" or "elle". */
export function turned(w: WorldState, how: TurnKind, f: Figure | null, x: Sort): string {
  const a = who(w, f, 'quelqu’un'), e = x.f ? 'e' : '', il = x.f ? 'elle' : 'il', la = x.f ? 'la' : 'le';
  switch (how) {
    case 'woke': return `${il} s’est ${x.f ? 'mise' : 'mis'} à remuer devant ${a}`;
    case 'stopped': return `${il} s’est tu${e}`;
    case 'broke': return `${a} l’a cassé${e}`;
    case 'worn': return `${il} est tombé${e} en morceaux, à force d’âge`;
    case 'stolen': return f ? `${a} l’a volé${e}` : `on l’a volé${e}, et personne ne sait qui`;
    case 'quarrel': return `${a} l’a réclamé${e}`;
    case 'given': return `${a} l’a offert${e} à tout le village`;
    case 'sunk': return `${a} l’a rendu${e} à la mer`;
    case 'buried': return `${a} l’a ${x.f ? 'mise' : 'mis'} en terre`;
    case 'burned': return `${a} l’a brûlé${e}`;
    case 'grave': return `${a} l’a emporté${e} dans la tombe`;
    case 'lost': return `${a} l’a perdu${e}`;
    case 'copied': return `${a} en a fait ${x.f ? 'une' : 'un'} autre en bois`;
    case 'back': return `on ne ${la} trouvait plus, et ${a} l’a retrouvé${e}`;
  }
}
function bond(kind: string, other: string): string {
  switch (kind) {
    case 'pair': return `c’est la moitié d’une paire, et l’autre moitié est ${other}`;
    case 'foes': return `il ne faut pas le garder dans la même pièce ${beforeAct('que', other)}`;
    case 'parts': return `c’est un morceau ${after('de', other)}`;
    default: return `${other} en est l’enfant`;
  }
}
/** What more there is to say about an object. */
function rest(w: WorldState, c: Claim): string[] {
  const l = c.lore!, blow = l.brought && (BLOW[l.brought.act] ?? 'la mauvaise année'), x = nameSort(w, l.thing, l.reading);
  return [
    ...(l.brought ? [l.brought.good ? `après cela, ${blow} a pris fin` : `après cela est ${sortOf(blow!).f ? 'venue' : 'venu'} ${blow}`] : []),
    ...(l.mate ? [bond(l.mate.bond, nameOf(w.things[l.mate.thing]!.kind, l.mate.reading)).replace('pas le ', x.f ? 'pas la ' : 'pas le ')] : []), ...(l.turn ? [`à la fin, ${turned(w, l.turn.how, l.turn.who, x)}`] : []),
  ];
}
const nameSort = (w: WorldState, thing: number, reading: string): Sort => { const r = READINGS[w.things[thing]!.kind]![reading]!; return sortOf(r.name, r.f); };
const found = (w: WorldState, c: Claim): string => `${who(w, c.who, 'quelqu’un')} a trouvé ${nameOf(w.things[c.lore!.thing]!.kind, c.lore!.reading)}${c.place === null ? '' : ` ${after('à', placeOf(w, c.place))}`}`;
/** A belief in full. */
export function tell(w: WorldState, c: Claim): string {
  const all = c.lore && !c.marvel ? [found(w, c), `c’est ${READINGS[w.things[c.lore.thing]!.kind]![c.lore.reading]!.gloss}`] : [clause(w, c)];
  if (c.lore) all.push(...rest(w, c));
  if (c.because) all.push(because(w, c));
  if (c.moral) all.push(rule(w, c.moral));
  return all.map((s) => `${capital(s)}.`).join(' ');
}
/** The same as a clause: "on dit que ...". */
export const story = (w: WorldState, c: Claim): string => (c.lore && !c.marvel ? found(w, c) : clause(w, c));
/** What somebody did, without saying who: "a tué ...". Only if the story begins with them, and with them alone. */
export function deed(w: WorldState, c: Claim, id: number): string | undefined {
  const text = story(w, c), start = `${mark(id)} `;
  return text.startsWith(start) && !text.startsWith(`${start}et `) ? text.slice(start.length) : undefined;
}

/** Habits that have to do with no object, by the words the engine has for them. They follow "personne ne doit". */
const HABIT: Record<string, string> = {
  'whistle by the sea': 'siffler au bord de la mer', 'point at the horizon': 'montrer l’horizon du doigt', 'hang a wet coat upside down': 'pendre un manteau mouillé la tête en bas', 'leave an oar standing up': 'laisser une rame debout', 'look back when a boat leaves': 'se retourner quand un bateau s’en va', 'step over a net': 'enjamber un filet',
  'wish a rower good luck': 'souhaiter bonne chance à un rameur', 'count the sick aloud': 'compter les malades à voix haute', 'sleep with a door open': 'dormir la porte ouverte', 'drink before sunrise': 'boire avant le lever du soleil', 'sneeze without saying sorry': 'éternuer sans demander pardon', 'sit in a chair that is still warm': 's’asseoir sur une chaise encore tiède',
  'count the grain aloud': 'compter le grain à voix haute', 'eat standing up': 'manger debout', 'scrape an empty pot': 'racler une marmite vide', 'say that they are full': 'dire qu’on n’a plus faim', 'step over a plough': 'enjamber une charrue', 'praise a field out loud': 'complimenter un champ à voix haute', 'point at a cloud': 'montrer un nuage du doigt',
  'carry a knife after dark': 'porter un couteau après la tombée de la nuit', 'call a name twice at night': 'appeler deux fois le même nom dans la nuit', 'pass a blade from hand to hand': 'passer une lame de la main à la main', 'walk home the way they came': 'rentrer par le chemin de l’aller', 'carry fire between two houses': 'porter du feu d’une maison à l’autre', 'light three lamps from one flame': 'allumer trois lampes à la même flamme',
  'poke a neighbor\'s fire': 'tisonner le feu du voisin', 'look up at the night sky': 'lever les yeux vers le ciel de nuit', 'go bareheaded after dark': 'aller tête nue après la tombée de la nuit', 'wave at the moon': 'saluer la lune de la main', 'turn a boat over on the landing beach': 'retourner une barque sur la plage des premiers', 'ask why the founders left home': 'demander pourquoi les fondateurs ont quitté leur pays',
  'land on the left foot': 'débarquer du pied gauche', 'touch the tools of the dead': 'toucher aux outils des morts', 'take payment for teaching': 'se faire payer pour enseigner', 'finish a job on the day it was begun': 'finir un travail le jour où on l’a commencé', 'walk around a stone against the sun': 'tourner autour d’une pierre à rebours du soleil', 'count the standing stones': 'compter les pierres dressées',
  'lean on a stone': 's’appuyer contre une pierre', 'swim alone': 'nager sans personne', 'turn back once a journey has begun': 'faire demi-tour une fois en chemin', 'say "easy" before a thing is done': 'dire « facile » avant que ce soit fait', 'thank the sea aloud': 'remercier la mer à voix haute', 'let go of a rope first': 'lâcher la corde avant les autres',
  'turn their back on the sea': 'tourner le dos à la mer', 'throw a bone into the water': 'jeter un os à l’eau', 'take the first thing the tide brings': 'prendre la première chose qu’apporte la marée', 'shout in the hills': 'crier dans les collines', 'roll a stone downhill': 'faire rouler une pierre dans la pente', 'lend a spoon after dark': 'prêter une cuillère après la tombée de la nuit',
  'look into another family\'s basket': 'regarder dans le panier d’une autre famille', 'step over a boundary stone': 'enjamber une borne', 'plough on a full moon': 'labourer à la pleine lune', 'say goodbye twice': 'dire deux fois au revoir', 'sweep toward the door': 'balayer vers la porte', 'untie another person\'s boat': 'détacher la barque d’autrui', 'ask a stranger\'s name before supper': 'demander son nom à un étranger avant le souper',
  'count a guest\'s bags': 'compter les paquets d’un invité', 'swear on a full stomach': 'jurer le ventre plein', 'shake hands across a doorway': 'se serrer la main par-dessus un seuil', 'sharpen a hoe on a feast day': 'aiguiser une houe un jour de fête', 'throw a stone over a wall': 'lancer une pierre par-dessus un mur', 'raise a hand at a table': 'lever la main à table',
  'leave a table angry': 'quitter une table en colère', 'refuse a second bowl': 'refuser un deuxième bol', 'thank a cook before eating': 'remercier pour un repas avant d’y avoir goûté',
};
/** [with a pronoun|with the name {x}]: see `Reading` in objects.ts. */
function chosen(text: string, of: Called | null): string {
  const name = of && nameOf(of.kind, of.reading);
  return text.replace(/\[([^|\]]*)\|([^\]]*)\]/g, (_, it: string, named: string) => (name === null ? it : named)).replace(/\{(?:(de|à|que) )?x\}/g, (_, word: 'de' | 'à' | 'que' | undefined) => (word ? after(word, name!) : name!));
}
const wordsOf = (x: Asked): string => { const r = READINGS[x.kind]![x.reading]!; return (x.as === 'feast' ? r.feast?.act : r[x.as])!; };
/** What people do or must not do, by the words the engine has for it. `of`: the thing by the name the reader knows, or only "it". A feast is told as what the village does, and everything else as something to do. */
export function act(text: string | undefined, of: Called | null = null): string | undefined {
  if (text === undefined) return undefined;
  const x = asked(text);
  return x ? chosen(wordsOf(x), of) : HABIT[text];
}
const near = (w: WorldState, m: Moral, kinds: readonly string[]): boolean => kinds.includes(w.places[m.place!]!.kind);
/** What a custom asks for, as a sentence without its capital and its full stop. */
export function rule(w: WorldState, m: Moral, of: Called | null = null): string {
  const f = (word?: 'de' | 'à'): string => { const x = who(w, m.figure!); return word ? melt(w, word, x) : x; }, place = (): string => after('à', placeOf(w, m.place!));
  switch (m.kind) {
    case 'shun-place': return near(w, m, ['cove', 'reef']) ? `personne ne doit mener une barque ${place()}` : `personne ne doit mettre le pied ${place()}`;
    case 'shun-food': return `personne ne doit manger ${names.food(m.food!).replace(/^le /, 'de ').replace(/^les /, 'de ').replace(/^la /, 'de la ').replace(/^de œ/, 'd’œ').replace(/^de a/, 'd’a')}`;
    case 'shun-family': return `personne ne doit entrer par mariage dans ${f()}`;
    case 'bar-from-rule': return `personne ${f('de')} ne doit jamais tenir la chaise d’ancien`;
    case 'share-food': return 'qui a des vivres doit les partager';
    case 'punish-theft': return 'un voleur ne se pardonne jamais';
    case 'punish-blood': return 'le sang se paie';
    case 'forgive-debts': return 'une vieille dette doit être oubliée';
    case 'welcome-strangers': return 'il faut recueillir l’étranger qui vient de la mer';
    case 'honor': return `il faut honorer ${f()}`;
    case 'remember': return 'il faut se souvenir des morts chaque année';
    case 'keep-peace': return 'personne ne doit lever la main sur un voisin';
    case 'offering': return near(w, m, ['cove', 'reef', 'spring', 'marsh']) ? `il faut rendre le meilleur de la première pêche ${place()}` : `il faut laisser le meilleur de la récolte ${place()}`;
    case 'keep-fire': return `un feu doit brûler toute la nuit ${place()}`;
    case 'close-doors': return 'qui vient de la mer ne doit pas débarquer';
    case 'wash': return 'il faut se laver les mains avant de toucher au pain ou aux malades';
    case 'unname': return `il ne faut jamais prononcer le nom ${f('de')}`;
    case 'shun-act': return `personne ne doit ${act(m.act, of)}`;
    case 'empty-seat': return 'il faut laisser une place vide à chaque table';
    case 'must-act': return `chacun doit ${act(m.act, of)}`;
    case 'thing-feast': return `une fois par an, le village ${act(m.act, of)}`;
  }
}
/** The name of a feast, by the name the engine has for it. */
export function feast(m: Moral): string {
  const x = asked(m.act);
  return x ? READINGS[x.kind]![x.reading]!.feast!.name : 'la fête';
}
/** The same where only the name is known. */
export const feastNamed = (name: string): string => { for (const o of OBJECTS) for (const r of o.readings) if (r.feast?.name === name) return READINGS[o.id]![r.key]!.feast!.name; return 'la fête'; };
/** Days of remembrance, and faiths that go by what happened. */
const DAY: Partial<Record<Claim['act'], string>> = { storm: 'le Jour de la Tempête', drowned: 'le Jour des Noyés', starved: 'le Jour des Affamés', 'failed-harvest': 'le Jour des Champs Vides', plague: 'le Jour des Malades', sign: 'le Jour du Signe', buried: 'le Jour des Ensevelis' };
const OF: Partial<Record<Claim['act'], string>> = { plague: 'le Mal', storm: 'la Tempête', starved: 'les Années de Faim', drowned: 'les Noyés', sign: 'le Signe', buried: 'les Ensevelis' };
/** What a custom was called in a year, with its article. */
export function customName(w: WorldState, c: Custom, year: number, of: Called | null = null): string {
  const m = c.was.find((x) => year <= x.until)?.moral ?? c.moral, f = (word?: 'de'): string => { const x = who(w, m.figure!); return word ? melt(w, word, x) : x; }, place = (word: 'de' | 'à'): string => after(word, placeOf(w, m.place!));
  if (c.kind === 'religion') return `la foi ${melt(w, 'de', faith(w, c, year))}`;
  switch (m.kind) {
    case 'shun-place': return `l’interdit ${place('de')}`;
    case 'shun-food': return `l’interdit ${after('de', names.food(m.food!))}`;
    case 'shun-family': return `l’interdit de mariage avec ${f()}`;
    case 'bar-from-rule': return `la loi qui refuse la chaise d’ancien ${after('à', f())}`;
    case 'share-food': return 'la loi du grenier ouvert';
    case 'punish-theft': return 'la loi contre les voleurs';
    case 'punish-blood': return 'la loi du sang';
    case 'forgive-debts': return 'la loi des dettes oubliées';
    case 'welcome-strangers': return 'la loi de la porte ouverte';
    case 'honor': return `la fête ${f('de')}`;
    case 'remember': return DAY[w.versions[c.founding]!.claim.act] ?? 'le Jour des Morts';
    case 'keep-peace': return 'le Jour de la Paix';
    case 'offering': return `l’offrande ${place('à')}`;
    case 'keep-fire': return `la loi du feu de nuit ${place('à')}`;
    case 'close-doors': return 'la loi du rivage fermé';
    case 'wash': return 'la loi des mains propres';
    case 'unname': return `le silence sur ${f()}`;
    case 'shun-act': return `l’interdit ${beforeAct('de', act(m.act, of)!)}`;
    case 'empty-seat': return 'la Nuit de la Place Vide';
    case 'must-act': return `l’obligation ${beforeAct('de', act(m.act, of)!)}`;
    case 'thing-feast': return feast(m);
  }
}
/** Feminine or not, by the name it has. */
export const customSort = (name: string): Sort => sortOf(name, /^l’(offrande|obligation)/.test(name));
/** What a faith is a faith in, with its article, for its own name and for the name of a paper. */
export function faith(w: WorldState, c: Custom, year = 9999999): string {
  const m = c.was.find((x) => year <= x.until)?.moral ?? c.moral, { marvel, lore, act: what } = w.versions[c.founding]!.claim;
  if (lore) return nameOf(w.things[lore.thing]!.kind, lore.reading);
  if (marvel) return MARVEL_FAITH[marvel] ?? 'la Vieille Histoire';
  if (m.kind === 'offering' || m.kind === 'shun-place') return placeOf(w, m.place!);
  return m.kind === 'honor' ? who(w, m.figure!) : OF[what] ?? 'la Vieille Histoire';
}
