import type { PlaceKind } from '../../../../../engine/types.ts';

/** What the player is told about each object when choosing. The only lines in this folder that the village never sees. */
export const HINTS: Record<string, string> = {
  umbrella: '黒い折りたたみ。気が向くと開く。',
  mirror: '村の人は、池でしか自分を見たことがない。割れる。',
  clock: 'ねじは巻いてあり、五時四十五分に鳴る。いつかは止まる。',
  shoe: '右のほうは、あなたの手もとに残る。',
  globe: '冬の村。みかんほどの大きさ。そっと振ること。割れる。',
  duck: '浮いて、鳴いて、沈めようがない。',
  glasses: '字を読むためのもの。村で読めるのは新聞だけである。',
  whistle: '音が大きい。礼を言われたことのない人々が使う。',
  lens: '小さなものを大きく、乾いた草を熱くする。',
  musicbox: '曲は一つ。それに少し足りない。',
  bear: '誰かがすり切れるまで抱いていた。いつまでもはもたない。',
  cards: '五十一枚。家族が四つ入っていて、遊び方の紙はない。',
  ball: '重くて黒くて、穴が三つ。転がる。',
  gnome: '釣りをしている。待つのは苦にならない。',
  teeth: '上下一組。あなたの知るかぎり、あなたのではない。',
  colander: '知らない人には、出来そこないの鉢。',
  key: '合う戸は、この近くにはない。',
  cone: '目の覚めるような橙色。人はよけて通る。',
  compass: '何と言われようと、北を指す。',
  cube: '今のところ、全部揃っている。',
  photo: '客が十一人、じっと立っている。知り合いはいない。',
  sign: '赤くて、角が八つ、重い。いつでも守られてきた。',
  suitcase: '鍵がかかっている。中身は、あなたも知らない。',
  phone: '電池は残り四パーセント。そのあとは、たいへんなめらかな石になる。',
  tape: '五メートル。帰りがけに噛みつく。',
  cushion: '何をするものか、あなたは知っている。村の人は知らない。',
  flower: '村の人が皆死んでも、まだ咲いている。',
  plunger: '新品、未使用。まっすぐでいい棒。',
};

/** What the player is told about a sort of place. */
export const SPOTS: Record<PlaceKind, string> = {
  cove: '波打ち際。たいていの朝、誰かが歩く。', reef: '岩と網と貝。波が動かすかもしれない。', field: '遅かれ早かれ、犂が通る。', spring: '誰もが来る。長くはかからない。',
  wood: '薪と迷い山羊。何年もかかるかもしれない。', hill: '通る人は少ない。何年もかかるかもしれない。', marsh: '一世代は、そのままかもしれない。', cliff: '来るのは鳥と、卵を採る人だけ。一世代かかるかもしれない。', stone: '墓のあいだ。',
};
