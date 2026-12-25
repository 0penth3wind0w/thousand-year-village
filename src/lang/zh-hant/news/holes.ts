/** Chinese words for facts. The only form a hole can take besides the bare word is `{他 x}`: 他 or 她, whichever x is. */
import type { Village } from '../../../news/known.ts';
import { mark, type Fact, type FactOf, type Facts } from '../../facts.ts';
import type { News } from '../../language.ts';
import { gap } from '../../missing.ts';
import { names, numeral } from '../names.ts';
import { READINGS } from '../objects.ts';
import { act, BLOW, customName, deed, faith, goods, house, placeOf, rule, story, tell } from '../report/tell.ts';
import { alike, count, finish, people } from '../words.ts';

const SEASON = ['春天', '夏天', '秋天', '冬天'];
type Moments = FactOf<'when'> | FactOf<'when-from'> | FactOf<'when-plain'>;
const when = ({ at, now }: Pick<Moments, 'at' | 'now'>): string => `${at.year === now ? '今年' : at.year === now - 1 ? '去年' : `${at.year}年`}${SEASON[at.season]!}`;
function whenFrom(f: FactOf<'when-from'>): string {
  const { from, at } = f, gone = at.year - from.year, years = Math.abs(gone), s = SEASON[at.season]!;
  if (gone === 0) return at.season === from.season ? (f.again ? '那一季還沒過完' : `同一個${s}`) : at.season < from.season ? '同年稍早' : `那年${s}`;
  if (years === 1) return gone > 0 ? `隔年${s}` : '前一年';
  return years <= 20 ? (gone > 0 ? `${count(years)}年後` : `再往前${count(years)}年`) : when(f);
}
const LONG: readonly (readonly [number, string, string])[] = [
  [100, '在我們多半還沒出生以前', '將近一百年'], [140, '一百多年前', '一百多年'], [190, '一百五十年前，或者更早', '一百五十年'], [280, '大約兩百年前', '兩百年'], [380, '大約三百年前', '三百年'], [500, '四百年前，或者更早', '四百年'], [Infinity, '久到沒有人數得清以前', '好幾百年'],
];
/** Before 的罪名. */
const CRIME: Record<string, string> = { murder: '殺人', theft: '偷竊', arson: '放火', 'deadly-arson': '放火燒死人', beating: '打人' };
const HARVEST: Record<string, string> = { frost: '霜害', drought: '乾旱', rain: '久雨', blight: '枯病' };
const DISASTER: Record<string, string> = { plague: '疫病', storm: '風暴', famine: '飢荒', 'boat-lost': '沒回來的船' };
export const CRAFT: Record<string, string> = {
  nets: '結網', traps: '石砌魚陷阱', keel: '深底船', stars: '看星星行船', salting: '醃魚', jars: '封口甕', manure: '海藻肥', plough: '犁田', resting: '休耕', terraces: '梯田',
  ditches: '引水溝', acorns: '橡實麵包', goats: '養山羊', bark: '退燒樹皮', midwife: '接生', boiling: '煮開水', bones: '接骨', knots: '結繩記事', songs: '記事歌',
};

/** An old headline stands in 『』, and may have 「」 of its own. */
export const quoted = (headline: string): string => headline.replace(/『/g, '「').replace(/』/g, '」');

function plain(x: Exclude<Fact, true>, v: Village): string | undefined {
  if (typeof x === 'string') return x;
  switch (x.is) {
    case 'person': return mark(x.id);
    case 'family': return house(v.w.families[x.id]!.name);
    case 'someone': return x.family === null ? '某人' : `${house(v.w.families[x.family]!.name)}的某人`;
    case 'surname': return names.family(x.name);
    case 'surnames': return x.names.map(house).join('和');
    case 'pair': return `${mark(x.ids[0])}和${mark(x.ids[1])}`;
    case 'place': return placeOf(v.w, x.id);
    // A line that has a measure word after the number asks for `{people}` or `{years}`, or lives with 二.
    case 'number': return numeral(x.n);
    case 'age': case 'year': return String(x.n);
    case 'in-year': return `${x.n}年`;
    case 'people': return people(x.n);
    case 'deaths': return `${count(x.n)}條人命`;
    case 'children': return `${count(x.n)}個孩子`;
    case 'others': return `另外${people(Math.max(1, x.n))}`;
    case 'years': return x.n < 1 ? '不到一年' : `${count(x.n)}年`;
    case 'ago': return LONG.find(([n]) => x.n < n)![1];
    case 'span': return LONG.find(([n]) => x.n < n)![2];
    case 'when': return when(x);
    case 'when-from': return whenFrom(x);
    case 'when-plain': return `${x.at.year === x.now ? '今年' : `${x.at.year}年`}${SEASON[x.at.season]!}`;
    case 'reading': return names.reading(x.kind, x.reading);
    case 'gloss': return READINGS[x.kind]?.[x.reading]?.gloss ?? gap('zh-hant', `gloss.${x.kind}.${x.reading}`);
    case 'goods': return goods(x.what);
    case 'item': return names.item(x.name);
    case 'craft': return CRAFT[x.id];
    case 'sickness': return names.sickness(x.name);
    case 'food': return names.food(x.name);
    case 'crime': return CRIME[x.of];
    case 'harvest': return HARVEST[x.of];
    case 'blow': return DISASTER[x.of];
    case 'pest': return x.of === 'rats' ? '老鼠' : '發霉';
    case 'disaster': return `${x.year === null ? '' : `${x.year}年的`}${BLOW[x.act] ?? '壞年頭'}`;
    case 'deed': return x.person < 0 ? tell(v.w, x.claim).replace(/。$/, '') : deed(v.w, x.claim, x.person);
    case 'rule': return rule(v.w, x.moral);
    case 'custom': return customName(v.w, v.w.customs[x.id]!, x.year ?? 9999999);
    case 'headline': return quoted(x.text);
    default: return gap('zh-hant', `fact.${x.is}`);
  }
}
function hole(name: string, f: Facts, v: Village): string | null | undefined {
  if (name.startsWith('他 ')) { const p = f[name.slice(2)]; return p && typeof p === 'object' && p.is === 'person' ? (v.w.people[p.id]!.sex === 'f' ? '她' : '他') : undefined; }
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
  keepsTitle: (title, faithName) => !/(見證|明燈)$/.test(title) || (faithName !== undefined && title.includes(faithName)),
  mentions: (text, x) => text.includes(x),
  echoes: alike,
  uses: (text, x) => text.includes(x),
  cites: (text, headline) => text.includes(`『${quoted(headline)}』`),
};
