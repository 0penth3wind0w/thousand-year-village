/**
 * Every sentence of a villager's profile in French, and the words that tell a language model how to sound. `{n}` is the first name,
 * `{il}` and `{elle}` are "il/elle" and "lui/elle", and `{prêt|prête}` agrees with the villager. A model is spoken to as "tu", as one villager is by another.
 */
import type { Trait, WantKind } from '../../../engine/types.ts';
import type { Voice } from '../../../news/types.ts';
import type { Topic } from '../../../talk/card.ts';
import type { Avoided, Want } from '../../../talk/words.ts';

/** What somebody is like by nature, for "De nature : ...". */
export const NATURE: Record<Trait, readonly [m: string, f: string]> = {
  bold: ['hardi', 'hardie'], fearful: ['craintif', 'craintive'], greedy: ['avare', 'avare'], generous: ['généreux', 'généreuse'], proud: ['fier', 'fière'], humble: ['modeste', 'modeste'], wrathful: ['colérique', 'colérique'], patient: ['patient', 'patiente'], honest: ['franc', 'franche'],
  sly: ['rusé', 'rusée'], curious: ['curieux', 'curieuse'], pious: ['pieux', 'pieuse'], stern: ['sévère', 'sévère'], boastful: ['vantard', 'vantarde'], forgetful: ['distrait', 'distraite'], loyal: ['loyal', 'loyale'], restless: ['remuant', 'remuante'],
};
export const TRAIT: Partial<Record<Trait, { profile: readonly string[]; speech: string }>> = {
  bold: { profile: ['{n} vous a demandé ce que vous vouliez avant que vous ayez passé la porte, et a attendu la réponse.'], speech: 'Tu dis les choses tout droit, et tu ne les adoucis pas ensuite.' },
  curious: { profile: ['{n} aimerait savoir ce que vous avez dans les poches, et dans quel ordre.'], speech: 'Tu poses une question en retour, parce que toi aussi tu veux savoir.' },
  restless: { profile: ['{n} a encore poussé le banc contre l’autre mur. Il y était mieux le mois dernier, et il y sera mieux le mois prochain.'], speech: 'Tu regardes souvent la mer, et tes phrases ne s’attendent pas toujours les unes les autres.' },
};
export const WANT: Partial<Record<WantKind, Want>> = {
  leave: { profile: ['Ce {que n} voudrait, c’est un bateau, un bon vent, et personne pour demander quand on rentre.'], plain: 'voir un jour ce qu’il y a de l’autre côté de l’eau.' },
};
export const TOPIC: Partial<Record<Topic, readonly Avoided[]>> = {
  nights: [{ profile: '{n} a commencé une phrase par « le problème, avec moi », et l’a terminée sur les oignons.', plain: 'Ce que tu te reproches' }],
};
export const MOOD: Record<Voice, string> = {
  plain: 'C’est une année ordinaire, avec des plaintes ordinaires.', pious: 'Le village est d’humeur pieuse, et on respecte les vieilles règles.', fearful: 'Les gens sont inquiets. Ils font attention à ce qu’ils touchent et où ils marchent.',
  legal: 'Le village aime beaucoup les règles en ce moment, et aime les rappeler aux autres.', festive: 'Le village est de bonne humeur, et il y a toujours une fête à préparer.', mourning: 'Le village pleure ses morts. Personne n’a besoin de dire lesquels.',
  feuding: 'Des familles ne se parlent plus, et tout le monde sait lesquelles.', hungry: 'La nourriture manque, et on y pense presque toute la journée.',
};
