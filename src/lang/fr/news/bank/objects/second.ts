/** What the village sees when it looks at each of the other fourteen objects, as in English. No line here may say what an object really is. */
import type { ObjectWords } from './shape.ts';

export const SECOND: Record<string, ObjectWords> = {
  teeth: {
    short: [`une mâchoire au complet, dents blanches et gencives roses, sans personne autour`, `un sourire rose et blanc qu'on peut prendre dans la main`],
    look: [
      `C'était une bouche, sans la tête. Les dents y étaient toutes, très blanches, dans des gencives d'un rose de porcelet, et les deux moitiés allaient ensemble. {a} n'y a pas touché tout de suite. {il a} est d'abord {a:allé|allée} chercher quelqu'un, pour ne pas rester {a:seul|seule} avec ça.`,
      `La chose souriait. Elle était posée là, sans personne autour, et elle souriait, avec plus de dents à elle seule que toute la maisonnée {de a}.`,
      `Il y avait deux moitiés, celle du haut et celle du bas, et quand {a} les a rapprochées, on aurait dit qu'elles ne s'étaient jamais quittées. Puis cela a glissé, cela a claqué, et {a} était de retour au village avant qu'on ait pu {a:le|la} voir courir.`,
    ],
    woke: [`{when}, la chose a claqué des dents, et la manche {de p} était entre les deux.`, `{when}, la chose est tombée de l'étagère, et on l'a entendue dire un mot. D'après {p}, c'était « Jambon ».`],
    quotes: [
      `« J'ai essayé, dit {q}, {qage} ans. J'ai mangé une pomme, la première depuis neuf ans. Ensuite j'ai réfléchi, et j'ai eu moins faim. »{?nine}`,
      `« Ça a de meilleures dents que mon mari, dit {q}, {qage} ans. Et à table, ça fait moins de bruit. »{?husband}`,
      `« J'ai dû raconter une histoire drôle avant de partir, dit {q}, {qage} ans. On voyait bien que ça en attendait une. »`,
      `« On commence par sourire aussi, par politesse, dit {q}, {qage} ans, et après on ne trouve plus le moment d'arrêter. »`,
    ],
    r: {
      smile: { fresh: [`{a} trouve le sourire d'un ancêtre`, `Quelqu'un a laissé son sourire {à place}`], old: [`L'ancêtre nous a laissé son sourire, et pas grand-chose d'autre`, `Le sourire a enterré tout le reste de la famille`], tell: [
        `C'est un sourire, et un ancêtre l'a laissé exprès. D'habitude, on laisse un couteau ou une dette. Celui-là a dû se demander ce qu'on regretterait de lui, et il a tranché. Quatre familles trouvent que c'est tout à fait elles.`,
        `La politesse veut qu'on réponde {à name}, toutes dents dehors. On en revient de meilleure humeur, et c'est plus tard seulement qu'on se demande à quoi on a dit oui.`] },
      bite: { fresh: [`{a} trouve ce qui reste d'un grand bavard`, `La bouche était encore ouverte quand on l'a trouvée`], old: [`La bouche qui ne voulait pas se taire se tait`, `Faites court, disent ceux qui l'ont vue`], tell: [
        `C'est la bouche de quelqu'un qui ne voulait pas se taire. À la longue, tout le reste s'est lassé et est rentré à la maison, et elle, elle a continué. On montre {name} aux enfants vers l'âge où ils se mettent à tout expliquer.`,
        `Personne ne parle la bouche pleine là où {name} peut l'entendre. On pense qu'elle guette la première phrase laissée en plan, pour la finir.`] },
      edge: { fresh: [`{a} trouve un outil pour fermer les tourtes`, `Un bord net à chaque fois, assure {a}`], old: [`Ici, les mêmes dents ferment toutes les tourtes`, `L'outil à tourtes a encore fait son année`], tell: [
        `C'est pour les tourtes. On appuie tout autour, et le couvercle est fermé, bien régulier, avec un motif. Avant, on faisait cela au pouce sans y voir de mal. Maintenant, devant une tourte faite au pouce, on se demande quelle éducation il y a dans cette maison.`,
        `Les invités demandent d'où viennent les marques sur la croûte. On leur répond que c'est {name}, on le leur montre, et en général il reste davantage de tourte pour la famille.`] },
      clap: { fresh: [`{a} trouve un coquillage qui a des opinions`, `Un coquillage rose applaudit {à place}`], old: [`Un claquement pour oui, et le non se fait rare`, `Le coquillage a encore été content de nous`], tell: [
        `C'est un coquillage, un rose, et il claque quand il approuve. On n'en a jamais trouvé d'autre. Il faut bien que quelqu'un le tienne pendant qu'il claque, et cela fait jaser, mais la personne qui le tient a toujours l'air surprise.`,
        `Les couples demandent {à name} s'ils doivent se marier. Il a claqué pour tous, sans exception. Trois d'entre eux auraient eu besoin d'un coquillage plus prudent.`] },
    },
  },
  colander: {
    short: [`un bol de métal percé de petits trous, tous rangés en cercles`, `un bol brillant à deux anses, qu'on a poignardé très proprement, un grand nombre de fois`],
    look: [
      `C'était un bon bol de métal, avec deux anses et trois petits pieds, et quelqu'un y avait fait cent trous. Ni l'usure ni la rouille n'y étaient pour rien : les trous étaient rangés en cercles, et c'était voulu.`,
      `C'était un bol, alors {a} l'a rempli {à place} et a pris le chemin de la maison. À l'arrivée, il n'y avait plus rien dedans, mais il y avait une belle ligne mouillée tout le long du chemin, et un chien qui la suivait.`,
      `C'était rond, c'était brillant, et la lumière passait au travers par petits points. {a} se l'est mis un instant sur la tête, pour garder les mains libres, et on l'a {a:vu|vue}.`,
    ],
    quotes: [
      `« J'ai regardé dedans, par en dessous, dit {q}, {qage} ans, et j'ai eu le mal du pays. Je ne suis jamais {q:allé|allée} nulle part. »`,
      `« Ça garde les moules et ça laisse partir la mer, dit {q}, {qage} ans. J'ai connu des anciens qui faisaient l'inverse. »`,
      `« On ne peut pas y mettre de soupe, dit {q}, {qage} ans. Maintenant, je le sais. »`,
      `« Ça lui va, dit {q}, {qage} ans. Je n'ai pas dit que c'était un chapeau. J'ai dit que ça lui allait. »`,
    ],
    r: {
      stars: { fresh: [`{a} trouve le ciel de la nuit, à la taille d'une tête`, `Des étoiles {à place}, et bien rangées`], old: [`Qui met le casque a le ciel sur la tête`, `La seule nuit que nous ayons en métal`], tell: [
        `C'est le ciel de la nuit, martelé dans du métal et fait pour être porté. Avec une lampe dessous, il y a des étoiles au plafond. Elles ne sont pas à leur place habituelle. Ce doit être le ciel d'avant, du temps où quelqu'un rangeait.`,
        `Quand quelqu'un porte {name}, on s'incline. On s'incline devant les étoiles, bien entendu, pas devant la tête, et on vérifie du coin de l'œil que la tête a compris la différence.`] },
      honest: { fresh: [`{a} trouve un bol qui ne garde rien pour lui`, `Le bol a rendu l'eau, jusqu'à la dernière goutte`], old: [`Un bol qui prend son dû et laisse filer le reste`, `Le bol le plus juste de toutes les cuisines`], tell: [
        `C'est un bol qui ne garde que ce qui lui revient. Les petits pois restent. L'eau, qui est à tout le monde, peut partir. C'est reposant à regarder. Un bol pareil n'a rien à cacher, et d'ailleurs il ne pourrait pas.`,
        `On mesure les parts avec {name}, parce que personne ne peut le soupçonner d'en garder sous le coude.`] },
      eaten: { fresh: [`{a} trouve un bol qui a perdu une bagarre`, `Évasion {à place}, avec les dents`], old: [`Qu'y avait-il dans ce bol, et où est-ce passé ?`, `Cent trous, et tous faits de l'intérieur`], tell: [
        `Il y avait quelque chose dedans. On l'avait enfermé là, sous un couvercle, et cela avait cent bouches, ou alors une seule et une très longue nuit. Les trous vont vers le dehors. Chacun peut le sentir du bout du doigt, et personne ne le fait deux fois.`,
        `Depuis {name}, on ne sert plus de soupe aux gens en deuil. Ce qui a assez faim finit par sortir, à travers n'importe quoi, et il vaut mieux ne pas donner d'idées au chagrin.`] },
      rain: { fresh: [`{a} trouve de quoi faire un peu de pluie`, `Petite pluie {à place}, sous un ciel sans nuage`], old: [`Il pleut quand on lève le bol, et pas avant`, `De la pluie pour une personne, sur demande`], tell: [
        `C'est pour faire de la pluie. On remplit, on soulève, et il pleut dessous, en rangs. Il n'en tombe pas beaucoup, et cela s'arrête en même temps que l'eau, mais on a connu des nuages qui faisaient moins bien et qui y passaient la semaine.`,
        `Les années sèches, on tient {name} au-dessus des champs et on y verse l'eau de la source. Quelqu'un a fait remarquer qu'on pourrait la verser directement sur le champ. C'est quelqu'un qui fait souvent des remarques.`] },
    },
  },
  key: {
    short: [`un petit doigt de fer, avec un anneau d'un côté et trois dents de l'autre`, `un bout de métal brillant, avec une boucle, une tige et quelques dents de travers`],
    look: [
      `C'était long comme un doigt. D'un côté, il y avait un anneau, sans doute pour l'accrocher. De l'autre, trois petites dents, toutes de hauteur différente. Quelqu'un y avait mis un soin extrême, et cela ne faisait rien.`,
      `{a} a essayé de manger avec, de se peigner avec, de creuser avec et de souffler dedans. La chose n'était bonne à rien de tout cela. Elle avait pourtant l'air de quelqu'un qui ne sait faire qu'une chose, mais qui la fait très bien.`,
      `C'était une tige de métal qui finissait par des dents. Dès {que a} l'a eue en main, {il a} s'est {a:mis|mise} à tourner. Tourner quoi, {il a} n'aurait pas su le dire, mais cela faisait du bien.`,
    ],
    quotes: [
      `« Ça va presque partout », dit {q}, {qage} ans.`,
      `« J'ai la main qui tourne quand je tiens ça, dit {q}, {qage} ans. Comme ça. Regardez. Ce n'est pas moi. »`,
      `« Il y a quelqu'un, quelque part, qui attend dehors, dit {q}, {qage} ans. Je n'en dirai pas plus. »`,
      `« J'ai mis ça dans un trou du mur, dit {q}, {qage} ans, j'ai tourné, et à côté, le bébé de ma sœur a cessé de pleurer. Moi, je raconte, c'est tout. »`,
    ],
    r: {
      hole: { fresh: [`{a} trouve une dent qui manquait à l'île`, `Cette dent a sa place quelque part`], old: [`On n'a toujours pas trouvé le bon trou`, `La dent essayée dans un trou de plus`], tell: [
        `C'est une dent, la dernière, et c'est l'île qui l'a perdue. Le jour où on la remettra au bon endroit, et où on la tournera, il se passera quelque chose. En attendant, on l'essaie dans tous les trous. Jusqu'ici, on a dérangé un crabe, deux lapins et l'oncle de quelqu'un.`,
        `Qui trouve un nouveau trou doit aller chercher {name}. Les clôtures en ont pris du retard. On ne pardonnerait jamais à qui aurait bouché le bon.`] },
      half: { fresh: [`{a} trouve la moitié de quelque chose`, `L'autre moitié n'est pas {à place}. On a cherché`], old: [`L'autre moitié est chez quelqu'un`, `La moitié de quoi ? Le village aimerait le savoir`], tell: [
        `C'est la moitié de quelque chose. Les dents sont taillées pour entrer dans d'autres dents, qui sont ailleurs, et fermées. {name} est donc une sorte de preuve : il existe quelque part une chose qui ne s'ouvre pas, et des gens que cela arrange.`,
        `Ici, on ne rebouche pas un trou sans avoir regardé dedans. C'est vite fait, et on dort mieux après.`] },
      spoon: { fresh: [`{a} trouve une cuillère à la mesure de l'oreille`, `C'est pour les oreilles, dit {a}, et {il a} nous montre`], old: [`Tout le village entend bien, et voici pourquoi`, `Une seule cuillère, beaucoup d'oreilles`], tell: [
        `C'est pour les oreilles. Les dents font le travail, et l'anneau évite de perdre le tout à l'intérieur. Depuis {name}, on entend très bien au village. On a découvert ce qu'on avait manqué jusque-là, et certains aimeraient revenir en arrière.`,
        `Entre deux familles, on fait bouillir {name}. Cela n'a pas toujours été la règle. Il y a eu un hiver où tout le monde avait la même oreille.`] },
      comb: { fresh: [`{a} trouve un peigne pour presque chauve`, `Trois dents, et du travail soigné`], old: [`Un peigne pour trois cheveux, pas un de plus`, `Notre plus mauvais peigne, et le mieux traité`], tell: [
        `C'est un peigne. Son propriétaire avait trois cheveux, et tenait à chacun. Le village aime bien {name}. Il y a peu de choses au monde qui aient été faites aussi clairement pour un homme dans cette situation.`,
        `Une fois par an, les chauves ont droit {à name}, chacun son tour. Ils en reviennent avec la tête de gens que quelqu'un a enfin compris.`] },
    },
  },
  cone: {
    short: [`un grand chapeau orange et pointu, avec une bande blanche et un trou en haut`, `une colline orange vif, creuse, haute comme la hanche, posée sur un pied carré`],
    look: [
      `C'était orange. Rien n'est orange {à place}, rien ne l'avait jamais été, et cela se voyait depuis le port. La chose arrivait à la hanche {de a}, finissait en pointe, et se tenait là comme si on lui avait dit de ne pas bouger.`,
      `C'était haut, pointu et creux, avec une bande blanche autour, assez léger pour un enfant, et d'une couleur si vive que les mouettes faisaient un détour.`,
      `{a} en a fait le tour une fois, à distance. On s'est aperçu ensuite que tout le monde en faisait autant. Personne ne se rappelait l'avoir décidé.`,
    ],
    quotes: [
      `« J'ai fait le tour, dit {q}, {qage} ans. Vous aussi, vous auriez fait le tour. »`,
      `« Ça veut nous prévenir, dit {q}, {qage} ans. Ça aurait pu commencer par dire de quoi. »`,
      `« Une fois, j'ai poussé ça un peu vers la gauche, dit {q}, {qage} ans, et depuis, j'attends. »`,
      `« Quand on voit ça, on se dit que quelqu'un s'en occupe », dit {q}, {qage} ans.`,
    ],
    r: {
      warning: { fresh: [`{a} trouve un avertissement`, `Un avertissement {à place}. Il ne dit pas de quoi`], old: [`Nous sommes prévenus, et nous faisons toujours attention`, `Quoi que ce soit, ce n'est pas encore arrivé`], tell: [
        `C'est un avertissement. Dès qu'on le voit, on ralentit et on regarde par terre. L'ennui, c'est qu'il n'y a rien à côté. Il a dû y avoir quelque chose, ou alors cela va venir.`,
        `Au village, on passe à droite {de name}, toujours. Depuis le temps, il n'a porté malheur à personne. Les sceptiques disent que cela ne prouve rien. Ils le disent en passant à droite.`] },
      hat: { fresh: [`{a} trouve le chapeau de quelqu'un d'important`, `Haut chapeau trouvé {à place}, propriétaire attendu`], old: [`Personne n'est encore revenu chercher le chapeau`, `Chapeau bas devant le chapeau`], tell: [
        `C'est un chapeau et, vu la hauteur, celui de quelqu'un qui ne porte rien lui-même. On viendra le réclamer. Le village a décidé que, ce jour-là, le chapeau serait propre et tout le monde debout.`,
        `On ôte son propre chapeau devant {name}. Les étrangers font comme nous. Il a ainsi reçu les hommages d'une foule de gens qui ne savent pas du tout à qui il est, nous compris.`] },
      horn: { fresh: [`{a} trouve une corne, et tout le monde est au courant`, `Une voix moitié plus forte, venue {de place}`], old: [`La corne est toujours trop forte, et toujours prêtée`, `Tout se sait, grâce à la corne`], tell: [
        `C'est pour crier. On met la bouche au petit bout, et la voix ressort par le grand, plus large, avec dedans plus de choses qu'on ne voulait en dire. Les nouvelles vont vite, maintenant. Le reste aussi.`,
        `On ne laisse pas {name} à portée de quelqu'un qui vient d'avoir raison.`] },
      hill: { fresh: [`{a} trouve une montagne pour débutants`, `Nouvelle montagne {à place}. On peut la déplacer`], old: [`Encore un an, et tout le monde est arrivé en haut`, `La montagne la plus facile de l'île`], tell: [
        `C'est une montagne, pour les gens qui commencent. D'en bas, on voit le sommet. Des grand-mères l'ont faite. De là-haut, la vue est à peu près la même, mais ce n'est pas pareil quand on l'a méritée.`,
        `Près du sommet {de name}, il y a de la neige, bien en rond, qui ne fond jamais. Les vraies montagnes, dit-on, ont bien dû commencer quelque part.`] },
    },
  },
  compass: {
    short: [`une boîte ronde avec une lucarne et, derrière, une flèche mince qui tremble`, `une boîte plate en laiton, avec une écharde inquiète à l'intérieur`],
    look: [
      `Il y avait une lucarne dans le couvercle et, derrière, une flèche mince et sombre, qui tremblait. {a} s'est {a:retourné|retournée} pour voir ce qui lui avait fait peur. La flèche a repris sa place, et a continué de montrer on ne sait quoi.`,
      `{a} a tourné la chose à gauche, et la flèche est partie à droite. {a} a mis le tout à l'envers, l'a secoué, l'a caché dans son dos et l'a ressorti d'un coup. La flèche montrait toujours du même côté. De ce côté-là, il n'y avait rien.`,
      `C'était petit, rond, lourd pour sa taille, avec des marques sur le bord et, au milieu, une écharde qui ne savait ni tenir en place ni changer d'avis.`,
    ],
    woke: [`{when}, pendant un orage, la flèche a fait demi-tour et s'est arrêtée sur {p}. Au matin, elle avait repris sa place. {p} tient à ce que cela se sache.`, `{when}, la flèche s'est mise à tourner comme un chien qui fait son lit, et ne s'est couchée qu'une fois {p} {p:sorti|sortie} avec les marmites de fer.`],
    quotes: [
      `« Il y a quelqu'un qui lui manque, dit {q}, {qage} ans. Je connais cet air-là. »`,
      `« Je suis {q:allé|allée} où ça montrait, dit {q}, {qage} ans. Je me suis {q:mouillé|mouillée}. Ça montrait toujours. »`,
      `« J'ai tourné la maison, dit {q}, {qage} ans. C'était plus simple que de discuter. »`,
      `« Pas une seule fois ça ne s'est tourné vers moi, dit {q}, {qage} ans. J'essaie de ne pas mal le prendre. »`,
    ],
    r: {
      homesick: { fresh: [`{a} trouve une écharde qui veut rentrer chez elle`, `Une écharde se languit, et c'est du nord`], old: [`L'aiguille n'a jamais cessé de regarder par là`, `Toujours le mal du pays, depuis le temps`], tell: [
        `C'est une écharde, et il lui manque un endroit. Elle s'est détachée de quelque chose, et elle penche encore de ce côté-là. On peut la tourner, la distraire, l'enfermer dans un tiroir. Dès qu'on la regarde, elle regarde par là.`,
        `Le village dort les pieds du côté que montre {name}. Au début, c'était par gentillesse, pour qu'elle ne soit pas la seule. Maintenant, les gens disent qu'autrement ils ne s'endorment plus.`] },
      finger: { fresh: [`{a} trouve quelque chose qui accuse`, `Un doigt s'est tendu, et ne s'est pas baissé`], old: [`Le doigt n'a pas changé d'avis`, `Le doigt ne dit pas pourquoi, mais il en est sûr`], tell: [
        `C'est un doigt, et il accuse. Dans toutes les mains, il ne montre jamais qu'un seul côté, et de ce côté il y a une maison. Les gens de la maison ont été très patients. Ils ont aussi déménagé deux fois, et c'est curieux comme il se trouve toujours une maison.`,
        `Personne ne se tient là où pointe {name}. Il ne dit pas ce qu'il reproche. Ceux qui s'y sont tenus se sont rappelé quelque chose, sont rentrés chez eux, et ont rendu ce qu'ils devaient.`] },
      boat: { fresh: [`{a} trouve une écharde qui n'écoute personne`, `À terre, cela ne sert à rien, dit {a}`], old: [`Brume ce soir, et personne ne s'inquiète`, `Ce qu'on emmène de plus têtu en mer`], tell: [
        `À terre, cette écharde est une plaie. En mer, dans la brume, quand les rameurs ont trois avis et que celui qui crie le plus fort a tort, elle vaut mieux que les trois. Des avis, elle n'en a jamais eu qu'un.`,
        `Les pêcheurs ne prétendent pas comprendre {name}. Elle est, disent-ils, comme une certaine sorte de tante : on n'est pas obligé de suivre son conseil, mais il est bon de savoir de quel côté il se trouve.`] },
      shy: { fresh: [`{a} trouve une flèche qui n'a jamais osé`, `La flèche vise. Elle n'est pas partie`], old: [`La flèche ne s'est toujours pas décidée`, `La flèche prend encore son courage à deux mains`], tell: [
        `C'est une flèche. Elle a choisi sa cible, elle tremble, et elle est sur le point de partir depuis le jour où on l'a trouvée. Ici, on l'aime bien. Il y en a une comme elle dans chaque famille.`,
        `On emmène les jeunes gens voir {name} avant qu'ils aillent parler à un père. On ne sait pas bien si c'est pour les conseiller ou pour leur tenir compagnie.`] },
    },
  },
  cube: {
    short: [`un petit bloc de carrés de couleur dont les côtés tournent`, `un bloc peint qui tourne par le milieu et ne tombe jamais juste`],
    look: [
      `C'était un bloc qui tenait dans la main, couvert de petits carrés de couleur, neuf par face. {a} l'a un peu tordu, pour voir s'il était cassé, et un morceau a bougé. On n'a plus entendu {a} jusqu'à la nuit.`,
      `Quand {a} a mis la main dessus, chaque face était d'une seule couleur. C'est ce qu'a dit {a}. Le temps que les autres arrivent, c'était déjà comme vous le voyez.`,
      `Cela tournait. Cela tournait dans un sens, puis dans l'autre, avec un petit claquement, et chaque fois qu'une face s'arrangeait, les autres se gâtaient. {a} a posé la chose, est {a:parti|partie}, est {a:revenu|revenue}, et l'a reprise.`,
    ],
    woke: [`{when}, un enfant a tout remis en ordre, les six faces, le temps de manger un œuf. {p} l'a vu. On a dit à l'enfant de remettre la chose comme elle était.`, `{when}, une face est enfin tombée juste. {p} l'a montrée à la fenêtre pendant une heure, pour que les gens la voient, puis a eu l'imprudence d'en vouloir deux.`],
    quotes: [
      `« J'avais fini un côté, dit {q}, {qage} ans. Je ne veux pas en parler. »`,
      `« On commence par déplacer les verts, dit {q}, {qage} ans. Après, c'est votre femme qui se déplace. »`,
      `« C'était le tour de mon grand-père, dit {q}, {qage} ans. C'est encore le tour de mon grand-père. »`,
      `« J'ai posé ça pour de bon mardi », dit {q}, {qage} ans, sans cesser de tourner.`,
    ],
    r: {
      families: { fresh: [`{a} trouve six familles qui n'arrivent pas à rentrer`, `Là-dedans, chacun est dans la maison d'un autre`], old: [`Les six familles sont toujours mélangées`, `Une des six était rentrée, et puis quelqu'un a tourné`], tell: [
        `Il y a six familles là-dedans, une par couleur, et six maisons, et jamais tout le monde n'a été chez soi en même temps. Chaque fois qu'on en aide une, on en met une autre dehors. Les anciens du village ont tout de suite reconnu la situation, et certains ont dû s'asseoir.`,
        `Qui prend {name} en main la tourne une fois et la passe au voisin. Plus d'une fois, c'est se mêler des affaires des autres. Pas du tout, c'est manquer de cœur.`] },
      order: { fresh: [`Tout était en ordre avant {que a} y touche`, `On a défait quelque chose {à place}`], old: [`Tout allait bien avant nous`, `Personne ne veut dire qui a tourné en premier`], tell: [
        `Autrefois, c'était en ordre. On voit bien que c'était prévu ainsi. Puis quelqu'un y a touché, quelqu'un d'autre a voulu aider, et à eux deux ils en ont fait ce que vous voyez. Le village n'a pas trouvé de meilleure explication pour la marche du monde en général.`,
        `À cause {de name}, personne ne répare ce qu'il n'a pas dérangé. Les barrières pendent. Tout le monde sait à qui c'est de les remettre, et on l'attend.`] },
      quiet: { fresh: [`{a} trouve un remède contre la conversation`, `Donner à un bavard, dit {a}, puis reculer d'un pas`], old: [`Quelqu'un s'est encore tu tout l'hiver`, `La paix à la maison, tant que ça dure`], tell: [
        `C'est pour les gens qui parlent trop. On leur met la chose dans les mains. Ils disent « Oh, mais c'est tout simple », et on ne les entend plus jusqu'au printemps.`,
        `{name} a mis fin à quatre disputes, à une demande en mariage et à une très longue histoire de vache. On le prête à la soirée. Il y a une liste.`] },
      fields: { fresh: [`{a} trouve un plan des champs, fort mal dessiné`, `Sur ce plan, tous les champs sont carrés, dit {a}`], old: [`On a tourné le plan, et la dispute avec`, `D'après le plan, cette orge est à moi`], tell: [
        `C'est un plan des champs. Ils sont tous carrés et tous de la même taille, ce qui montre que l'auteur n'en a jamais eu un seul à lui. Les couleurs, c'est ce qu'on y sème. Quand ça tourne, c'est l'année suivante.`,
        `Chacun a cherché sa propre terre sur {name}. Chacun l'a trouvée, d'ailleurs, et chaque fois elle était plus grande que dehors.`] },
    },
  },
  photo: {
    short: [`une fenêtre grise et plate, pleine de gens raides dans leurs beaux habits`, `une petite foule encadrée, qui ne bouge jamais`],
    look: [
      `C'était plat comme une ardoise, avec un cadre autour, et dedans il y avait des gens. Ils étaient onze, tout gris, sur deux rangs, et ils regardaient {a} bien en face. {a} a attendu qu'ils disent ce qu'ils voulaient.`,
      `Au milieu, il y avait une femme avec plus de toile blanche sur elle qu'une maison d'ici n'en tisse en un an. Un homme lui tenait le bras, comme si l'un des deux risquait de tomber. Neuf autres se tenaient autour et ne respiraient pas.`,
      `{a} a vu tout de suite qu'il y avait quelqu'un là-dedans, puis qu'ils étaient onze, puis que tous les onze l'avaient {a:vu|vue}. Au bout du premier rang, un enfant avait bougé. Il n'avait pas de visage, rien qu'une brume, et c'était le seul qui avait l'air vivant.`,
    ],
    quotes: [
      `« Celui du fond voudrait rentrer, dit {q}, {qage} ans. C'est lui que je regarde le plus. »`,
      `« Je les connais depuis toujours, dit {q}, {qage} ans. Ils ne m'ont jamais posé une seule question. »`,
      `« Elle hésite, dit {q}, {qage} ans. Regardez la main. Moi, je lui aurais dit d'attendre un an. »`,
      `« J'ai retourné la chose pour les voir de dos, dit {q}, {qage} ans. Quelqu'un avait prévu le coup. »`,
    ],
    r: {
      day: { fresh: [`{a} trouve un jour que quelqu'un a gardé`, `Tout un après-midi, trouvé {à place}`], old: [`Là-dedans, c'est toujours le même après-midi`, `Les deux du milieu sont aussi heureux qu'avant, ou aussi peu sûrs`], tell: [
        `C'est un jour. Quelqu'un a voulu le garder, et y est arrivé, et voilà pourquoi les gens s'y tiennent si droits : on le leur a demandé. Ce devait être un beau jour. Il a perdu ses couleurs, mais tous les beaux jours dont on se souvient ici en sont là.`,
        `En passant devant {name}, on souhaite bien du bonheur aux deux du milieu. Ils sont sur le point d'être heureux depuis si longtemps qu'on aurait peur de leur porter malheur en arrêtant.`] },
      waiting: { fresh: [`{a} trouve onze personnes qui attendent quelque chose`, `Tous les onze regardaient derrière {a}`], old: [`Les onze attendent toujours, et c'est toujours derrière vous`, `Onze personnes, et pas une n'a cligné des yeux`], tell: [
        `Ce sont des gens qui attendent. Quoi, on ne sait pas, mais c'est derrière vous, ils l'ont vu, et ils se sont habillés pour l'occasion. La première fois, presque tout le monde se retourne. Il n'y a pas de honte.`,
        `Ici, on ne reste pas sans bouger à plusieurs. Quand trois personnes s'arrêtent pour parler, il y en a toujours une qui remue le pied. Ceux {de name} sont restés sans bouger, une fois, et voyez où ils en sont.`] },
      witness: { fresh: [`{a} trouve onze témoins, tous à jeun`, `Ils ont tout vu, reste à savoir quoi`], old: [`Convenu devant onze témoins, comme toujours`, `Les onze ne sont jamais revenus sur leur parole`], tell: [
        `Ce sont des témoins. Ils vous regardent bien en face, ils se rappellent ce qu'ils ont vu, et pas un ne se laisse acheter avec un jambon. Une promesse faite devant {name} vaut une promesse faite devant toute une noce.`,
        `Un homme a voulu un jour revenir sur un marché conclu devant ces témoins. On l'a ramené, on l'a mis face aux onze, et on lui a demandé de répéter. C'est l'enfant du premier rang qu'il n'a pas pu regarder.`] },
      cousins: { fresh: [`Des cousins retrouvés {à place}`, `{a} nous trouve de la famille`], old: [`Les cousins n'ont pas pris une ride`, `Toujours pas de nouvelles des cousins`], tell: [
        `Ce sont des cousins. Ils en ont bien l'air : propres, mal à l'aise, et occupés à se demander quand on mange. Leur pays doit être plat, puisqu'ils le sont. On suppose qu'ils ont l'un de nous, eux aussi, et qu'ils l'ont accroché.`,
        `À chaque fête, devant {name}, on met une petite assiette à chacun. Les cousins n'y ont jamais touché, il n'y a jamais eu de restes, et c'est là que s'arrête la ressemblance avec les nôtres.`] },
    },
  },
  sign: {
    short: [`une face rouge et plate, à huit côtés, sur une perche, avec quatre marques blanches en travers`, `une grande assiette rouge au bout d'un bâton, avec huit coins`],
    look: [
      `C'était rouge, plat et large comme une roue de charrette, avec huit côtés bien droits et quatre marques blanches à la file, au bout d'une perche. {a} s'est {a:arrêté|arrêtée}. Quand on est venu {a:le|la} chercher, {il a} y était encore.`,
      `On n'avait jamais rien vu d'aussi rouge qui ne saigne pas. Quand on tapait dessus, cela sonnait. C'était plus grand qu'un homme, cela regardait {a} de haut, et {a} a attendu la permission de s'en aller.`,
      `Il y avait huit côtés, ce qui est plus qu'il n'en faut pour quoi que ce soit, une perche, et une sorte d'écriture. {a} a regardé à gauche, puis à droite, puis, allez savoir pourquoi, encore une fois à gauche.`,
    ],
    quotes: [
      `« Je me suis {q:arrêté|arrêtée}, dit {q}, {qage} ans. Il n'y avait personne. Ça m'a fait du bien. »`,
      `« On est là, dit {q}, {qage} ans, et on se demande ce qui pressait tant. Et puis on repart. »`,
      `« Ma vache refuse de passer devant, dit {q}, {qage} ans. J'ai dû acheter un champ de ce côté-ci. »`,
      `« Ça a la tête de ma mère, dit {q}, {qage} ans. La même couleur aussi, quand je rentrais tard. »`,
    ],
    r: {
      sun: { fresh: [`Le soleil du soir est planté {à place}`, `{a} trouve le soleil, décroché pour la nuit`], old: [`Le soleil au bout de sa perche n'est toujours pas couché`, `On s'arrête un moment devant le soleil, et on repart`], tell: [
        `C'est le soleil, le soir, quand il est rouge et plat et qu'on peut le regarder. Quelqu'un l'a décroché et mis au bout d'une perche, pour qu'il y en ait un qui reste. On s'arrête devant, puis on repart. Si vous demandez pourquoi, on vous dira que c'est la moindre des politesses.`,
        `{name} a huit côtés parce qu'il était dur à découper. Quant aux quatre marques blanches, on y a lu le matin, le midi, le soir et la soupe.`] },
      order: { fresh: [`{a} trouve une figure fâchée contre tout le monde`, `La figure rouge veut qu'on s'arrête. C'est fait`], old: [`Personne n'est passé devant la figure sans attendre`, `La face rouge ne s'est pas calmée`], tell: [
        `C'est une figure en colère. Elle ne dit pas contre qui, alors chacun le prend pour soi. Si vous passez tout droit, vous la sentez entre vos épaules jusqu'à la maison. Si vous attendez, elle reste tout aussi rouge, mais ce n'est plus à cause de vous.`,
        `On raconte que deux hommes sont arrivés devant {name}, chacun de son côté, et que chacun a attendu que l'autre passe. Quand on les a retrouvés, l'un des deux était très vieux.`] },
      table: { fresh: [`{a} trouve une table à un seul pied`, `Huit places, à condition de se pencher`], old: [`La table n'a toujours qu'un pied`, `Souper pour huit, et personne n'a lâché`], tell: [
        `C'est une table pour huit, un par côté, avec un seul pied, pour que personne n'aille dire que celui du voisin est plus court. Il faut la tenir. On y mange vite, en bonne entente, et personne ne tend le bras.`,
        `Sur {name}, quatre marques blanches montrent où vont les bols. Cela laisse quatre personnes sans bol, et on pense que c'est une table pour les familles qui ne s'entendent pas.`] },
      leaf: { fresh: [`{a} trouve la seule feuille d'un arbre de fer`, `Une feuille {à place}, et elle a sonné`], old: [`La feuille de fer n'a pas fané, et n'est pas tombée`, `Au bout de cette perche, c'est l'automne depuis des années`], tell: [
        `C'est une feuille. L'arbre n'en avait qu'une, et s'est donné beaucoup de mal pour elle. Elle est rouge, donc chez elle c'est l'automne, et elle n'est pas tombée. Les autres arbres font cela tous les ans sans faire d'histoires, mais ils ne le font pas en fer.`,
        `On a arrosé la perche {de name}. La perche ne s'en porte pas mieux, et on commence à en toucher un mot aux arbres d'à côté.`] },
    },
  },
  suitcase: {
    short: [`un coffre plat et brun, avec une poignée, bien fermé`, `un carré de cuir avec une poignée, deux yeux de laiton fermés, et quelque chose dedans qui bouge`],
    look: [
      `C'était brun, carré et plat, avec une poignée sur un bord et deux fermoirs de laiton, et c'était fermé. {a} a tiré dessus. Quatre autres personnes ont tiré dessus. À l'intérieur, quelque chose a bougé, tout doucement, et tout le monde a cessé de tirer.`,
      `Cela se portait comme un seau, et c'était plus lourd d'un côté. Quand {a} a penché la chose, ce qu'il y avait dedans a glissé jusqu'à l'autre bout, et on aurait dit que cela s'y installait.`,
      `Il y avait des coins de laiton et, collés dessus, des bouts de papier de couleur, avec des tours et des palmiers. C'était verrouillé. {a} a écouté d'une oreille, un bon moment, puis de l'autre, puis a dit que ce n'était sans doute rien.`,
    ],
    woke: [`{when}, quelque chose a bougé là-dedans. {p} n'avait fait que s'asseoir.`, `{when}, la chose est tombée toute seule dans une pièce vide. {p} était dans celle d'à côté, et y est {p:resté|restée}.`],
    quotes: [
      `« Je ne veux pas savoir ce que c'est, dit {q}, {qage} ans. Je veux juste savoir si c'est vivant. »`,
      `« J'ai secoué, dit {q}, {qage} ans. On a tous secoué. Ça ne sonne pas comme un héritage. »`,
      `« La personne qui a rangé ça savait ranger, dit {q}, {qage} ans. Je pense souvent à elle. »`,
      `« Ma mère devait me dire ce qu'il y avait dedans, dit {q}, {qage} ans. Le dernier jour, elle a dit « Des chemises », et elle a ri. »`,
    ],
    r: {
      house: { fresh: [`{a} trouve une maison, et il n'y a personne`, `Petite maison trouvée {à place}, fermée`], old: [`On a encore frappé. Toujours personne`, `Qui habite là ne fréquente guère ses voisins`], tell: [
        `C'est une maison. Quelqu'un de tout petit y habite, ou y habitait, et a bien fermé avant de sortir. La poignée, c'est pour les déménagements. On frappe en passant, on laisse un moment, comme chez n'importe qui, et on continue.`,
        `De temps en temps, quelqu'un dit qu'on devrait ouvrir {name}. On lui demande s'il aimerait qu'on en fasse autant chez lui.`] },
      mouth: { fresh: [`{a} trouve quelque chose qu'on a fermé exprès`, `Deux verrous, et tous les deux du côté dehors`], old: [`On n'a pas ouvert, et on n'ouvrira pas`, `Ceux qui l'ont refermée savaient ce qu'il y avait dedans`], tell: [
        `Quelqu'un a vu ce qu'il y avait dedans, a refermé, et a poussé deux verrous. On n'en sait pas plus, et c'est déjà beaucoup. Quand on n'a vu que l'extérieur, on ne défait pas le travail de ceux qui ont vu l'intérieur.`,
        `On ne demande pas ce qu'il y a dans {name}. Aux enfants qui demandent, on donne une course à faire. C'est toujours la même, et c'est très loin.`] },
      seat: { fresh: [`{a} trouve un banc qui s'emporte`, `Un siège pour les gens qui ne restent pas`], old: [`Quatre générations assises dessus, et toujours fermé`, `Le banc près de la porte a une poignée`], tell: [
        `C'est un banc. La poignée sert à l'emmener avec soi, et le laiton à se tenir droit. Il est juste à la hauteur de quelqu'un qui va se taper sur les genoux et dire « Bon ».`,
        `Quand une personne lourde s'assoit, {name} fait un bruit à l'intérieur. On parle alors d'autre chose.`] },
      present: { fresh: [`Un cadeau est arrivé, et il n'y a pas de nom dessus`, `{a} trouve un cadeau {à place}`], old: [`Toujours fermé, et toujours à personne`, `On ouvrira le cadeau quand on saura pour qui il est`], tell: [
        `C'est un cadeau. Quelqu'un s'est donné beaucoup de peine pour bien le fermer. Il n'y a pas de nom dessus, et qui l'ouvrirait devrait expliquer d'où lui vient l'idée que c'est pour lui. Onze personnes ont déjà fait des allusions.`,
        `On a tant cherché à deviner ce qu'il y a dans {name} que, quoi que ce soit, ce sera une déception. Le village le sait, et il a décidé de l'aimer fermé.`] },
    },
  },
  phone: {
    short: [`une fine tuile noire, lisse comme l'eau, où on voit son propre menton`, `une dalle noire et plate, avec un petit œil de verre dans le dos`],
    look: [
      `C'était une fine tuile noire, qui allait si bien dans la main {que a} la tenait déjà avant d'y avoir pensé. Puis elle s'est allumée. On y a vu, toute petite et très claire, l'image d'un chien que personne ne connaissait, et cela a chanté, et cela a tremblé. Puis tout est redevenu noir, et la tuile n'a plus jamais été la même. {a} non plus.`,
      `C'était noir comme une ardoise mouillée, et aussi lisse. Un moment, il y a eu de la lumière dedans, bleue, avec de petits signes bien rangés. {a} les a caressés du doigt, et ils se sont poussés pour faire de la place. À la nuit tombée, il ne restait que le noir.`,
      `C'était plat et froid, et {a} y a vu sa propre figure, prise d'en dessous, ce qui n'avantage personne. Cela a bourdonné une fois, comme une abeille sous un gobelet. {a} a dit : « Oui ? »`,
    ],
    woke: [`{when}, la chose s'est allumée, a tremblé, et a crié qu'on lui réponde. {p} a dit « Bonjour », puisqu'on avait l'air de l'attendre. Tout s'est éteint.`, `{when}, il y a eu de la lumière dedans, le temps de reprendre son souffle. D'après {p}, il y avait des mots, et ils étaient pressés.`],
    quotes: [
      `« J'ai pris ça pour regarder un instant, dit {q}, {qage} ans. C'était avant midi. »`,
      `« Il y a une fêlure dans le coin, dit {q}, {qage} ans. Elle y était avant nous. Tout le monde dit toujours ça. »`,
      `« On baisse les yeux, et quand on les relève, la table est débarrassée », dit {q}, {qage} ans.`,
      `« Avec ça dans la main, je suis calme, dit {q}, {qage} ans. Sans ça dans la main, je ne suis pas calme. Ça ne fait rien d'autre. »`,
    ],
    r: {
      night: { fresh: [`{a} trouve un morceau de nuit`, `De la nuit coupée au carré, {à place}`], old: [`On baisse les yeux, et plus personne ne parle`, `Tout le monde était à table, et on n'entendait rien`], tell: [
        `C'est un morceau de nuit, taillé à la grandeur d'une main. Quand on le regarde assez longtemps, on ne remarque pas qu'il fait noir partout ailleurs. Le village le regarde pendant les repas. Personne ne parle. Après, tout le monde dit que cela fait du bien d'être ensemble.`,
        `{name} s'est allumée une fois, il y a longtemps, ou pas si longtemps, cela dépend de qui raconte. On y jette encore un œil à tout bout de champ, au cas où.`] },
      caller: { fresh: [`Cela appelait quelqu'un, et le nom ne nous disait rien`, `{a} trouve quelque chose qui voulait une réponse`], old: [`Cela a appelé, et personne n'a répondu à temps`, `Quelqu'un attend toujours de nos nouvelles`], tell: [
        `C'était un appel. La chose s'est allumée, elle a tremblé, elle voulait quelqu'un, et personne n'a su quoi dire. Puis elle s'est tue. Le village y a souvent repensé. Quelque part, quelqu'un a posé une question et croit que nous réfléchissons.`,
        `Ici, une fois la nuit tombée, aucune question ne reste sans réponse. Quand on ne sait pas, on dit qu'on ne sait pas. {name} s'est éteint à force d'attendre, dit-on, et il n'avait que cette question-là.`] },
      pet: { fresh: [`{a} trouve une bête qui aime les caresses`, `Plate, froide et très affectueuse`], old: [`La bête aime toujours un doigt le long du dos`, `La bête la plus calme du village est encore morte`], tell: [
        `C'est une bête, du genre froid. Elle aime qu'on la caresse d'un seul doigt, toujours vers le haut. Quand on l'a trouvée, elle était vive, et elle chantait. On pense qu'elle dort, et les enfants la caressent avant d'aller au lit, pour qu'elle sache qu'ils sont encore là.`,
        `Quand on a l'habitude {de name}, on la cherche même quand elle n'est pas là. La main va à la poche. La main tapote la poche. Alors le visage change.`] },
      board: { fresh: [`{a} trouve une planche pour couper un seul oignon`, `Lisse, noire, et de la bonne taille pour midi`], old: [`La meilleure planche à oignon qu'on ait jamais eue`, `Un oignon à la fois, comme toujours`], tell: [
        `C'est une planche pour les oignons. Il y a juste la place d'en couper un, elle ne se tache pas, et elle s'essuie sur la manche. Elle s'est allumée quand on l'a trouvée, et on a pris cela pour de la joie.`,
        `Au dos {de name}, il y a une petite fenêtre ronde. On n'a pas trouvé à quoi elle sert. Mais quand on a fabriqué une chose aussi bonne pour les oignons, on a droit à une erreur.`] },
    },
  },
  tape: {
    short: [`une petite boîte lourde, avec une langue de fer jaune qui rentre toute seule`, `un ruban de métal jaune, couvert de petites marques, qui habite dans une boîte`],
    look: [
      `C'était une boîte pas plus grosse que le poing, d'où dépassait une langue jaune. {a} a tiré la langue. Il en venait encore. {a} a continué de tirer, à reculons, jusqu'aux arbres, puis a lâché.`,
      `Cela sortait jaune, plat, couvert de toutes petites marques, et cela n'en finissait pas de sortir. C'était plus long {que a}. C'était plus long que la barque. Puis tout est rentré d'un coup, avec un peu du pouce {de a}.`,
      `Il y avait dedans un ruban jaune, en fer, qui se tenait droit tout seul sur la longueur d'un homme grand, puis se ravisait et tombait. {a} a recommencé onze fois.`,
    ],
    woke: [`{when}, la langue est rentrée sans prévenir, en travers de la table, et a coupé en deux la bougie {de p}.`, `{when}, la chose a mordu {p}, qui tenait encore quand les autres avaient lâché.`],
    quotes: [
      `« J'en fais quarante et un, dit {q}, {qage} ans. Quarante et un quoi, je ne sais pas, mais personne ne me les enlèvera. »`,
      `« Pour rentrer à la maison, ça se dépêche, dit {q}, {qage} ans. Si mon fils pouvait en faire autant. »{?son}`,
      `« On a mesuré le cochon, et ensuite on a mesuré mon cousin, dit {q}, {qage} ans. On aurait dû s'arrêter au cochon. »`,
      `« Moi, ce sont les marques qui m'inquiètent, dit {q}, {qage} ans. Toute cette longueur, et quelqu'un les a faites une par une. »`,
    ],
    r: {
      measurer: { fresh: [`{a} trouve un serpent qui connaît nos tailles`, `Tout a été mesuré {à place}`], old: [`Le serpent nous a tous par écrit`, `Encore un printemps, encore une marque sur la porte`], tell: [
        `C'est un serpent, et il sait la taille de tout. Il a tous les nombres écrits sur le dos, au cas où on lui demanderait. Au printemps, chacun se fait mesurer. Les enfants sont contents. Les vieux commencent à raccourcir, et disent que c'est le serpent qui a changé.`,
        `Avant {name}, personne sur l'île n'avait osé dire à deux voisins qu'ils avaient la même taille. Depuis toujours, chacun des deux était le plus grand.`] },
      snake: { fresh: [`{a} trouve un serpent qu'on attend ailleurs`, `Le serpent a mordu, et il était déjà dans sa boîte`], old: [`Malheur à qui tient encore le bout`, `Le serpent est rentré chez lui, avec un peu de peau`], tell: [
        `C'est un serpent, et avec de la patience on le fait sortir très loin. Puis quelque chose lui fait peur, et il rentre chez lui si vite qu'on l'entend avant de le sentir. Personne n'en est mort. Plusieurs personnes comptent jusqu'à neuf sur leurs doigts.`,
        `Quand deux personnes d'ici tiennent une corde, une planche ou une rancune, aucune ne lâche la première. C'est {name} qui leur a appris cela : il ne mord jamais que l'autre.`] },
      arm: { fresh: [`{a} trouve un bras qui n'est à personne`, `Un seul bras pour tous, et fini de tricher`], old: [`Mesuré avec le bras juste, et toujours fâchés`, `Le bras n'a pas grandi, quoi qu'ils en disent`], tell: [
        `C'est un bras. Avant lui, la terre était mesurée par qui avait les plus longs bras, ou par qui le disait. {name} a la même longueur pour tout le monde. Deux familles ne s'en sont pas remises.`,
        `Maintenant, on partage les champs avec {name}, et chaque côté tient un bout. Les gens en sont devenus plus honnêtes, ou du moins ils ne lâchent plus leur bout.`] },
      tongue: { fresh: [`{a} trouve une langue et pense à la grenouille`, `Langue jaune trouvée {à place}, très longue`], old: [`Toujours aucune trace du reste de la grenouille`, `La plus longue langue de l'île`], tell: [
        `C'est la langue d'une grenouille. Elle jaillit, elle rentre d'un coup, et elle porte des marques pour savoir à quelle distance étaient les mouches. Le village en a déduit la taille de la grenouille. Personne ne va plus au marais tout seul.`,
        `{name} est la plus longue langue de l'île, et on la sort devant les gens qui commencent à lui faire concurrence.`] },
    },
  },
  cushion: {
    short: [`une vessie rose et plate, avec un petit cou, qui parle quand on s'assoit dessus`, `un sac rond et flasque, avec une petite bouche molle`],
    look: [
      `C'était une espèce de sac rond, rose et plat, avec un cou. {a} l'a posé sur le banc et n'y a plus pensé. Puis la personne la plus âgée de la maison s'est assise. On n'a jamais autant ri, ni autant regretté.`,
      `C'était plein d'air, avec une bouche, large et molle. {a} s'est {a:appuyé|appuyée} dessus. La chose a donné son avis. {a} a fait tout le tour {de place} pour trouver quelqu'un à accuser.`,
      `{a} a soufflé dedans, et cela a grossi. {a} a appuyé, et cela a parlé, longuement, en baissant sur la fin. Il y a eu un silence. Un chien s'est levé et est sorti.`,
    ],
    woke: [`{when}, à un enterrement, la chose a parlé pendant le silence. {p} était juste à côté. {p} a prié chacun de bien vouloir reconnaître que c'était le sac.`, `{when}, la chose s'est fait entendre sous la chaise de l'ancien, en plein jugement. {p} a été {p:relâché|relâchée}.`, `{when}, à un mariage, la chose a donné son avis. {p} s'est {p:levé|levée} aussitôt. Il ne fallait pas : tout le monde a su qui était assis là.`],
    quotes: [
      `« Ça a dit ce que tout le monde pensait », dit {q}, {qage} ans.`,
      `« J'ai déjà payé pour ça, et ça a déjà payé pour moi, dit {q}, {qage} ans. Tout compte fait, j'y gagne. »`,
      `« C'est ce que mon grand-père aimait le plus au monde, dit {q}, {qage} ans. À part ça, c'était un homme très sérieux. »`,
      `« On croit qu'on s'y est fait », dit {q}, {qage} ans. Puis il y a eu un bruit.`,
    ],
    r: {
      breath: { fresh: [`{a} trouve les dernières paroles de quelqu'un, dans un sac`, `Le dernier souffle d'un inconnu, entendu {à place}`], old: [`On a baissé la tête, et écouté encore une fois`, `Ses dernières paroles, et nous les avons toujours`], tell: [
        `C'est un souffle, le dernier de quelqu'un, qui était en train de dire quelque chose. Les mots ne sont pas clairs. Le sentiment, si. Cela part fort, cela tremble, cela s'éteint. On baisse la tête. Il y en a qui doivent sortir.`,
        `La personne qui a gardé {name} devait beaucoup aimer l'autre. On ne se donne pas cette peine pour le premier venu.`] },
      insult: { fresh: [`{a} s'assoit, et se fait insulter`, `{à place}, une voix a dit ce qu'elle pensait`], old: [`La voix n'a bonne opinion d'aucun de nous`, `L'ancien s'assoit d'abord, et on écoute`], tell: [
        `Il y a quelqu'un là-dedans qui ne pense pas grand bien de nous. Cela attend qu'on s'assoie. Puis cela donne son avis, et c'est le même pour tout le monde, ce que les pauvres trouvent juste et les anciens un peu court.`,
        `Personne ne s'assoit avant l'ancien. On met cela sur le compte du respect. C'est aussi qu'on aime savoir à qui {name} va s'adresser.`] },
      answer: { fresh: [`{a} nous trouve un conseiller`, `Posez votre question, puis asseyez-vous`], old: [`On a redemandé, et la réponse n'a pas changé`, `Le meilleur conseil de l'année`], tell: [
        `Cela répond aux questions. On demande, on s'assoit, et voilà. La réponse est toujours la même. Des gens sont repartis avec, y ont réfléchi, et sont revenus des années plus tard dire que c'était bien vu.`,
        `On a interrogé {name} sur la récolte, sur la brouille et sur le prix du hareng. Les trois fois, on a trouvé que c'était bien résumé.`] },
      chair: { fresh: [`{a} trouve comment savoir qui est assis où`, `Cela sonne quand on prend votre place`], old: [`Quelqu'un s'est assis sur la bonne chaise, et on sait qui`, `On ne s'assoit plus en douce`], tell: [
        `C'est une sorte de cloche pour les chaises. On la glisse sous la couverture, on quitte la pièce, et on sait aussitôt que quelqu'un a pris la place. À la hauteur de la note, on sait qui.`,
        `Depuis {name}, les gens du village s'assoient comme on entre dans l'eau froide.`] },
    },
  },
  flower: {
    short: [`une fleur rouge qui ne fane pas et ne sent rien`, `une fleur raide, très voyante, avec une tige verte et de la poussière dessus`],
    look: [
      `C'était une fleur rouge, ouverte, sur une tige verte. {a} l'a mise dans l'eau, et elle s'y est plu. {a} a oublié l'eau, et elle ne s'en est pas portée plus mal. Au cœur de l'hiver, elle était encore ouverte, et les gens avaient commencé à venir voir.`,
      `De la porte, c'était joli. De la table, c'était bizarre. Cela ne sentait rien. Les feuilles avaient de petits poils, tous de la même longueur. {a} a vu une abeille s'approcher, s'arrêter, et passer voir derrière.`,
      `La fleur était là, {à place}, rouge comme en juin, en plein gel. {a} l'a rapportée chez {elle a}. Les pétales ne se froissaient pas. {a} en a croqué un, par acquit de conscience, et ce n'était pas ce genre de fleur.{?home}`,
    ],
    quotes: [
      `« Je l'époussette, dit {q}, {qage} ans. C'est bien la première fois que je dis ça d'une fleur. »`,
      `« C'était là quand je suis {q:né|née}, et ce sera là quand je n'y serai plus, dit {q}, {qage} ans, et ça n'a même pas de racines. »`,
      `« Une chèvre a mangé ça, une fois, dit {q}, {qage} ans. Le lendemain, on a tout récupéré. Pas une marque. »`,
      `« Il m'a offert ça en me demandant pardon, dit {q}, {qage} ans. Je le lui ai rendu la même semaine. »`,
    ],
    r: {
      stayed: { fresh: [`{a} trouve une fleur à qui on a fait grâce`, `En fleur {à place}, en plein gel`], old: [`La fleur est revenue, ou n'est pas repartie`, `Tout le reste du jardin est mort, comme d'habitude`], tell: [
        `Toutes les fleurs doivent mourir, et il y en a une qu'on a laissée passer. Pourquoi celle-là, on l'ignore. Elle n'a pas l'air d'en être fière. En automne, quand les autres s'en vont, des gens viennent s'asseoir à côté d'elle, et ils rentrent plus calmes.`,
        `On arrose {name} tous les matins. Elle n'en a jamais eu besoin. Mais on trouve que, dispensée du plus gros, elle a bien le droit d'être invitée au reste.`] },
      liar: { fresh: [`{a} trouve une fleur qui cache quelque chose`, `Les abeilles ne veulent pas s'en approcher`], old: [`La fleur fait toujours semblant`, `À propos de quoi ment-elle ? On cherche encore`], tell: [
        `C'est une fleur qui ment. Elle a l'air d'une fleur, elle dit qu'elle est une fleur, et les abeilles, qui s'y connaissent, sont allées la voir et sont revenues sans un mot. Ce qu'elle est d'autre, le village n'en sait rien. Il sait seulement qu'on lui raconte des histoires.`,
        `On ne sent plus une fleur devant témoins. Si elle ne sentait rien, il faudrait le dire, ou ne pas le dire, et dans les deux cas cela ferait deux menteurs dans la pièce.`] },
      sorry: { fresh: [`{a} trouve une excuse qui peut resservir`, `Quelqu'un a laissé tomber ses excuses {à place}`], old: [`Cette année encore, l'excuse a fait le tour des maisons`, `Pardon demandé, et remis en main propre`], tell: [
        `C'est une excuse. Une fleur ordinaire demande pardon pendant quatre jours à peu près. Celle-ci continue. Alors, quand on a mal agi, on porte {name} dans l'autre maison, on la tend, et personne n'a besoin de chercher ses mots.`,
        `L'ennui, c'est {que name} reste sur l'étagère des derniers à qui on a demandé pardon. De maison en maison, on voit donc tout de suite à qui on vient de faire du tort. Les gens commencent à en être fiers.`] },
      goats: { fresh: [`{a} trouve une fleur que les chèvres ne peuvent pas tuer`, `Les chèvres ont essayé, et la fleur a gagné`], old: [`Les chèvres n'ont toujours pas renoncé à la fleur`, `La seule fleur de l'étable à chèvres`], tell: [
        `C'est une fleur pour les gens qui ont des chèvres. Ces gens-là n'avaient jamais eu de fleurs. Les chèvres la mangent de temps à autre. On la lave, on la remet en place, et de part et d'autre on a le sentiment d'avoir dit ce qu'on avait à dire.`,
        `Les jardiniers regardent {name} de haut. Ils disent que cela ne demande aucun talent. Les gens qui ont des chèvres disent que les jardiniers n'ont jamais rencontré de chèvre.`] },
    },
  },
  plunger: {
    short: [`un bâton de bois avec une coupe rouge et molle au bout`, `une hampe de bois avec, tout en bas, une bouche rouge et douce`],
    look: [
      `C'était un bon bâton bien droit, avec une coupe rouge au bout, et la coupe était molle. {a} s'est {a:appuyé|appuyée} dessus pour souffler un peu. Quand {a} est {a:reparti|repartie}, le bâton est resté. Il tenait ce qu'il avait sous lui, et il a fallu longtemps avant qu'il veuille bien en discuter.`,
      `C'était un bâton, et pas celui de n'importe qui. La hauteur y était, le poids aussi, avec en bas une cloche rouge qui ne sonnait pas. {a} l'a rapporté chez {elle a} en traversant le village, et les gens se sont écartés sans qu'on le leur demande.{?home}`,
      `{a} a appuyé le bout mou contre une porte, sans avoir de raison à donner, et a tiré. Cela a fait le bruit d'un très gros baiser. La porte est venue avec.`,
    ],
    woke: [`{when}, la chose s'est prise d'amitié pour la table, en plein souper. {p} a tiré, et il y a eu de la soupe au plafond.`, `{when}, la chose s'est collée {à p}, et il a fallu de l'eau tiède et de bonnes paroles pour la faire changer d'avis. Il en est resté une marque ronde et rouge. {p} a songé à la garder.`],
    quotes: [
      `« Ça fait un bruit quand ça lâche, dit {q}, {qage} ans. Je ne sais pas lequel de nous deux est le plus soulagé. »`,
      `« On ne se tient plus pareil, avec ça en main, dit {q}, {qage} ans. J'ai dit à mon propre frère de se mettre à genoux. »`,
      `« Ça tient à vous, dit {q}, {qage} ans. On ne peut pas en dire autant de tout le monde. »`,
      `« J'ai vu apporter ça à quatre enterrements, dit {q}, {qage} ans, et pas une fois je n'ai eu envie de rire. Enfin. Une fois. »`,
    ],
    r: {
      staff: { fresh: [`{a} trouve un bâton, et les gens s'écartent`, `Le bâton est là. Il manque la charge`], old: [`Tout le monde s'est levé quand le bâton est entré`, `De quelle charge est-ce le bâton ? Mystère`], tell: [
        `C'est le bâton d'une charge. La charge s'est perdue, mais rien qu'au bâton, on voit qu'elle était haute. Tout le monde se lève quand on l'apporte. On le porte bien droit, le bout rouge en l'air, et il faut s'être lavé.`,
        `Deux familles disent {que name} a été fait pour l'un des leurs. Ni l'une ni l'autre ne sait ce que faisait cette personne. « Elle tenait le bâton » : on n'a rien obtenu de plus.`] },
      kiss: { fresh: [`{a} se fait embrasser par un bâton`, `Une bouche au bout d'un bâton, et pas timide`], old: [`La bouche n'aime toujours pas lâcher`, `Pas contre les portes, disent les vieux`], tell: [
        `C'est une bouche au bout d'un bâton, et elle est bien seule. Elle embrasse n'importe quoi, un mur, une assiette, un homme qui dort, et ensuite elle ne veut plus arrêter. Le plus triste, c'est le bruit quand on l'y oblige.`,
        `On n'appuie jamais {name} contre une porte. Cela pourrait être une façon de frapper, dit-on, et il faudrait alors laisser entrer quelque chose.`] },
      puller: { fresh: [`{a} trouve un outil qui fait revenir les choses`, `Ce qui tombe dans un trou peut maintenant remonter`], old: [`Encore une bague de retrouvée`, `Au fond du trou et retour, grâce à un bâton`], tell: [
        `C'est pour ravoir ce qu'on a perdu. Une cuillère, une bague, une petite grenouille : si c'est tombé dans un trou, {name} le remonte, avec beaucoup d'autres choses que personne n'avait réclamées.`,
        `Il n'existe pas de façon digne de se servir {de name}. La question a été étudiée. On fait sortir les enfants, on retrousse ses manches, et après on n'en parle pas, mais le trou est dégagé.`] },
      mushroom: { fresh: [`{a} cueille un champignon qui ne lâche pas`, `Champignon rouge {à place}, très attaché`], old: [`Le seul champignon qui vous cueille`, `Il a fallu deux équipes pour le décoller de la pierre`], tell: [
        `C'est un champignon, de l'espèce haute et rouge, et il s'attache aux gens. Personne n'en a jamais mangé. Quelqu'un l'a léché une fois, pour un pari, et dit que cela a le goût d'une bêtise.`,
        `{name} n'a qu'un pied, et s'y tient mieux que bien des gens sur deux. Une fois, il est resté collé tout un hiver à la grande pierre. De l'avis général, il avait l'air installé.`] },
    },
  },
};
