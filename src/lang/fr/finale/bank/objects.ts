/**
 * What every object truly was. Only the player ever reads this.
 * `what` says what it is for. `near` sets each of the village's readings beside the truth. `woke` is a clause of its own, and
 * `stays` is for one that is still on the island at the end, and `away` takes its place where that would only be so on dry land
 * and out of doors.
 */
import type { ObjectTruth } from '../../../language.ts';

export const TRUTHS: Readonly<Record<string, ObjectTruth>> = {
  umbrella: {
    head: 'C’était un parapluie.',
    what: ['Il sert quand il pleut. Il abrite une personne, mal, et finit d’ordinaire oublié dans un train.', 'On le tient au-dessus de soi et on reste au sec du chapeau aux épaules. Il ne fait rien d’autre, et il ne le fait pas toujours.'],
    near: {
      wing: 'Le parapluie n’a jamais eu d’oiseau. Il avait un bouton.',
      house: 'On ne saurait mieux dire. Une maison pour une personne, sans plancher, que l’on promène sous la pluie.',
      mouth: 'Un parapluie se referme sur les gens, c’est exact. Il faut être juste.',
      flower: 'Un parapluie s’ouvre quand il pleut et se ferme quand il ne pleut plus. Ils l’avaient bien observé, et avaient raison sur tout, sauf sur ce que c’était.',
    },
    woke: 'il s’est ouvert tout seul', stays: 'Le parapluie prend la pluie, et il était fait pour cela.', away: 'Personne ne se tient dessous.',
  },
  mirror: {
    head: 'C’était un miroir de poche.',
    what: ['On regarde dedans et on se voit. Ils ne pouvaient pas le savoir : aucun d’eux ne s’était jamais rencontré.', 'Il montre la personne qui le tient. Il n’a pas d’avis.'],
    near: {
      aunt: 'Tous ceux qui ont regardé dedans y ont vu quelqu’un de la famille. C’est parce qu’ils étaient tous de la même famille.',
      village: 'Il y a bien un village là-dedans. C’est celui où l’on se trouve.',
      thief: 'Un miroir rend tous les visages aussitôt, et l’a toujours fait.',
      water: 'C’est plat, cela brille, et il y a quelqu’un dedans. L’idée méritait mieux.',
    },
    stays: 'Si le miroir est tourné vers le haut, il est plein de ciel.', away: 'En ce moment, il n’y a personne dedans.',
  },
  clock: {
    head: 'C’était un réveil.',
    what: ['Il était réglé sur six heures moins le quart. Personne sur l’île n’avait à être nulle part à six heures moins le quart.', 'Il compte jusqu’à douze, deux fois par jour, et crie quand on le lui a demandé.'],
    near: {
      heart: 'Le bruit y est. La différence, c’est qu’on peut le remonter.',
      elder: 'Le réveil criait une fois, puis n’avait plus rien à dire de la journée. La ressemblance est flatteuse pour les deux.',
      counter: 'Le réveil comptait. Il allait jusqu’à douze et recommençait, et il l’aurait dit à quiconque savait lire l’heure.',
      cricket: 'Les pattes étaient des aiguilles, et la figure était un cadran.',
    },
    woke: 'il a sonné', stays: 'Là-bas, il est six heures moins le quart deux fois par jour, que l’on se lève ou non.',
  },
  shoe: {
    head: 'C’était une chaussure. La gauche.',
    what: ['C’était la moitié d’une paire, et une chaussure seule ne sert à rien. Vous avez gardé l’autre.', 'Elle va au pied gauche, et ne vaut rien sans la droite, qui est toujours chez vous.'],
    near: {
      guest: 'Personne d’autre n’était en route. L’autre pied était à la maison, avec vous.',
      boat: 'Une chaussure flotte à peu près le temps qu’il faut à un rat pour le regretter.',
      step: 'La chaussure n’allait nulle part. On l’avait posée.',
      tongue: 'Une chaussure a bien une langue. C’est même ainsi que s’appelle le morceau du milieu : la languette. Ils ne pouvaient pas savoir à quel point ils avaient raison.',
    },
    stays: 'Sa pointe montre toujours quelque chose.',
  },
  globe: {
    head: 'C’était une boule à neige.',
    what: ['On la secoue et il neige. C’est tout. On en rapporte de voyage et on les pose sur une étagère.', 'C’était un village dans une boule d’eau, avec des miettes blanches en guise de neige. Elle était faite pour que les enfants la secouent et que les parents l’époussettent.'],
    near: {
      winter: 'Personne ne l’avait attrapé. Cet hiver-là a été fabriqué en usine, et très probablement en été.',
      held: 'Ce n’était aucun village en particulier. On vend le même dans quantité de villes, sous des noms différents.',
      eye: 'Il n’y avait pas de poisson. Il y avait du verre, de l’eau, et une église grande comme une dent.',
      weather: 'La boule n’a jamais changé le temps nulle part. Elle a aidé quelques personnes à mieux supporter celui qu’il faisait.',
    },
    woke: 'il a neigé dedans', stays: 'Personne ne la secoue : il fait donc beau, là-dedans.',
  },
  duck: {
    head: 'C’était un canard en plastique.',
    what: ['Il est fait pour le bain. On appuie, il couine, et les enfants ont moins peur de l’eau.', 'Il était jaune, creux et en plastique, et n’avait d’autre but que de tenir compagnie à quelqu’un dans son bain.'],
    near: {
      unsinkable: 'On ne pouvait pas couler le canard, c’est vrai. Il n’avait rien d’autre de divin.',
      smile: 'Le canard ne savait rien. Il couinait parce qu’il était creux et qu’on n’arrêtait pas d’appuyer dessus.',
      chick: 'Le canard n’allait pas grandir, et il n’était pas heureux. On l’avait peint ainsi.',
      float: 'Pour un canard, on ne saurait trouver meilleur emploi. Celui-ci flotte, et il a bien l’air d’aimer la compagnie.',
    },
    woke: 'il a couiné', stays: 'Le canard flottera, si jamais il y a là de quoi flotter.', away: 'Un canard, c’est fait pour flotter.',
  },
  glasses: {
    head: 'C’était une paire de lunettes.',
    what: ['Elles servent à lire. On les avait faites pour quelqu’un qui avait les yeux fatigués et un livre à finir.', 'Elles se posent sur le nez et rendent net ce qui est près. Elles étaient faites pour quelqu’un d’autre, comme toutes les lunettes, semble-t-il.'],
    near: {
      spare: 'C’est cela, au mot près. Il est rare que cette page n’ait rien à ajouter.',
      stare: 'Il n’y avait personne derrière. C’est ce qu’on a le moins pardonné à la chose.',
      judge: 'Des lunettes donnent l’air sage à qui les porte. Ce village n’est pas le premier à s’y être laissé prendre.',
      ponds: 'Deux verres et un fil de métal. Pour l’herbe, c’est vrai, et il faut prévenir les gens.',
    },
    stays: 'Les lunettes regardent ce qu’il y a devant elles.',
  },
  whistle: {
    head: 'C’était un sifflet d’arbitre.',
    what: ['Les arbitres en ont un. On souffle dedans, vingt-deux personnes cessent de courir et se mettent à discuter.', 'On souffle dedans quand quelqu’un a fait une faute, et tout le monde vient vous dire que non.'],
    near: {
      bird: 'Il n’y avait pas d’oiseau dedans. Il y avait une bille.',
      storm: 'Les tempêtes ne viennent pas quand on les siffle. Elles étaient déjà en route.',
      judge: 'Le sifflet sert à arrêter les gens et à leur donner mauvaise conscience. Ils n’avaient jamais vu un match de football, et ils avaient tout compris.',
      come: 'Cela marche avec les chèvres, et cela marche avec les enfants. Le sifflet, lui, était prévu pour des adultes en short.',
    },
    woke: 'quelqu’un a soufflé dedans', stays: 'Le sifflet attend que quelqu’un commette une faute.',
  },
  lens: {
    head: 'C’était une loupe.',
    what: ['Elle fait paraître plus grand ce qui est petit. Rien n’en devient plus grand.', 'On la tient au-dessus d’une petite chose pour mieux la voir, ou au-dessus d’une chose sèche pour s’en repentir.'],
    near: {
      thumb: 'Le soleil appuie bien là. N’importe quel enfant voisin d’une fourmilière aurait pu leur dire la suite.',
      large: 'Les fourmis avaient gardé leur taille. Seul le regard avait grandi.',
      torch: 'Une loupe allume des feux, et il lui faut le soleil. On cherche en vain l’erreur.',
      door: 'Tôt ou tard, tout le monde regarde des fourmis à travers une loupe. Tout le monde ne reste pas poli avec elles.',
    },
    woke: 'elle a mis le feu à quelque chose', stays: 'Par temps sec, c’est un danger pour l’herbe.', away: 'La loupe donne à ce qui est à côté d’elle plus d’importance que cela n’en a.',
  },
  musicbox: {
    head: 'C’était une boîte à musique.',
    what: ['Il y a dedans un petit cylindre hérissé de pointes. Les pointes grattent un peigne, et le peigne connaît un seul air. Celui-ci n’en savait pas tout à fait la fin.', 'On ouvre le couvercle et elle joue. On les fait pour les offrir.'],
    near: {
      choir: 'Il n’y avait personne dedans. Il y avait des pointes.',
      same: 'La chose n’essayait pas de se rappeler quoi que ce soit. Il manquait une pointe, et c’était toujours la même.',
      sleep: 'La boîte était faite pour cela. Quelque part, il y a une chambre d’enfant où elle manque.',
      bird: 'Il n’y avait pas d’oiseau. Il existe des boîtes qui en ont un, et elles coûtent plus cher.',
    },
    woke: 'elle s’est mise à jouer', stays: 'Le couvercle est fermé, et il reste deux ou trois notes dans le ressort.',
  },
  bear: {
    head: 'C’était un ours en peluche.',
    what: ['Pendant des années, quelqu’un a dormi avec lui toutes les nuits, jusqu’à être trop grand pour cela, ou jusqu’à dire qu’il l’était.', 'Il était rembourré, usé jusqu’à la trame, et quelqu’un l’avait beaucoup aimé. Vous n’avez pas dit qui.'],
    near: {
      child: 'L’ours n’a jamais été un enfant. Il était à un enfant.',
      judge: 'L’ours n’avait jamais menti. Il n’avait jamais rien dit, et on lui avait déjà confié des secrets, quelqu’un de beaucoup plus petit.',
      skin: 'C’était du tissu. Dedans, on avait mis de la sciure, et une bonne partie de l’enfance de quelqu’un.',
      guard: 'L’ours était fait pour dormir dans un lit, à côté de quelqu’un de petit. Ils lui avaient rendu son métier.',
    },
    stays: 'Un ours a l’habitude d’attendre que quelqu’un revienne se coucher.',
  },
  cards: {
    head: 'C’était un jeu de cartes.',
    what: ['Il y en avait cinquante et une. La cinquante-deuxième était déjà perdue, et c’est pourquoi vous aviez un jeu de trop.', 'Quatre couleurs, des rois et des reines, pour jouer et pour perdre de l’argent. Il en manquait une.'],
    near: {
      families: 'Il y a bien quatre familles, et elles se font la guerre sur les tables de cuisine depuis cinq cents ans.',
      debts: 'Les cartes ont toujours été un bon moyen de savoir qui doit quoi à qui.',
      halves: 'On les dessine ainsi pour que personne n’ait à les remettre à l’endroit.',
      roofs: 'C’est ce qu’on en fait quand il pleut et que quelqu’un a perdu la règle du jeu.',
    },
    stays: 'Les cartes sont là, dans le désordre.',
  },
  ball: {
    head: 'C’était une boule de bowling.',
    what: ['On y met trois doigts et on la lance vers dix quilles. Les quilles, vous ne les avez pas laissées.', 'Elle sert à renverser des choses au bout d’un parquet ciré. Puis elle revient, et on recommence.'],
    near: {
      moon: 'Les marques étaient des trous pour les doigts. Bien des gens l’avaient déjà tenue, en chaussures de location.',
      skull: 'Les trous étaient pour les doigts. La boule n’a jamais eu une seule pensée.',
      door: 'Une boule est lourde, et elle reste où on la met si le sol est plat. Une porte n’en demande guère plus.',
      roller: 'Une boule sait où elle veut aller, c’est exact. Il y a des gens qui paient à l’heure pour en discuter avec elle.',
    },
    woke: 'elle a roulé toute seule', stays: 'La boule est au point le plus bas qu’elle ait pu trouver.',
  },
  gnome: {
    head: 'C’était un nain de jardin.',
    what: ['Il était fait pour un jardin. Il pêche dans la mare s’il y en a une, et s’il n’y en a pas, il pêche quand même.', 'Il est sorti d’un moule, avec plusieurs milliers de frères, pour se tenir au bord d’une mare et avoir l’air content.'],
    near: {
      founder: 'Le nain n’a rien fondé. Il est représenté grandeur nature, et cela au moins est exact.',
      watcher: 'Le nain n’avait jamais été un homme, et il ne surveillait pas les voisins. Il surveillait son bouchon.',
      hand: 'Le nain n’a jamais demandé à manger. Tout ce qu’on a dit de lui était vrai.',
      hat: 'Le bonnet et l’homme vont ensemble. On ne les vend pas séparément.',
    },
    stays: 'Le nain pêche. Attendre ne le dérange pas.',
  },
  teeth: {
    head: 'C’était un dentier.',
    what: ['Quelqu’un l’ôtait le soir et le mettait dans un verre d’eau. Vous n’avez jamais su qui.', 'Il était pour quelqu’un qui n’avait plus de dents et souhaitait continuer à manger des pommes.'],
    near: {
      smile: 'C’était celui d’un grand-père, très probablement. Mais pas d’un grand-père à eux.',
      bite: 'On n’avait fait taire personne. Les dents avaient été retirées pour la nuit.',
      edge: 'Un dentier fait vraiment de très jolis bords de tarte. Quelqu’un, quelque part, y avait déjà pensé.',
      clap: 'Ce n’est aucune sorte de coquillage. Cela claque, en effet, si on le tient bien.',
    },
    woke: 'il a claqué', stays: 'Le dentier en sourit.',
  },
  colander: {
    head: 'C’était une passoire.',
    what: ['C’est un bol avec des trous, et c’est exprès. On y verse de l’eau avec quelque chose dedans, et on garde le quelque chose.', 'On y égoutte des choses. Elle ne fait rien d’autre, et la plupart des cuisines en ont deux.'],
    near: {
      stars: 'On peut porter une passoire sur la tête. On le fait une fois, puis quelqu’un entre dans la cuisine.',
      honest: 'Une passoire laisse partir ce qu’elle ne doit pas garder, et garde le reste. Ils l’avaient mieux comprise que la plupart de ceux qui en possèdent une.',
      eaten: 'C’est le fabricant qui a fait les trous, en rangs. Rien de ce qui mord n’est aussi soigneux.',
      rain: 'C’est bien ainsi que cela marche. Simplement, cela n’aurait dû arriver qu’à des choux.',
    },
    stays: 'Rien n’y reste longtemps.',
  },
  key: {
    head: 'C’était une clé.',
    what: ['Elle ouvre une porte. La porte n’est pas du tout du côté de l’île.', 'Quelque part, une porte est fermée depuis très longtemps à cause d’elle.'],
    near: {
      hole: 'La clé voulait bien retourner dans un trou. Là-dessus, ils avaient raison, et ils s’étaient trompés d’île.',
      half: 'L’autre moitié est une porte.',
      spoon: 'Une clé entre, c’est vrai. Les médecins le déconseillent.',
      comb: 'Comme peigne, une clé est vraiment très mauvaise.',
    },
    stays: 'La clé n’ouvre rien à des lieues à la ronde.',
  },
  cone: {
    head: 'C’était un cône de chantier.',
    what: ['Il veut dire que plus loin on répare quelque chose, et qu’il faut faire le tour. Personne ne sait jamais quoi.', 'Quelqu’un de pressé le pose sur une route, et il y reste des mois.'],
    near: {
      warning: 'C’était un avertissement, et personne ne savait de quoi. C’est le cas de presque tous.',
      hat: 'La nuit, les étudiants rentrent chez eux avec cela sur la tête. Personne d’important n’est jamais venu le réclamer.',
      horn: 'Cela marche très bien. Des voisins ont demandé qu’on arrête.',
      hill: 'C’est orange, et la pente devient raide vers le haut. Ils avaient saisi l’essentiel.',
    },
    stays: 'Les chèvres font le tour.', away: 'Le cône n’avertit personne de rien.',
  },
  compass: {
    head: 'C’était une boussole.',
    what: ['L’aiguille montre le nord. C’est la seule chose qu’elle sache.', 'Elle montre le nord aux gens perdus. Pour tout le reste, elle ne peut rien.'],
    near: {
      homesick: 'Un endroit lui manque, c’est vrai. C’est le nord, et rien ne l’en fera démordre.',
      finger: 'La boussole montrait le nord. Il y avait une maison sur le chemin.',
      boat: 'Ils avaient mis la boussole dans un bateau, où est sa place, et avaient remarqué qu’elle ne se laissait pas commander. Il leur manquait une semaine ou deux pour comprendre.',
      shy: 'Personne n’allait jamais tirer avec. La boussole montrait, voilà tout.',
    },
    woke: 'elle a tourné d’un coup', stays: 'La boussole montre le nord, que quelqu’un regarde ou non.',
  },
  cube: {
    head: 'C’était un cube casse-tête.',
    what: ['On mélange les couleurs, puis on les remet en ordre. Cela prend dix secondes, ou le reste de la vie.', 'Il était en ordre quand vous l’avez laissé. Cela ne dure jamais.'],
    near: {
      families: 'Il y a bien six familles, et chacune a son mur. Certains les font toutes rentrer en dix secondes, et n’en sont pas plus heureux.',
      order: 'C’était en ordre, et quelqu’un y a touché. C’est exactement ce qui s’est passé, et ce qui se passe toujours.',
      quiet: 'C’est pour cela qu’on l’achète.',
      fields: 'Ce n’était le plan de rien du tout. Cela dit, c’est fait de petits carrés, et on se fâche volontiers pour des carrés.',
    },
    woke: 'il s’est remis en ordre sur une face', stays: 'Le cube n’est pas plus mélangé qu’avant.',
  },
  photo: {
    head: 'C’était une photo de mariage.',
    what: ['Deux personnes se sont mariées, et onze autres ont cessé de bouger un instant pour qu’on puisse le prouver.', 'Onze invités, par un jour de froid, à qui l’on dit de ne plus bouger. Vous n’en connaissez aucun.'],
    near: {
      day: 'Une photo est faite pour cela. C’était le jour de quelqu’un d’autre, mais il s’est gardé.',
      waiting: 'Les invités attendaient le photographe. Il avait demandé d’en faire encore une.',
      witness: 'Les invités étaient témoins. Simplement, ce n’était pas pour ce marché-là qu’ils étaient venus.',
      cousins: 'C’étaient les cousins de quelqu’un. Il y en a toujours quelques-uns, et ils sont toujours au bout du rang.',
    },
    stays: 'Dedans, personne n’a bougé.',
  },
  sign: {
    head: 'C’était un panneau stop.',
    what: ['Il se tient au croisement de deux routes et dit aux gens de s’arrêter. Personne ne l’a jamais remercié.', 'On le met où les routes se croisent, pour que l’on regarde des deux côtés. On lui a toujours obéi, sauf les gens en retard.'],
    near: {
      sun: 'Le panneau était rouge et au bout d’un poteau. Le soleil n’y était pour rien.',
      order: 'Le panneau se fâche contre qui continue de marcher. C’est exactement l’idée, et personne n’a eu à leur expliquer.',
      table: 'On y tient à huit, c’est vrai. Rien n’avait été prévu pour la soupe.',
      leaf: 'Le panneau ne tombait jamais parce qu’il tenait par deux boulons.',
    },
    stays: 'Le panneau dit toujours à tout le monde de s’arrêter.',
  },
  suitcase: {
    head: 'C’était une valise.',
    what: ['Elle était fermée à clé quand vous l’avez eue, et fermée à clé quand vous l’avez laissée. Vous n’avez jamais su non plus.', 'On y met ses vêtements et on s’en va. La personne qui avait fait celle-ci n’est jamais revenue la chercher.'],
    near: {
      house: 'Personne n’habitait dedans. Mais toute une maison peut tenir dans une valise, et il y a des gens qui ont dû essayer.',
      mouth: 'Quelqu’un avait fermé la valise après avoir vu l’intérieur. C’est le cas de toutes.',
      seat: 'Avant de partir, on s’assied dessus, c’est exact. C’est le plus souvent pour la fermer.',
      present: 'Peut-être bien. Personne n’est d’accord parce que personne ne sait, et vous non plus.',
    },
    woke: 'quelque chose a bougé dedans', stays: 'Ce qu’il y a dedans y est toujours.',
  },
  phone: {
    head: 'C’était un téléphone portable.',
    what: ['Il sert à parler à des gens qui sont ailleurs. Il lui restait quatre pour cent.', 'Il sert à ne jamais être seul. Il lui restait quatre pour cent, puis ce fut une pierre très lisse.'],
    near: {
      night: 'C’est noir, cela tient dans la main, et les gens regardent dedans quand ils ne dorment pas. Ils avaient compris tout cela rien qu’en le tenant.',
      caller: 'C’est peut-être bien vous que le téléphone appelait. Vous l’aviez laissé sur une île.',
      pet: 'Un téléphone aime qu’on le caresse d’un doigt, et devient froid quand on le laisse. Tout est exact.',
      board: 'C’est une très bonne planche pour un oignon. Le téléphone avait assisté à bien des réunions, et n’avait jamais été aussi utile.',
    },
    woke: 'il s’est allumé', stays: 'Le téléphone a un appel en absence.',
  },
  tape: {
    head: 'C’était un mètre ruban.',
    what: ['Il y en a cinq mètres, sur un ressort. Il sert à découvrir que l’étagère n’entrera pas.', 'Il mesure, puis il rentre chez lui à toute vitesse en emportant un peu de peau.'],
    near: {
      measurer: 'Le mètre savait vraiment la taille de tout. C’était écrit dessus d’un bout à l’autre.',
      snake: 'Le mètre rentre chez lui dès qu’on le lâche. Le ressort est fort, et n’a rien contre vous.',
      arm: 'C’est la définition d’une mesure. Des rois ont payé des bureaux entiers pour en arriver là.',
      tongue: 'Il n’y avait pas de grenouille. Il y avait une petite boîte en acier, et elle ne tenait pas moins à sa langue.',
    },
    woke: 'il s’est refermé d’un coup sec', stays: 'Le ruban a cinq mètres de long, et personne là-bas ne peut le prouver.',
  },
  cushion: {
    head: 'C’était un coussin péteur.',
    what: ['On le pose sur une chaise et on attend quelqu’un de respectable.', 'Il fait un seul bruit, quand on s’assied dessus. Il n’a jamais manqué d’être drôle, et jamais pour la personne assise.'],
    near: {
      breath: 'Ce n’était que de l’air. D’autres l’ont écouté tête baissée, mais c’était pour ne pas rire.',
      insult: 'Le coussin dit la même chose de tout le monde. C’est en cela qu’il est juste.',
      answer: 'Le coussin n’a qu’une réponse, et elle convient à la plupart des questions.',
      chair: 'C’est exactement cela. Le coussin a été inventé pour que toute une pièce sache qui vient de s’asseoir.',
    },
    woke: 'il s’est exprimé', stays: 'Personne n’est assis dessus.',
  },
  flower: {
    head: 'C’était une fleur en plastique.',
    what: ['Elle était faite pour ressembler à une fleur, vue de l’autre bout d’un restaurant.', 'Elle n’a besoin ni d’eau, ni de soleil, ni de remerciements. On l’avait faite pour épargner de la peine à quelqu’un.'],
    near: {
      stayed: 'On avait dispensé la fleur de mourir parce qu’elle n’avait jamais vécu. L’arrangement est honnête.',
      liar: 'La fleur mentait en se disant fleur. C’était tout, et ils l’avaient démasquée.',
      sorry: 'C’est pour cela qu’on en achète, tard, sur le chemin du retour.',
      goats: 'Aucune chèvre n’en est jamais venue à bout.',
    },
    stays: 'La fleur est toujours en fleur.',
  },
  plunger: {
    head: 'C’était une ventouse.',
    what: ['Elle sert quand l’eau ne veut plus descendre. Elle était neuve, et vous avez pris soin de le préciser.', 'Elle sert à déboucher ce qui est bouché. Elle n’avait jamais servi. Gardez cela en tête pendant la suite.'],
    near: {
      staff: 'La charge en question est celle de la personne qui entre et s’en occupe. On la respecte partout, et personne n’en veut.',
      kiss: 'Une ventouse n’aime pas lâcher prise. C’est la seule chose qu’elle fasse bien.',
      puller: 'Une ventouse fait revenir ce qui est parti dans un trou. Ici, rien à rectifier.',
      mushroom: 'Une ventouse s’attache aux gens. Elle s’attache à tout ce qui est plat.',
    },
    woke: 'elle s’est collée à quelque chose', stays: 'La ventouse tient bon.',
  },
};
