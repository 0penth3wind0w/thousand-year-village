import type { PlaceKind } from '../../../../../engine/types.ts';

/** What the player is told about each object when choosing. The only lines in this folder that the village never sees. */
export const HINTS: Record<string, string> = {
  gnome: '釣りをしている。待つのは苦にならない。',
  colander: '知らない人には、出来そこないの鉢。',
  umbrella: '黒い折りたたみ。気が向くと開く。',
};

/** What the player is told about a sort of place. */
export const SPOTS: Partial<Record<PlaceKind, string>> = {
  reef: '岩と網と貝。波が動かすかもしれない。', field: '遅かれ早かれ、犂が通る。', spring: '誰もが来る。長くはかからない。', wood: '薪と迷い山羊。何年もかかるかもしれない。',
};
