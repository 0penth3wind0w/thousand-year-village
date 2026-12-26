/** Kin, ages and head counts beside a story, and what people say of things that happened before them. The slots and their holes are those of `src/lang/en/news/bank/facts.ts`. */
import type { Bank } from '../../../../news/types.ts';

export const FACTS: Bank = {
  // ---------- a killing: who the two were to each other ----------
  'kill.spouses': [
    `Ils étaient mariés. On les voyait à toutes les fêtes, sur le même banc.`,
    `{a} et {b} étaient mari et femme, et n'avaient qu'un loquet pour deux.`,
    `Ils étaient mariés l'un à l'autre. C'est la première chose que tout le monde a dite, et la dernière.`,
  ],
  'kill.siblings': [
    `{a} et {b} avaient la même mère. C'est elle qui leur avait appris à lacer leurs bottes.`,
    `Le même lit avait vu naître {a} et {b}, et leur avait servi ensuite, un côté chacun.`,
    `C'étaient deux enfants de la même maison. Sur le montant de la porte, il y a encore leurs deux tailles, marquées au couteau.`,
  ],
  'kill.cousins': [
    `{a} était {a:le cousin|la cousine} {de b}. À tous les enterrements de la famille, on leur avait fait un seul lit, tête-bêche.`,
    `{b} était {b:le cousin|la cousine} {de a}. Il y a dans l'affaire un lot de vieilles cuillères, et les deux côtés le réclament.`,
    `{a} et {b} : c'était entre cousins. À l'enterrement, il n'a pas été simple de placer les gens.`,
  ],
  'kill.house': [
    `{a} et {b} étaient de la famille {famone}. Cela ne faisait qu'une porte où frapper, pour deux nouvelles.`,
    `C'est {famone} contre {famone}. Cette famille n'a plus qu'elle-même à qui ne plus parler.`,
    `{a} et {b}, c'étaient deux {famone}. La famille a dû décider à quel bout de la table on pleurait.`,
  ],
  'kill.inlaws': [
    `Cela passait aussi par le milieu d'un lit : {s1} d'un côté, {s2} de l'autre, et entre les deux un nom que personne ne disait.`,
    `{s1} et {s2} étaient mariés, un de chaque camp. Quand ils entraient, on se taisait. Quand ils sortaient aussi.`,
    `Les deux maisons étaient déjà unies, par {s1} et {s2}, qui avaient maintenant un enterrement, et pas la même idée de l'endroit où se tenir.`,
    `Un mariage enjambait déjà la clôture : {s1} d'un côté, {s2} de l'autre. Dans cette maison-là, on a soupé ce soir-là la porte fermée et la lampe éteinte.`,
    `Il y avait un mariage entre les deux maisons, celui {de s1} et {de s2}. Ils ont appris la nouvelle ensemble, au-dessus du même bol.`,
    `{s1} venait d'une de ces maisons, {s2} de l'autre, et ils étaient mariés quand c'est arrivé. Ils n'ont pas su à quelle porte aller.`,
    `Entre les deux familles, on avait déjà dansé à une noce, celle {de s1} et {de s2}. On ne sait pas qui a veillé avec qui cette nuit-là.`,
    `En se mariant, {s1} et {s2} avaient réuni les deux maisons. Ce jour-là, on les a vus dans la ruelle, à mi-chemin, sans aller chez les uns ni chez les autres.`,
  ],
  'kill.same-age': [
    `Il n'y avait pas un an entre {a} et {b}. Le même rocher leur avait appris à nager.`,
    `C'était le même âge, à peu de chose près. Dans leur enfance, personne n'arrivait à les séparer.`,
    `Le même âge, et les dents de devant perdues le même été.`,
    `C'étaient deux enfants de la même ruelle, à un an près. Ils s'étaient déjà battus, pour un cerf-volant.`,
  ],
  'kill.stranger': [
    `{a} était {a:sorti|sortie} de la mer, et on commençait à l'oublier. Cela nous est revenu.`,
    `{a} n'était pas {a:né|née} sur l'île. Cela s'est beaucoup dit les jours suivants, chez des gens qui ne l'avaient jamais dit avant.`,
  ],
  'kill.stranger-dead': [
    `{b} n'était pas {b:né|née} ici, et avait survécu à un naufrage pour y arriver.`,
    `La mer avait rendu {b} {b:vivant|vivante}. C'est l'île qui a fait le reste.`,
  ],
  'kill.elder': [
    `{b} tenait la chaise d'ancien. On l'a laissée un moment comme elle était, un peu repoussée de la table.`,
    `La chaise d'ancien, c'était {b}, et c'est justement là qu'on va quand il arrive une chose pareille.`,
    `Quand il arrive un malheur, on va le dire à qui tient la chaise d'ancien. Les gens y sont allés, et se sont arrêtés devant la porte. C'était chez {b}.`,
  ],
  'kill.young': [
    `{b} avait {bage} ans.`,
    `{b} avait {bage} ans, et s'était fait dire le matin même de mieux se couvrir.`,
    `{b} avait {bage} ans. Derrière la maison, il y a un bateau à moitié construit, et pas très bien.`,
  ],
  'kill.old': [
    `{b} avait {bage} ans, et n'aurait plus dérangé grand monde bien longtemps.`,
    `{b} avait {bage} ans. Cela aurait pu attendre.`,
    `À {bage} ans, {b} avait enterré presque tous ceux qui lui en voulaient. Il restait quelqu'un.`,
  ],
  'kill.children': [
    `{b} laissait {kids}. On dit que le plus petit a demandé quand ce serait fini.`,
    `Il y avait {kids} à la maison. On les a fait souper dans trois maisons différentes.`,
    `{b} laissait {kids}. C'est une tante qui le leur a dit, et elle l'a mal dit, comme n'importe qui.`,
    `{kids} étaient assis sur la marche quand la nouvelle est arrivée. Quelqu'un les a fait rentrer, et ensuite personne n'a su ce qui venait après.`,
  ],
  'kill.child': [
    `{b} laissait un enfant, à qui on l'a dit le soir, et qui a demandé qu'on le lui redise au matin.`,
    `Il y avait un enfant, un seul, qui dormait. Personne n'a voulu se charger de le réveiller.`,
    `{b} laissait un enfant. Il a la même démarche.`,
  ],
  // ---------- and what has become of the one who did it ----------
  'kill.free': [
    `{a} a {anow} ans aujourd'hui, et vit toujours ici. Les gens saluent, puis regardent leurs pieds.`,
    `On n'y a donné aucune suite, du moins aucune qu'on puisse montrer. {a} a {anow} ans et, à l'assemblée, le banc près de la porte pour {elle a} tout {a:seul|seule}.`,
    `{a} est en vie, a {anow} ans, et vient chercher son pain comme tout le monde, seulement plus vite.`,
    `Il y a {ago} de cela. {a} a {anow} ans. On dit aux enfants de ne pas {a:le|la} regarder, et c'est ainsi qu'ils apprennent qui regarder.`,
  ],
  'kill.free-died': [
    `{a} est {a:mort|morte} à {athen} ans, dans son lit. La famille avait demandé un enterrement court, et il l'a été.`,
    `{a} a vécu jusqu'à {athen} ans. Personne n'a jamais rendu de jugement, à moins de compter tout le monde.`,
    `Personne n'a eu à payer. {a} a continué {after}, et est {a:mort|morte} à {athen} ans, de rien de particulier.`,
    `{a} a encore eu {after} pour y réfléchir. Si {il a} est {a:arrivé|arrivée} à une conclusion, on ne la connaît pas.`,
  ],

  // ---------- what a disaster cost ----------
  'toll.census': [
    `Le village comptait {une before} personnes. Après, il en comptait {une left}.`,
    `Le village y est entré à {before} et en est ressorti à {left}, et on a encore mis la table pour {before} un bon moment.`,
    `Autrement dit : {before} avant, {left} après. On n'a plus jamais manqué de place sur les bancs.`,
    `On s'est compté, et cela faisait {left}. Avant, c'était {before}. On a recompté, et cela faisait toujours {left}.`,
    `De {une before} personnes, il en est resté {une left} pour dire comment c'était.`,
  ],
  'toll.house': [
    `Les {famone} en ont perdu {k}. Jusque-là, on changeait de côté dans la ruelle pour les éviter. Après, on a traversé pour leur parler.`,
    `La famille {famone} y a laissé {une k} personnes. On a raccourci la table.`,
    `Parmi les morts, il y avait {k} {famone}. On s'est servi de la même pelle, et personne n'a eu le cœur de la ranger entre-temps.`,
    `Il y a eu {k} morts chez les {famone}. C'était une famille bruyante.`,
    `La famille {famone} a perdu {k} des siens. Avant cela, il n'y avait jamais eu de pièce silencieuse dans cette maison.`,
    `{k} des morts étaient des {famone}. Ils sont tous le long du même mur.`,
    `C'est chez les {famone} que cela a pesé le plus lourd. Ils en ont enterré {k}.`,
    `La maison des {famone} en a envoyé {k} en haut de la colline. À la fin, on ne demandait plus pour qui, on apportait la pelle.`,
    `Il y en a eu {k} rien que chez les {famone}, et personne ne savait comment le dire aux autres {famone}.`,
  ],
  'toll.orphans': [
    `{k} enfants sont restés sans père ni mère. On les a répartis chez ceux qui avaient un lit et chez ceux qui avaient du cœur, et ce n'étaient pas toujours les mêmes maisons.`,
    `Après cela, il y avait {k} enfants qui n'étaient à personne. Le village les a pris à tour de rôle, puis a oublié de tourner.`,
    `Il est resté {k} orphelins. À l'assemblée, ils se sont assis par ordre de taille, sans qu'on leur demande rien.`,
  ],
  'toll.orphan': [
    `Un enfant est resté sans père ni mère : {x}, qui s'est {x:présenté|présentée} chez les voisins avec une couverture et une tasse.`,
    `{x} était encore enfant, et a perdu là le dernier parent qui lui restait. On lui a demandé où {il x} voulait aller, et {il x} a montré la porte la plus proche.`,
    `{x} s'est {x:retrouvé|retrouvée} sans mère ni père. Quatre maisons ont voulu {x:le|la} prendre, soit quatre de plus qu'il n'y avait de lits.`,
  ],
  'toll.family-end': [
    `Il n'est plus resté un seul {famone}, et le nom s'est arrêté là.`,
    `Il y avait une famille {famone} depuis l'an {since}. Après cela, il y a eu une maison.`,
    `Cela a emporté ce qui restait des {famone}. Il n'y avait plus personne de ce nom à prévenir.`,
  ],
  'toll.witness': [
    `De tous les vivants, une seule personne était là : {x}, {xage} ans, qui en a assez qu'on lui demande.`,
    `Il n'y a plus que {x}, {xage} ans, pour s'en souvenir, et ce sont surtout les bottes qui lui sont restées.`,
    `De ceux qui en sont revenus, il reste {x}, {xage} ans, qui raconte cela au feu, jamais aux gens.`,
    `Quand {x} s'en ira, plus personne n'aura vu cela. {x} a {xage} ans, et dit que rien ne presse.`,
  ],
  'toll.witnesses': [
    `Il reste {une k} personnes qui étaient là. La plus âgée est {x}, {xage} ans. Elles ne s'assoient pas ensemble.`,
    `De ceux qui en sont revenus, {k} vivent encore. Ils ont entre eux une façon de se saluer à laquelle, nous autres, nous n'avons pas droit.`,
    `Ils sont encore {k} à l'avoir vu de leurs yeux. {x}, {xage} ans, est du nombre, et corrige les autres.`,
  ],

  // ---------- quotes from people who were not there ----------
  'quote.later.disaster': [
    `« Ma mère quittait la pièce, dit {q}, {qage} ans. C'est comme ça que je suis au courant. »`,
    `« C'était avant moi, dit {q}, {qage} ans, mais on m'a {q:élevé|élevée} dedans, si vous voyez ce que je veux dire. »{?before}`,
    `« Il y a chez nous un manteau qui était à eux, dit {q}, {qage} ans. Quand je le mets, je me tiens mieux. »`,
    `« Quand j'étais {q:petit|petite}, on avait encore leurs assiettes, dit {q}, {qage} ans. Il ne fallait pas s'en servir, et il ne fallait pas demander. »`,
    `« Mon grand-père nous a comptés tous les soirs jusqu'à sa mort, dit {q}, {qage} ans. Je croyais que tous les grands-pères faisaient ça. »`,
    `« Je ne sais que ce qu'ils nous ont raconté, dit {q}, {qage} ans. On comprenait surtout quand ils s'arrêtaient. »`,
    `« Ils laissaient une lampe allumée, dit {q}, {qage} ans, en parlant des vieux. Toute la nuit, pendant des années. On n'a jamais demandé. »`,
    `« Sans ça, je ne serais pas là, dit {q}, {qage} ans. Après, les gens ont changé de maison, et c'est comme ça que les miens se sont rencontrés. Allez savoir quoi faire d'une chose pareille. »`,
    `« Tous les ans, le même jour, les vieux ne disaient plus un mot, dit {q}, {qage} ans. On apprenait à crier un autre jour. »`,
    `« Il paraît que j'ai le rire de quelqu'un, dit {q}, {qage} ans. On ne veut pas me dire de qui. On me demande seulement de recommencer. »`,
    `« On jouait dans les maisons vides, dit {q}, {qage} ans. J'étais {q:grand|grande} quand je me suis demandé pourquoi elles étaient vides. »`,
    `« J'ai demandé à ma grand-mère si elle avait eu peur, dit {q}, {qage} ans. Elle a dit : “Non, j'avais à faire”, et elle a continué d'éplucher. »`,
  ],
  'quote.later.victim': [
    `« Je n'ai jamais connu {victim}, dit {q}, {qage} ans, de la même famille. Toute ma vie, on m'a reproché de ne pas être {victim}. »{?never}`,
    `« À notre table, il y avait une place où personne ne s'asseyait, dit {q}, {qage} ans, de la famille {de victim}. Je m'y suis {q:assis|assise} une fois. Une. »`,
    `« C'était avant mon temps, dit {q}, {qage} ans, de la famille {de victim}. L'île aussi, et j'habite quand même dessus. »{?before}`,
    `« On m'a montré l'endroit quand j'avais six ans, dit {q}, {qage} ans, de la même famille. Ensuite, on a mangé sur l'herbe. Je crois qu'ils ne savaient plus quoi me montrer. »`,
    `« J'ai le couteau {de victim}, dit {q}, {qage} ans, de la même famille. C'est un couteau comme un autre. Je ne le prête pas. »`,
    `« Ma grand-mère disait le nom les jours de lessive, raconte {q}, {qage} ans, de la famille {de victim}. {victim}. Comme ça. Et puis elle tordait quelque chose. »`,
    `« Je devrais être en colère, dit {q}, {qage} ans, de la même famille. On me l'a transmise bien propre et bien pliée, cette colère. Je ne sais pas où la ranger. »`,
  ],
  'quote.later.killer': [
    `« Je n'étais pas {q:né|née}, dit {q}, {qage} ans, de la famille {de killer}. Je l'ai déjà expliqué à pas mal de gens. »{?born}`,
    `« Chez nous, on n'appelle plus personne {killer}, dit {q}, {qage} ans, de la même famille. C'est un joli nom, pourtant. »`,
    `« Au marché, les gens me suivaient des yeux, dit {q}, {qage} ans, de la famille {de killer}. J'avais cinq ans. J'avais un navet. »`,
    `« C'est un autre enfant qui me l'a appris, dit {q}, {qage} ans, de la famille {de killer}. Je suis {q:rentré|rentrée} demander à la maison, et tout le monde a posé sa cuillère. »`,
    `« Ma mère me disait : “Sois {q:poli|polie}, et ne te mets pas derrière les gens”, raconte {q}, {qage} ans, de la famille {de killer}. J'ai mis des années à comprendre. »`,
    `« Il paraît que je ressemble {à killer}, dit {q}, {qage} ans, de la même famille. On me le dit d'assez loin. »`,
  ],
  'quote.later.blood': [
    `« C'était avant ma naissance, dit {q}, {qage} ans. Je sais quand même ce que chacun avait mangé le matin. »{?before}`,
    `« Dans ce champ, on ne laisse toujours pas traîner un outil, dit {q}, {qage} ans. Personne ne vous l'apprend. Vous voyez votre père rentrer le sien. »`,
    `« On se mettait au défi d'aller se tenir là, dit {q}, {qage} ans. Personne ne gagnait. On ne peut pas gagner à rester debout. »`,
    `« J'ai entendu les deux versions avant de savoir marcher, dit {q}, {qage} ans. J'ai marché tôt, pour m'en aller. »{?before}`,
    `« Un bout de la table tenait pour les uns, l'autre bout pour les autres, dit {q}, {qage} ans. J'ai grandi au milieu, à passer le sel. »`,
  ],
  'quote.later': [
    `« Je n'y étais pas, dit {q}, {qage} ans, mais neuf personnes me l'ont raconté, et elles n'y étaient pas non plus. »`,
    `« C'était avant moi, dit {q}, {qage} ans. Comme tout ce qui était bien. »{?before}`,
    `« Mon père l'a vu, dit {q}, {qage} ans, ou il a vu l'homme qui l'avait vu. En tout cas, il hochait la tête. »`,
    `« J'ai l'impression de m'en souvenir, dit {q}, {qage} ans. J'ai fait le compte, et ce n'est pas possible. »`,
    `« À entendre ma grand-mère, elle avait presque tout fait toute seule », dit {q}, {qage} ans.`,
    `« Les vieux disent qu'il fallait y être, dit {q}, {qage} ans. Ils le disent de tout. Ils y étaient toujours. »`,
    `« J'ai manqué ça, dit {q}, {qage} ans, et on ne m'a jamais permis de l'oublier. »{?missed}`,
  ],

  // ---------- how the village began, once nobody can say ----------
  'founding.once': [
    `À la place de l'histoire, il y a un trou. Le numéro de l'an {oldyear} va juste dedans : on y lit {que story}. Personne n'est venu dire le contraire.`,
    `En l'an {oldyear}, ce journal écrivait {que story}. Cela fait beaucoup à oublier.`,
    `On a demandé à un vieux comment nous avions commencé. « Par la soupe », a-t-il dit. En l'an {oldyear}, la réponse était {que story}.`,
    `Nous l'avons su. En l'an {oldyear}, ce journal a imprimé {que story}. On l'a relu au puits cette semaine, et les gens ont applaudi, comme pour toute bonne histoire.`,
    `En l'an {oldyear}, ce journal pouvait encore dire {que story}. Cette année, nous avons interrogé les gens. Personne n'en avait entendu parler, et quelqu'un a voulu savoir qui avait gagné.`,
    `D'après le numéro de l'an {oldyear}, {story}. Nous avons demandé un peu partout si c'était bien cela. Les gens étaient contents de l'apprendre.`,
    `Personne ne sait plus. Nous avons cherché, et il semble bien {que story}. Cela date de l'an {oldyear}. À ce moment-là, quelqu'un savait.`,
    `Vieux numéro, an {oldyear} : {story}. Nous réimprimons, faute de quelqu'un pour le raconter encore.`,
  ],
};
