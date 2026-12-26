/** Objects in French: what each one truly is, which only the player is told, and what the village takes it for. */

/** With their article, "le" or "la", so that it can melt into the word before it, and the same with "un" or "une". */
export const OBJECTS: Readonly<Record<string, readonly [the: string, a: string]>> = {
  umbrella: ['le parapluie', 'un parapluie'], mirror: ['le miroir de poche', 'un miroir de poche'], clock: ['le réveil', 'un réveil'], shoe: ['la chaussure gauche', 'une chaussure gauche'], globe: ['la boule à neige', 'une boule à neige'],
  duck: ['le canard en plastique', 'un canard en plastique'], glasses: ['la paire de lunettes', 'une paire de lunettes'], whistle: ['le sifflet d’arbitre', 'un sifflet d’arbitre'], lens: ['la loupe', 'une loupe'], musicbox: ['la boîte à musique', 'une boîte à musique'],
  bear: ['l’ours en peluche', 'un ours en peluche'], cards: ['le jeu de cartes', 'un jeu de cartes'], ball: ['la boule de bowling', 'une boule de bowling'], gnome: ['le nain de jardin', 'un nain de jardin'], teeth: ['le dentier', 'un dentier'],
  colander: ['la passoire', 'une passoire'], key: ['la clé', 'une clé'], cone: ['le cône de chantier', 'un cône de chantier'], compass: ['la boussole', 'une boussole'], cube: ['le cube casse-tête', 'un cube casse-tête'],
  photo: ['la photo de mariage', 'une photo de mariage encadrée'], sign: ['le panneau stop', 'un panneau stop'], suitcase: ['la valise fermée à clé', 'une valise fermée à clé'], phone: ['le téléphone portable', 'un téléphone portable'], tape: ['le mètre ruban', 'un mètre ruban'],
  cushion: ['le coussin péteur', 'un coussin péteur'], flower: ['la fleur en plastique', 'une fleur en plastique'], plunger: ['la ventouse', 'une ventouse'],
};

