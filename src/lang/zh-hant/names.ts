/** Names in Traditional Chinese. Names of people, families, the village and the island are written by sound (`hanzi.ts`). Everything that means something is translated. */
import type { Byname, Names, NAMING } from '../language.ts';
import { OBJECTS } from '../../engine/objects.ts';
import { gap } from '../missing.ts';
import { hanzi } from './hanzi.ts';
import { READINGS } from './objects.ts';

const FIRST: Record<string, string> = {
  Gull: '海鷗', Seal: '海豹', 'Broken Oar': '斷槳', Quiet: '寂靜', Kelp: '海帶', Sickle: '鐮刀', Lantern: '燈籠', Driftwood: '漂木', Whale: '鯨魚', Cold: '寒', Pebble: '卵石', Heron: '鷺鷥',
  Blackmussel: '黑貝', Tooth: '牙', Grey: '灰', Singing: '唱歌', Eel: '鰻', Widow: '寡婦', Hook: '鉤', Low: '低', Cormorant: '鸕鶿', Salt: '鹽',
  Long: '長', Upper: '上', Stony: '石', South: '南', Barley: '大麥', Lark: '雲雀', Red: '紅', Hare: '野兔', Wind: '風', Far: '遠', Old: '老', Thistle: '薊草',
  Hollow: '空心', Crow: '烏鴉', Alder: '赤楊', Dim: '幽暗', Birch: '白樺', Owl: '貓頭鷹', Crooked: '歪脖', Fern: '蕨', Tangle: '糾結',
  Clear: '清', Mossy: '青苔', Whispering: '低語', Iron: '鐵', Twin: '雙子', Hidden: '隱', Deer: '鹿',
  Bare: '禿', Beacon: '烽火', Goat: '山羊', Round: '圓', Lookout: '瞭望', Sleeping: '睡', Raven: '渡鴉',
  Reed: '蘆葦', Black: '黑', Midge: '小蚊', 'Lost Boot': '丟靴', Bittern: '麻鷺', Sour: '酸',
  Storm: '風暴', White: '白', Gannet: '鰹鳥', Leaning: '斜', Split: '裂', Echo: '回聲', Standing: '立',
};
const LAST: Record<string, string> = { Cove: '澳', Bay: '灣', Landing: '渡頭', Reef: '礁', Shoals: '淺灘', Field: '田', Acre: '坵', Furrows: '壟', Wood: '林', Copse: '樹叢', Spring: '泉', Well: '井', Hill: '崗', Marsh: '沼', Fen: '澤', Cliff: '崖', Head: '岬', Stone: '石' };
const SICK_FIRST: Record<string, string> = { grey: '灰', red: '紅', sweating: '汗', winter: '冬', shaking: '抖', spotted: '斑', yellow: '黃', dry: '乾', burning: '燒', hollow: '空', black: '黑', weeping: '淚', sleeping: '睡', choking: '噎' };
const SICK_LAST: Record<string, string> = { cough: '咳', fever: '熱', pox: '痘', flux: '痢', ague: '瘧', sickness: '病', rash: '疹' };
const ITEM: Record<string, string> = {
  'whalebone comb': '鯨骨梳', 'carved oar': '雕花槳', 'copper bowl': '銅碗', 'amber bead': '琥珀珠', 'horn cup': '角杯', 'blue cloak': '藍斗篷', 'bronze knife': '青銅刀', 'shell necklace': '貝殼項鍊', 'oak chest': '橡木箱', 'painted drum': '彩繪鼓', 'stone lamp': '石燈', 'silver ring': '銀戒指',
  'bone flute': '骨笛', 'feather mantle': '羽毛披肩', 'iron kettle': '鐵鍋', 'sealskin map': '海豹皮地圖', 'clay bird': '陶鳥', 'driftwood mask': '漂木面具',
};
// What the player left is handed on, seized and stolen like any other good thing, under the name the village gave it.
for (const o of OBJECTS) for (const r of o.readings) ITEM[r.name] = READINGS[o.id]![r.key]!.name;
const FOOD: Record<string, string> = { eels: '鰻魚', mussels: '淡菜', 'gull eggs': '海鷗蛋', 'seal meat': '海豹肉', crabs: '螃蟹', herring: '鯡魚' };

