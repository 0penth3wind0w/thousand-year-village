import type { Rules } from '../rules.ts';

/** A word in katakana on its own. Everybody's name is in katakana as well, and may hold the same signs. Two are even names: キー and コーン. `words.test.ts` looks for those where no name can be. */
const kata = (...words: string[]): string => `(?<![ァ-ヶー])(?:${words.join('|')})(?![ァ-ヶー])`;
const r = (...xs: string[]): RegExp => new RegExp(xs.join('|'), 'u');
export const rules: Rules = {
  modern: {
    umbrella: r('傘', kata('パラソル')), mirror: /鏡/, clock: r('時計', '目覚まし', kata('アラーム', 'ベル')), shoe: r('靴', kata('スニーカー', 'シューズ')), globe: r('地球儀', '水晶玉', kata('スノードーム')), duck: r('家鴨', 'あひる', kata('アヒル')), glasses: r('眼鏡', 'めがね', kata('メガネ', 'レンズ')),
    // A 口笛 is only whistled.
    whistle: r('(?<!口|骨の)笛', '審判', kata('ホイッスル')), lens: r('虫眼鏡', '拡大', kata('ルーペ', 'レンズ')), musicbox: r(kata('オルゴール')), bear: r('熊', 'ぬいぐるみ', kata('クマ', 'テディベア')), cards: r(kata('トランプ', 'カード')), ball: r(kata('ボウリング', 'ボーリング')),
    gnome: r('小人', kata('ノーム')), teeth: /入れ歯|義歯/, colander: r('笊', '水切り', '(?<=[のをがはに])ざる', kata('ザル')), key: /鍵/, cone: r('工事', '円錐'), compass: r('羅針', '磁石', '磁針', '方位', kata('コンパス')), cube: r('立方体', '立体', kata('パズル', 'キューブ', 'ルービック')),
    photo: r('写真', kata('フォト')), sign: r('標識', '八角', '一時停止'), suitcase: r('鞄', '旅行かばん', kata('スーツケース', 'トランク')), phone: r('電話', '携帯', '画面', '電池', kata('スマホ', 'スマートフォン')), tape: r('巻き尺', '物差し', kata('メジャー', 'テープ')), cushion: r('座布団', kata('クッション', 'ゴム')),
    flower: r('造花', '人工', kata('プラスチック', 'ビニール')), plunger: r('便所', '吸盤', kata('トイレ', 'ラバーカップ')),
  },
  slips: r(
    // Latin letters, their marks, and spaces have no place in a Japanese sentence.
    '[A-Za-z]{2}', '[\'"\u2018\u2019\u201c\u201d]', '[ \u00a0]', '[ぁ-んァ-ヶ一-龠][,.!?:;()]', '、、', '。。', '、。', '。、', '。」', '(をを|がが|にに)',
    // Japanese does without pronouns for people. A name or nothing takes their place.
    '彼女', '彼(?!岸|方)',
  ),
  truth: /実際には|真相|史実|作り話|事実では|伝説/,
  found: /見つけ|拾|持ち帰/, killed: /殺|手にかけ/,
};
