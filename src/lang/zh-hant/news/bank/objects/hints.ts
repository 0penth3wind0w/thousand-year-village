import type { PlaceKind } from '../../../../../engine/types.ts';

/** What the player is told about each object when choosing. The only lines in this folder that the village never sees. */
export const HINTS: Record<string, string> = {
  umbrella: '黑色，可摺疊。心情好才打開。',
  mirror: '他們只在池塘裡見過自己。會破。',
  clock: '發條上好了，鬧鈴定在五點四十五分。總有一天會停。',
  shoe: '右腳那隻，你自己留著。',
  globe: '一座冬天的村子，大小跟橘子差不多。輕輕搖。會破。',
  duck: '會浮，會叫，怎麼壓都不沉。',
  glasses: '看書用的。他們能看的只有報紙。',
  whistle: '很大聲。用它的人，從來沒有人感謝。',
  lens: '能把小東西變大，也能把乾草變燙。',
  musicbox: '只有一首曲子，還不太完整。',
  bear: '毛被人抱薄了。撐不了一輩子。',
  cards: '五十一張，分成四家人。沒附規則。',
  ball: '重，黑色，三個洞。會滾。',
  gnome: '他在釣魚，不介意等。',
  teeth: '上排加下排。據你所知，不是你的。',
  colander: '不知道的人，會以為是個做壞的碗。',
  key: '它開的那扇門，離這裡很遠。',
  cone: '亮橘色。大家看到都會繞過去。',
  compass: '指北。誰來講都沒用。',
  cube: '六面都對好了。目前是這樣。',
  photo: '十一位客人，全都站得直挺挺的。沒有一個是你認識的。',
  sign: '紅色，八個邊，很重。一向是它說了算。',
  suitcase: '鎖著。裡面是什麼，你也從來不知道。',
  phone: '電量剩百分之四。之後就是一塊很光滑的石頭。',
  tape: '五公尺長，收回去的時候會咬人。',
  cushion: '你知道它會怎樣。他們不知道。',
  flower: '等他們全都不在了，它還在開。',
  plunger: '全新，沒用過。棍子又直又好。',
};

/** What the player is told about a sort of place. */
export const SPOTS: Record<PlaceKind, string> = {
  cove: '潮水線上。早上多半有人來走一趟。', reef: '礁石、漁網和淡菜。海水可能會搬動它。', field: '遲早會被犁出來。', spring: '人人都會來，躺不了多久。',
  wood: '柴火和走失的山羊。可能要好幾年。', hill: '很少有人經過。可能要好幾年。', marsh: '躺上一代人的時間也有可能。', cliff: '只有鳥，還有來撿鳥蛋的人。可能要等上一代人。', stone: '在墳墓之間。',
};
