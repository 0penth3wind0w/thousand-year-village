/**
 * Every sentence of a villager's profile in French, and the words that tell a language model how to sound. `{n}` is the first name, `{de n}` and `{que n}` melt,
 * `{il}` and `{elle}` are "il/elle" and "lui/elle", and `{prêt|prête}` agrees with the villager. A model is spoken to as "tu", as one villager is by another.
 */
import type { Trait, WantKind } from '../../../engine/types.ts';
import type { Voice } from '../../../news/types.ts';
import type { Topic } from '../../../talk/card.ts';
import type { Avoided, Want } from '../../../talk/words.ts';

/** What somebody is like by nature, for "De nature : ...", and for the last page. */
export const NATURE: Record<Trait, readonly [m: string, f: string]> = {
  bold: ['hardi', 'hardie'], fearful: ['craintif', 'craintive'], greedy: ['avare', 'avare'], generous: ['généreux', 'généreuse'], proud: ['fier', 'fière'], humble: ['modeste', 'modeste'], wrathful: ['colérique', 'colérique'], patient: ['patient', 'patiente'], honest: ['franc', 'franche'],
  sly: ['rusé', 'rusée'], curious: ['curieux', 'curieuse'], pious: ['pieux', 'pieuse'], stern: ['sévère', 'sévère'], boastful: ['vantard', 'vantarde'], forgetful: ['distrait', 'distraite'], loyal: ['loyal', 'loyale'], restless: ['remuant', 'remuante'],
};
/** Three lines for a profile, and one for a language model. */
export const TRAIT: Record<Trait, { profile: readonly string[]; speech: string }> = {
  bold: { profile: ['Quand on frappe, {n} ouvre la porte, ce que tout le monde ici ne fait pas.', 'Dans trois barques différentes, on a déjà dit {à n} de s’asseoir.',
    '{n} vous a demandé ce que vous vouliez avant que vous ayez passé la porte, et a attendu la réponse.'], speech: 'Tu dis les choses tout droit, et tu ne les adoucis pas ensuite.' },
  fearful: { profile: ['{n} s’assied de façon à voir la porte, et préférerait vous savoir là où l’on vous voit.', '{n} a déjà demandé deux fois si quelqu’un vous avait vu entrer.',
    '{n} a éloigné votre gobelet du bord de la table, puis l’a éloigné encore un peu.'], speech: 'Tu baisses la voix, et tu regardes qui écoute avant de finir ta phrase.' },
  greedy: { profile: ['{n} a remarqué votre manteau avant de vous remarquer, vous.', '{n} sait ce que vaut chaque chose dans la pièce, et ce que vaudrait chaque chose chez vous.',
    '{n} a compté les cuillères devant vous, pour que vous sachiez qu’elles sont comptées.'], speech: 'Tu finis toujours par en venir à ce que les choses coûtent, ou à qui en a eu le plus.' },
  generous: { profile: ['Il y a déjà un bol devant vous. {n} n’a rien demandé.', '{n} a prêté la bonne bêche, et ne l’a pas revue depuis le printemps.',
    '{n} porte la moitié de ce qu’{il} portait ce matin. L’autre moitié est partie avec quelqu’un qui avait froid.'], speech: 'Tu offres des choses en parlant, et tu penses du bien des gens une phrase de plus qu’ils ne le méritent.' },
  proud: { profile: ['{n} vous a donné la deuxième chaise de la maison, et vous a expliqué à qui est la première.', '{n} cite sa famille par son nom, comme si vous aviez pu vous tromper de porte.',
    '{n} a une belle chemise pour les visites, et vous a fait attendre le temps de la mettre.'], speech: 'Tu ramènes ta famille dans la conversation, et tu n’aimes pas qu’on te corrige.' },
  humble: { profile: ['{n} pense que vous cherchiez sans doute quelqu’un d’autre.', '{n} vous a dit n’avoir rien à dire, puis a poussé le chat pour que vous puissiez vous asseoir.',
    '{n} a demandé si vous aviez essayé les voisins, qui sont bien plus intéressants.'], speech: 'Tu fais peu de cas de toi, et tu renvoies à d’autres qui sauraient mieux.' },
  wrathful: { profile: ['{n} a posé la marmite plus fort qu’une marmite n’en a besoin.', 'La table a une bosse. {n} dit que c’est la faute de la table.',
    '{n} n’est pas en colère. {Il} l’a dit trois fois, chaque fois plus fort.'], speech: 'Tu parles sèchement aux gens. De petites choses t’agacent, et tu dis lesquelles.' },
  patient: { profile: ['{n} a fini de réparer tout le filet avant de lever les yeux.', '{n} a laissé passer un long silence, pour voir si vous alliez le remplir.',
    '{n} attend que l’eau bouille, et a l’air d’y prendre plaisir.'], speech: 'Tu prends ton temps, et un silence ne te gêne pas.' },
  honest: { profile: ['{n} vous a dit dès la porte que ce n’était pas le bon jour.', 'Un jour, on a demandé {à n} si un chapeau allait à quelqu’un, et on en parle encore.',
    '{n} dit que la soupe n’est pas bonne aujourd’hui, et qu’elle n’était pas bonne hier non plus.'], speech: 'Tu dis ce que tu penses, même quand personne ne t’en remerciera.' },
  sly: { profile: ['À la plupart des questions, {n} répond par une meilleure.', 'Vous avez demandé {à n} comment ça allait. {Il} a souri, et a dit que cela dépendait de qui le demandait.',
    '{n} savait que vous veniez, et ne dira pas par qui.'], speech: 'Tu donnes la moitié d’une réponse et tu regardes ce qu’on en fait. Tu ne mens jamais franchement : tu laisses des choses de côté.' },
  curious: { profile: ['{n} avait quatre questions pour vous avant que vous n’en ayez une pour {elle}.', '{n} a retourné votre manche pour voir comment elle est cousue.',
    '{n} aimerait savoir ce que vous avez dans les poches, et dans quel ordre.'], speech: 'Tu poses une question en retour, parce que toi aussi tu veux savoir.' },
  pious: { profile: ['{n} a dit quelques mots au-dessus du pain, et quelques autres au-dessus de vous.', '{n} sait comment tout doit être fait, dans quel ordre, et que personne ne le fait.',
    '{n} ne s’assied pas avant que le pain soit sur la table, et ne vous dira pourquoi que si vous avez la soirée.'], speech: 'Tu parles des vieilles règles avec respect, et tu trouves qu’on les observe moins bien qu’avant.' },
  stern: { profile: ['{n} a regardé vos bottes, puis le sol, puis vos bottes.', '{n} parle de la même façon aux enfants, aux chèvres et aux visiteurs, et les chèvres obéissent.',
    '{n} vous a dit de vous essuyer les pieds. Vous les aviez essuyés.'], speech: 'Tu parles peu, et sévèrement. Tu penses qu’il y a une bonne façon de faire la plupart des choses.' },
  boastful: { profile: ['{n} a pris un poisson. Vous allez entendre parler du poisson.', '{n} y était. Où que ce soit, {il} y était, et plutôt devant.',
    '{n} dit que personne sur l’île n’empile le bois comme {elle}. Le tas près de la porte penche un peu.'], speech: 'Tu te donnes un rôle un peu plus grand que le tien, mais tu n’inventes jamais un événement.' },
  forgetful: { profile: ['{n} est {allé|allée} vous chercher quelque chose, et est {revenu|revenue} avec autre chose.', '{n} vous a donné deux noms jusqu’ici, et aucun des deux n’est le vôtre.',
    'À votre arrivée, {n} cherchait son chapeau. {Il} l’a sur la tête.'], speech: 'Tu perds le fil de temps en temps, et tu le dis.' },
  loyal: { profile: ['{n} ne laisse pas dire un mot contre les siens, et en a entendu un avant que vous ne l’ayez dit.', 'À chaque réunion, {n} se tient à côté des quatre mêmes personnes. À celle-ci, leur place est déjà gardée.',
    '{n} a demandé qui étaient vos amis avant de demander votre nom.'], speech: 'Tu prends d’abord le parti des tiens.' },
  restless: { profile: ['{n} vous a parlé debout, et surtout à la fenêtre.', '{n} sait dans quel état est chaque barque de l’île, y compris celles des autres.',
    '{n} a encore changé le banc de mur. Il était mieux là-bas le mois dernier, et il y sera mieux le mois prochain.'], speech: 'Tu regardes souvent la mer, et tes phrases ne s’attendent pas toujours les unes les autres.' },
};

