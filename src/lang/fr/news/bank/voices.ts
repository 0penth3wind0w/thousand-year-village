/** The paper itself: names, mottoes, prices, kickers, and how each voice opens and ends a story. The slots and their holes are those of English. */
import type { Bank } from '../../../../news/types.ts';

export const VOICES: Bank = {
  'paper.name@plain': [`L'Écho {de village}`, `Le Courrier {de village}`, `La Planche du Débarcadère`, `Le Franc-Parler {de village}`, `Des Nouvelles {de village}`],
  // `keepsTitle` in holes.ts knows a paper that is named after a faith by these beginnings and this end.
  'paper.name@pious': [`Le Témoin {de faith}`, `La Lampe {de faith}`, `L'Heure du Gardien`, `{faith} : une lecture`],
  'paper.name@fearful': [`L'Alarme {de village}`, `Le Voisin Prudent`, `La Ronde de Nuit`, `Le Qui-Vive {de village}`],
  'paper.name@legal': [`Les Actes et Règles {de village}`, `L'Avis Permanent`, `Le Registre {de village}`, `La Copie Conforme`],
  'paper.name@festive': [`La Grande Tablée {de village}`, `Le Courrier des Jours de Fête`, `Le Tralala {de village}`, `Encore une Assiette`],
  'paper.name@mourning': [`Le Souvenir {de village}`, `La Chaise Vide`, `La Liste des Noms`, `La Cloche du Soir {de village}`],
  'paper.name@feuding': [`L'Impartial {de village}`, `L'Autre Camp`, `La Clôture {de village}`, `Le Juste Milieu`],
  'paper.name@hungry': [`Le Croûton {de village}`, `La Feuille Maigre`, `La Demi-Miche`, `Le Fond de Marmite {de village}`],

  'paper.motto@plain': [`Ce qui est arrivé, et à qui`, `Toutes les nouvelles qui sont allées jusqu'au puits`, `À lire, puis à allumer le poêle avec`, `Paraît quand il y a quelque chose à dire`],
  'paper.motto@pious': [`On nous l'a dit, et nous vous le disons`, `Heureux qui lit jusqu'au bout`, `Ainsi fut, ainsi est, et gare à vous`],
  'paper.motto@fearful': [`On vous aura prévenus`, `À lire la porte fermée`, `Ce n'est sans doute rien`, `Regardez derrière vous, puis lisez`],
  'paper.motto@legal': [`Lecture faite, nul n'est plus censé ignorer`, `À conserver à plat, et à ne pas employer pour le poisson`, `Toute personne peut s'opposer, dans l'ordre indiqué`],
  'paper.motto@festive': [`Apportez un plat`, `Les bonnes nouvelles d'abord, et une double part`, `Sur le banc, il y a toujours une place de plus`],
  'paper.motto@mourning': [`De peur de mettre un couvert de moins`, `Nous disons les noms`, `Plus à table, toujours sur la page`],
  'paper.motto@feuding': [`Les deux versions, en commençant par la nôtre`, `Juste envers tous, même envers eux`, `Nous ne prenons aucun parti, sauf le bon`],
  'paper.motto@hungry': [`Ne pas manger ce journal`, `Court, pour cause de souper`, `Moitié moins de papier, deux fois plus de soucis`],

  'paper.price@plain': [`Prix : un œuf`, `Prix : deux harengs, ou une bonne raison`, `Prix : un œuf, ou une nouvelle du même poids`],
  'paper.price@pious': [`Prix : une offrande`, `Gratuit pour les fidèles. Pour les autres, deux œufs`, `Prix : ce que dit votre cœur, et pas moins d'un œuf`],
  'paper.price@fearful': [`Prix : un œuf, posé sur le seuil. Ne frappez pas`, `Prix : un œuf, passé par la fente`],
  'paper.price@legal': [`Prix : un (1) œuf, entier`, `Prix : un œuf, tel que fixé par l'assemblée`],
  'paper.price@festive': [`Prix : une tranche de ce que vous mangez`, `Prix : un œuf, ou une chanson`],
  'paper.price@mourning': [`Prix : un bout de chandelle`, `Prix : un nom pour la liste`],
  'paper.price@feuding': [`Prix : un œuf. Pour certaines familles, trois`, `Prix : un œuf. Nous savons quelle poule est à qui`],
  'paper.price@hungry': [`Prix : aucun. Personne n'en a`, `Prix : tout ce qui se mâche`],

  'kicker': [`Du village`, `Ces cent dernières années`, `À noter`],
  'kicker@pious': [`Comme on le raconte`, `À l'usage des fidèles`, `Lecture`], 'kicker@fearful': [`Prudence`, `Avertissement`, `Faites attention à vous`], 'kicker@legal': [`Pour mémoire`, `En l'affaire de`, `Inscrit et noté`],
  'kicker@festive': [`Ce qu'on dit à table`, `Faites passer`, `Entendu au souper`], 'kicker@mourning': [`Nous n'oublions pas`, `À leur mémoire`, `Toujours des nôtres`], 'kicker@feuding': [`Les faits, pour une fois`, `Jugez vous-mêmes`, `Les deux camps`], 'kicker@hungry': [`Tant qu'il y a de l'encre`, `En bref`, `Avant le souper`],
  'kicker.lead': [`L'affaire principale`, `Ce dont tout le monde parle`],

  // the last line of a story
  'close.blood': [
    `On a retourné l'endroit et planté des fèves. Elles ont poussé, et personne ne les a cueillies.`,
    `À l'assemblée suivante, il y avait deux chaises vides, et on a pris soin de ne regarder ni l'une ni l'autre.`,
    `Une des familles a demandé un autre jour au lavoir. On le lui a donné, sans un mot.`,
    `Chacun a repassé dans sa tête ce qu'il faisait à ce moment-là. Personne ne faisait grand-chose.`,
    `La pierre près de la barrière a été retournée. C'est le côté propre qu'on voit.`,
    `On a arraché le clou où pendait un certain manteau. Il reste la marque du clou.`,
    `On baisse la voix là-bas, bien qu'il ne reste personne pour entendre.`,

    `Le chien se trompe encore de maison.`,
    `Deux personnes ont proposé d'aller parler aux deux familles. On les a remerciées, de l'intérieur.`,
    `Leur barque est tirée sur les galets. Personne n'a proposé de l'acheter.`,
    `L'affaire a été vite faite. Elle sera longue à finir.`,
    `Quelqu'un a lavé le seuil. Il n'avait pas besoin d'être lavé.`,

    `Le sentier entre les deux maisons est envahi par l'herbe. On a vu quelqu'un le regarder, une faux à la main, puis rentrer.`,
    `Le village a repris son travail, et l'habitude de lever la tête quand une porte claque.`,
    `Chaque année, à cette date, du côté des {bfam}, on garde les volets fermés. Du côté des {afam}, on les ferme la veille.`,
    `Personne n'a demandé qu'on oublie. Personne ne l'a proposé non plus.`,
    `Il y a dans les deux maisons des enfants du même âge, à qui l'on a défendu d'être amis, et qui savent très bien comment l'autre frappe à la porte.`,
  ],
  'close.fire': [
    `La pluie est venue deux jours plus tard, et on l'a remerciée du bout des lèvres.`,
    `On garde maintenant un seau plein devant chaque porte. Il y a des moustiques dedans.`,
    `La fumée montait toute droite, disent les gens. Ils se rappellent tous qu'elle montait toute droite.`,
    `Il reste là un carré noir par terre. Les enfants en suivent le bord, les bras écartés.`,
    `Dans cette ruelle, tout le monde fait maintenant le tour des lampes avant la nuit, et les touche l'une après l'autre, pour être sûr.`,
  ],
  'close.love': [
    `On ne s'arrête plus dans cette maison. On passe devant, lentement.`,
    `Quelqu'un a porté une chaise dans la chambre du fond.`,
    `Il y a toujours une lumière dans cette maison, et jamais à la même fenêtre.`,
    `Tout le monde est navré, et aimerait qu'on reprenne l'histoire au début.`,
    `Ils étaient tous les trois au souper des moissons. Ce fut un souper rapide.`,
  ],
  'close.crime': [
    `Presque tout le monde a acheté un nouveau loquet.`,
    `On a interrogé le chien. Il a remué la queue devant l'un comme devant l'autre.`,
    `L'affaire est close, sauf aux repas.`, `C'est peu de chose, disent les gens chaque fois qu'ils en reparlent.`, `Le loquet {de b} est neuf. C'est ce qu'il y a de mieux fait dans la maison.`, `On n'en sait pas plus. On en dit beaucoup plus.`],
  'close.disaster': [
    `On a dressé une liste. On l'a mise en lieu sûr, et personne n'est allé la rechercher.`,
    `Il y a des jardins où il n'y a plus personne, et qui se portent plutôt bien.`,
    `On se dit bonjour avec plus de soin, comme si cela pouvait s'user.`,
    `On a scié un bout du banc, devant la maison commune.`,
    `Pendant quelque temps, tout le monde a été poli. C'est passé, et ce fut un soulagement.`,
    `Le travail a repris le quatrième jour. C'était le même travail, avec moins de monde pour s'en plaindre.`,
    `La semaine dernière, quelqu'un a ri tout haut, puis a regardé autour de soi, et personne n'a trouvé à redire.`,
    `Il y a une odeur qui ramène tout. Personne ne veut dire laquelle, pour ne pas la gâcher aux autres.`,

    `Après, il y a eu trop de manteaux, et tout le monde avait froid, et personne n'en a pris un.`,
    `Le troisième jour, on a refait du pain. Les gens ont pleuré rien qu'à l'odeur.`,
    `On n'a pas sonné la cloche. Tout le monde savait.`,
    `On ne met plus les bols en trop sur la table, ou presque plus.`,
    `Les enfants y jouent, maintenant. On les laisse faire.`,

    `On a compté les morts, on a compté les vivants, et le village s'est levé et s'est remis au travail, faute d'autre chose à faire.`,
    `On n'en parle guère. On fait le tour, comme d'une chaise dans le noir.`,
    `Chaque famille s'est poussée d'une place sur le banc.`,
    `Au printemps, quelqu'un s'est mis à chanter en travaillant, sans y penser, et s'est arrêté. Alors quelqu'un d'autre a repris l'air.`,
    `Si cela revient, disent les gens, ils sauront quoi faire. On leur demande quoi, et ils répètent qu'ils sauront.`,
  ],
  'close.legend': [
    `Il y a un endroit où tout le monde retient son souffle. Cela, ce journal ne peut pas l'imprimer.`,
    `Il y avait autrefois un couplet de plus. La personne qui le savait ne l'a transmis à personne, par méchanceté.`,
    `On ne la raconte pas en barque.`,
    `Si un chien aboie pendant l'histoire, on reprend du début.`,
    `Les gens demandent si c'est vrai, puis ils la redemandent, et c'est surtout la deuxième chose qu'ils veulent.`,
    `On la raconte autrement à ceux qui vont se marier.`,

    `Demandez-la dans la mauvaise maison, et vous aurez l'autre fin.`,
    `Qui la raconte le mieux se fait vieux. On a envoyé quelqu'un s'asseoir à côté, hocher la tête et tout retenir.`,
    `Elle s'écoute le dos au mur.`,
    `Les enfants vont voir l'endroit en bande, et en reviennent plus vite.`,

    `Voilà comment on la raconte. Vous l'entendrez encore avant la fin de l'année, de quelqu'un qui vous regardera droit dans les yeux.`,
    `Le plus petit de la pièce demande toujours ce qui est arrivé ensuite. Nous, répond la personne qui raconte. Ensuite, il y a eu nous.`,
    `On la raconte la lampe baissée, la porte barrée, et une main sur l'enfant le plus proche.`,
    `On la raconte aux visiteurs le premier soir. À ceux qui sont encore là le lendemain, on raconte le reste.`,
    `Ceux qui l'ont entendue cent fois remuent encore les lèvres à la fin.`,
  ],
  'close.kindness': [
    `Personne n'a fait de discours. {ahere} a bien fait comprendre que personne n'en ferait.`,
    `On trouve du pain devant la porte {de ahere}. Personne ne veut dire d'où il vient, et c'est toujours le même pain.`,
    `La porte {de ahere} coince toujours. Quatre personnes ont proposé de s'en occuper.`, `Il n'en est rien sorti. On le dit ici pour que cela ait été dit.`, `Cela ne pourra jamais se rendre, ce qui est embêtant pour tout le monde, et {bhere} en est {b:devenu|devenue} plus aimable avec ses voisins que ce n'était prévu.`],
  'close.custom-feast': [
    `On recommencera cette année. Les bancs sont déjà comptés.`,
    `On se dispute déjà pour savoir qui apporte la tourte.`,
    `Cela finit quand la dernière lampe s'éteint. Il y a toujours quelqu'un pour apporter une deuxième lampe.`,
  ],
  'close.custom': [
    `Il serait facile d'arrêter. Il y a des années que ce serait facile.`,
    `Deux personnes sont chargées de se rappeler comment cela se fait, au cas où l'une des deux se tromperait.`,
    `Personne n'aime cela. Tout le monde arrive en avance pour être bien placé.`,
    `Une année, on l'a mal fait, et on met encore l'année suivante sur le compte de celle-là.`,
    `Les enfants y jouent dans la ruelle, et sont beaucoup plus sévères.`,
    `Les jeunes ont proposé de faire plus court. Le temps qu'on se mette d'accord, ils seront vieux.`,

    `Les plus vieux le font mieux que personne, et les plus jeunes le font en croisant les doigts.`,
    `Il y a une façon de mal le faire, et les étrangers la trouvent toujours.`,
    `On n'a jamais vu quiconque y obliger quiconque.`,
    `Les gens d'ailleurs riraient bien. Il n'y a pas de gens d'ailleurs.`,
    `Qui trouve cela idiot est libre de le dire, et d'être le premier à voir ce qui arrive.`, `On ne peut pas savoir si cela sert à quelque chose, vu que personne ne veut arrêter pour voir.`, `Alors on continue, et cela soutient pas mal de choses qui s'appuient dessus.`],
  'close.faith-end': [
    `Les bancs sont partis dans trois maisons différentes, où ils ne vont avec rien.`,
    `Il n'est rien arrivé à personne à cause de cela. On attend encore un peu.`,
    `On a laissé la porte ouverte, au cas où. Le bois a gonflé, et maintenant elle ne ferme plus.`,
  ],
  'close.faith': [
    `Il y avait plus de monde à la deuxième lecture qu'à la première. Il pleuvait.`,
    `Ceux qui sont là depuis le début commencent à faire savoir depuis quand.`,
    `On a vu des gens être bons les uns envers les autres, puis regarder autour d'eux si quelqu'un l'avait remarqué.`,
    `Tout le monde est le bienvenu. On note qui n'est pas là.`, `Cela n'a pas arrêté une seule tempête. Mais quand il en vient une, les gens se regardent, maintenant.`, `Il est question d'y mettre un toit.`],
  'close.craft': [
    `Il y en a maintenant près de la porte dans chaque maison, et les enfants se prennent les pieds dedans.{?handy}`,
    `Quelqu'un a emporté {tool} dans une remise pour en faire quelque chose de mieux, et a fermé la porte.`,
    `Personne n'a applaudi. On s'y est mis, voilà tout. C'est mieux ainsi, dit {ahere}, et {il a} le dit un peu souvent.`,
    `Les gens parlent du temps d'avant comme s'ils avaient été courageux.`,
    `Les mains {de a} n'arrêtaient jamais, dit-on. On le dit aujourd'hui comme si cela n'avait pas été un reproche.`, `C'était une merveille. C'est une corvée, et on la laisse aux jeunes.`, `On s'en sert tous les jours, et personne ne pense {à a}, sauf pour dire que ce serait à améliorer.`],
  'close.feud': [
    `Les enfants des deux maisons en ont fait un jeu. Dans le jeu, quelqu'un gagne.`,
    `Les deux maisons ont commencé à garder leurs beaux gobelets pour après. Aucune n'a dit après quoi.`,
    `De chaque table, on entend l'autre famille appeler au souper.`,
    `Il y a deux seaux au puits, maintenant.`, `Ce journal annoncera la paix, si on le prévient à temps.`, `Le prochain mariage du village est entre les mains de quelqu'un qui a fait un très grand plan des bancs.`],
  'close.politics': [
    `Sur le chemin du retour, tout le monde était d'accord. Dans la salle, non.`,
    `Il y aura une assemblée là-dessus. Il y a toujours une assemblée là-dessus.`,
    `Le bâton a une nouvelle bosse, et personne ne veut dire sur quoi.`,
    `C'est une chaise dure, et on ferait beaucoup pour s'y asseoir.`,
    `On a recloué la chaise. On espère que c'est la dernière fois.`, `L'assemblée est ensuite passée à la question des chèvres.`, `Cela va aller mieux, maintenant, disent les gens. Ils ont une tête spéciale pour le dire.`],
  'close.wonder': [
    `Ceux qui l'ont vu ne sont déjà plus d'accord sur la couleur.`,
    `Ce journal l'a rangé parmi les merveilles, faute d'une page intitulée « Assez, merci ».`,
    `Depuis, les gens comptent les choses, au cas où il en manquerait une.`,
    `Pour l'instant, il n'en est rien sorti. On attend toujours.`, `C'est fini, à présent. Le ciel, la mer et les voisins font comme s'il ne s'était rien passé.`, `On saura en temps voulu ce que cela veut dire, répète tout le monde, et chacun a une date en tête.`],
  'close.sea': [
    `À cette heure-là, il y a toujours quelqu'un sur la plage, maintenant, qui ne cherche rien.`,
    `La marée est descendue et remontée comme d'habitude, et certains l'ont mal pris.`,
    `La mer n'a fait aucun commentaire.`, `Quand le vent tombe, le soir, et que tout se tait, quelqu'un va toujours à la porte.`, `On a accroché une lampe dehors. Elle y est encore. La raison s'est usée, mais il y a le crochet.`],
  'close.feat-died': [
    `On parle de recommencer, surtout ceux qui ne connaissaient pas {a}.`,
    `Tout le monde convient qu'on n'aurait pas pu arrêter {a}. Tout le monde convient aussi que personne n'a essayé.`,
    `Depuis, il a fallu ramener plusieurs enfants du même endroit.`,
    `Il s'en est fallu de peu que ce soit une belle histoire. On la raconte comme telle, jusqu'à un certain point.`,
  ],
  'close.feat': [
    `On parle de recommencer, surtout ceux qui n'y étaient pas.`,
    `{ahere} n'aime pas qu'on lui en parle, et trouve dommage qu'on ne lui en parle pas.`,
    `On a marqué d'un bâton l'endroit du départ. Le bâton a été déplacé.`,
    `Cela n'a rien prouvé. On le raconte sans arrêt.`, `Il y a maintenant deux sortes de gens, ici : ceux qui l'ont vu, et ceux qui en ont assez d'en entendre parler.`],
  'close.family': [
    `Le nom est toujours sur la barrière. Personne n'a eu le cœur de l'enlever, et personne n'a eu le cœur de le repeindre.`,
    `Leur corde de puits est chez les voisins, en attendant que quelqu'un la réclame.`,
    `Au compte suivant, il y avait une ligne de moins, et le greffier a laissé un blanc.`,
    `Il y a une soupe qu'eux seuls savaient faire. Tout le monde a essayé, et tout le monde a arrêté.`,
    `Un village, c'est une liste de noms, et elle ne garde pas la même longueur.`, `Cela fait une porte de plus devant laquelle on passe vite, et une de moins où l'on frappe.`],
  'close.land': [`On a dit aux gens d'en prendre moins, et ils se le sont dit les uns aux autres.`, `L'année prochaine sera meilleure. C'est toujours l'année prochaine qui sera meilleure, et une fois, elle l'a été.`],

  'close.any@pious': [
    `On l'a lu deux fois, la seconde pour ceux du fond, qui avaient très bien entendu.`,
    `Il y a une leçon à en tirer. La leçon a lieu le troisième soir, et on est prié d'apporter une couverture.`,
    `Certains ont demandé une preuve. On leur a donné une chandelle.`,
    `C'était annoncé, dit la personne qui annonce les choses, à qui l'on a demandé pourquoi personne n'en avait rien su.`,
    `On s'est tenu la main. Une ou deux mains ont été tenues plus longtemps que nécessaire.`,
    `Ce n'est pas à ce journal de dire pourquoi. C'est au gardien, qui est sorti.`,
    `Il y a eu un silence, puis l'estomac de quelqu'un, puis un silence plus long.`,
    `Le sens en apparaîtra avec le temps. On a prié le temps de se dépêcher.`,
    `Ceux qui étaient venus pour rire sont restés pour la soupe, et ce fut une longue soupe.`,
    `On a dit les vieilles paroles. Quelqu'un a fait remarquer que ce n'étaient pas les bonnes vieilles paroles.`,

    `Il y a un verset pour cela. Ce n'est pas un verset rassurant.`,
    `Les têtes se sont inclinées, et quelques-unes dormaient.`,
    `On ne nous explique pas toujours ce qu'on nous demande.`,
    `Une chandelle a été allumée. On compte beaucoup sur elle.`,
    `Nous ne disons pas que c'était un signe. Nous disons qu'on l'a remarqué.`,
    `Ceux qui ont manqué la lecture du soir préféreraient y avoir été.`,
    `Il en sera parlé au prochain jour saint, longuement.`,
    `Que ceux qui en doutent passent une nuit dehors, et qu'ils le répètent.`, `Tout se tient, quand on sait regarder. On nous apprend à regarder le deuxième soir.`, `Remerciez, et fermez la barrière.`, `C'était voulu. Reste à savoir par qui, et combien il en vient encore.`],
  'close.any@fearful': [
    `Quelqu'un laisse la barrière ouverte. Personne ne veut dire que c'est lui, et c'est encore pire.`,
    `La nuit, il y a moins de chiens qui aboient qu'avant. Pensez-y. Ou n'y pensez pas.`,
    `Comptez vos enfants. Puis recomptez-les, et vérifiez que ce sont les mêmes.`,

    `Rentrez les enfants avant la nuit. Ce n'est pas un conseil nouveau.`,
    `Cette nuit, on est allé voir la porte deux fois. Les deux fois, elle était fermée.`,
    `Ce soir, barrez la porte. Barrez-la comme hier soir, puis encore une fois.`, `C'est sans doute fini.`, `Vous vous croyez peut-être à l'abri. Dans cette histoire aussi, tout le monde se croyait à l'abri.`, `Si vous entendez quelque chose, n'allez pas voir. Envoyez votre frère.`],
  'close.any@legal': [
    `La présente inscription remplace la précédente, laquelle reste en vigueur.`,
    `L'affaire est close. Elle peut être rouverte contre une poule.`,
    `Le silence pendant la lecture vaut accord. Il y a eu quelques toux, qui valent davantage.`,

    `C'est inscrit. Les inscriptions peuvent être consultées par temps sec.`,
    `Trois témoins ont apposé leur marque. L'un d'eux sait écrire.`,
    `Ce qui précède a été lu trois fois à voix haute, et se trouve donc établi.`, `Les objections se présentent à l'assemblée, par rang d'âge, en tenant le bâton.`, `Inscrit. Affaire suivante : les poules.`, `Le présent récit est complet. Tout autre récit est un ajout.`],
  'close.any@festive': [
    `On a levé un verre là-dessus, puis un autre à qui avait levé le premier.`,
    `Depuis, le violon est réparé, et on le regrette.`,
    `Ceux qui se rappellent la fin de la soirée sont priés de la raconter aux autres.`,

    `D'ici l'automne, on en fera une chanson, et presque tout rimera.`,
    `C'est une histoire pour le deuxième pichet.`,
    `Après, on a dansé. On finit toujours par danser.`, `Cela fera une belle chanson, le jour où l'on aura trouvé la rime.`, `Là-dessus, quelqu'un est allé chercher le deuxième tonneau.`, `Tout le monde a trop mangé. C'est ce qu'ils auraient voulu, quels qu'ils aient été.`],
  'close.any@mourning': [
    `Un manteau pend toujours près d'une porte qui n'est pas la sienne, parce qu'on n'arrive pas à décider à qui il est.`,
    `Au souper, quelqu'un appelle encore deux noms, et une seule personne vient.`,
    `On a coupé le pain en autant de morceaux que d'habitude. Personne n'a rien dit.`,

    `Dans la ruelle, les volets sont à moitié fermés.`,
    `Il y a une chaise pour eux. Cela fait beaucoup de chaises.`,
    `Nous disons les noms. Cela prend un peu plus de temps chaque année.`, `Ce soir, la lampe est allumée pour eux. La vôtre aussi, peut-être.`, `Ils étaient là, ils avaient les mains froides et un avis sur tout, et maintenant c'est calme à ce bout de la table.`, `Si vous comptiez vous fâcher contre quelqu'un ce soir, ce journal vous demande d'attendre demain.`],
  'close.any@feuding': [
    `On a prié les deux familles de relire ce récit. Il est revenu en deux moitiés.`,
    `Un exemplaire a été déposé devant une certaine porte, avec une pierre dessus.`,
    `L'affaire a deux côtés, et il y a beaucoup de monde de celui-ci.`,

    `Ce journal ne prend pas parti, et on lui a cassé ses deux fenêtres.`,
    `Rapportez cette page chez vous pliée, l'écrit à l'intérieur.`,
    `Une famille n'aimera pas ce récit. Elle sait comment elle s'appelle.`, `Ce journal ne prend pas parti, et prie ce parti de s'en souvenir.`, `À ceux qui le racontent autrement, demandez donc où se trouvait leur grand-père.`, `Chacun en tirera sa propre conclusion. Il n'y en a qu'une.`],
  'close.any@hungry': [
    `Il y avait une fin plus longue. Elle était au dos de la feuille qu'on a fait bouillir.`,
    `Prière de rendre la marmite autour de laquelle on en a parlé.`,
    `On a trouvé une miette dans le pli du dernier numéro. Personne ne l'a réclamée. Elle n'y est plus.`,

    `Soupe à midi, pour qui apporte de quoi la faire.`,
    `L'encre est faite de suie. On n'en est pas encore à manger la suie.`,
    `Il y aurait plus à dire. Cela userait des forces.`, `La rédaction est sortie. Une histoire de navet.`, `L'affaire aurait été plus grosse une année avec du pain.`, `Personne ne s'est levé pour la lecture. On ne se lève pas pour grand-chose, avant midi.`],
  'close.any@plain': [
    `Quelqu'un a déjà proposé à ce journal une autre version, pour un œuf.`,
    `Depuis, le sentier a été balayé, par personne en particulier.`,
    `Ceux qui y étaient se sont remis à parler de poisson.`,
    `On en a parlé au souper dans toutes les maisons, et dans la plupart, on a fini par dire à quelqu'un de manger.`,
    `L'assemblée a pris note. L'assemblée prend beaucoup de notes.`,
    `Voilà pour la semaine. Le reste, c'étaient des oignons.`,
    `S'il y a là une erreur, la personne qui sait mieux a eu toute l'année pour le dire.`,
    `La marée est montée, on a déplacé les barques, et c'en était fini des bavardages pour la journée.`,
    `Le même matin, il y avait des œufs à vendre, et ils se sont vendus.`,
    `On en a dit plus long que ce qui est imprimé ici. C'était à peu près la même chose.`,
    `Un enfant a posé la seule bonne question, et on l'a envoyé jouer dehors.`,
    `On l'a raconté à ce journal de quatre façons. Voici ce qu'elles ont en commun.`,
    `Ce jour-là, on a lâché les poules en retard. C'est tout ce que les gens veulent bien admettre.`,
    `À la fin de la semaine, ce n'était plus une nouvelle, c'était déjà un exemple.`,

    `Si on en apprend davantage, on le dira.`,
    `On a éteint la lampe à l'heure habituelle.`,
    `C'est écrit ici pour qu'on n'ait plus à le demander à personne.`,
    `À la connaissance de ce journal, c'est tout.`,
    `À midi, il y avait du linge à sécher dans la ruelle.`,
    `Il ne s'est rien passé d'autre ce jour-là, et cela suffisait bien.`,
    `Les gens sont rentrés. Certains ont parlé, d'autres non.`,
    `Voilà ce qu'on sait. Si on en sait plus un jour, ce sera ici.`, `Le lendemain matin, il fallait quand même traire les chèvres, et on l'a fait.`, `Le lendemain, il a plu, et on a parlé de la pluie.`, `Qui a quelque chose à ajouter trouvera ce journal au puits.`],

  // links to earlier issues
  'link.same': [
    `Le numéro de l'an {oldyear} dit : « {oldhead} ». Dans le nôtre, quelqu'un a écrit quelque chose en marge, puis l'a barré.`,
    `Ces pages en ont déjà parlé, en l'an {oldyear} : « {oldhead} ». On disait alors que cela passerait.`,
    `Ressortez l'an {oldyear}, et vous trouverez « {oldhead} », si les souris l'ont laissé.`,
    `« {oldhead} », disait ce journal en l'an {oldyear}. La personne qui tenait la plume est morte, et ne répond plus aux questions.`,
    `Il y a un exemplaire de l'an {oldyear} sous le pied trop court de la table d'assemblée. On y lit « {oldhead} ». Il va falloir soulever la table.`,
    `Quelqu'un nous a renvoyé le numéro de l'an {oldyear}, avec « {oldhead} » souligné, et pas un mot de plus.`,
    `Comparez avec « {oldhead} », an {oldyear}. Ou ne comparez pas. Dans certaines maisons, cela s'est mal passé.`,
    `En haut de la feuille, en l'an {oldyear} : « {oldhead} ». Cela coûtait déjà un œuf.`,

    `Votre arrière-grand-mère l'a peut-être lu en l'an {oldyear}, sous le titre « {oldhead} ».`,
    `En l'an {oldyear}, ce journal en avait fait « {oldhead} ». La page est collée sur une étagère de la maison commune, et peut s'y lire en penchant la tête.`,
    `En l'an {oldyear}, le titre était « {oldhead} ». La rédaction a vérifié, n'a rien à ajouter, et l'ajoute.`,
    `Voir aussi l'an {oldyear}, « {oldhead} ». Voir aussi votre propre grand-mère.`,

    `Cela vous dit quelque chose. C'était dans le numéro de l'an {oldyear}, sous les mots « {oldhead} ».`,
    `Ce journal en a parlé pour la dernière fois en l'an {oldyear}. Qui a gardé ce numéro trouvera l'affaire sous « {oldhead} ».`,
    `C'était une nouvelle en l'an {oldyear}, quand ce journal titrait « {oldhead} ». C'est un peu plus qu'une nouvelle, à présent.`,
    `Ceux qui tapissent leurs étagères de vieux journaux l'ont peut-être déjà chez eux : « {oldhead} », an {oldyear}.`,
  ],
  'link.promised': [
    `La dernière fois que ce journal en a parlé, en l'an {oldyear}, l'affaire était en suspens. Elle commence à retomber.`,

    `Ce journal a dit en l'an {oldyear} que l'affaire n'était pas réglée. Il avait raison, pour une fois.`,
    `C'était dans notre liste des affaires en suspens, en l'an {oldyear}. Cela peut y rester.`,
    `En l'an {oldyear}, nous vous conseillions de garder un œil là-dessus. L'œil est récompensé.`,
  ],
  'link.families': [
    `Les {linkfam} étaient en haut de la feuille en l'an {oldyear}, avec « {oldhead} ». L'un d'eux la garde pliée dans une botte.`,
    `Voir les {linkfam}, an {oldyear} : « {oldhead} ». Ils ont prié ce journal de ne plus y revenir.`,
    `Dans ce village, on n'oublie pas les {linkfam}. En l'an {oldyear}, il y a eu « {oldhead} ».`,
    `Les {linkfam} étaient déjà dans nos pages en l'an {oldyear} : « {oldhead} ». Il y a d'autres familles. Elles font moins de bruit.`,
    `Dites {linkfam} à une personne âgée, et elle répondra l'an {oldyear}, puis « {oldhead} », puis elle vous dira de vous asseoir.`,

    `Ceux qui collectionnent ce qu'on écrit sur les {linkfam} peuvent ranger ceci à côté de « {oldhead} », an {oldyear}.`,
    `Tous les cent ans environ, cette page a de la place pour les {linkfam}. La dernière fois, c'était « {oldhead} », en l'an {oldyear}.`,

    `La dernière fois que les {linkfam} étaient sur cette page, c'était en l'an {oldyear}, pour « {oldhead} ». Ils ont gardé la page.`,
    `Les {linkfam} sont déjà passés par ici : « {oldhead} », an {oldyear}.`,

    `Le nom {de linkfam} n'est pas nouveau sur cette page. En l'an {oldyear}, on le trouvait sous « {oldhead} ».`,
    `Les plus vieux se rappelleront la famille {linkfam} du numéro de l'an {oldyear}, et « {oldhead} ».`,
    `Ce n'est pas la première fois que ce journal doit écrire le nom {de linkfam}. Voir « {oldhead} », an {oldyear}.`,
  ],

  // more than one version going round
  'rival.who': [
    `{ra}, dit {r}, {rage} ans, qui pose sa cuillère pour le dire.`,
    `Dans certaines comptines, c'est {ra}, et les enfants sont difficiles à corriger.`,
    `{r}, {rage} ans, a appris tout {r:petit|petite} à dire {ra}. On a prié {r} d'arrêter, et {il r} n'arrête pas.`,
    `Il se peut qu'on vous dise que c'était {ra}. On vous le dira derrière la main.`,
    `Il y a un banc, à l'assemblée, où cela a toujours été {ra}. Mieux vaut s'asseoir sur un autre.`,
    `Dites {a} {à r}, {rage} ans, et on vous répondra {ra}, puis on vous montrera la porte, puis on vous rappellera pour votre chapeau.`,

    `Du côté nord de la ruelle, dans la même histoire, on dit {ra}. Quelqu'un l'a gravé sur quelque chose, et donc ça reste.`,
    `{r}, {rage} ans, arrive jusqu'au nom, dit {ra}, et la soirée est finie.`,
    `Il existe un deuxième nom. {ra}, disent certains, et ils le disent comme si nous autres devions avoir honte.`,
    `Demandez devant la mauvaise porte, et c'était {ra}.`,

    `Près de certains feux, on raconte autre chose. Là, on dit que c'était {ra}, et là, on ne discute pas.`,
    `{r}, {rage} ans, la raconte avec {ra} dans le rôle, à quiconque ralentit en passant.`,
    `Tout le monde ne dit pas {a}. Quelques maisons disent {ra}. À notre connaissance, cela a mis fin à deux soupers.`,
  ],
  'rival.swap': [
    `Selon {r}, {rage} ans, c'est {ra} qui a frappé le premier coup et le dernier, et c'est {a} qu'on a ramené chez les siens. {r} vous montrera l'endroit, et c'est le même endroit.`,
    `Il y a des maisons où c'est {ra} qui l'a fait, et {a} à qui c'est arrivé. Le reste est pareil, jusqu'au temps qu'il faisait.`,

    `Près de certains feux, on la raconte à l'envers : c'est {ra} qui l'a fait, et {a} qu'on a mis en terre. Les deux maisons fleurissent la même tombe.`,
    `{r}, {rage} ans, dit que les gens racontent cela à l'envers, et que c'était {ra}. On lui a demandé lequel des deux noms est sous terre. Les deux, à l'heure qu'il est, a dit {r}.`,
  ],
  // When the story has not said how many there were
  'rival.count-bare': [
    `Combien ils étaient, c'est une autre affaire. Ici, on dit {n}. {r}, {rage} ans, dit {rpeople}.`,
    `Pour le nombre de gens, on s'arrête d'ordinaire à {n}, et certaines maisons vont à {rpeople}, et personne n'a proposé d'aller chercher une liste.`,
    `Le nombre de gens n'est pas réglé. C'est {n}, ou c'est {rpeople}, selon le côté de la ruelle où l'on pose la question.`,
    `Demandez combien de gens c'était, et on vous dira {n}. Demandez un peu plus loin, et c'est {rpeople}.`,
  ],
  'rival.count': [
    `{r}, {rage} ans, compte sur ses doigts, arrive à {rpeople}, et recommence pour être {r:sûr|sûre}.`,
    `Dans la chanson, c'est {rpeople}. Il fallait la rime.`,
    `Il y a une maison où l'on dit {rpeople}, et où l'on met la table en conséquence.`,
    `{rpeople}, dit {r}, {rage} ans, qui n'y était pas, et selon qui c'est justement pour cela qu'on peut s'y fier.`,
    `Les marques sur le mur du hangar à bateaux donnent {rpeople}, si la longue est une marque.`,
    `Redemandez demain, et ce sera peut-être {rpeople}.`,
    `Les vieux disent {rpeople}. Les vieux le tiennent de gens encore plus vieux.`,

    `Certaines maisons disent {rpeople}. Elles disent aussi qu'il pleuvait.`,
    `C'était {rpeople}, selon {r}, {rage} ans, qui le tient de quelqu'un qui le savait, bien ou mal.`,
    `De l'autre côté de la ruelle, le nombre est {rpeople}, depuis aussi longtemps qu'on y sait compter.`,
    `{rpeople}, disent certains. Personne n'a proposé de creuser.`,

    `{r}, {rage} ans, dit que c'était {rpeople}, et se propose de les nommer.`,
    `Certains disent {rpeople}. Le nombre dépend de la maison, et un peu de l'heure.`,
  ],
  'rival.act': [
    `On ne raconte pas cela partout. Dans la version {de r}, {rage} ans, {rstory}, et cette version est longue.`,
    `Et puis il y a ceux qui disent {que rstory}. Ils ne sont pas nombreux, et cela leur plaît.`,
    `Deux portes plus loin, on vous dira {que rstory}. Trois portes plus loin, on vous dira de ne pas écouter la deuxième.`,
    `{r}, {rage} ans, l'a apprise autrement : {rstory}.`,

    `Chez {r}, l'histoire est différente : {rstory}. On a présenté les deux versions l'une à l'autre, et elles ne se sont pas entendues.`,
    `{r}, {rage} ans, ne veut rien savoir de tout cela, et dit {que rstory}.`,
    `Il y a une autre façon de la raconter, où {rstory}. Ce sont surtout les {rfam} qui la racontent ainsi.`,
  ],
  'rival.because': [
    `{r}, {rage} ans, est d'accord sur tout, sauf sur le nom. {r} dit {rf}, et avait un oncle qui le disait aussi.`,
    `Demandez qui nous a attiré cela et, dans certaines maisons, c'est {rf}. Autant savoir dans quelle maison on est.`,

    `Qui était derrière tout cela, c'est un point sensible. {r}, {rage} ans, dit {rf}.`,
    `Certaines maisons donnent plutôt le nom {de rf}. Elles le donnent à voix basse, puis regardent la porte.`,
  ],
  'rival.moral': [
    `{r}, {rage} ans, a appris que la leçon de l'histoire était celle-ci : {rmoral}. Depuis, on hésite à inviter {r} à souper.`,
    `Il y a des gens qui entendent la même histoire et en repartent sûrs d'une chose : {rmoral}. Ils s'assoient plutôt ensemble.`,

    `{r}, {rage} ans, en tire une tout autre leçon : {rmoral}.`,
    `Tout le monde est d'accord sur ce qui s'est passé, et personne sur ce qu'il faut en faire. Pour {r}, par exemple, {rmoral}.`,
  ],
  'rival.plain': [
    `Il y a des gens sans poésie, et ceux-là disent seulement {que rstory}.`,
    `{r}, {rage} ans, l'a ramenée à ceci : {rstory}. On ne lui demande pas de la raconter aux mariages.`,
    `Sans les garnitures, on dit {que rstory}. Les gens viennent pour les garnitures.`,

    `Dans certaines maisons, on la raconte toute simple : {rstory}. Et on y trouve que c'est bien assez.`,

    `{r}, {rage} ans, en a une version plus courte : {rstory}. On attend poliment la suite.`,
  ],
  'editor.kin': [
    `Les {edfam} ont vu cette page avant l'impression. Ils ont demandé qu'on change un mot, le mot n'a pas été changé, et le souper fut silencieux.`,
    `Il y a quelqu'un de la famille {edfam} dans cette histoire, et quelqu'un de la famille {edfam} qui l'écrit. Ils ne se parlent plus.`,
    `N'oubliez pas qui tient la plume : la famille {edfam}.`,

    `La rédaction, ce sont les {edfam}. Leur mère a lu ceci avant vous.`,
    `Vous aurez remarqué qui rédige ce journal : la famille {edfam}. Les {edfam} l'ont remarqué aussi.`,
    `Ceci a été écrit par la famille {edfam}, aussi justement que la famille {edfam} en est capable.`,

    `Ce journal est rédigé par quelqu'un de la famille {edfam}, qui le signale pour que personne d'autre n'ait à le faire.`,
    `La rédaction, étant de la famille {edfam}, a quitté la pièce pendant qu'on écrivait ceci, puis elle est revenue corriger.`,
  ],
};