function compound(sort: string, name: string, first: Record<string, string>, last: Record<string, string>): string {
  const i = name.lastIndexOf(' '), a = first[name.slice(0, i)], b = last[name.slice(i + 1)];
  return a && b ? a + b : gap('zh-hant', `${sort}.${name}`);
}
// None ends in 的: they often follow 46歲的 or 頭人.
const BYNAMES = ['紅髮', '長腿', '小個子', '高個子', '快腳', '駝背', '赤腳', '大嗓門', '左撇子', '雀斑臉', '口哨嘴', '矮個子', '瞇瞇眼', '早起鳥', '愛哼歌', '大塊頭', '沙色頭', '瘦竹竿', '瞌睡蟲', '寬肩膀', '迎風', '灰頭髮', '直腰桿', '白頭髮'];
const NAMED: Record<(typeof NAMING)[number], string> = { wrathful: '火爆', bold: '大膽', generous: '好心', pious: '正經', curious: '愛問', proud: '抬下巴', stern: '板臉', sly: '笑面', restless: '閒不住', boastful: '愛吹牛', greedy: '愛計較' };
const byname = (by: Byname): string => ('nth' in by ? BYNAMES[by.nth]! : NAMED[by.trait as keyof typeof NAMED]);
const DIGITS = '零一二三四五六七八九';
/** 23 is 二十三, 107 is 一百零七. */
export function numeral(n: number): string {
  if (n < 10) return DIGITS.charAt(n);
  if (n < 20) return `十${n % 10 ? DIGITS.charAt(n % 10) : ''}`;
  if (n < 100) return `${DIGITS.charAt(Math.floor(n / 10))}十${n % 10 ? DIGITS.charAt(n % 10) : ''}`;
  for (const [v, s] of [[1000, '千'], [100, '百']] as const) if (n >= v) { const rest = n % v; return `${DIGITS.charAt(Math.floor(n / v))}${s}${rest === 0 ? '' : `${rest < v / 10 ? '零' : ''}${rest >= 10 && rest < 20 ? '一' : ''}${numeral(rest)}`}`; }
  return String(n);
}

/** A stone that somebody raised is called after the place where it stands. */
const placeName = (name: string): string => (name.startsWith('the stone at ') ? `${placeName(name.slice(13))}的立石` : compound('place', name, FIRST, LAST));

/** All that is not written by sound, for `pieces.ts`: these words stay in one piece. */
export const OWN: readonly string[] = [...Object.values(FIRST).flatMap((a) => Object.values(LAST).map((b) => a + b)), ...Object.values(SICK_FIRST).flatMap((a) => Object.values(SICK_LAST).map((b) => a + b)), ...Object.values(ITEM), ...Object.values(FOOD), ...BYNAMES, ...Object.values(NAMED)];

export const names: Names = {
  full: (given, family, ord, by) => `${by ? byname(by) : ''}${hanzi(given)}\u2027${hanzi(family)}${ord > 1 ? `${numeral(ord)}世` : ''}`,
  given: hanzi, family: hanzi, village: hanzi, island: hanzi,
  place: placeName,
  sickness: (name) => compound('sickness', name.replace(/^the /, ''), SICK_FIRST, SICK_LAST),
  item: (name) => ITEM[name] ?? gap('zh-hant', `item.${name}`), food: (name) => FOOD[name] ?? gap('zh-hant', `food.${name}`),
  reading: (kind, reading) => READINGS[kind]?.[reading]?.name ?? gap('zh-hant', `reading.${kind}.${reading}`),
};
