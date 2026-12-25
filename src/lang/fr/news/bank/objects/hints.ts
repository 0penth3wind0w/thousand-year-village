import type { PlaceKind } from '../../../../../engine/types.ts';

/** What the player is told about each object when choosing. The only lines in this folder that the village never sees. */
export const HINTS: Record<string, string> = {
  gnome: 'Il pêche. Attendre ne le dérange pas.',
  colander: 'Un bol avec un défaut, pour qui ne sait pas.',
  umbrella: 'Noir, pliant. S’ouvre quand cela lui chante.',
};

/** What the player is told about a sort of place. */
export const SPOTS: Partial<Record<PlaceKind, string>> = {
  reef: 'Des rochers, des filets, des moules. La mer peut en décider autrement.', field: 'Tôt ou tard, une charrue passera.',
  spring: 'Tout le monde y vient. Cela ne tardera pas.', wood: 'Du bois mort et des chèvres perdues. Cela peut prendre des années.',
};
