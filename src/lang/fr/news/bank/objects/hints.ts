import type { PlaceKind } from '../../../../../engine/types.ts';

/** What the player is told about each object when choosing. The only lines in this folder that the village never sees. */
export const HINTS: Record<string, string> = {
  umbrella: 'Noir, pliant. S’ouvre quand cela lui chante.',
  mirror: 'Ils ne se sont jamais vus que dans des mares. Fragile.',
  clock: 'Remonté, et réglé sur six heures moins le quart. Un jour, il s’arrêtera.',
  shoe: 'La droite reste avec vous.',
  globe: 'Un village en hiver, gros comme une orange. À secouer doucement. Fragile.',
  duck: 'Il flotte, il couine, et rien ne le fait couler.',
  glasses: 'Pour lire. Ils n’ont rien à lire que le journal.',
  whistle: 'Bruyant. Servait à des gens que personne ne remercie.',
  lens: 'Grandit les petites choses et chauffe l’herbe sèche.',
  musicbox: 'Un seul air, et pas tout à fait jusqu’au bout.',
  bear: 'Quelqu’un l’a usé à force de le serrer. Ne durera pas toujours.',
  cards: 'Cinquante et une. Quatre familles, et pas de règle du jeu.',
  ball: 'Lourde, noire, trois trous. Elle va rouler.',
  gnome: 'Il pêche. Attendre ne le dérange pas.',
  teeth: 'Haut et bas. Pas à vous, à votre connaissance.',
  colander: 'Un bol avec un défaut, pour qui ne sait pas.',
  key: 'La porte n’est pas du tout par ici.',
  cone: 'Orange vif. Les gens font le tour.',
  compass: 'Montre le nord, quoi qu’on lui dise.',
  cube: 'En ordre, pour l’instant.',
  photo: 'Onze invités, tous bien immobiles. Personne que vous connaissiez.',
  sign: 'Rouge, huit côtés, lourd. On lui a toujours obéi.',
  suitcase: 'Fermée à clé. Vous n’avez jamais su non plus.',
  phone: 'Encore quatre pour cent. Après, c’est une pierre très lisse.',
  tape: 'Cinq mètres, et il mord au retour.',
  cushion: 'Vous savez ce qu’il fait. Eux, non.',
  flower: 'Elle sera encore en fleur quand ils seront tous morts.',
  plunger: 'Neuve, jamais servi. Un bon bâton bien droit.',
};

/** What the player is told about a sort of place. */
export const SPOTS: Record<PlaceKind, string> = {
  cove: 'La laisse de mer. Presque tous les matins, quelqu’un la longe.', reef: 'Des rochers, des filets, des moules. La mer peut en décider autrement.', field: 'Tôt ou tard, une charrue passera.', spring: 'Tout le monde y vient. Cela ne tardera pas.',
  wood: 'Du bois mort et des chèvres perdues. Cela peut prendre des années.', hill: 'Il passe peu de monde. Cela peut prendre des années.', marsh: 'Cela peut rester là toute une génération.', cliff: 'Des oiseaux, et des gens qui cherchent des œufs. Cela peut prendre une génération.', stone: 'Parmi les tombes.',
};