/** `{whom}` lines are used only when there is somebody to name. */
export const WANT: Record<WantKind, Want> = {
  land: { profile: ['Ce {que n} voudrait, c’est de la terre. Au bord du sentier, il y en a une bande {que n} a déjà mesurée en pas plus d’une fois, pour l’exercice.',
    '{n} voudrait de la terre. {Il} peut vous dire combien de pas il y a de sa porte au premier champ qui est à quelqu’un d’autre.',
    'Ce {que n} voudrait, c’est un champ avec un mur autour. {Il} regarde déjà les pierres d’un autre œil.'], plain: 'davantage de terre pour ta maison.' },
  wealth: { profile: ['Ce {que n} voudrait, c’est avoir assez, et assez s’éloigne depuis des années, d’un pas régulier.',
    '{n} voudrait un garde-manger plein, puis un deuxième garde-manger.',
    'Ce {que n} voudrait, c’est ne plus avoir à compter. {Il} vous l’a dit en comptant.'], plain: 'vivre mieux qu’à présent, et ne plus jamais te trouver à court.' },
  love: { profile: ['Ce {que n} voudrait, c’est trouver quelqu’un en rentrant. {Il} dit que la maison est calme, et que c’est très bien, le calme.',
    '{n} aimerait se marier. {Il} en a parlé comme d’autres parlent du temps qu’il fait, puis {il} en a reparlé.',
    'Ce {que n} voudrait, c’est un deuxième gobelet sur l’étagère, et quelqu’un pour s’en plaindre.'], named: 'Ce {que n} voudrait, c’est que {whom} se retourne. Ce n’est pas encore arrivé, mais ce n’est pas faute de s’être {tenu|tenue} aux bons endroits.', plain: 'quelqu’un avec qui partager une maison.',
    wed: { profile: ['Ce {que n} voudrait, c’est une maison heureuse. {Il} dit qu’il faut le rappeler à une maison de temps en temps.', '{n} voudrait qu’on {le|la} regarde, par-dessus la table, comme s’il n’y avait pas de table.', 'Ce {que n} voudrait, c’est que deux personnes vieillissent dans la même pièce sans s’en apercevoir.'], plain: 'une maison heureuse, avec un peu de tendresse dedans.' }, whom: 'épouser {whom}. Tu n’oses pas trop le dire.' },
  revenge: { profile: ['Ce {que n} voudrait, c’est voir une dette payée, et il ne s’agit pas d’orge.',
    '{n} attend que quelqu’un regrette. {Il} a déjà décidé à quoi cela ressemblera.',
    'Ce {que n} voudrait, c’est être quitte avec quelqu’un. {Il} garde l’addition dans sa tête.'], named: 'Ce {que n} voudrait a un nom, et ce nom est {whom}. Ce n’est pas de l’amour.', plain: 'te venger d’un vieux tort.', whom: 'te venger {de whom}.' },
  lead: { profile: ['Ce {que n} voudrait, c’est qu’on lui demande. {Il} a un avis sur la façon de mener un village, et cet avis est prêt depuis un moment.',
    '{n} voudrait que le village fasse ce qu’{il} dit. {Il} a commencé par le chien.',
    'Ce {que n} voudrait, c’est que les conversations s’arrêtent à son entrée. Pour l’instant, elles ralentissent.'], plain: 'que le village se tourne vers toi quand il faut décider.', elder: { plain: 'bien tenir la chaise d’ancien, et qu’on te laisse tranquille de temps en temps.', profile: ['Ce {que n} voulait, c’était la chaise d’ancien, et c’est fait. Ce qu’{il} voudrait maintenant, c’est qu’on ne vienne plus lui parler de chèvres.',
    '{n} voulait la chaise d’ancien, et l’a eue. À présent, {il} aimerait qu’on {le|la} laisse en paix, et on ne {le|la} laisse pas.'] } },
  children: { profile: ['Ce {que n} voudrait, c’est une maison pleine d’enfants. {Il} n’a pas dit combien cela fait, et on n’a pas consulté la maison.',
    '{n} voudrait des enfants partout, plus qu’il n’y en a, et le bruit ne {le|la} dérange pas.',
    'Ce {que n} voudrait, c’est une table trop petite pour tous ceux qui s’y assoient.'], plain: 'une maison pleine, avec des enfants dedans.' },
  knowledge: { profile: ['Ce {que n} voudrait, c’est savoir pourquoi. Peu importe ce qui vient après le pourquoi.',
    '{n} voudrait savoir comment les choses marchent. Dans cette maison, plusieurs choses marchaient.',
    'Ce {que n} voudrait, c’est une réponse qui ne commence pas par « on a toujours fait comme ça ».'], plain: 'comprendre comment les choses marchent, et pourquoi.' },
  leave: { profile: ['Ce {que n} voudrait est de l’autre côté de l’eau. {Il} ne saurait pas vous dire ce que c’est, seulement dans quelle direction.',
    '{n} voudrait voir ce qu’il y a au-delà de l’eau, et a déjà interrogé chaque pêcheur deux fois.',
    'Ce {que n} voudrait, c’est un bateau, un bon vent, et personne pour demander quand on rentre.'], plain: 'voir un jour ce qu’il y a de l’autre côté de l’eau.',
    stranger: { profile: ['{n} voudrait repasser l’eau un jour, ou au moins qu’on lui demande de rester.', 'Ce {que n} voudrait, c’est revoir une fois l’endroit d’où {il} vient. Quand personne ne parle, {il} regarde de ce côté-là.', '{n} aimerait un bateau qui aille dans l’autre sens. On lui a dit que les bateaux allaient dans les deux.'], plain: 'repasser l’eau, un jour.' } },
  remembered: { profile: ['Ce {que n} voudrait, c’est qu’on parle encore de {elle} après sa mort, et cela pourrait commencer plus tôt, {il} n’y verrait pas d’inconvénient.',
    '{n} voudrait qu’on dise encore son nom quand {il} ne sera plus là pour l’entendre. {Il} vous a proposé de le noter.',
    'Ce {que n} voudrait, c’est une pierre avec son nom dessus, et des gens qui s’arrêtent devant la pierre.'], plain: 'qu’on se souvienne de toi quand tu seras {mort|morte}.' },
  peace: { profile: ['Ce {que n} voudrait, c’est que tout le monde soit poli pendant un hiver entier. {Il} n’a pas précisé lequel.',
    '{n} voudrait que les gens se laissent tranquilles. {Il} l’a dit à presque tous, chez eux.',
    'Ce {que n} voudrait, c’est une soirée où personne ne vienne lui parler de personne.'], plain: 'la paix au village, et des soirées tranquilles.' },
};

