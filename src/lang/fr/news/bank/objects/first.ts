/**
 * What the village sees when it looks at each of the first fourteen objects, as in English. No line here may say what an object really is.
 * `short` stands in the middle of sentences, begins with un or une, and has no commas. In `look`, `woke` and `quotes` the thing has no gender of its own.
 */
import type { ObjectWords } from './shape.ts';

export const FIRST: Record<string, ObjectWords> = {
  umbrella: {
    short: [`une chose noire et pliée avec un crochet à un bout et une pointe à l'autre`, `une peau noire tendue sur huit os tout fins`],
    look: [
      `C'était long, noir et plié, avec un crochet à l'endroit où l'on met la main. {a} a appuyé là où il ne fallait pas, et tout s'est ouvert d'un coup. Plusieurs personnes se sont retrouvées assises.`,
      `C'était un bâton en jupe noire. On tirait, et ce n'était qu'un bâton. On poussait, et plus personne ne passait la porte.`,
      `Au début, ce n'était qu'un bâton noir au manche tordu. Puis quelqu'un a touché le cran, il y a eu un bruit de voile qui prend le vent, et le bâton était large comme une table.`,
    ],
    woke: [`{when}, la chose s'est ouverte toute seule, en pleine maison, et a soufflé une lampe.`, `{when}, le vent est passé dessous, et la chose est partie avec le bonnet {de p}. Elle est revenue sans.`, `Il est arrivé que la chose s'ouvre sans qu'on lui demande rien. {p} était juste à côté, et a changé de banc.`],
    quotes: [
      `« J'ai tenu ça au-dessus de ma tête, sous la pluie, et je suis {q:resté|restée} au sec, dit {q}, {qage} ans. Je n'ai pas aimé. On ne sait pas ce qu'on doit, après. »`,
      `« Il y a des os là-dedans, dit {q}, {qage} ans. Je les ai comptés. Ensuite, j'ai compté les miens. »`,
      `« Quand on referme, ça soupire, dit {q}, {qage} ans. Je sais ce que c'est. »`,
      `« Ma poule aime bien ça, dit {q}, {qage} ans. Moi, je me fie à ma poule. »`,
    ],
    r: {
      wing: { fresh: [`{a} trouve une aile, mais pas l'oiseau`, `Une aile, une seule, noire, trouvée {à place}`], old: [`Toujours aucune nouvelle de l'autre aile`, `L'oiseau n'est pas revenu la chercher`], tell: [
        `C'est une aile. Là-dessus, on est tombé d'accord le jour même : elle se replie comme une aile, et elle a la couleur de la nuit. Reste à savoir où est l'oiseau, comment il se débrouille, et s'il est fâché.`,
        `Au village, on pense {que name} vient d'un oiseau si grand que personne ne l'a remarqué. Les nuits noires, quand il n'y a pas une étoile, c'est lui qu'on regarde.`] },
      house: { fresh: [`Maison trouvée {à place}, une place, debout`, `{a} trouve la plus petite maison du monde`], old: [`La maison où l'on tient à un`, `Un toit, un poteau, pas de voisins`], tell: [
        `C'est une maison pour une personne. Elle a un toit et un poteau, et qui l'habite doit la tenir debout. Il paraît que c'est vrai de toutes les maisons.`,
        `{name} n'a ni murs, ni plancher, ni porte, et on la trouve quand même mieux bâtie que certaines. Des couples s'y sont essayés. Il y en a toujours un qui est mouillé.`] },
      mouth: { fresh: [`{a} trouve quelque chose qui mord`, `Une gueule noire {à place}, fermée pour le moment`], old: [`Fermée, elle est très bien, disent ceux qui l'ont vue ouverte`, `Pas une dent, et on recompte quand même ses doigts`], tell: [
        `C'est une gueule. Elle s'ouvre toute grande, elle a des côtes à la place des dents, et elle se referme sur les doigts. Ceux qui se sont mis dessous disent qu'on y entend mâcher la pluie.`,
        `Personne n'ouvre {name} sous un toit. Une gueule qu'on ouvre dans la maison, c'est connu, commence par la famille.`] },
      flower: { fresh: [`{a} rapporte une fleur qui n'aime pas le soleil`, `Fleur noire trouvée {à place}, encore fermée`], old: [`Elle s'ouvre pour la pluie, et pour personne d'autre`, `Un seul pétale, et une seule humeur`], tell: [
        `C'est une fleur, et elle boude. Toutes les autres s'ouvrent au soleil. Celle-ci attend que le temps soit affreux, et ce jour-là, de toute l'île, elle est la seule à avoir l'air contente.`,
        `{name} n'a pas de parfum, pas de graines, et rien à dire aux abeilles. Les jardiniers en parlent avec respect. C'est la seule plante, à les entendre, qui ait jamais tenu quelqu'un au sec.`] },
    },
  },
  mirror: {
    short: [`un morceau d'eau dure grand comme la main et muni d'un manche`, `une plaque brillante avec quelqu'un dedans`],
    look: [
      `C'était plat, froid, et plus brillant qu'il n'est permis. {a} a regardé dedans, et quelqu'un a regardé dehors. Les deux ont lâché prise en même temps. C'est du moins la version {de a}.`,
      `Il y avait un manche, comme aux cuillères, un fond rond, comme aux poêles, et quelqu'un au milieu, ce qui n'existe nulle part. Ce quelqu'un n'était pas content qu'on le dérange.`,
      `{a} a pris la chose en main et y a vu le ciel, là où l'on s'attendait à voir ses doigts. Puis une figure s'est penchée sur le côté, et elle avait besoin d'eau et de savon.`,
    ],
    quotes: [
      `« {il q} a vieilli depuis l'an dernier, dit {q}, {qage} ans, et je crois que {il q} se laisse aller. »`,
      `« Je bougeais, l'autre bougeait, dit {q}, {qage} ans. J'ai essayé de ruser. C'est quelqu'un de très rapide. »`,
      `« Il lui manque une dent, mais du mauvais côté, dit {q}, {qage} ans. À part ça, c'est mon frère tout craché. »`,
      `« J'ai raconté une blague, dit {q}, {qage} ans. On a ri là-dedans en même temps que moi, et je venais de l'inventer. »`,
    ],
    r: {
      aunt: { fresh: [`{a} trouve une tante {à place}`, `Une parente morte, et en pleine lumière`], old: [`Elle regarde toujours dehors`, `La tante est encore à sa fenêtre`], tell: [
        `C'est une tante. Qui se penche sur {name} voit une figure avec le nez de la famille, qui semble vous connaître et ne dit rien. Les vieux confirment : les tantes sont comme cela une fois mortes, quand elles ont enfin le temps de vous écouter.`,
        `Les morts sont là-dedans, un à la fois, et ils viennent voir dès qu'on vient les voir. Ils ont plutôt bonne mine. Ils ont tous l'air un peu surpris.`] },
      village: { fresh: [`Village trouvé {à place}, tout près et plutôt petit`, `{a} fait la connaissance d'un voisin d'en face`], old: [`En face, on est toujours gaucher`, `Les relations avec le village d'en face restent bonnes`], tell: [
        `C'est une lucarne, et derrière, il y a un village pareil au nôtre, sauf que tout le monde y est gaucher. Ils se lèvent quand nous nous levons. Ils viennent à la lucarne quand nous y venons, et ils ont la politesse de nous rendre nos saluts.`,
        `Le commerce avec {name} n'a jamais rien donné. On a pourtant tendu de la marchandise à bout de bras, pour montrer. Ceux d'en face, toujours au même moment, montraient la leur.`] },
      thief: { fresh: [`La chose a pris le visage {de a}, et ne dit pas pourquoi`, `{à place}, quelque chose prend les visages`], old: [`Tous ceux qui ont regardé dedans y sont encore`, `Après avoir regardé, recomptez vos oreilles`], tell: [
        `C'est une chose qui prend les visages. Elle les rend aussitôt, mais à l'envers, et ceux qui se sont attardés devant {name} disent qu'ils ne se sont plus jamais sentis tout à fait d'aplomb.`,
        `On dit {que name} n'a jamais jeté un seul visage. Ils sont tous là, rangés derrière le dernier, et ils attendent qu'il se pousse. Personne ne bâille devant. Un bâillement, c'est une porte ouverte.`] },
      water: { fresh: [`{a} trouve un étang qui ne se renverse pas`, `De l'eau {à place}, avec un manche`], old: [`L'étang le plus sec de l'île`, `Un étang qui se pend à un clou`], tell: [
        `C'est un morceau d'étang. On l'a tenu la tête en bas, on l'a secoué, et il n'a pas bougé, ce qu'on ne peut dire d'aucune autre eau par ici. Personne n'en a jamais sorti un poisson. Plusieurs personnes lui ont trouvé l'air d'en avoir un.`,
        `Par la pire tempête, {name} n'a pas une ride, et tout le monde reconnaît que celui qui l'a gelée connaissait son métier. Elle ne se boit pas. Les gens qui ont mal à la langue vous le diront.`] },
    },
  },
  clock: {
    short: [`une figure blanche à deux oreilles de fer avec quelque chose qui marche derrière`, `un petit tambour ventru qui fait tic-tac`],
    look: [
      `C'était rond, avec deux oreilles de métal et une figure blanche, et sur la figure, deux pattes noires, très fines, qui bougeaient dès qu'on regardait ailleurs. Cela faisait tic-tac. {a} a posé la chose par terre, et le tic-tac a continué. {a} est {a:rentré|rentrée}, et l'entendait encore.`,
      `C'était une figure sans yeux, avec douze marques tout autour, comme une bouche qui aurait fait le tour de la tête. À l'intérieur, quelque chose marchait et n'arrivait nulle part.`,
      `{a} a cru que c'était un pot au couvercle coincé. Puis le pot a hurlé. Il a hurlé jusqu'à n'en plus pouvoir, et ensuite il s'est contenté de marmonner.`,
    ],
    woke: [`{when}, la chose s'est mise à crier en plein enterrement. {p} a dit que le mort avait souri.`, `{when}, la chose a crié le temps qu'il faut pour lâcher un seau plein. {p} a confirmé, pour le seau.`, `{when}, la chose a crié bien avant l'aube, et toute la ruelle a sauté du lit, prête à tout. Il n'est rien arrivé. {p} ne le lui a pas pardonné.`],
    quotes: [
      `« C'est toujours pressé, et ça ne s'en va jamais, dit {q}, {qage} ans. On a eu des invités comme ça. »`,
      `« J'ai dormi une fois dans la même pièce, dit {q}, {qage} ans. Enfin, dormi. »`,
      `« Ça compte, dit {q}, {qage} ans. J'ai demandé que ça compte moins fort. »`,
      `« J'ai collé l'oreille dessus, dit {q}, {qage} ans, et puis je l'ai collée sur ma femme, pour comparer. »{?wife}`,
    ],
    r: {
      heart: { fresh: [`{a} trouve un cœur, et il marche encore`, `{à place}, un cœur bat, et il n'est à personne`], old: [`On ne sait toujours pas à qui était ce cœur`, `Le cœur que personne n'est venu réclamer`], tell: [
        `C'est un cœur. Il suffit d'y coller l'oreille. Il était à quelqu'un qui arrivait toujours en retard, à ce qu'on dit, et qui courait. Ce quelqu'un doit bien se débrouiller sans, à présent, assis quelque part.`,
        `{name} bat plus vite que celui d'une personne et moins vite que celui d'une poule. On en a conclu que son propriétaire avait à peu près la taille d'une chèvre, et qu'il se faisait du souci.`] },
      elder: { fresh: [`Un tout petit ancien trouvé {à place}`, `{a} trouve quelqu'un pour nous crier dessus le matin`], old: [`Le plus petit de nos anciens a encore crié`, `Il dit une chose par jour, et il la dit fort`], tell: [
        `C'est un ancien. Il a la figure ronde, il réfléchit longtemps, puis il crie une seule chose et refuse de dire ce qu'il entendait par là. Là-dessus, on se lève et on s'occupe. À quoi, cela n'a guère d'importance.`,
        `Les autres anciens n'ont jamais trop su quoi penser {de name}. Il n'accepte pas de cadeaux, il n'a pas de neveux, et personne ne l'a jamais fait changer d'avis.`] },
      counter: { fresh: [`{a} trouve quelque chose qui compte`, `Elle a commencé à compter, et ne dit pas à partir de quoi`], old: [`Elle compte encore, à moins qu'elle n'ait fini`, `Combien en reste-t-il ? Ne demandez pas`], tell: [
        `C'est une chose qui compte. Elle ne dit pas quoi. Les vieux pensent aux jours, les jeunes pensent aux gens, et tous ont tendu l'oreille pour savoir si cela montait ou si cela descendait.`,
        `Personne ne demande {à name} combien il en reste. Quelqu'un l'a fait, une fois, et elle s'est arrêtée le temps d'un souffle. On aurait dit qu'elle vérifiait.`] },
      cricket: { fresh: [`{a} attrape le grillon le plus bruyant de l'île`, `Grillon rond trouvé {à place}, très en voix`], old: [`Le grillon qui chante en hiver`, `Il a une figure, il ne saute pas, et c'est notre grillon`], tell: [
        `C'est un grillon. Il ne saute pas, puisqu'il a les deux pattes sur la figure, et il chante tout l'hiver, quand les autres ont la décence de se taire. Les enfants lui ont proposé de l'herbe.`,
        `{name} serait le dernier des grands grillons, ou bien le premier. Il ne mange rien. Si on lui gratte le dos au bon endroit, il en a pour la journée.`] },
    },
  },
  shoe: {
    short: [`un petit bateau avec une langue dedans et une ficelle dans les flancs`, `une poche raide et lacée qui sent l'étranger`],
    look: [
      `C'était creux, arrondi d'un côté, et lacé sur le devant, sans doute pour empêcher quelque chose de sortir. Il y avait une langue. Le dessous était couvert de petits dessins très soignés, là où personne n'irait jamais les regarder.`,
      `D'après {a}, c'était fait pour un pied. Mais il n'y en avait qu'un, c'était le gauche, et {à place} il n'y avait personne, de quelque côté qu'on se tourne.`,
      `C'était plus mou que du bois et plus dur qu'un bonnet. Il y avait des yeux des deux côtés, bien en rang, et quelqu'un avait passé une ficelle dedans. Tout le monde a trouvé cela méchant.`,
    ],
    quotes: [
      `« J'ai mis le pied dedans, dit {q}, {qage} ans. Quelqu'un était passé avant moi. »`,
      `« C'est le gauche, dit {q}, {qage} ans. J'y ai plus réfléchi qu'à mes enfants. »{?children}`,
      `« Moi, je reviendrais chercher ça, dit {q}, {qage} ans. Même de loin. Pas vous ? »`,
      `« Ça écoute, dit {q}, {qage} ans. Mon mari, lui, attend son tour. »{?husband}`,
    ],
    r: {
      guest: { fresh: [`Un visiteur est arrivé {à place}, en partie`, `{a} trouve le pied de quelqu'un, sans le quelqu'un`], old: [`On attend toujours le reste du visiteur`, `Un pied dans la porte, depuis tout ce temps`], tell: [
        `Quelqu'un est en route. {name} est arrivé d'abord, comme le tambour arrive avant le chef, et le reste suivra quand il pourra. Jusqu'où peut-on aller sur l'autre pied ? Ici, on en débat les longs soirs d'hiver.`,
        `Un visiteur qui a envoyé un pied devant lui est un visiteur arrivé : c'est ainsi qu'on voit la chose au village. On lui garde une place. Le pied ne s'est jamais plaint, et n'a jamais fini sa soupe.`] },
      boat: { fresh: [`{a} trouve un bateau, l'équipage manque`, `Bateau trouvé {à place}, trop petit pour les gens qu'on connaît`], old: [`Le bateau qui n'est jamais allé en mer`, `Un équipage de rats, mais soigneux`], tell: [
        `C'est un bateau, et du bon travail. Il flotte, il a des cordages des deux côtés, et la proue se relève pour le gros temps. Il a dû porter quelqu'un de la taille d'un rat, qui avait d'excellents outils.`,
        `Ceux qui construisent les barques ont examiné {name} avec une ficelle et une chandelle. La proue leur plaît. La langue, ils ne se l'expliquent pas.`] },
      step: { fresh: [`Un pas trouvé {à place}, le suivant manque`, `{a} trouve l'endroit où quelqu'un s'est mis en marche`], old: [`Le deuxième pas, personne ne sait où il tombera`, `Quelqu'un a fait ce pas avant notre arrivée`], tell: [
        `C'est un pas. Il s'est détaché de la personne qui le faisait, et cette personne marche toujours, avec un seul pas en réserve. On évite de se demander où elle le posera.`,
        `On ne pose jamais {name} la pointe vers une maison. C'est arrivé une fois, à ce qu'on dit. Au matin, il montrait la maison d'à côté, et dans la première, on ne faisait plus beaucoup de bruit.`] },
      tongue: { fresh: [`{a} rapporte une bête presque tout en langue`, `Trouvé {à place} : quelqu'un à qui parler`], old: [`Elle a tout entendu et n'a rien répété`, `La meilleure oreille du village est une langue`], tell: [
        `C'est une bête, ou c'en était une. Elle est presque tout en langue, et on ne l'a jamais vue s'en servir. On a confié {à name} des choses qu'on ne se dit pas entre voisins, et elle garde d'un bout à l'autre le même air ouvert.`,
        `C'est une bête qui ne mange pas et ne se sauve pas. On l'a laissée seule avec des enfants en larmes, avec des grands-mères, et une fois avec un homme qui venait de vendre la mauvaise chèvre. Tous en sont revenus soulagés.`] },
    },
  },
  globe: {
    short: [`une boule de glace qui ne fond jamais autour d'une toute petite maison`, `une fenêtre ronde derrière laquelle on a enfermé un village`],
    look: [
      `C'était une boule claire comme de l'eau de source et lourde comme un pain. Il y avait dedans une maison pas plus grosse qu'une dent. Quand {a} l'a soulevée, il s'est mis à neiger là-dedans, et nulle part ailleurs.`,
      `{a} y a vu un morceau de glace et a attendu que cela fonde. Le soir, rien n'avait fondu, et quelqu'un avait remarqué le toit, et le tout petit arbre, et que la neige ne montait jamais.`,
      `Dedans, c'était l'hiver. Dehors, non. {a} a secoué, pour voir si quelqu'un sortirait de la petite maison. Personne n'est sorti. Il y avait pourtant de la lumière, on aurait dit.`,
    ],
    woke: [`{when}, il a neigé dans la chose sans que personne y touche. {p} tapait du pied juste à côté, mais a dit que cela n'avait rien à voir.`, `{when}, la chose s'est mise à neiger toute seule. {p} est {p:sorti|sortie} vérifier. Dehors, il faisait beau.`],
    quotes: [
      `« J'ai frappé, dit {q}, {qage} ans. C'est la moindre des choses, non ? Quand il y a de la lumière. »`,
      `« Leur toit est en meilleur état que le nôtre », dit {q}, {qage} ans.`,
      `« J'ai secoué ça quand j'étais {q:petit|petite}, dit {q}, {qage} ans. Je pense encore à eux. »`,
      `« Ça n'a jamais le temps de retomber, dit {q}, {qage} ans. Il faut toujours que quelqu'un y touche. »`,
    ],
    r: {
      winter: { fresh: [`{a} trouve un hiver avec son couvercle`, `Neige {à place}, mais à l'intérieur seulement`], old: [`L'hiver qu'on a attrapé, et gardé`, `Là-dedans, c'est toujours le premier jour de neige`], tell: [
        `Quelqu'un a attrapé un hiver et a refermé le couvercle. Un bel hiver, en plus : tout au début, quand la neige est douce et qu'il reste du bois. Si {name} se casse, le village aura cet hiver-là d'un seul coup, et cela fait longtemps qu'il attend.`,
        `Au plus fort de l'été, on vient regarder {name}, et on repart rafraîchi. On le repose tout doucement. Personne n'a envie d'être celui qui l'a laissé sortir.`] },
      held: { fresh: [`{a} trouve un village, et on dirait le nôtre`, `Quelqu'un nous tenait dans sa main`], old: [`Si nous les voyons, qui nous voit ?`, `Nos maisons, vues du dehors`], tell: [
        `C'est notre village. La maison est une des nôtres, vue de très haut, et il neige quand quelqu'un, là-haut, ne fait pas attention. Voilà qui explique bien des choses sur nos hivers. Cela veut dire aussi qu'en ce moment même, quelqu'un nous tient.`,
        `Depuis qu'on a compris {name}, plus personne ici ne secoue ce qui a des gens dedans : une barque, un berceau, une échelle. Les grandes mains regardent peut-être, et elles apprennent par l'exemple.`] },
      eye: { fresh: [`{a} rapporte l'œil d'un poisson qui a eu très froid`, `Un œil trouvé {à place}, avec du mauvais temps dedans`], old: [`L'œil du poisson qui a vu la neige`, `Il n'a toujours pas cligné`], tell: [
        `C'est un œil. Le poisson vivait si profond qu'il avait vu l'endroit où l'on garde la neige, et il n'a jamais pu se l'ôter de l'œil. C'est ce qu'on voit dans {name} : la dernière chose qu'il ait regardée.`,
        `Si la maison est petite, dans cet œil, c'est qu'elle était loin. Les pêcheurs comprennent tout de suite. Aux autres, il faut l'expliquer, et ils regrettent ensuite d'avoir demandé à quelle distance.`] },
      weather: { fresh: [`{a} trouve un faiseur de mauvais temps, petit modèle`, `Neige à la demande, en très petite quantité`], old: [`Il fait de la neige, mais il la garde pour lui`, `Le temps qu'il fait là-dedans n'est pas le nôtre`], tell: [
        `C'est un faiseur de temps. Il n'en connaît qu'une sorte, à l'intérieur seulement, et il faut le secouer. On a beaucoup réfléchi à la façon de le retourner, comme une chaussette, pour que la neige sorte.`,
        `Chaque automne, on demande {à name} s'il va neiger. Il a toujours dit oui. Si loin au nord, il ne s'est pas trompé souvent.`] },
    },
  },
  duck: {
    short: [`un gros oiseau jaune sans plumes avec un trou dessous`, `un oiseau jaune et creux à la bouche orange`],
    look: [
      `C'était jaune, gras et lisse, avec des yeux peints et pas une plume. {a} a appuyé dessus, et la chose a dit un mot. {a} a demandé pardon, et n'a jamais voulu expliquer pourquoi.`,
      `C'était un oiseau, ou l'idée que quelqu'un s'en faisait : jaune vif, creux, le bec fermé et les yeux grands ouverts. Il avait l'air de passer un bon moment, et cela depuis des années.`,
      `Il y avait une bouche orange, pas de pieds, et un calme remarquable. On poussait la chose sous l'eau, et elle remontait. {a} a encore essayé onze fois.`,
    ],
    woke: [`{when}, la chose a parlé, au moment où {p} s'asseyait dessus. Elle a dit ce qu'elle dit toujours.`, `{when}, on a entendu la chose sous une couverture. D'après {p}, il n'y avait personne à côté, sauf {p}.`, `{when}, la chose a couiné au beau milieu d'une promesse de mariage. {p} a pris cela pour un oui.`],
    quotes: [
      `« J'ai tenu ça sous l'eau tant que j'ai pu, dit {q}, {qage} ans. Ça ne s'est même pas fâché. »`,
      `« Ça sait, dit {q}, {qage} ans. Regardez cette tête. Ça a toujours su. »`,
      `« En barque, j'ai eu pire comme compagnie, dit {q}, {qage} ans. J'ai aussi été la pire des compagnies. »`,
      `« On ne peut pas rester fâché dans la même pièce que ça, dit {q}, {qage} ans. J'ai dû changer de pièce. »`,
    ],
    r: {
      unsinkable: { fresh: [`{a} rencontre un tout petit dieu {à place}`, `Il ne coule pas. On a essayé`], old: [`Il n'a toujours pas sombré`, `Le dieu qui remonte`], tell: [
        `C'est un dieu de la mer, dans les petites tailles. Par ici, tout ce qui va à l'eau finit au fond, tôt ou tard. {name} remonte, et avec le sourire. À des gens qui vivent de la pêche, il n'a pas fallu l'expliquer deux fois.`,
        `La mer n'a jamais pu garder {name}. Elle a eu des barques, des filets, des cousins et un ponton entier, mais celui-là, elle le rend chaque fois, et toujours à l'endroit.`] },
      smile: { fresh: [`{a} trouve un oiseau jaune qui a vu quelque chose`, `Il a couiné une fois, puis n'a plus voulu parler`], old: [`Il sait, et il ne dira rien`, `Qu'a donc vu l'oiseau jaune ?`], tell: [
        `Cet oiseau a vu quelque chose. Il a la tête de quelqu'un qui était dans la pièce à ce moment-là. On appuie, il commence à raconter, il couine une fois, et il se ravise.`,
        `Au bord de l'eau, on ne rit pas quand {name} est dans les parages. Il se rappelle qui a ri. Lui, il sourit tout le temps, et personne n'a jamais su de quoi.`] },
      chick: { fresh: [`{a} recueille un poussin sans mère`, `Poussin trouvé {à place}, jaune vif, ne mange rien`], old: [`Il a décidé de ne pas grandir`, `Le plus vieux poussin du monde se porte bien`], tell: [
        `C'est un poussin. Depuis le temps, il aurait dû devenir quelque chose. Le village en a conclu qu'il était parfaitement heureux le premier jour et n'a pas vu l'intérêt de continuer. Certains matins, tout le monde lui donne raison.`,
        `On a mis des poules à côté {de name}. Quelques-unes se sont couchées dessus. Une autre lui a apporté un ver, a attendu, puis a mangé le ver elle-même, en regardant ailleurs.`] },
      float: { fresh: [`{a} trouve la meilleure marque à filets qu'on ait vue`, `Ça flotte, c'est jaune, et ça couine`], old: [`Avec lui, jamais un filet de perdu`, `Toujours ce qu'il y a de plus voyant dans la baie`], tell: [
        `C'est pour marquer les filets. Cela flotte, cela se voit du haut de la falaise, et dans le brouillard, on marche dessus et on sait où l'on est. Quelqu'un a pensé à tout. Pourquoi avoir ajouté des yeux ? Les hivers sont longs, voilà tout.`,
        `Des pêcheurs ont voulu refaire {name} en bois, en liège, et avec une vessie de cochon. Le bois a coulé, le liège a déteint, et de la vessie, personne ne veut parler.`] },
    },
  },
  glasses: {
    short: [`une paire de petites fenêtres rondes avec un pont au milieu et un bras de chaque côté`, `un bout de fil de fer avec deux gouttes de glace claire dedans`],
    look: [
      `C'étaient deux fenêtres rondes, pas plus grandes que des œufs, avec un petit pont entre elles et un bras maigre replié de chaque côté. Sur le nez {de a}, cela s'est installé comme chez soi. {a} a crié, puis a dit que l'arbre avait des feuilles.`,
      `Cela ne pesait rien. Il y avait deux yeux et pas de visage, deux bras et pas de mains. {a} a regardé au travers, et {place} {place#a|ont} penché d'un seul coup.`,
      `Ce n'était que du fil et de la clarté. Au travers, ce qui était près devenait gros, et ce qui était loin avait l'air d'avoir bu. {a} est {a:entré|entrée} dans un mur en l'expliquant.`,
    ],
    quotes: [
      `« J'ai vu les genoux d'une abeille, dit {q}, {qage} ans. Avec les abeilles, depuis, ce n'est plus pareil. »`,
      `« Ma femme a mis ça sur son nez et m'a {q:regardé|regardée} un bon moment, dit {q}, {qage} ans. Puis elle a préféré l'enlever. »{?wife}`,
      `« Tout a un bord, dit {q}, {qage} ans. Je croyais que c'était une façon de parler. »`,
      `« Ça pince, dit {q}, {qage} ans. La sagesse, j'imagine que ça doit pincer. »`,
    ],
    r: {
      spare: { fresh: [`{a} trouve une deuxième paire d'yeux`, `Des yeux trouvés {à place}, soigneusement pliés`], old: [`Les yeux que tout le monde peut emprunter`, `Une seule paire d'yeux pour tout le village`], tell: [
        `Ce sont des yeux de rechange, pour quand les premiers sont fatigués. Ils vont surtout aux vieux. Les jeunes les mettent et tombent, ce qui montre bien qu'ils n'ont pas encore usé les leurs.`,
        `On évite de demander à qui était {name}. Quelqu'un d'assez prévoyant pour emporter une deuxième paire d'yeux ne l'a sûrement pas perdue exprès.`] },
      stare: { fresh: [`{a} trouve une chose qui ne fait que regarder`, `La chose regardait déjà {place} quand on l'a trouvée`], old: [`Il regarde toujours`, `La nuit, tournez-le contre le mur`], tell: [
        `Quelqu'un a démonté un visage et en a jeté presque tout. Ce qui reste, c'est le regard. Il n'a pas de paupières. Il a suivi tout ce qui s'est jamais passé devant lui, et on ne lui a pas vu une seule fois l'air étonné.`,
        `On garde {name} tourné vers un mur. Du temps où il faisait face à un lit, à ce qu'on dit, la personne qui y dormait rêvait que quelqu'un la lisait.`] },
      judge: { fresh: [`{a} trouve de quoi la sagesse est faite : du fil de fer`, `N'importe quel nez fait l'affaire`], old: [`Qui le porte a raison`, `Il rend le nez sage, et le reste suit`], tell: [
        `Cela rend les gens sages. Le changement est visible. Mettez {name} à un imbécile : il se tait, redresse la tête, et vous regarde par-dessus. Puis il dit : « Hum. » Et personne ne discute.`,
        `Le village a vu {name} sur trois anciens et une chèvre. On les a mieux écoutés que d'habitude, tous les quatre. C'est la chèvre qu'on a priée de revenir.`] },
      ponds: { fresh: [`{a} trouve deux étangs qui mettent le feu`, `De l'eau qui brûle, {à place}`], old: [`Deux étangs, et le sang chaud`, `Surtout, ne pas le poser sur l'herbe sèche`], tell: [
        `Ce sont deux étangs, les plus petits qu'on ait jamais mesurés. Ils tiennent sur des pattes et, par grand soleil, ils mettent le feu à l'herbe. Comment de l'eau s'y prend, on en a discuté jusqu'à ce qu'il faille renvoyer les gens chez eux.`,
        `Le soleil aime se regarder, c'est connu, et dans des étangs si petits, il doit plisser les yeux. {name}, c'est cela : du soleil qui plisse les yeux. Cette idée nous a déjà coûté une meule de foin.`] },
    },
  },
  whistle: {
    short: [`un escargot d'argent avec un pois sec dans le ventre`, `un bout de métal brillant gros comme le pouce avec une fente dans le dos`],
    look: [
      `C'était gros comme un pouce, fait comme un escargot, et tout en argent. Quelque chose y ballottait. {a} a soufflé dans un bout pour en chasser la terre, et tous les chiens de ce côté de l'île se sont assis.`,
      `{a} y voyait un coquillage, jusqu'au moment de souffler dedans. Le son a traversé le bois, puis l'eau et, de l'avis général, un bon nombre de têtes.`,
      `C'était un petit ventre de métal avec un pois dedans. À un bout, il y avait une bouche. {a} a fait ce qu'on fait avec une bouche, et trois chèvres sont tombées d'un rocher.`,
    ],
    woke: [`{when}, quelqu'un a soufflé dans la chose, et tout le village s'est arrêté net. {p} était sur une échelle.`, `{when}, à la nuit tombée, on a entendu souffler dans la chose. {p} a dit que c'était le vent. Le vent n'a pas avoué.`, `{when}, la chose a retenti, et quatre barques sont rentrées sans qu'on les ait appelées. {p} ne faisait que la nettoyer.`],
    quotes: [
      `« Je me suis {q:arrêté|arrêtée}, dit {q}, {qage} ans. Je n'avais rien fait. Je me suis {q:arrêté|arrêtée} quand même, et j'ai eu mauvaise conscience jusqu'au jeudi. »`,
      `« Il y a un pois là-dedans, dit {q}, {qage} ans. Il ne peut pas sortir. C'est pour ça que ça crie. »`,
      `« On ne peut pas souffler doucement, dit {q}, {qage} ans. On a tous essayé. Ce n'est pas prévu. »`,
      `« Mon chien ne me regarde plus de la même façon, dit {q}, {qage} ans. Il croit que je lui cachais ça. »`,
    ],
    r: {
      bird: { fresh: [`{a} trouve une voix, et personne au bout`, `Une voix d'oiseau, ramassée {à place}`], old: [`L'oiseau est parti, la voix est restée`, `Il chante encore, à condition qu'on respire pour lui`], tell: [
        `C'est la voix d'un oiseau. L'oiseau n'en avait plus besoin, ou n'avait plus besoin de rien, et quelqu'un a gardé la voix, comme on garde une bonne cuillère. Pour le souffle, il faut une personne. Sinon, tout y est.`,
        `On a demandé leur avis aux vrais oiseaux, c'est-à-dire qu'on a soufflé dans {name} devant eux. Ils sont partis. On en conclut en général qu'ils ont reconnu la voix.`] },
      storm: { fresh: [`{a} trouve la chose qui appelle les tempêtes`, `On y a soufflé une fois, {à place}. Une fois a suffi`], old: [`Ne soufflez pas dedans, on vient de refaire les toits`, `Les tempêtes savent où nous habitons`], tell: [
        `Les tempêtes sont grosses et bêtes, et il faut leur dire où aller. {name} le leur dit. Quelqu'un a soufflé dedans par temps calme, pour voir, et à la fin de la semaine, à ce qu'on raconte, il y avait une barque dans un arbre.`,
        `Ici, on ne souffle pas dans une chose qui n'a rien demandé. On éloigne les enfants des brins d'herbe. Les gens enrhumés, on les surveille.`] },
      judge: { fresh: [`{a} trouve un juge qui tient dans la poche`, `{à place}, la chose a dit halte, et on s'est arrêté`], old: [`Il n'a jamais expliqué une seule décision`, `Tout le monde s'arrête, et personne ne sait pourquoi`], tell: [
        `C'est un juge. Il n'a qu'un avis, il le donne très fort, et aussitôt chacun s'arrête et regarde son voisin. On n'a jamais su quelle était la faute. D'habitude, il y en avait une.`,
        `Depuis {name}, les jeux sont plus honnêtes. S'il se fait entendre, c'est que quelqu'un a fait quelque chose. Alors quelqu'un avoue, et la partie continue sans lui.`] },
      come: { fresh: [`{a} trouve de quoi appeler les chèvres, et tout le monde vient`, `Des chèvres sont arrivées de trois collines`], old: [`Un coup pour les chèvres, deux pour les enfants`, `Les chèvres rentrent encore au premier coup`], tell: [
        `Cela veut dire « viens ici ». Les chèvres ont compris du premier coup. Les enfants, le lendemain. Les maris, on y travaille.`,
        `On entend {name} d'un bout à l'autre de l'île. Plus personne ne peut dire qu'il n'avait pas entendu, et il a fallu revenir à des excuses plus anciennes.`] },
    },
  },
  lens: {
    short: [`une pierre ronde et claire dans un anneau avec un manche`, `une grosse goutte d'eau que quelqu'un a encadrée`],
    look: [
      `C'était une pierre ronde et claire, plus épaisse au milieu, prise dans un anneau avec un manche. {a} s'en est {a:servi|servie} pour regarder une fourmi, puis n'a plus rien regardé du tout pendant un bon moment.`,
      `Là-dessous, le pouce {de a} était énorme. Tout l'était. Une miette devenait un rocher. {a} a laissé la chose au soleil, le temps d'y réfléchir, et la manche qui était dessous a pris feu.`,
      `On aurait dit une goutte d'eau à qui on avait demandé de ne pas bouger. {a} a regardé au travers et a compté les poils d'une abeille. D'après {a}, l'abeille comptait aussi.`,
    ],
    woke: [`{when}, on a oublié la chose au soleil. Elle a percé une lettre, une table et la bonne humeur {de p}.`, `{when}, par un ciel sans nuages, la chose a mis le feu toute seule. {p} a éteint avec de la soupe.`],
    quotes: [
      `« J'ai regardé ma main, dit {q}, {qage} ans. Ne faites pas ça. C'est surtout des trous. »`,
      `« Il y en a plus qu'on ne nous l'avait annoncé, dit {q}, {qage} ans. De tout. »`,
      `« J'ai demandé pardon à la fourmi, dit {q}, {qage} ans. Je ne me rendais pas compte. »`,
      `« Là-dessous, mon souper avait l'air copieux, dit {q}, {qage} ans. Je l'ai mangé vite, avant qu'on enlève la chose. »`,
    ],
    r: {
      thumb: { fresh: [`{a} trouve l'endroit où le soleil appuie`, `Le soleil s'est appuyé {à place}`], old: [`Le soleil appuie toujours au même endroit`, `Laissez le linge dessus, disent ceux dont le toit a brûlé`], tell: [
        `Le soleil a un pouce. La plupart du temps, il le garde pour lui. Mais qu'on lève {name} vers la lumière, et le pouce descend, tout petit, tout chaud, et laisse sa marque sur ce qui se trouvait là.`,
        `On garde {name} sous un linge. C'est prudent, et c'est aussi une question de politesse. Personne n'aime qu'on l'oblige à montrer du doigt.`] },
      large: { fresh: [`{a} trouve de quoi aggraver les fourmis`, `{à place}, les fourmis se font des idées`], old: [`Tenez-le loin des fourmis`, `Jusqu'ici, elles ont toujours repris leur taille`], tell: [
        `Cela fait grossir les choses. Sous {name}, une fourmi est grande comme une souris, avec des coudes. On l'enlève, et la fourmi reprend sa taille, ou à peu près. Tout le monde n'est pas convaincu qu'elle la reprenne tout entière.`,
        `Personne ne doit montrer une fourmi {à name}. L'argument est simple : un jour, quelqu'un sera appelé pour la soupe au mauvais moment.`] },
      torch: { fresh: [`{a} trouve une torche qui se nourrit de soleil`, `Du feu {à place}, et pas une étincelle`], old: [`La torche qui ne marche pas la nuit`, `Elle allume tous les feux, sauf le sien`], tell: [
        `C'est une torche. Elle est froide à la main, elle ne veut pas d'huile, et elle ne marche que s'il fait déjà grand jour. Les gens intelligents ont fait remarquer que c'était le monde à l'envers. Les gens pratiques ont allumé leur pipe avec.`,
        `Autrefois, on se portait des braises d'une maison à l'autre, dans un pot. Avec {name}, il suffit d'un midi sans nuages et d'un peu de mousse sèche. Les années de pluie, on ressort le pot, et on dit que la torche se repose.`] },
      door: { fresh: [`{a} trouve une porte sur le pays des fourmis`, `Il y a une porte {à place}, et elle est très petite`], old: [`On peut regarder. On ne peut pas entrer`, `Les fourmis ont une route, un pont et de la rancune`], tell: [
        `C'est une porte. De l'autre côté, il y a des forêts de mousse, des rochers de sel, et de longues files de gens en armure noire, tous chargés. Ils ont l'air occupés. Ils n'ont pas levé la tête une seule fois.`,
        `Par trois fois, le village a fait un cadeau aux fourmis, et l'a passé par {name} : une miette, une miette, et une miette plus grosse. Chaque fois, elles ont tout rentré sans un mot. On y voit le début de quelque chose.`] },
    },
  },
  musicbox: {
    short: [`une petite boîte qui chante une chanson quand on lève le couvercle`, `une boîte avec un peigne de fer et une chanson dedans`],
    look: [
      `C'était une petite boîte toute simple. {a} a levé le couvercle, et elle a chanté. Une chanson courte, d'une voix haute et claire, de plus en plus lente, et qui s'est arrêtée une note avant la fin.`,
      `Il y avait dedans un peigne en métal, un tambour couvert de boutons, et pas la moindre place pour quelqu'un qui chante. {a} a rabattu le couvercle, et tout s'est tu, comme font les gens quand on entre.`,
      `{a} espérait quelque chose à manger. C'était une chanson. {a} l'a écoutée quatre fois, puis a rapporté la boîte bien à plat, de peur d'en renverser.`,
    ],
    woke: [`{when}, la boîte a chanté, le couvercle fermé. {p} a fredonné la dernière note pour elle, et on a pu parler d'autre chose.`, `{when}, en pleine nuit, on a entendu deux ou trois notes, pas plus. {p} s'est {p:levé|levée} et ne s'est pas {p:recouché|recouchée}.`, `{when}, pour la première fois depuis des années, la boîte a chanté jusqu'au bout. Il a fallu apporter une chaise {à p}.`],
    quotes: [
      `« C'est une très belle chanson, dit {q}, {qage} ans. Je paierais pour qu'on me l'enlève de la tête. »`,
      `« Il manque toujours la dernière note, dit {q}, {qage} ans. Depuis le temps que je l'attends. »`,
      `« J'ai regardé dedans, pour voir qui c'était, dit {q}, {qage} ans. Je crois qu'ils se cachent. »`,
      `« On a dansé dessus, dit {q}, {qage} ans. C'est trop court. Le temps de trouver quelqu'un, on en est à la révérence. »`,
    ],
    r: {
      choir: { fresh: [`{a} trouve un chœur dans une boîte`, `De toutes petites personnes chantent {à place}`], old: [`Ils ne savent toujours qu'une chanson`, `Le chœur qui ne veut pas sortir`], tell: [
        `Il y a un chœur là-dedans. Des gens tout petits, dix-huit environ, à l'oreille. Ils ne savent qu'une chanson. On pense qu'ils étaient en train de la répéter quand le couvercle est tombé, et que personne ne leur a dit qu'ils pouvaient rentrer chez eux.`,
        `{name} s'arrête toujours une note trop tôt. Cette note, c'est le village qui la fredonne. On le fait depuis si longtemps qu'on la fredonne aussi à la fin des autres chansons.`] },
      same: { fresh: [`{à place}, quelque chose essaie de se souvenir`, `{a} ouvre une boîte, et cela recommence depuis le début`], old: [`La fin ne lui revient toujours pas`, `Même chanson, même endroit, même silence`], tell: [
        `Quelqu'un, là-dedans, essaie de se rappeler quelque chose. Il arrive presque au bout, cela lui échappe, et il recommence. Personne ne fredonne en même temps {que name}. On finirait par oublier, soi aussi, comment les choses finissent.`,
        `On raconte qu'un vieil homme a écouté {name} tout un hiver. Au printemps, il n'arrivait plus à finir une phrase, ni une pipe, ni une dispute.`] },
      sleep: { fresh: [`{a} trouve une boîte qui endort les bébés`, `Cela marche aussi sur les pères`], old: [`Ce qu'on emprunte le plus au village`, `Une chanson, et toute la maison ronfle`], tell: [
        `Cette boîte endort les bébés. Personne n'a demandé comment. Elle est passée de berceau en berceau, les nuits où l'on était prêt à tout essayer, même l'autre grand-mère.`,
        `N'ouvrez pas {name} quand vous surveillez un feu, une barque ou une marmite. La liste de ce qui a brûlé, coulé ou attaché est gardée sous le couvercle.`] },
      bird: { fresh: [`{a} trouve un oiseau qui vit dans une boîte`, `Oiseau trouvé {à place}, bien installé`], old: [`Il pourrait partir quand il veut`, `L'oiseau qui préfère l'intérieur`], tell: [
        `Il y a un oiseau dedans. La boîte lui plaît. Plus d'une fois, on a laissé le couvercle ouvert toute la nuit, avec des miettes à côté. Le matin, les miettes étaient là, et la chanson aussi.`,
        `Personne n'a jamais aperçu {name}. On le dit timide, couleur de fer, et gros comme une idée. Une seule danse va avec sa chanson, et elle consiste surtout à s'arrêter d'un coup.`] },
    },
  },
  bear: {
    short: [`un petit gros en tissu avec des oreilles rondes et des boutons à la place des yeux`, `une petite personne toute molle au nez usé et sans doigts`],
    look: [
      `C'était mou, brun, gros comme un bébé, avec des oreilles rondes et deux boutons en guise d'yeux. Et c'était assis. D'après {a}, c'est cela qui a tout décidé.`,
      `Il y avait des bras sans mains, des jambes sans pieds, et un air si patient que {a} a dit bonjour sans réfléchir. Une des oreilles avait été tellement aimée qu'elle ne tenait presque plus.`,
      `Quelqu'un avait cousu cela, l'avait bourré, puis l'avait serré si fort et si longtemps que le milieu en était tout mince. {a} a retourné la chose pour chercher la raison, et puis l'a prise comme il faut, une main sous la tête.`,
    ],
    quotes: [
      `« Je lui ai tout raconté, dit {q}, {qage} ans. Je ne vous dirai pas quoi. Ça l'a très bien pris. »`,
      `« Ça pèse plus lourd quand on est triste, dit {q}, {qage} ans. C'est peut-être seulement moi. »`,
      `« Quelqu'un a recousu cette oreille, dit {q}, {qage} ans. Trois fois, avec trois fils. On ne fait pas ça pour une chose. »`,
      `« J'ai poussé ça du banc, une fois, pour m'asseoir, dit {q}, {qage} ans. Je n'en suis pas {q:fier|fière}. »`,
    ],
    r: {
      child: { fresh: [`{a} rapporte un enfant très sage`, `Enfant tranquille trouvé {à place}`], old: [`L'enfant le plus sage qu'on ait jamais eu`, `Toujours trois ans, et toujours aucun souci`], tell: [
        `C'est un enfant à qui on avait dit de rester assis et d'être sage, et qui a exagéré. Des mères ont montré {name} aux leurs, en exemple. Puis elles ont réfléchi, et leur ont dit qu'un peu de bruit ne faisait de mal à personne.`,
        `On a mis {name} au lit, on l'a emmené aux mariages, on lui a laissé le dernier morceau. Il n'a jamais demandé si c'était encore loin.`] },
      judge: { fresh: [`{a} trouve la seule personne honnête {à place}`, `Jamais un mensonge, et cela se voit sur sa figure`], old: [`Il écoute tout le monde et ne dit rien`, `Essayez donc de lui mentir`], tell: [
        `{name} n'a jamais menti. Personne d'autre sur l'île ne peut en dire autant. Quand deux personnes se disputent, on les assoit devant lui, il les regarde toutes les deux avec ses boutons, et tôt ou tard l'une d'elles dit : « Bon, d'accord. »`,
        `Avant, les témoins juraient sur le pain. Maintenant, on pose {name} sur la table, et on leur demande de répéter, lentement, en le regardant.`] },
      skin: { fresh: [`{a} trouve une peau avec autre chose dedans`, `{à place}, c'était assis, et ce n'était pas vivant`], old: [`Bourrée de quoi ? Personne ne tient à le dire`, `Pour dormir, mettez-vous de face`], tell: [
        `C'est la peau d'une chose, avec une autre chose dedans. Il y a des coutures, et elles sont à l'extérieur. Qui l'a refermée était pressé d'en finir, à ce qu'on dit. Depuis, ce qu'il y a dedans se tient bien tranquille, et attend qu'on l'oublie.`,
        `Personne ne dort le dos tourné {à name}. Elle n'a jamais rien fait. C'est un argument qu'on entend dans les deux camps.`] },
      guard: { fresh: [`{a} trouve quelque chose de mou et de raisonnable`, `Idéal pour tenir une couverture`], old: [`Il a élevé plus de bébés que n'importe qui`, `Le gardien des berceaux, chauve, toujours en service`], tell: [
        `On pose {name} sur la couverture, et la couverture ne bouge plus. Il a le bon poids pour l'emploi, et pas d'opinions. Les bébés le tiennent par une jambe. Il en est à sa quatrième, ou à sa cinquième.`,
        `Avec {name}, on n'a jamais vu un bébé tomber du berceau. Un seul a essayé, mais il avait tout emporté avec lui, et il a atterri sur quelque chose de mou.`] },
    },
  },
  cards: {
    short: [`un tas de petites feuilles raides avec des rois et des mendiants peints dessus`, `un petit peuple tout plat en rouge et noir qui tient dans une seule main`],
    look: [
      `C'étaient des feuilles, toutes pareilles de dos et très lisses. De face, c'était tant de cœurs, ou tant de pelles, ou bien quelqu'un de coupé à la taille. {a} en avait cinquante et une. On cherche encore la dernière sous les meubles.`,
      `Il y avait des rois à barbe, des dames à fleurs, et de jeunes hommes qui regardaient ailleurs. Tous étaient plats. {a} les a laissés tomber, et ils sont partis dans tous les sens, comme dans les familles.`,
      `C'était un tas de petites images raides. {a} les a rangées par couleur, puis par nombre, puis selon qui avait l'air de regarder qui, et toute la maison y a passé la soirée.`,
    ],
    quotes: [
      `« Le plus heureux, on dirait que c'est celui qui a une épée dans la tête », dit {q}, {qage} ans.`,
      `« J'ai la dame à la fleur, dit {q}, {qage} ans. Je ne l'échange pas. »`,
      `« Ils ne se regardent jamais, dit {q}, {qage} ans. On a eu des soupers comme ça. »`,
      `« On en tire un, on le remet, et mon voisin devine lequel c'était, dit {q}, {qage} ans. Il ne veut pas expliquer comment. On ne l'invite plus. »`,
    ],
    r: {
      families: { fresh: [`{a} trouve quatre familles qui ne se parlent pas`, `Quatre maisons brouillées {à place}, et toutes plates`], old: [`Les quatre familles plates ne sont toujours pas réconciliées`, `Le soir, on les range chacune de son côté`], tell: [
        `Ce sont quatre familles. Dans chacune, il y a un ancien, sa femme, un fils qui ne fait rien, et dix enfants qu'on ne connaît que par leur numéro. Deux sont rouges, deux sont noires, et on ne les a jamais vues d'accord. Le village s'est tout de suite senti chez lui.`,
        `La nuit, on sépare les quatre familles {de name}. Si on les laisse en tas, à ce qu'on dit, elles ne sont plus dans le même ordre au matin, et il y a toujours quelqu'un le nez contre la table.`] },
      debts: { fresh: [`{a} trouve ce qu'on doit, mais pas à qui`, `Des dettes trouvées {à place}, en grand nombre`], old: [`Les dettes sont toujours là, et personne n'a su les lire`, `Chaque page est due à quelqu'un`], tell: [
        `C'est un livre de dettes. Deux de ceci, neuf de cela, le tout compté en petites marques rouges et noires, avec le chef de famille en portrait sur les plus grosses. La personne à qui l'on devait tout cela était sûrement riche. Celle qui le devait a sûrement bien dormi la nuit où le livre s'est perdu.`,
        `Ici, pour conclure un marché, on donne une page {de name}. Personne ne sait ce que vaut chacune, si bien que tout le monde rentre chez soi en croyant avoir gagné.`] },
      halves: { fresh: [`{a} trouve des gens mal raccommodés`, `Une tête à chaque bout, affirme {a}`], old: [`Ils n'ont pas de jambes, et ils vous regardent`, `Coupés en deux, et recollés à eux-mêmes`], tell: [
        `Ce sont des gens, et on leur a fait quelque chose. On les a coupés à la taille et recollés à un autre buste, à l'endroit où il faudrait des jambes. Ils ont tous l'air calme. L'un d'eux a une épée, et elle n'est pas tournée du bon côté.`,
        `Ce qui est posé face contre table, ici, on n'y touche pas. Un homme a retourné une des figures {de name}, à ce qu'on raconte. Il a mal dormi, et ensuite il a dormi en travers.`] },
      roofs: { fresh: [`{a} trouve un village qu'on peut monter chez soi`, `Trente et un toits avant la chute`], old: [`Notre plus haut toit, jusqu'à ce que quelqu'un éternue`, `N'ouvrez pas la porte pendant les travaux`], tell: [
        `Ce sont des toits, pour bâtir les jours de pluie. On en appuie deux l'un contre l'autre, puis deux autres, et plus personne dans la maison n'a le droit de souffler. On n'est toujours pas d'accord sur la hauteur atteinte, ni sur qui a ouvert la porte.`,
        `Les gens peints sur les toits {de name} sont sans doute ceux qui doivent y habiter. On les a laissés tomber bien des fois, et ils n'en ont rien laissé paraître.`] },
    },
  },
  ball: {
    short: [`une pierre noire et brillante parfaitement ronde avec trois trous dedans`, `une pierre ronde trop lourde pour sa taille avec trois trous sur le dessus`],
    look: [
      `C'était rond. Jamais rien sur l'île n'avait été rond à ce point. C'était noir, cela brillait, cela pesait autant qu'un enfant de cinq ans, et il y avait trois trous côte à côte, comme si on l'avait tenu par là.`,
      `{a} a voulu soulever la chose d'une main, puis de deux, puis est {a:allé|allée} chercher de l'aide. Il y avait trois trous. Tout le monde y a mis un doigt, et tout le monde l'a retiré.`,
      `La chose restait où on la posait, et y faisait un creux. On aurait dit une pierre, mais une pierre n'est jamais finie, et celle-là l'était. {a} y voyait sa figure, toute courbée, avec le ciel derrière.`,
    ],
    woke: [`{when}, la chose a bougé. Elle a roulé d'un bout à l'autre de la maison, a passé la porte et a pris la ruelle. {p} était dans la ruelle.`, `{when}, on a retrouvé la chose au bas de la colline, une fois de plus. {p}, qui se tenait juste à côté d'elle là-haut, n'avait rien entendu.`],
    quotes: [
      `« J'ai pris ça sur le pied, dit {q}, {qage} ans. Ça ne s'est pas fait mal. »`,
      `« On y met les doigts, et on a envie de lancer, dit {q}, {qage} ans. Sur quoi, je n'en sais rien. »`,
      `« On a monté ça en haut de la colline, à deux, dit {q}, {qage} ans. C'était redescendu avant nous. »`,
      `« C'est pareil tout autour, dit {q}, {qage} ans. J'ai vérifié. On pourrait s'y perdre. »`,
    ],
    r: {
      moon: { fresh: [`{a} trouve une lune, légèrement usagée`, `Une lune est tombée {à place}`], old: [`Quelqu'un a laissé tomber une lune et ne l'a pas réclamée`, `La lune avec des trous pour les doigts`], tell: [
        `C'est une lune. On l'a lâchée. C'est par les trois trous qu'on la tenait et, à en juger par leur taille, la main était à peu près comme les nôtres. Ici, on aurait préféré qu'elle soit plus grande.`,
        `Les nuits sans lune, on met un linge sur {name}. Le ciel pourrait s'apercevoir qu'il lui en manque une et se mettre à chercher. Autant ne pas avoir l'air de se vanter.`] },
      skull: { fresh: [`{a} trouve une tête {à place}`, `Tête trouvée, sans visage ou presque`], old: [`Deux yeux, une bouche, et rien de bien gai`, `Plus personne n'y met le doigt`], tell: [
        `C'est une tête. Elle a deux yeux et une bouche, serrés les uns contre les autres et grands ouverts. À force de penser toujours à la même chose, elle a usé tout le reste.`,
        `Personne ne met le doigt dans {name}. Personne ne met le doigt dans un trou creusé par un autre, ce qui nous a épargné bien des pinces de crabe. On y voit une preuve.`] },
      door: { fresh: [`{a} trouve une pierre qui tient n'importe quelle porte`, `Pierre utile trouvée {à place}`], old: [`Depuis, la porte n'a plus bougé`, `Des années qu'elle tient la porte`], tell: [
        `Cette pierre tient les portes. Avant {name}, c'était le vent qui décidait si une porte était ouverte. Maintenant, ce sont les gens. Ils se disputent, et le vent passe par la fenêtre.`,
        `Les trous servent à porter la pierre. Trois hommes l'ont établi en un après-midi. Deux d'entre eux ont encore l'usage de tous leurs doigts.`] },
      roller: { fresh: [`{a} trouve une pierre qui voudrait être ailleurs`, `Elle est partie {de place} toute seule`], old: [`On ne l'a jamais vue remonter`, `Attention dans la ruelle, c'est la saison`], tell: [
        `Cette pierre veut descendre. Posez-la n'importe où sur l'île : elle réfléchit un peu, puis elle y va. Les pierres ordinaires, il faut les pousser. Le village en a conclu {que name} rentre chez elle, et qu'elle habite quelque part sous le port.`,
        `On dit aux enfants de faire comme {name} : savoir ce qu'on veut, et y aller tout droit. On leur dit aussi de se tenir derrière.`] },
    },
  },
  gnome: {
    short: [`un bonhomme d'argile haut comme le genou avec une barbe blanche et un bonnet rouge`, `un petit homme d'argile en bonnet pointu qui sourit à quelque chose`],
    look: [
      `C'était un homme en argile, qui arrivait au genou {de a}, avec une barbe blanche et un grand bonnet rouge. Il tenait une canne à pêche, et il n'y avait rien au bout. Il souriait. {a} s'est {a:retourné|retournée} pour voir à qui.`,
      `Il avait le bonnet rouge et les joues rouges, et l'air de quelqu'un qu'on a envoyé attendre quelque chose. Cela tardait, et cela ne le dérangeait pas.`,
      `Il était en argile jusqu'au fond et peint de partout, et il avait la tête d'un homme qui vient de penser à quelque chose de drôle à votre sujet. {a} est {a:passé|passée} deux fois devant lui avant de revenir.`,
    ],
    quotes: [
      `« Il ne vous gêne jamais, dit {q}, {qage} ans. Des hommes dans un jardin, on ne peut pas toujours en dire autant. »`,
      `« Je lui ai dit bonsoir par erreur, dit {q}, {qage} ans. Maintenant, je ne peux plus m'arrêter. Il s'en rendrait compte. »`,
      `« C'est ce sourire, dit {q}, {qage} ans. Je suis {q:allé|allée} mettre une meilleure chemise. »`,
      `« Il pêche dans mes haricots, dit {q}, {qage} ans. Je n'ai pas le cœur de l'en avertir. »`,
    ],
    r: {
      founder: { fresh: [`{a} trouve un fondateur, plus court qu'on ne pensait`, `Un des tout premiers, trouvé {à place}`], old: [`Le plus petit de nos grands hommes, encore et toujours`, `Les fondateurs étaient petits, et s'habillaient en rouge`], tell: [
        `C'est un des fondateurs, fait de son vivant et grandeur nature. Cela explique les portes basses des vieilles maisons. Cela n'explique pas le bonnet, mais quand on a traversé la mer à cette hauteur-là, on s'habille comme on veut.`,
        `Plusieurs familles descendent {de name}, et leurs joues en sont la preuve. On le salue en allant aux champs. Passer sans rien dire serait grossier, et il est à la bonne hauteur pour mal le prendre.`] },
      watcher: { fresh: [`{a} trouve un homme changé en argile`, `Il surveillait {place}. Il surveille encore`], old: [`Il a regardé par-dessus un mur de trop`, `Ne tournez pas le dos à l'homme d'argile`], tell: [
        `C'était un voisin. À force de regarder le jardin des autres, il a durci. Il souriait à ce moment-là. Chacun en tire la leçon, puis jette un œil par-dessus le mur, pour voir si les voisins l'ont tirée aussi.`,
        `Personne ne tourne le dos {à name}. On s'éloigne en crabe, en parlant du temps qu'il fait. Il regarde toujours du même côté, et c'est toujours un peu plus vers vous que la fois d'avant.`] },
      hand: { fresh: [`{a} engage un valet qui ne mange rien`, `Travailleur trouvé {à place}, déjà à l'ouvrage`], old: [`Il n'a pas encore pris un jour de repos`, `Les corneilles n'y comprennent toujours rien`], tell: [
        `C'est un valet de ferme. Il se tient dans les haricots jour et nuit, par tous les temps, et les corneilles, qui connaissent les hommes, trouvent cela louche et n'approchent pas. Il n'a jamais demandé de soupe. Les autres valets n'aiment pas qu'on parle de lui.`,
        `On a loué {name} pour une saison à un fermier, contre un œuf par semaine. Le fermier met toujours l'œuf dehors. Quelque chose le prend.`] },
      hat: { fresh: [`Beau bonnet rouge trouvé {à place}, homme compris`, `{a} trouve un bonnet avec quelqu'un dessous`], old: [`Le bonnet est toujours rouge, et l'homme toujours dessous`, `Sortez les bonnets rouges, c'est bientôt son jour`], tell: [
        `C'est un bonnet. Rien n'est plus rouge sur toute l'île. Il finit en pointe, et on y a attaché un petit homme, pour qu'il ne traîne pas par terre. On a essayé de les séparer. L'homme continue de sourire, et le bonnet ne vient pas.`,
        `Il y a maintenant un bonnet rouge dans chaque maison, et la plupart sont ratés. {name} n'est pas facile à copier. Et le porter avec autant d'assurance, c'est encore une autre affaire.`] },
    },
  },
};
