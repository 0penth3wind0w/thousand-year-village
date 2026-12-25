/** Every word of the page around the paper, in French. The parts that are not here yet show up as gaps: see `src/lang/en/ui.ts`. */
import type { Lie } from '../../island/shape.ts';
import type { End } from '../../talk/visits.ts';
import type { Ui } from '../language.ts';
import { unfinished } from '../missing.ts';
import { OBJECTS } from './objects.ts';
import { after, capital, num } from './words.ts';

const NB = '\u00a0', THIN = '\u202f';
const COAST = ['est', 'sud-est', 'sud', 'sud-ouest', 'ouest', 'nord-ouest', 'nord', 'nord-est'];
const an = (kind: string): string => OBJECTS[kind]?.[1] ?? 'quelque chose';
/** A place comes as a title, "Source Claire". */
const left = (kind: string | null, place: string): string => (kind === null ? 'rien' : `${an(kind)} (${place})`);
const wind = (n: number): string => after('à', n % 8 === 0 || n === 4 ? `l’${COAST[n]!}` : `le ${COAST[n]!}`);

export const ui: Ui = unfinished<Ui>('fr', 'ui', {
  page: {
    title: 'Le Village de mille ans',
    description: 'Un village sur une île, mille ans, dix journaux. Laissez à chaque siècle un objet de notre monde, et lisez ce qu’ils en font.',
    skip: 'Aller au choix', wait: 'Le journal est sous presse.', centuries: 'Siècles', previous: 'Précédent', next: 'Suivant', sound: 'Son',
    noscript: 'Ce journal est écrit par la page elle-même : il lui faut JavaScript.',
  },
  languages: { heading: 'Autres langues', unfinished: 'Cette langue n’est pas terminée. Ce qui manque est marqué. Rien de ce que vous faites ici n’est enregistré.' },
  turn: {
    lastPage: 'La dernière page', century: (n: number, of: number) => `Siècle ${n}${NB}sur${NB}${of}`,
    toYear: (year: number) => `${NB}: an ${year}`, choose: 'Choisir', whatToLeave: ' quoi laisser', toCorrections: `${NB}: rectifications`,
    finaleTitle: (village: string) => `Rectifications${NB}: ${village}`, issueTitle: (paper: string, year: number) => `${paper}, an ${year}`, yearTitle: (year: number) => `An ${year}`,
    lastPrinted: 'La dernière page est imprimée.', yearPrinted: (year: number) => `L’an ${year} est imprimé.`, soFar: (year: number) => `An ${year}`,
  },
  paper: {
    formerly: (name: string) => `Anciennement ${name}`, number: (n: number) => `Numéro ${n}`, year: (n: number) => `An ${n}`, beside: 'Aussi dans ce numéro',
    editor: (name: string, village: string, island: string) => `Imprimé par ${name} pour le village ${after('de', village)}, sur l’île ${after('de', island)}.`,
    address: (seed: number) => `Ceci est le village ${seed}. L’adresse de cette page contient toute la partie, si vous voulez la transmettre.`,
    nobody: 'Aucun journal n’a paru. Il ne restait personne pour le lire.', never: 'Ce village n’a jamais imprimé de journal.', wait: 'Le journal est sous presse.',
  },
  corrections: {
    motto: 'N’a pas été imprimé sur l’île', years: (last: number) => `Ans 1 à ${last}`, copy: 'Exemplaire unique', where: 'Où cela s’est passé', map: (island: string) => `Carte ${after('de', island)}. Ce qui y est marqué est énuméré ensuite.`,
    row: (from: number, to: number) => (from === to ? `An ${from}` : `${from} à ${to}`), mark: 'Numéro ', afterMark: '. ',
  },
  map: {
    north: 'N',
    lines: (name: string): [string, string] => { const m = /^(\S+(?: \S+)*?) ((?:aux?|de|du|des|d’|à|en) .+|d’.+|\S+)$/.exec(name); return m ? [m[1]!, m[2]!] : [name, '']; },
    lies: ({ where, wind: w }: Lie) => (where === 'reef' ? `Au large, ${wind(w)}` : where === 'shore' ? `Sur la côte, ${wind(w)}` : where === 'middle' ? 'Au milieu de l’île' : `À l’intérieur, ${wind(w)}`),
  },
  choice: {
    title: 'Avant les cent prochaines années', intro: 'Vous pouvez laisser une chose sur l’île. Personne ne vous verra, et personne là-bas ne saura ce que c’est.',
    what: `Que laissez-vous${THIN}?`, where: `Où${THIN}?`, object: (kind: string) => capital(an(kind)), place: (lies: string, sort: string) => `${lies}. ${sort}`,
    map: (island: string) => `Carte ${after('de', island)}. Les quatre lieux sont aussi dans la liste.`, leave: (year: number) => `Laisser, et lire l’an ${year}`, nothing: 'Ne rien laisser', missing: 'Choisissez d’abord l’une des trois, ou ne laissez rien.',
    shore: 'le rivage',
    soFar: 'Ce que vous avez laissé sur l’île jusqu’ici', soFarLine: (year: number, kind: string, place: string) => `An ${year}${NB}: ${left(kind, place)}`, soFarMap: (island: string) => `Carte ${after('de', island)}. Les numéros sont ce que vous avez laissé, dans l’ordre.`,
    left: 'Ce que vous avez laissé ici', youLeft: (kind: string | null, place: string) => (kind === null ? 'Après ce numéro, vous n’avez rien laissé.' : `Après ce numéro, vous avez laissé ${left(kind, place)}.`), again: 'Choisir de nouveau à partir d’ici',
    printAnew: (several: boolean) => (several ? 'Tous les journaux suivants seront réimprimés. Les anciens sont gardés, et vous pourrez y revenir d’ici.' : 'Le prochain journal sera réimprimé. L’ancien est gardé, et vous pourrez y revenir d’ici.'),
    alsoLeft: (kind: string | null, place: string, year: number) => `${kind === null ? 'Vous êtes aussi parti d’ici sans rien laisser' : `Vous avez aussi laissé ici ${left(kind, place)}`}, et lu jusqu’à l’an ${year}.`, goBack: 'Y revenir', goBackTo: (kind: string | null, place: string) => (kind === null ? 'Revenir à la fois où vous n’avez rien laissé' : `Revenir à la fois où vous avez laissé ${left(kind, place)}`),
    frozen: 'La suite n’a jamais été imprimée', frozenIntro: 'Ce village a été imprimé par une autre édition du jeu, et celle-ci ne peut pas le continuer. Ce que vous avez se lit toujours.',
    closing: 'Encore une page', closingMissing: 'La dernière page n’est pas ici.', closingOver: 'Il n’y aura plus de journaux. Il reste une page, et elle n’a pas été écrite sur l’île.',
    closingLast: 'C’était le dernier journal. Il reste une page, et elle n’a pas été écrite sur l’île. Elle dit ce qui s’est vraiment passé.', toCorrections: 'Lire les rectifications',
  },
  visit: {
    title: 'Rendre visite à quelqu’un', tag: 'Expérimental', asking: 'On demande qui est à la maison.', see: 'Voir qui est à la maison', intro: (year: number) => `Vous pouvez aller voir une personne en l’an ${year}. Cela ne change rien sur l’île, ni dans les journaux.`,
    nobody: 'Il ne reste personne en âge de recevoir.', who: `Chez qui allez-vous${THIN}?`, option: (name: string, note: string) => `${name}, ${note}`, known: 'Ceux qu’on ne peut pas manquer', rest: 'Tous les autres', one: 'Une personne par siècle. Une fois que vous avez frappé, c’est elle.', knock: 'Frapper',
    ask: (first: string) => `Demander quelque chose à ${first}`, youAsked: `Vous avez demandé${NB}: `, said: (first: string) => `Réponse ${after('de', first)}${NB}: `, answered: (first: string, text: string) => `Réponse ${after('de', first)}${NB}: ${text}`, thinking: (first: string) => `${first} réfléchit.`, stop: 'Arrêter',
    after: { whole: '', cut: 'Il y avait une suite, mais une réponse ne dure pas plus longtemps que cela.', stopped: 'Vous avez arrêté la réponse ici.', lost: 'Le reste de la réponse s’est perdu en route.' } as Record<End, string>,
    fifth: (first: string) => `C’était la cinquième question. ${first} a des choses à faire.`,
    offline: 'Vous êtes hors ligne, et il n’y a donc personne pour répondre. Ce qui est écrit plus haut n’a besoin d’aucune connexion, et le reste du jeu non plus.',
    invite: 'Si vous le voulez, un modèle de langage peut répondre à la place de cette personne. Il vous faut un compte chez un fournisseur, ou un modèle sur votre propre ordinateur. Le jeu est complet sans cela.',
    noRoom: 'Il n’y a plus de place dans ce navigateur pour garder cette visite. Elle durera jusqu’à ce que vous fermiez la page.',
    question: (first: string) => `Votre question à ${first}`, send: 'Demander', left: (n: number, model: string, host: string) => `Il vous reste ${num(n, true)} question${n > 1 ? 's' : ''}. Ce qui revient est inventé par ${model}, chez ${host}. Cela ne fait pas partie de l’histoire.`,
    first: 'Écrivez d’abord une question.', notCounted: 'Vous avez arrêté la question avant la réponse. Elle n’a pas été comptée. Le fournisseur peut tout de même la facturer.',
  },
});