/** Several ways to put each, since most villagers lie awake over something. The century says which. */
export const TOPIC: Record<Topic, readonly Avoided[]> = {
  nights: [
    { profile: 'Demandez {à n} à quoi {il} pense quand {il} ne dort pas, et {il} se lèvera pour s’occuper du feu.', plain: 'Ce à quoi tu penses quand tu ne dors pas' },
    { profile: 'Presque tous les soirs, {il} rentre par le chemin le plus long. Si vous demandez pourquoi, {il} vous parlera de ses genoux.', plain: 'Pourquoi tu rentres par le chemin le plus long' },
    { profile: 'Quand {il} croit la pièce vide, {il} parle à voix haute, et s’arrête quand elle ne l’est pas. Mieux vaut ne pas y faire allusion.', plain: 'Ce que tu te racontes quand il n’y a personne' },
    { profile: '{Il} vous dira tout de sa journée, et rien de ses rêves.', plain: 'Ce que tu vois en rêve' },
    { profile: 'Dans cette maison, une lampe reste allumée plus tard que dans toutes les autres. {n} dit que c’est le chat.', plain: 'Pourquoi tu veilles si tard' },
    { profile: '{n} a commencé une phrase par « le problème, avec moi », et l’a terminée sur les oignons.', plain: 'Ce que tu te reproches' },
  ],
  heart: [
    { profile: 'Dans cette cuisine, on ne parle pas des affaires de cœur. {n} l’a dit avant qu’on ait rien demandé.', plain: 'Les affaires de cœur, et qui a un faible pour qui' },
    { profile: 'Si l’on en vient aux mariages, {n} se rappelle quelque chose sur le feu.', plain: 'Les mariages, et qui aurait dû épouser qui' },
    { profile: 'Ne demandez pas {à n} qui se promenait avec qui le long du rivage. {Il} n’a jamais remarqué personne, sur aucun rivage.', plain: 'Qui se promenait autrefois avec qui le long du rivage' },
  ],
  house: [
    { profile: 'Demandez {à n} ce qu’{il} garde chez {elle}, et la conversation passe au temps qu’il fait, et y reste.', plain: 'Ce qu’il y a chez toi, et d’où cela vient' },
    { profile: 'Il y a un coffre contre le mur, une couverture sur le coffre, et un gobelet sur la couverture. {n} aimerait que vous admiriez le gobelet.', plain: 'Ce qu’il y a dans le coffre contre le mur' },
    { profile: '{n} vous parlera de n’importe quel hiver, mais pas de la façon dont sa maison l’a passé.', plain: 'Comment ta maison a traversé les années maigres' },
  ],
  troubles: [
    { profile: 'Il y a au village quelques vieilles affaires {que n} préfère laisser où elles sont. {Il} n’a pas dit lesquelles.', plain: 'Certaines vieilles affaires du village' },
    { profile: 'Il y a une histoire que tout le monde raconte sauf {n}. {Il} regarde ses mains jusqu’à la fin.', plain: 'Une des vieilles histoires, que tu ne racontes jamais avec les autres' },
    { profile: '{n} trouve qu’on ressasse trop le passé, ici, et le dit un peu vite.', plain: 'Certaines choses que les gens ressassent' },
    { profile: 'Quand on en vient aux plus vieilles querelles, {n} va voir les chèvres. Les chèvres vont toujours très bien.', plain: 'Les querelles d’il y a longtemps, et qui avait raison' },
  ],
};

export const MOOD: Record<Voice, string> = {
  plain: 'C’est une année ordinaire, avec des plaintes ordinaires.', pious: 'Le village est d’humeur pieuse, et on respecte les vieilles règles.', fearful: 'Les gens sont inquiets. Ils font attention à ce qu’ils touchent et où ils marchent.',
  legal: 'Le village aime beaucoup les règles en ce moment, et aime les rappeler aux autres.', festive: 'Le village est de bonne humeur, et il y a toujours une fête à préparer.', mourning: 'Le village pleure ses morts. Personne n’a besoin de dire lesquels.',
  feuding: 'Des familles ne se parlent plus, et tout le monde sait lesquelles.', hungry: 'La nourriture manque, et on y pense presque toute la journée.',
};