export interface Reading {
  /** What the village calls it, with its article. The finale looks for exactly these words in what was printed. */
  name: string;
  /** It is feminine, and its article does not show it: l’Oreille. After "la" there is no need for this. */
  f?: true;
  /** What it is taken for: it follows "c’est". */
  gloss: string;
  /**
   * What nobody may do, what everybody must do: after "personne ne doit" and "il faut". Where the thing is spoken of there are two ways to say it,
   * [l’ouvrir|ouvrir {x}]: with a pronoun, and with whatever the village calls it. `{de x}`, `{à x}` and `{que x}` melt.
   */
  ban?: string; duty?: string;
  /** The feast, with its article, and what the village does at it. It follows "le village" and "on", so there is no "il", "son" or "lui" for the village in it. Marked as above. */
  feast?: { name: string; act: string };
}
/** By the keys of `src/engine/objects.ts`. */
export const READINGS: Readonly<Record<string, Readonly<Record<string, Reading>>>> = {
  umbrella: {
    wing: { name: 'l’Aile de Nuit', f: true, gloss: 'l’aile d’un oiseau qui n’est pas revenu la chercher', duty: 'regarder en l’air avant de sortir de la maison', feast: { name: 'le Jour des Ailes', act: 'monte sur la colline et reste debout, les bras ouverts' } },
    house: { name: 'la Plus Petite Maison', gloss: 'une maison pour une seule personne, sans plancher', duty: 'frapper avant de parler à qui se tient [dessous|sous {x}]' },
    mouth: { name: 'la Gueule Noire', gloss: 'une gueule qui se referme sur qui la tient', ban: '[l’ouvrir|ouvrir {x}] sous un toit' },
    flower: { name: 'la Fleur de Pluie', gloss: 'une fleur qui ne s’ouvre que par mauvais temps', feast: { name: 'la Première Éclosion', act: 'sort sous la pluie, exprès' } },
  },
  mirror: {
    aunt: { name: 'la Tante aux Aguets', gloss: 'une tante morte, qui regarde dehors dès que la famille regarde dedans', duty: '[la saluer|saluer {x}] par son nom avant la soupe du matin', feast: { name: 'la Visite à la Tante', act: 'fait la queue pour être regardé' } },
    village: { name: 'le Village Gaucher', gloss: 'une lucarne sur un village comme le nôtre, où tout le monde est gaucher', duty: 'faire signe avant les autres', feast: { name: 'le Jour des Voisins', act: 'fait tout de la main gauche' } },
    thief: { name: 'le Preneur de Visages', gloss: 'une chose qui prend un visage et le rend à l’envers', ban: 'bâiller [en face|devant {x}]' },
    water: { name: 'l’Eau Debout', f: true, gloss: 'un morceau d’étang qu’on ne peut pas renverser' },
  },
  clock: {
    heart: { name: 'le Cœur Bruyant', gloss: 'le cœur de quelqu’un qui était pressé', duty: 'ne plus bouger pendant [qu’il compte|que {x} compte]', feast: { name: 'la Nuit Battante', act: 'tape sur les tables jusqu’au matin' } },
    elder: { name: 'le Petit Ancien', gloss: 'un tout petit ancien, qui crie une fois et se tait le reste de la journée', duty: 'cesser toute dispute quand [il crie|{x} crie]' },
    counter: { name: 'la Chose qui Compte', gloss: 'quelque chose qui compte, et qui ne veut pas dire quoi', ban: 'demander combien il en reste' },
    cricket: { name: 'le Grillon Rond', gloss: 'un grillon qui a les deux pattes sur la figure', feast: { name: 'le Matin du Grillon', act: 'se lève tôt et le regrette' } },
  },
  shoe: {
    guest: { name: 'le Visiteur à Cloche-Pied', gloss: 'tout ce qui est arrivé jusqu’ici de quelqu’un d’important', duty: 'laisser une place libre à côté [de lui|{de x}], près de la porte', feast: { name: 'la Fête de l’Autre Pied', act: 'va à cloche-pied jusqu’à la source' } },
    boat: { name: 'le Bateau à Lacets', gloss: 'un bateau pour quelque chose de la taille d’un rat' },
    step: { name: 'le Pas Tout Seul', gloss: 'un seul pas de quelqu’un qui marche encore', ban: '[le poser|poser {x}] la pointe vers une maison' },
    tongue: { name: 'la Bonne Écouteuse', gloss: 'une bête tout en langue, qui ne coupe jamais la parole', duty: '[lui annoncer|annoncer {à x}] les mauvaises nouvelles en premier' },
  },
  globe: {
    winter: { name: 'l’Hiver sous Couvercle', gloss: 'un hiver que quelqu’un a attrapé, et sur lequel on a refermé le couvercle', duty: '[le poser|poser {x}] tout doucement', feast: { name: 'la Secousse', act: '[le secoue|secoue {x}] une fois et attend de voir ce qui tombe' } },
    held: { name: 'le Village dans la Main', gloss: 'notre propre village, vu par qui le tient dans la main', ban: 'secouer une chose qui a des gens dedans' },
    eye: { name: 'le Poisson des Neiges', gloss: 'l’œil d’un poisson qui a vu la neige', feast: { name: 'le Jour de l’Œil', act: 'fixe la mer jusqu’à ce qu’elle détourne les yeux' } },
    weather: { name: 'le Petit Mauvais Temps', gloss: 'un faiseur de temps qui n’a jamais réussi qu’à l’intérieur' },
  },
  duck: {
    unsinkable: { name: 'le Coule-Jamais', gloss: 'un tout petit dieu de la mer, qui n’a pas sombré une seule fois', duty: '[le faire flotter|faire flotter {x}] avant qu’une barque sorte', feast: { name: 'le Jour du Flottage', act: '[le met|met {x}] à l’eau et applaudit quand ça flotte' } },
    smile: { name: 'le Témoin Jaune', gloss: 'un oiseau qui sait quelque chose, et qui couine au lieu de le dire', ban: 'rire au bord de l’eau' },
    chick: { name: 'le Poussin Patient', gloss: 'un poussin qui a cessé de grandir parce qu’il était heureux', feast: { name: 'la Veille de l’Éclosion', act: 'reste assis sans bouger, l’air très fier' } },
    float: { name: 'le Flotteur Sociable', gloss: 'une marque pour les filets, faite par quelqu’un qui aimait la compagnie' },
  },
  glasses: {
    spare: { name: 'la Figure de Rechange', gloss: 'une deuxième paire d’yeux, pour quand la première est fatiguée' },
    stare: { name: 'le Regard Fixe', gloss: 'un visage dont on a tout enlevé, sauf le regard', ban: '[le laisser|laisser {x}] en face d’un lit' },
    judge: { name: 'le Nez Sage', gloss: 'une chose qui rend sage le nez qui la porte', duty: '[le porter|porter {x}] pour donner son avis', feast: { name: 'le Jour des Avis', act: 'laisse chacun [le porter|porter {x}] et avoir raison un moment' } },
    ponds: { name: 'l’Étang Sec', gloss: 'une paire d’étangs sur pattes, qui peut mettre le feu à l’herbe', feast: { name: 'le Midi de l’Étang', act: 'allume une seule pipe au soleil et applaudit' } },
  },
  whistle: {
    bird: { name: 'l’Oiseau sans Oiseau', gloss: 'la voix d’un oiseau, gardée quand l’oiseau n’en a plus eu besoin', duty: '[lui répondre|répondre {à x}] quand il n’y a personne d’autre' },
    storm: { name: 'l’Appelle-Tempête', gloss: 'la chose qui dit aux tempêtes où nous habitons', ban: 'souffler dans une chose qui n’a rien demandé' },
    judge: { name: 'le Juge-Pouce', gloss: 'un juge gros comme le pouce, qui n’a qu’un seul avis', duty: 's’arrêter dès [qu’il se fait entendre|que {x} se fait entendre], et prendre l’air coupable', feast: { name: 'la Grande Halte', act: 's’arrête sur place et se dispute pour savoir pourquoi' } },
    come: { name: 'le Viens-Ici', gloss: 'une façon d’appeler les chèvres, qui vaut aussi pour les enfants' },
  },
  lens: {
    thumb: { name: 'le Pouce du Soleil', gloss: 'l’endroit où le soleil appuie', duty: '[le garder|garder {x}] sous un linge quand il n’y a personne à brûler', feast: { name: 'le Midi du Pouce', act: 'brûle une feuille d’arbre, et rien d’autre' } },
    large: { name: 'le Grossisseur', gloss: 'une chose qui fait grossir les fourmis, et qu’il faut arrêter', ban: '[lui montrer une fourmi|montrer une fourmi {à x}]' },
    torch: { name: 'la Torche Froide', gloss: 'une torche qu’il faut nourrir de soleil' },
    door: { name: 'la Porte des Fourmis', gloss: 'une porte sur le pays des fourmis, trop petite pour servir', feast: { name: 'le Jour des Fourmis', act: 'se couche à plat ventre et reste poli avec les fourmis' } },
  },
  musicbox: {
    choir: { name: 'le Chœur Enfermé', gloss: 'un chœur de toutes petites personnes qui ne savent qu’une chanson', duty: 'fredonner la dernière note à [sa place|la place {de x}]', feast: { name: 'la Nuit du Couvercle', act: 'chante une seule chanson jusqu’à ce que quelqu’un supplie d’arrêter' } },
    same: { name: 'la Chanson Têtue', gloss: 'quelqu’un qui essaie de se rappeler quelque chose, encore et encore', ban: 'fredonner en même temps [qu’elle|que {x}]' },
    sleep: { name: 'la Boîte à Dormir', gloss: 'une boîte à endormir les bébés, et certains adultes' },
    bird: { name: 'l’Oiseau en Boîte', gloss: 'un oiseau à qui la boîte a plu, et qui est resté', feast: { name: 'la Seule Danse', act: 'danse la seule danse qui aille avec' } },
  },
  bear: {
    child: { name: 'l’Enfant Trop Sage', gloss: 'un enfant qui a été sage si longtemps que ça lui est resté', duty: '[lui dire bonsoir|dire bonsoir {à x}]', feast: { name: 'le Troisième Anniversaire', act: '[lui fête|fête {à x}] son anniversaire, toujours le troisième' } },
    judge: { name: 'le Juge Rembourré', gloss: 'la seule personne de l’île qui n’ait jamais menti', duty: '[lui dire la vérité|dire la vérité {à x}] quand on l’apporte sur la table' },
    skin: { name: 'la Peau Habitée', gloss: 'la peau de quelque chose, avec autre chose dedans', ban: 'dormir le dos tourné [de son côté|{à x}]' },
    guard: { name: 'le Garde-Berceau', gloss: 'un poids pour tenir les couvertures sur les bébés' },
  },
  cards: {
    families: { name: 'le Village Plat', gloss: 'un village de quatre familles qui ne se parlent plus depuis des années', duty: 'tenir les quatre familles séparées pour la nuit', feast: { name: 'le Grand Mélange', act: 's’assoit à côté des gens qu’on ne supporte pas' } },
    debts: { name: 'le Livre des Dettes', gloss: 'le compte de qui doit quoi, d’une écriture que personne ne sait lire', duty: '[en montrer une page|montrer une page {de x}] avant d’emprunter' },
    halves: { name: 'la Mauvaise Moitié', gloss: 'une troupe de gens qu’on a coupés en deux et recollés à la mauvaise moitié', ban: 'retourner une chose posée face contre table' },
    roofs: { name: 'le Village d’Intérieur', gloss: 'un village à construire au sec quand il pleut', feast: { name: 'le Long Souffle', act: 'bâtit une tour [avec|avec {x}] et retient son souffle' } },
  },
  ball: {
    moon: { name: 'la Lune Tombée', gloss: 'une lune qui est tombée, avec la marque des doigts qui la tenaient', duty: '[la couvrir|couvrir {x}] les nuits sans lune', feast: { name: 'la Nuit du Lever', act: '[la soulève|soulève {x}] une main plus haut que l’an dernier' } },
    skull: { name: 'la Tête à Trois Trous', gloss: 'la tête de quelqu’un qui n’avait pas grand-chose à espérer', ban: 'mettre le doigt dans un trou creusé par un autre' },
    door: { name: 'la Pierre de Porte', gloss: 'une pierre qui décide si une porte est ouverte' },
    roller: { name: 'la Pierre qui Descend', gloss: 'une pierre qui sait où elle veut aller', feast: { name: 'le Jour de la Dégringolade', act: '[la lâche|lâche {x}] en haut de la colline et court' } },
  },
  gnome: {
    founder: { name: 'le Petit Fondateur', gloss: 'un des fondateurs, grandeur nature', duty: '[le saluer|saluer {x}] en allant aux champs', feast: { name: 'la Fête du Petit Fondateur', act: 'marche à genoux, par respect' } },
    watcher: { name: 'le Voisin d’Argile', gloss: 'un homme changé en argile pour avoir trop regardé le jardin des autres', ban: '[lui tourner le dos|tourner le dos {à x}]' },
    hand: { name: 'le Valet de Champ', gloss: 'un valet de ferme qui n’a jamais demandé à manger' },
    hat: { name: 'le Bonnet Rouge', gloss: 'un bonnet rouge, avec un homme au bout', feast: { name: 'le Jour du Bonnet', act: 'se met du rouge sur la tête et pêche dans les fossés à sec' } },
  },
  teeth: {
    smile: { name: 'le Sourire de Grand-Père', gloss: 'un sourire qu’un ancêtre a laissé à la famille', duty: '[lui rendre la politesse|rendre la politesse {à x}], toutes dents dehors', feast: { name: 'le Long Sourire', act: 'sourit depuis la soupe du matin jusqu’à en avoir mal' } },
    bite: { name: 'la Bouche sans Fin', gloss: 'ce qui reste de quelqu’un qui ne voulait pas se taire', ban: 'parler la bouche pleine là où [elle entend|{x} entend]' },
    edge: { name: 'le Pince-Tourte', gloss: 'un outil pour fermer les tourtes' },
    clap: { name: 'le Claqueur Rose', gloss: 'un coquillage rose qui claque quand il est content', feast: { name: 'le Jour du Claquement', act: '[lui pose|pose {à x}] des questions et compte les coups' } },
  },
  colander: {
    stars: { name: 'le Casque aux Étoiles', gloss: 'le ciel de la nuit, fait pour être porté', duty: 's’incliner devant qui [le porte|porte {x}]', feast: { name: 'la Lampe sous le Casque', act: 'met une lampe [dessous|sous {x}] et nomme les étoiles de travers' } },
    honest: { name: 'le Bol Honnête', gloss: 'un bol qui ne garde pas ce qui ne lui revient pas' },
    eaten: { name: 'le Bol Mordu', gloss: 'un bol dont quelque chose est sorti en le mangeant', ban: 'servir de la soupe à quelqu’un en deuil' },
    rain: { name: 'le Bol à Pluie', gloss: 'un bol pour faire un peu de pluie', feast: { name: 'la Fête de la Petite Pluie', act: 'passe [dessous|sous {x}] un par un et se plaint du temps' } },
  },
  key: {
    hole: { name: 'la Dernière Dent', gloss: 'la dernière dent de l’île, qu’il faudra bien remettre en place', duty: '[l’essayer|essayer {x}] dans tous les trous qu’on trouve', feast: { name: 'le Jour des Trous', act: '[l’essaie|essaie {x}] dans tous les trous de l’île et rentre à la maison' } },
    half: { name: 'la Moitié Manquante', gloss: 'une moitié de quelque chose, et l’autre moitié n’est pas sur cette île', ban: 'reboucher un trou sans regarder dedans' },
    spoon: { name: 'la Cuillère à Oreilles', gloss: 'une cuillère pour les oreilles' },
    comb: { name: 'le Mauvais Peigne', gloss: 'un peigne pour quelqu’un qui a trois cheveux', feast: { name: 'la Fête des Trois Cheveux', act: 'peigne l’homme le plus chauve de l’île' } },
  },
  cone: {
    warning: { name: 'l’Avertissement', gloss: 'un avertissement, et personne ne sait à propos de quoi', ban: 'passer à gauche [de lui|{de x}]' },
    hat: { name: 'le Haut Chapeau', gloss: 'le chapeau de quelqu’un d’important, qui voudra le récupérer', duty: 'ôter son propre chapeau devant [lui|{x}]', feast: { name: 'la Garde du Chapeau', act: 'attend le propriétaire sur la plage jusqu’au souper' } },
    horn: { name: 'la Corne à Crier', gloss: 'une corne pour dire aux gens ce qu’ils n’ont pas demandé' },
    hill: { name: 'la Colline Orange', gloss: 'une montagne pour débutants', feast: { name: 'la Montée Facile', act: '[l’enjambe|enjambe {x}] et se fait féliciter' } },
  },
  compass: {
    homesick: { name: 'l’Aiguille au Mal du Pays', f: true, gloss: 'une écharde à qui il manque un endroit', duty: 'dormir les pieds du côté [qu’elle montre|que montre {x}]', feast: { name: 'la Fête Penchée', act: 'se penche du côté [qu’elle montre|que montre {x}] et songe à partir' } },
    finger: { name: 'le Doigt Accusateur', gloss: 'un doigt qui montre toujours la même maison', ban: 'se tenir là [où il pointe|où pointe {x}]' },
    boat: { name: 'l’Écharde Butée', f: true, gloss: 'une écharde qui ne sert à rien une fois à terre et ne veut pas l’entendre' },
    shy: { name: 'la Flèche Timide', gloss: 'une flèche qui n’a jamais trouvé le courage', feast: { name: 'le Jour de la Flèche', act: '[l’encourage|encourage {x}]' } },
  },
  cube: {
    families: { name: 'la Maison Agitée', gloss: 'une maison de six familles qu’on n’arrive pas à faire rentrer chacune chez elle', duty: '[la tourner|tourner {x}] une fois et passer la chose au voisin', feast: { name: 'la Nuit du Quart de Tour', act: '[la passe|passe {x}] de main en main, un tour chacun, et aggrave les choses' } },
    order: { name: 'la Chose Défaite', gloss: 'une chose qui était en ordre jusqu’à ce que quelqu’un y touche', ban: 'réparer ce qu’on n’a pas dérangé' },
    quiet: { name: 'le Faiseur de Silence', gloss: 'une chose à donner aux gens qui parlent trop' },
    fields: { name: 'le Plan de Travers', gloss: 'un plan des champs, dessiné par quelqu’un qui en avait seulement entendu parler', feast: { name: 'la Fête des Champs à Couvert', act: 'se dispute pour savoir quel carré est à qui' } },
  },
  photo: {
    day: { name: 'le Jour Gardé', gloss: 'un jour que quelqu’un a réussi à garder', duty: 'souhaiter bien du bonheur aux deux du milieu', feast: { name: 'la Noce Immobile', act: 'se range sur deux rangs et ne bouge plus' } },
    waiting: { name: 'l’Attente des Onze', f: true, gloss: 'un groupe de onze personnes qui attendent quelque chose derrière nous', ban: 'rester sans bouger à plusieurs' },
    witness: { name: 'le Témoin Muet', gloss: 'une rangée de onze témoins qu’on peut amener à n’importe quel accord', duty: 'faire ses promesses devant [lui|{x}]' },
    cousins: { name: 'la Planche aux Cousins', gloss: 'une famille de cousins venus d’un pays plat', feast: { name: 'le Souper des Cousins', act: 'met onze petites assiettes et mange les restes' } },
  },
  sign: {
    sun: { name: 'le Soleil sur Pied', gloss: 'le soleil du soir, décroché et mis au bout d’une perche', duty: 's’arrêter devant [lui|{x}], puis repartir', feast: { name: 'le Jour Debout', act: 's’arrête [devant|devant {x}], regarde des deux côtés et rentre à la maison' } },
    order: { name: 'la Face Rouge', gloss: 'une figure en colère contre tous ceux qui continuent de marcher', ban: 'passer devant [elle|{x}] sans attendre' },
    table: { name: 'la Table Unijambiste', gloss: 'une table pour huit, avec un seul pied' },
    leaf: { name: 'la Feuille de Fer', gloss: 'la seule feuille d’un arbre qui prenait son travail au sérieux', feast: { name: 'la Chute de la Feuille', act: 'attend [qu’elle tombe|que {x} tombe], ce qui n’est pas encore arrivé' } },
  },
  suitcase: {
    house: { name: 'la Maison du Petit Absent', gloss: 'la maison de quelqu’un de petit, qui est sorti', duty: '[y frapper|frapper {à x}]', feast: { name: 'la Nuit des Coups à la Porte', act: 'frappe, attend, et rentre à la maison sans rien demander de plus' } },
    mouth: { name: 'la Chose Refermée', gloss: 'une chose refermée par des gens qui avaient vu l’intérieur', ban: 'demander ce qu’il y a [dedans|dans {x}]' },
    seat: { name: 'le Banc à Poignée', gloss: 'un banc pour les gens qui sont sur le point de partir' },
    present: { name: 'le Cadeau de Personne', gloss: 'un cadeau, sans qu’on arrive à s’entendre sur le destinataire', feast: { name: 'le Jour de Pas Encore', act: 'va presque jusqu’à [l’ouvrir|ouvrir {x}]' } },
  },
  phone: {
    night: { name: 'la Dalle de Nuit', gloss: 'un morceau de nuit, taillé à la grandeur d’une main', duty: '[la regarder|regarder {x}] en silence pendant les repas', feast: { name: 'la Fête des Têtes Baissées', act: 's’assoit en rond, baisse la tête et ne dit rien' } },
    caller: { name: 'l’Appel sans Réponse', gloss: 'une chose qui a appelé quelqu’un, et à qui on n’a pas répondu', ban: 'laisser une question sans réponse après la tombée de la nuit' },
    pet: { name: 'la Bête Froide', gloss: 'une bête qui aime qu’on la caresse d’un seul doigt', duty: '[la caresser|caresser {x}] avant d’aller au lit' },
    board: { name: 'la Planche à l’Oignon', gloss: 'une très bonne planche, pour couper un seul oignon' },
  },
  tape: {
    measurer: { name: 'le Mesureur Jaune', gloss: 'un serpent qui sait la taille de tout', duty: 'se faire mesurer chaque printemps', feast: { name: 'le Jour en Long', act: 'se couche par ordre de taille' } },
    snake: { name: 'le Serpent Pressé', gloss: 'un serpent qui rentre chez lui dès qu’on le lâche', ban: 'lâcher avant l’autre' },
    arm: { name: 'le Bras Juste', gloss: 'un bras qui a la même longueur, à qui qu’il appartienne', duty: '[s’en servir|se servir {de x}] quand on partage un champ' },
    tongue: { name: 'la Langue Jaune', gloss: 'une langue qui cherche le reste de la grenouille', feast: { name: 'le Jour des Langues', act: 'tire la langue et compare' } },
  },
  cushion: {
    breath: { name: 'le Souffle en Sac', gloss: 'un sac qui garde les dernières paroles de quelqu’un', duty: 's’asseoir lentement', feast: { name: 'la Fête des Dernières Paroles', act: '[l’écoute|écoute {x}], la tête basse' } },
    insult: { name: 'la Voix d’en Dessous', gloss: 'une voix qui dit ce qu’elle pense de qui s’assoit', ban: 's’asseoir avant l’ancien' },
    answer: { name: 'la Réponse de l’Ancien', gloss: 'un conseiller qui répond la même chose à tout', feast: { name: 'la Nuit des Conseils', act: '[lui pose|pose {à x}] une seule question, difficile, et accepte la réponse' } },
    chair: { name: 'la Cloche à Chaise', gloss: 'une cloche pour savoir qui est assis où' },
  },
  flower: {
    stayed: { name: 'la Fleur Restée', gloss: 'la seule fleur qu’on ait dispensée de mourir', duty: '[l’arroser|arroser {x}], bien que personne ne l’ait demandé', feast: { name: 'la Fête de la Dispensée', act: '[la remercie|remercie {x}] d’être encore venue' } },
    liar: { name: 'la Fleur Menteuse', gloss: 'une fleur qui ment à propos de quelque chose', ban: 'sentir une fleur devant témoins' },
    sorry: { name: 'l’Excuse Qui Ressert', f: true, gloss: 'une excuse qui peut servir plusieurs fois', duty: '[la tendre|tendre {x}] quand on demande pardon', feast: { name: 'le Jour des Excuses', act: '[la passe|passe {x}] de main en main jusqu’à ce que personne ne sache plus pour quoi' } },
    goats: { name: 'la Fleur Anti-Chèvre', gloss: 'une fleur pour les maisons qui ont des chèvres' },
  },
  plunger: {
    staff: { name: 'le Bâton de Charge', gloss: 'le bâton d’une charge que personne n’occupe plus', duty: 'se lever quand on [l’apporte|apporte {x}]', feast: { name: 'la Tournée du Bâton', act: '[le porte|porte {x}] une fois autour du village et salue' } },
    kiss: { name: 'l’Embrasse-Tout', gloss: 'une bouche au bout d’un bâton, qui n’aime pas lâcher', ban: '[l’appuyer|appuyer {x}] contre une porte' },
    puller: { name: 'le Tire-Perdu', gloss: 'un outil pour reprendre ce qui est tombé dans un trou' },
    mushroom: { name: 'le Champignon Collant', gloss: 'un champignon qui s’attache aux gens', feast: { name: 'la Fête du Tire-Champignon', act: '[le colle|colle {x}] à la grande pierre et tire, en deux équipes' } },
  },
};

