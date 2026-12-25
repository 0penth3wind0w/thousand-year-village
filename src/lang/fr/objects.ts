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
  /** What nobody may do, what everybody must do: after "il ne faut pas" and "il faut". */
  ban?: string; duty?: string;
  /** The feast, with its article, and what the village does at it: "une fois par an, le village ...". */
  feast?: { name: string; act: string };
}
/** By the keys of `src/engine/objects.ts`. */
export const READINGS: Readonly<Record<string, Readonly<Record<string, Reading>>>> = {
  cube: {
    families: { name: 'la Maison Agitée', gloss: 'six familles qu’on n’arrive pas à faire rentrer chacune chez elle', duty: 'la tourner une fois et la passer au voisin', feast: { name: 'la Nuit du Quart de Tour', act: 'la passe de main en main, un tour chacun, et aggrave les choses' } },
    order: { name: 'la Chose Défaite', gloss: 'une chose qui était en ordre jusqu’à ce que quelqu’un y touche', ban: 'réparer ce qu’on n’a pas dérangé' },
    quiet: { name: 'le Faiseur de Silence', gloss: 'une chose à donner aux gens qui parlent trop' },
    fields: { name: 'le Plan de Travers', gloss: 'un plan des champs, dessiné par quelqu’un qui en avait seulement entendu parler', feast: { name: 'la Fête des Champs à Couvert', act: 'se dispute pour savoir quel carré est à qui' } },
  },
};
