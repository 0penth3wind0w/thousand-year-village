import type { Rules } from '../rules.ts';

export const rules: Rules = {
  modern: {
    umbrella: /傘/, mirror: /鏡/, clock: /時鐘|鬧鐘|鐘錶|手錶/, shoe: /鞋/, globe: /水晶球|雪花球|雪球|地球儀/, duck: /鴨/, glasses: /眼鏡|鏡片|透鏡/, whistle: /哨子|哨音|裁判/, lens: /放大/, musicbox: /音樂盒|八音盒/, bear: /熊|玩偶/,
    cards: /撲克|紙牌/, ball: /保齡/, gnome: /矮人|地精/, teeth: /假牙/, colander: /濾|漏勺|篩/, key: /鑰匙/, cone: /交通|三角錐|圓錐/, compass: /指南針|羅盤|磁/, cube: /方塊|魔方|魔術|拼圖|立方/, photo: /照片|相片|相框|結婚照/, sign: /標誌|八角|停車/,
    suitcase: /行李|皮箱|手提箱/, phone: /手機|電話|螢幕|電池/, tape: /捲尺|皮尺|量尺/, cushion: /坐墊|靠墊|放屁|橡膠/, flower: /塑膠|人造花|人造的|假花/, plunger: /馬桶|吸把|廁所/,
  },
  slips: new RegExp([
    // Latin letters, their marks, and spaces have no place in a Chinese sentence. The dot in a name is ‧ and no other.
    '[A-Za-z]{2}', '[\'"\u2018\u2019\u201c\u201d]', '[ \u00a0]', '[\\p{Script=Han}][,.!?:;()]', '[\u00b7\u30fb]', '，，', '。。', '，。', '。，', '」「', '的的', '了了',
    // Two of something is 兩, unless it is part of a larger number or of an order.
    '(?<![一二三四五六七八九十百千零第])二(?=[個條隻年次家位件天塊])',
    // Simplified characters, and words from the other side of the strait.
    '[们这说国时来对没为会过还见长门问间东车马鸟鱼买卖]', '視頻|信息|質量|水平|早上好|土豆|土著|領導|老鄉|公安',
  ].join('|'), 'u'),
  truth: /事實上|真相|史實|虛構|傳說|其實不是/,
  found: /找到|撿到|拾到|帶回/, killed: /殺|害死/,
};