/** What a thing is used for, in the order of the engine: it follows "pour", "à" or "sert à". */
export const USES: Readonly<Record<string, readonly [string, string, string]>> = {
  umbrella: ['porter les œufs', 'abriter une poule de la pluie', 'sécher les harengs'], mirror: ['voir qui monte par le sentier de derrière', 'envoyer du soleil aux mouettes', 'vérifier qu’une figure est propre'], clock: ['tirer les pêcheurs du lit', 'faire peur aux rats', 'décider à qui c’est le tour de parler'],
  shoe: ['puiser le grain', 'élever une poule', 'écoper une petite barque'], globe: ['demander s’il va neiger', 'tenir une nappe quand il y a du vent', 'calmer un bébé'], duck: ['marquer un filet', 'garder les enfants dans l’eau du bain', 'voir si une mare est profonde'],
  glasses: ['allumer le feu à midi', 'trouver les échardes', 'enfiler les aiguilles'], whistle: ['appeler les chèvres', 'retrouver les barques dans la brume', 'mettre fin au souper'], lens: ['allumer le feu du matin', 'chercher les poux', 'lire les veines d’une planche'],
  musicbox: ['endormir un bébé', 'faire tenir une chèvre tranquille pendant la traite', 'montrer aux invités qu’il est tard'], bear: ['tenir la couverture sur un bébé', 'boucher un courant d’air', 'garder une place à table'], cards: ['décider qui va chercher l’eau', 'tenir le compte des prêts', 'bâtir de petites maisons sur une table'],
  ball: ['retenir une porte', 'écraser l’orge', 'presser le fromage'], gnome: ['faire peur aux corneilles', 'marquer le bout d’un champ', 'tenir une barrière fermée'], teeth: ['pincer le bord d’une tourte', 'peigner la laine', 'casser les noix'],
  colander: ['laver les moules', 'arroser les semis', 'égoutter le caillé'], key: ['se curer les oreilles', 'ôter les cailloux d’un sabot', 'ouvrir les moules'], cone: ['crier d’un bout à l’autre de la baie', 'verser le grain dans les sacs', 'empêcher la pluie d’entrer dans une cheminée'],
  compass: ['rentrer par temps de brume', 'décider dans quel sens on remonte le rivage', 'aligner une maison neuve'], cube: ['occuper un enfant trop malin', 'choisir un champ', 'passer le temps à un long enterrement'], photo: ['avoir des témoins pour un marché', 'éventer le feu', 'montrer aux enfants comment se tenir'],
  sign: ['vider le poisson', 'fermer la porcherie', 'cuire le pain plat'], suitcase: ['s’asseoir', 'atteindre l’étagère du haut', 'aplatir le poisson'], phone: ['couper un oignon, un seul', 'affûter un petit couteau', 'empêcher une porte de battre'],
  tape: ['partager un champ', 'comparer les poissons', 'décider qui est le plus grand'], cushion: ['découvrir qui s’est assis sur la bonne chaise', 'renvoyer les invités chez eux', 'chasser les chats du lit'], flower: ['égayer une étable à chèvres', 'marquer une tombe en hiver', 'demander pardon'],
  plunger: ['attraper les derniers cornichons au fond du tonneau', 'ôter le couvercle d’une jarre', 'remuer la teinture'],
};
