/** Objects in Japanese: what each one truly is, which only the player is told, and what the village takes it for. */

export const OBJECTS: Readonly<Record<string, string>> = {
  umbrella: '折りたたみ傘', mirror: '手鏡', clock: '目覚まし時計', shoe: '左の靴', globe: 'スノードーム', duck: 'ゴムのあひる', glasses: '眼鏡', whistle: '審判の笛', lens: '虫眼鏡', musicbox: 'オルゴール',
  bear: 'テディベア', cards: 'トランプ', ball: 'ボウリングの球', gnome: '庭の小人の置物', teeth: '入れ歯', colander: '水切りざる', key: '家の鍵', cone: '工事現場のコーン', compass: '方位磁針', cube: '立体パズル',
  photo: '額入りの結婚写真', sign: '一時停止の標識', suitcase: '鍵のかかったスーツケース', phone: '携帯電話', tape: '巻き尺', cushion: 'ブーブークッション', flower: '造花', plunger: 'ラバーカップ',
};

export interface Reading {
  /** What the village calls it. The finale looks for exactly these words in what was printed. */
  name: string;
  /** What it is taken for. "である" and "だと言った" follow it. */
  gloss: string;
  /** What nobody may do and what everybody must do, in the dictionary form: "それを直す". */
  ban?: string; duty?: string;
  /** The feast, and what the village does at it, in the dictionary form. */
  feast?: { name: string; act: string };
}
/** By the keys of `src/engine/objects.ts`. */
export const READINGS: Readonly<Record<string, Readonly<Record<string, Reading>>>> = {
  cube: {
    families: { name: '落ち着かぬ家', gloss: 'どうしても自分の家に納まらない六つの家族', duty: '一度だけ回して隣へ渡す', feast: { name: 'ひとひねりの夜', act: '順に一度ずつ回して、ますます悪くする' } },
    order: { name: 'ほどけもの', gloss: '誰かが触るまでは整っていたもの', ban: '自分が乱したのでないものを直す' },
    quiet: { name: '口ふさぎ', gloss: 'しゃべりすぎる者に持たせるもの' },
    fields: { name: 'ゆがみ絵図', gloss: '畑というものを話に聞いただけの者が描いた、畑の絵図', feast: { name: '屋根の下の畑祭り', act: 'どのます目が誰のものかで言い争う' } },
  },
};
