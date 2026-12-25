/** Objects in Traditional Chinese: what each one truly is, which only the player is told, and what the village takes it for. */

/** With its measure word: 一把摺疊傘. */
export const OBJECTS: Readonly<Record<string, readonly [name: string, measure: string]>> = {
  umbrella: ['摺疊傘', '把'], mirror: ['手拿鏡', '面'], clock: ['鬧鐘', '個'], shoe: ['左腳的鞋子', '隻'], globe: ['雪花水晶球', '顆'], duck: ['黃色小鴨', '隻'], glasses: ['老花眼鏡', '副'], whistle: ['裁判的哨子', '個'], lens: ['放大鏡', '支'], musicbox: ['音樂盒', '個'],
  bear: ['泰迪熊', '隻'], cards: ['撲克牌', '副'], ball: ['保齡球', '顆'], gnome: ['花園小矮人', '尊'], teeth: ['假牙', '副'], colander: ['濾水籃', '個'], key: ['家門鑰匙', '把'], cone: ['交通錐', '個'], compass: ['指南針', '個'], cube: ['魔術方塊', '個'],
  photo: ['裱框的結婚照', '張'], sign: ['停車再開標誌', '面'], suitcase: ['上鎖的行李箱', '個'], phone: ['手機', '支'], tape: ['捲尺', '捲'], cushion: ['放屁坐墊', '個'], flower: ['塑膠花', '朵'], plunger: ['馬桶吸把', '支'],
};

export interface Reading {
  /** What the village calls it. The finale looks for exactly these words in what was printed. */
  name: string;
  /** What it is taken for: it follows 那是. */
  gloss: string;
  /** What nobody may do and what everybody must do: they follow 不可以 and 一定要. */
  ban?: string; duty?: string;
  /** The feast, and what the village does at it: "每年一次，全村...". */
  feast?: { name: string; act: string };
}
/** By the keys of `src/engine/objects.ts`. */
export const READINGS: Readonly<Record<string, Readonly<Record<string, Reading>>>> = {
  cube: {
    families: { name: '不安分的房子', gloss: '六戶怎麼也沒辦法各回各家的人家', duty: '轉一下，再傳給隔壁', feast: { name: '一轉之夜', act: '傳著各轉一下，越轉越糟' } },
    order: { name: '亂掉的東西', gloss: '一件本來整整齊齊、後來被人碰過的東西', ban: '去整理不是自己弄亂的東西' },
    quiet: { name: '安靜石', gloss: '話太多的人該拿在手上的東西' },
    fields: { name: '歪田圖', gloss: '一張田地圖，畫的人只聽說過田是什麼', feast: { name: '屋裡田節', act: '吵哪一格是誰家的' } },
  },
};
