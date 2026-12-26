/** Names in Japanese. Names of people, families, the village and the island are in katakana (`kana.ts`). Everything that means something is translated. */
import { OBJECTS } from '../../engine/objects.ts';
import type { Byname, Names, NAMING } from '../language.ts';
import { gap } from '../missing.ts';
import { kana } from './kana.ts';
import { READINGS } from './objects.ts';

const FIRST: Record<string, string> = {
  Gull: 'カモメ', Seal: 'アザラシ', 'Broken Oar': '折れ櫂', Quiet: '静か', Kelp: '昆布', Sickle: '鎌', Lantern: '灯籠', Driftwood: '流木', Whale: '鯨', Cold: '冷え', Pebble: '小石', Heron: '鷺',
  Blackmussel: '黒貝', Tooth: '歯', Grey: '灰色', Singing: '歌い', Eel: '鰻', Widow: '後家', Hook: '鉤', Low: '低', Cormorant: '鵜', Salt: '塩',
  Long: '長', Upper: '上', Stony: '石', South: '南', Barley: '麦', Lark: '雲雀', Red: '赤', Hare: '兎', Wind: '風', Far: '遠', Old: '古', Thistle: 'アザミ',
  Hollow: 'うつろ', Crow: 'カラス', Alder: 'ハンノキ', Dim: '薄闇', Birch: '白樺', Owl: '梟', Crooked: '曲がり木', Fern: '羊歯', Tangle: 'もつれ',
  Clear: '澄み', Mossy: '苔', Whispering: 'ささやき', Iron: '鉄', Twin: '双子', Hidden: '隠れ', Deer: '鹿',
  Bare: '裸', Beacon: 'のろし', Goat: '山羊', Round: '丸', Lookout: '物見', Sleeping: '眠り', Raven: '大鴉',
  Reed: '葦', Black: '黒', Midge: 'ブヨ', 'Lost Boot': '片わらじ', Bittern: 'ヨシゴイ', Sour: '酸い',
  Storm: '嵐', White: '白', Gannet: 'カツオドリ', Leaning: '傾き', Split: '裂け', Echo: 'こだま', Standing: '立',
};
const LAST: Record<string, string> = { Cove: '浦', Bay: '湾', Landing: '船着き場', Reef: '岩', Shoals: '瀬', Field: '畑', Acre: '耕地', Furrows: '畝', Wood: '森', Copse: '林', Spring: '泉', Well: '井戸', Hill: '丘', Marsh: '沼', Fen: '湿地', Cliff: '崖', Head: '岬', Stone: '石' };
/** These need の between their halves, or they do not sound like a place. */
const JOINED = new Set(['Landing', 'Wood', 'Copse', 'Spring', 'Well', 'Hill', 'Fen']);
const SICK_FIRST: Record<string, string> = { grey: '灰', red: '赤', sweating: '汗', winter: '冬', shaking: '震え', spotted: '斑', yellow: '黄', dry: '乾き', burning: '焼け', hollow: 'うつろ', black: '黒', weeping: '涙', sleeping: '眠り', choking: '詰まり' };
const SICK_LAST: Record<string, string> = { cough: '咳', fever: '熱', pox: '瘡', flux: '下り', ague: '瘧', sickness: '病', rash: '疹' };
const ITEM: Record<string, string> = {
  'whalebone comb': '鯨の骨の櫛', 'carved oar': '彫りのある櫂', 'copper bowl': '銅の鉢', 'amber bead': '琥珀の玉', 'horn cup': '角の杯', 'blue cloak': '青い外套', 'bronze knife': '青銅の小刀', 'shell necklace': '貝の首飾り', 'oak chest': '樫の櫃', 'painted drum': '絵のある太鼓', 'stone lamp': '石の灯り', 'silver ring': '銀の指輪',
  'bone flute': '骨の笛', 'feather mantle': '羽の肩掛け', 'iron kettle': '鉄の鍋', 'sealskin map': 'アザラシ皮の地図', 'clay bird': '土の鳥', 'driftwood mask': '流木の面',
};
// What the player left is handed on, seized and stolen like any other good thing, under the name the village gave it.
for (const o of OBJECTS) for (const r of o.readings) ITEM[r.name] = READINGS[o.id]![r.key]!.name;
const FOOD: Record<string, string> = { eels: '鰻', mussels: '貽貝', 'gull eggs': 'カモメの卵', 'seal meat': 'アザラシの肉', crabs: '蟹', herring: '鰊' };

const cut = (name: string): [string, string] => { const i = name.lastIndexOf(' '); return [name.slice(0, i), name.slice(i + 1)]; };
function place(name: string): string {
  // A stone that somebody raised is called after the place where it stands.
  if (name.startsWith('the stone at ')) return `${place(name.slice(13))}の立石`;
  const [a, b] = cut(name), first = FIRST[a], last = LAST[b];
  return first && last ? `${first}${JOINED.has(b) ? 'の' : ''}${last}` : gap('ja', `place.${name}`);
}
function sickness(name: string): string {
  const [a, b] = cut(name.replace(/^the /, '')), first = SICK_FIRST[a], last = SICK_LAST[b];
  return first && last ? `${first}${last}` : gap('ja', `sickness.${name}`);
}

const BYNAMES = ['赤毛の', 'ひょろ長の', 'ちびの', '背高の', '早足の', '曲がり腰の', '裸足の', '大声の', '左利きの', 'そばかすの', '口笛の', '寸づまりの', 'やぶにらみの', '早起きの', '鼻歌の', '大柄の', '砂色髪の', 'やせっぽちの', '寝ぼけの', '肩広の', '風まかせの', '埃まみれの', '直立の', '白髪の'];
const NAMED: Record<(typeof NAMING)[number], string> = { wrathful: '短気な', bold: '向こう見ずな', generous: '気前のいい', pious: '神妙な', curious: '聞きたがりの', proud: '鼻高の', stern: '堅物の', sly: '薄笑いの', restless: '出歩きの', boastful: '法螺吹きの', greedy: '勘定高い' };
const byname = (by: Byname): string => ('nth' in by ? BYNAMES[by.nth]! : NAMED[by.trait as keyof typeof NAMED]);
const DIGITS = '〇一二三四五六七八九';
/** 23 is 二十三. */
export function numeral(n: number): string {
  if (n < 10) return DIGITS.charAt(n);
  for (const [v, s] of [[1000, '千'], [100, '百'], [10, '十']] as const) if (n >= v) { const k = Math.floor(n / v), rest = n % v; return `${k > 1 ? numeral(k) : ''}${s}${rest > 0 ? numeral(rest) : ''}`; }
  return String(n);
}

export const names: Names = {
  full: (given, family, ord, by) => `${by ? byname(by) : ''}${kana(given)}・${kana(family)}${ord > 1 ? `${numeral(ord)}世` : ''}`,
  given: kana, family: kana, village: kana, island: kana, place, sickness,
  item: (name) => ITEM[name] ?? gap('ja', `item.${name}`), food: (name) => FOOD[name] ?? gap('ja', `food.${name}`),
  reading: (kind, reading) => READINGS[kind]?.[reading]?.name ?? gap('ja', `reading.${kind}.${reading}`),
};
/** What is broken nowhere in a headline: see `pieces.ts`. */
export const OWN: readonly string[] = [
  ...Object.keys(FIRST).flatMap((a) => Object.keys(LAST).map((b) => place(`${a} ${b}`))), ...Object.values(SICK_FIRST).flatMap((a) => Object.values(SICK_LAST).map((b) => a + b)), ...Object.values(ITEM), ...Object.values(FOOD), ...BYNAMES, ...Object.values(NAMED)];
