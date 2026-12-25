import type { PlaceKind } from '../../../../../engine/types.ts';

/** What the player is told about each object when choosing. The only lines in this folder that the village never sees. */
export const HINTS: Record<string, string> = {
  gnome: '他在釣魚，不介意等。',
  colander: '不知道的人會以為是個做壞的碗。',
  umbrella: '黑色，可摺疊，心情好的時候會打開。',
};

/** What the player is told about a sort of place. */
export const SPOTS: Partial<Record<PlaceKind, string>> = {
  reef: '礁石、漁網和貝類。海水可能會搬動它。', field: '遲早會被犁出來。', spring: '人人都會來，用不了多久。', wood: '柴火和走失的山羊。可能要好幾年。',
};
