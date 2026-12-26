/**
 * Where a line in large letters may be broken. Chinese has no spaces, and a browser would break it between any two characters: 去看 / 看外面.
 * The browser's own list knows the common words. What it cannot know are the names, which are written by sound, and what this island calls its places and things.
 */
import { ALL } from './hanzi.ts';
import { OWN } from './names.ts';
import { CRAFT } from './report/nouns.ts';

/** Words of the island that the browser's list takes apart. */
const HERE = [
  '頭人', '難熬', '打掃', '結親', '成親', '結仇', '生火', '奪走', '沒有人', '不可以', '人命', '另起爐灶', '守信仰', '界石', '立石', '木槳', '動手', '出事', '丟臉', '丟了命', '荒年', '鍋子', '稀湯',
  '大半', '表親', '老骨頭', '一壟', '兩處', '起頭', '敲門', '動身', '轉身', '繞路', '張嘴', '站住', '說話', '講話', '散步', '晚上', '前面', '排隊', '提親', '犁田', '入土', '分家', '沒料到', '看得見',
  '聽得見', '說得出', '哪邊', '人數', '第一個', '交通錐', '音樂盒', '濾水籃', '哄睡箱', '放大鏡', '手拿鏡', '塑膠花', '花園小矮人', '海豹皮', '鐵絲', '砌石滬', '餡餅', '一共', '瘦巴巴', '螞蟻國', '整條', '立起',
  '先是', '這幾則', '敢信', '料到', '難聽話', '大人物', '石頭', '火苗', '大火', '直話', '上工', '不行', '有人', '長桌', '這回事', '同一個', '飯桌上', '飯桌', '讓開', '空船', '張開嘴', '麵包皮', '取名字',
  '第一排', '第二碗', '請便', '留話', '答話', '晚鐘', '排開', '老命案', '進門', '大晴天', '水上行', '抖一抖', '別忘了', '灰蛾', '前一天', '後一天', '兩扇', '上次', '井邊', '好幾年', '好天氣', '千萬別',
  '那家人', '問起', '渡頭', '一碗水', '端平', '安好', '這一題', '這一件', '這一則', '這一天', '這一年', '那一天', '那一年', '數人數', '數人', '窮人', '加上去', '登出來', '值不值得', '摺疊傘', '結婚照', '裱框',
  '停車再開', '說過話', '看一眼', '別動', '往裡面', '病人', '歸來者', '吃飯時', '過節時', '點火', '更糟', '更早', '站定', '封口甕', '下雨花', '一動也不動', '放下', '問好', '地下火', '家產', '兩聲', '三座',
  '長工', '所有人', '上桌', '地底下', '飛上來', '辦到', '不夠用', '起床', '叫錯', '弄錯', '沒收到', '下的令', '出海', '整整齊齊', '方方正正', '海平線', '登記簿', '泰迪熊', '東西', '親戚', '流血',
];
/** Names use characters of their own, so several in a row are a name, unless one of these words begins there: 韋納爾騰出了位子. */
const SOUND = `(?:(?!提著|騰出|托住|拉回|拉上|明燈|登記|登出|明說|查出)[${ALL.join('')}])`;
const own = new RegExp(`(${[...OWN, ...Object.values(CRAFT), ...HERE].sort((a, b) => b.length - a.length).join('|')}|${SOUND}+(?=‧)|‧${SOUND}+|${SOUND}{2,}|\\d+[年歲]?|第?[一二兩三四五六七八九十百千]{2,}|[一二兩三四五六七八九]個人)`, 'u');
const NAME = new RegExp(`^[${ALL.join('')}]+$`, 'u');
/** What does not begin a line, and what does not end one. */
const AFTER = /^(?:[，。、：；！？」』》）‧]|[二三四五六七八九十]+世$|(?:起來|出來|回來|進來|上來|下來|過來|回去|下去|上去|過去|出去|完了?|上岸|得很|不出來|不出|的是|的人|的事)$|[日了的著過得嗎呢吧啦們家節裡上下中]$)/u, BEFORE = /(?:[「『《（]|^[不沒再最很也都又就才還把給跟在到從第這那每])$/u;
const COUNTED = /^(?:個|處|壟|則|根|支|雙|把|盞|人|隻|條|位|頭|艘|張|年|歲|次|天|夜|件|戶|塊|座|家|口|頂|顆|場|期|世紀)/u;

let list: Intl.Segmenter | null = null;
/** An old browser has no list, and breaks where it likes, as before. */
const split = (part: string): string[] => ('Segmenter' in Intl ? [...(list ??= new Intl.Segmenter('zh-Hant', { granularity: 'word' })).segment(part)].map((s) => s.segment) : [...part]);
export function pieces(line: string): string[] {
  const out: string[] = [];
  let named = false;
  for (const [i, part] of line.split(own).entries()) for (const x of i % 2 === 0 ? split(part) : part.startsWith('‧') ? ['‧', part.slice(1)] : [part]) {
    if (x === '') continue;
    const last = out.at(-1), name = NAME.test(x);
    if (last !== undefined && (AFTER.test(x) || BEFORE.test(last) || (name && named) || (/^第?[一二兩三四五六七八九十百千幾]+$/u.test(last) && COUNTED.test(x)))) out[out.length - 1] = last + x; else out.push(x);
    named = name;
  }
  return out;
}
