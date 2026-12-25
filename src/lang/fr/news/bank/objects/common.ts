/** Lines any object can use, as in English. No line here may say what an object really is. */
import type { Bank } from '../../../../../news/types.ts';

export const COMMON: Bank = {
  'thing.how.washing': [`{when}, {a} battait une chemise {à place}. {il a} a tendu la main vers la pierre, et ce n’était pas la pierre.{?stone}`],
  'thing.then.kept': [`{a} l’a emporté chez {elle a} et lui a donné une place près du feu, qui était déjà la place de quelqu’un.`],
  'ev.find-returned': [
    `{when}, {finder} était en visite chez {keeper}, a levé les yeux, et {name} était là. {keeper} a dit qu’il y avait toujours eu quelque chose à cet endroit. Les propriétaires sont venus reprendre le quelque chose.`,
  ],
  'ev.thing-quarrel-turn': [
    `{when}, {claimant} a proposé que {name} fasse le tour du village, un mois par maison. {keeper} a demandé par qui on commencerait. {claimant} avait son idée là-dessus.`,
  ],
  'ev.thing-lost': [`{keeper} a écouté {claimant} jusqu’au bout, a avancé une chaise, et a changé {name} d’étagère, pour une plus haute.{?shelf}`],
  'thing.brought.good': [`Tout le monde sait ce qu’on lui doit au sujet {de blow}. On l’en remercie, avec un peu de raideur, comme un oncle qui a payé.`],
  'thing.turn.given': [`{t} a fini par l’offrir à tout le village. Tout le monde l’en félicite, sauf ceux qui ont dû vivre avec {elle t} ensuite.`],
  'rule.thing-feast.head': [`Un jour pour {name}, et une nuit pour s’en remettre`],
  'marvel.dreamed-first.head': [`{a} en a rêvé neuf fois, puis est {a:allé|allée} le chercher`],
};
