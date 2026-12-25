/** Japanese words for facts. Particles stand in the lines, so a hole is always the bare word. */
import type { Village } from '../../../news/known.ts';
import { mark, type Fact, type FactOf, type Facts } from '../../facts.ts';
import type { News } from '../../language.ts';
import { gap } from '../../missing.ts';
import { names, numeral } from '../names.ts';
import { READINGS } from '../objects.ts';
import { act, BLOW, customName, deed, faith, goods, house, placeOf, rule, story, tell } from '../report/tell.ts';
import { alike, both, finish, people } from '../words.ts';

const SEASON = ['春', '夏', '秋', '冬'];
type Moments = FactOf<'when'> | FactOf<'when-from'> | FactOf<'when-plain'>;
const when = ({ at, now }: Pick<Moments, 'at' | 'now'>): string => `${at.year === now ? 'この' : at.year === now - 1 ? '去年の' : `${at.year}年の`}${SEASON[at.season]!}`;
function whenFrom(f: FactOf<'when-from'>): string {
  const { from, at } = f, gone = at.year - from.year, years = Math.abs(gone), s = SEASON[at.season]!;
  if (gone === 0) return at.season === from.season ? (f.again ? 'その季節も終わらぬうちに' : `同じ${s}`) : at.season < from.season ? '同じ年、それより前に' : `その年の${s}`;
  if (years === 1) return gone > 0 ? `翌年の${s}` : 'その前の年';
  return years <= 20 ? `その${numeral(years)}年${gone > 0 ? '後' : '前'}` : when(f);
}
const LONG: readonly (readonly [number, string, string])[] = [
  [100, '今いる者のほとんどが生まれる前', '百年近く'], [140, '百年あまり前', '百年あまり'], [190, '百五十年かそれより前', '百五十年'], [280, '二百年ほど前', '二百年'], [380, '三百年ほど前', '三百年'], [500, '四百年かそれより前', '四百年'], [Infinity, '誰にも数えられないほど昔', '何百年も'],
];
/** Before "のかどで". */
const CRIME: Record<string, string> = { murder: '人殺し', theft: '盗み', arson: '火付け', 'deadly-arson': '死人の出た火付け', beating: '乱暴' };
const HARVEST: Record<string, string> = { frost: '霜', drought: '日照り', rain: '長雨', blight: '立ち枯れ' };
const DISASTER: Record<string, string> = { plague: '病', storm: '嵐', famine: '飢え', 'boat-lost': '帰らなかった舟' };
export const CRAFT: Record<string, string> = {
  nets: '結び網', traps: '石の魚わな', keel: '底の深い舟', stars: '星を見る舵取り', salting: '魚の塩漬け', jars: '封をした甕', manure: '海藻の肥やし', plough: '犂', resting: '畑を休ませること', terraces: '段々畑',
  ditches: '水路', acorns: 'どんぐりのパン', goats: '山羊飼い', bark: '熱さましの樹皮', midwife: '産婆の技', boiling: '湯冷まし', bones: '骨接ぎ', knots: '結び縄の帳簿', songs: '覚え歌',
};

/** An old headline stands in 『』, and may have 「」 of its own. */
export const quoted = (headline: string): string => headline.replace(/『/g, '「').replace(/』/g, '」');

function plain(x: Exclude<Fact, true>, v: Village): string | undefined {
  if (typeof x === 'string') return x;
  switch (x.is) {
    case 'person': return mark(x.id);
    case 'family': return house(v.w.families[x.id]!.name);
    case 'someone': return x.family === null ? '誰か' : `${house(v.w.families[x.family]!.name)}の誰か`;
    case 'surname': return names.family(x.name);
    case 'surnames': return x.names.map(house).join('と');
    case 'pair': return both(mark(x.ids[0]), mark(x.ids[1]));
    case 'place': return placeOf(v.w, x.id);
    case 'number': return numeral(x.n);
    case 'age': case 'year': return String(x.n);
    case 'in-year': return `${x.n}年`;
    case 'people': case 'deaths': case 'children': return people(x.n);
    case 'others': return `ほか${people(Math.max(1, x.n))}`;
    case 'years': return x.n < 1 ? '一年足らず' : `${numeral(x.n)}年`;
    case 'ago': return LONG.find(([n]) => x.n < n)![1];
    case 'span': return LONG.find(([n]) => x.n < n)![2];
    case 'when': return when(x);
    case 'when-from': return whenFrom(x);
    case 'when-plain': return `${x.at.year === x.now ? 'この' : `${x.at.year}年の`}${SEASON[x.at.season]!}`;
    case 'reading': return names.reading(x.kind, x.reading);
    case 'gloss': return READINGS[x.kind]?.[x.reading]?.gloss ?? gap('ja', `gloss.${x.kind}.${x.reading}`);
    case 'goods': return goods(x.what);
    case 'item': return names.item(x.name);
    case 'craft': return CRAFT[x.id];
    case 'sickness': return names.sickness(x.name);
    case 'food': return names.food(x.name);
    case 'crime': return CRIME[x.of];
    case 'harvest': return HARVEST[x.of];
    case 'blow': return DISASTER[x.of];
    case 'pest': return x.of === 'rats' ? '鼠' : '黴';
    case 'disaster': return `${x.year === null ? '' : `${x.year}年の`}${BLOW[x.act] ?? '悪い年'}`;
    case 'deed': return x.person < 0 ? tell(v.w, x.claim).replace(/。$/, '') : deed(v.w, x.claim, x.person);
    case 'rule': return rule(v.w, x.moral);
    case 'custom': return customName(v.w, v.w.customs[x.id]!, x.year ?? 9999999);
    case 'headline': return quoted(x.text);
    default: return gap('ja', `fact.${x.is}`);
  }
}
function hole(name: string, f: Facts, v: Village): string | null | undefined {
  const x = f[name], r = f['rule'] as FactOf<'rule'> | undefined;
  // A line asks for these with `{?shelf}`. There are no words behind them.
  if (x === true) return undefined;
  return x ? plain(x, v) : name === 'act' ? act(r?.moral.act) : undefined;
}

export const grammar: Omit<News, 'bank' | 'hints' | 'spots'> = {
  hole, finish,
  story: (v, c) => story(v.w, c),
  custom: (v, c, year) => customName(v.w, c, year ?? 9999999),
  faith: (v, c) => faith(v.w, c),
  join: (sentences) => sentences.join(''),
  title: (text) => text,
  keepsTitle: (title, faithName) => !/の(あかし|しるべ)$/.test(title) || (faithName !== undefined && title.includes(faithName)),
  mentions: (text, x) => text.includes(x),
  echoes: alike,
  uses: (text, x) => text.includes(x),
  cites: (text, headline) => text.includes(`『${quoted(headline)}』`),
};
