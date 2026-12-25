import type { PlaceKind } from '../../../../../engine/types.ts';

/** What the player is told about each object when choosing. The only lines in this folder that the village never sees. */
export const HINTS: Record<string, string> = {
  umbrella: 'Black, folding. Opens when it feels like it.',
  mirror: 'They have only ever seen themselves in ponds. Breaks.',
  clock: 'Wound up, and set for a quarter to six. It will stop one day.',
  shoe: 'The right one stays with you.',
  globe: 'A village in winter, about the size of an orange. Shake gently. Breaks.',
  duck: 'It floats, it squeaks, and it cannot be sunk.',
  glasses: 'For reading. They have nothing to read but the paper.',
  whistle: 'Loud. Used by people who are never thanked.',
  lens: 'Makes small things large and dry grass hot.',
  musicbox: 'One tune, not quite all of it.',
  bear: 'Worn thin by somebody. Will not last forever.',
  cards: 'Fifty-one of them. Four families and no rules enclosed.',
  ball: 'Heavy, black, three holes. It will roll.',
  gnome: 'He is fishing. He does not mind waiting.',
  teeth: 'Upper and lower. Not yours, as far as you know.',
  colander: 'A bowl with a mistake in it, if you did not know.',
  key: 'The door is nowhere near here.',
  cone: 'Bright orange. People go around it.',
  compass: 'Points north, whatever they say to it.',
  cube: 'Solved, for the moment.',
  photo: 'Eleven guests, all standing very still. Nobody you know.',
  sign: 'Red, eight sides, heavy. It has always been obeyed.',
  suitcase: 'Locked. You never found out either.',
  phone: 'Four percent left. After that it is a very smooth stone.',
  tape: 'Five meters, and it bites on the way back.',
  cushion: 'You know what it does. They do not.',
  flower: 'It will still be in bloom when they are all dead.',
  plunger: 'New, unused. A good straight stick.',
};

/** What the player is told about a sort of place. */
export const SPOTS: Record<PlaceKind, string> = {
  cove: 'The tide line. Somebody walks it most mornings.', reef: 'Rocks, nets and mussels. The sea may move it.', field: 'It will be dug up sooner or later.', spring: 'Everybody comes here. It will not lie long.',
  wood: 'Firewood and stray goats. It could take years.', hill: 'Few people pass. It could take years.', marsh: 'It could lie there for a generation.', cliff: 'Only birds, and people after eggs. It could take a generation.', stone: 'Among the graves.',
};
