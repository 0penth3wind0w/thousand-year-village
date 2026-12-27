/** Chinese words for facts. The only form a hole can take besides the bare word is `{他 x}`: 他 or 她, whichever x is. */
import type { Custom } from '../../../engine/types.ts';
import type { Village } from '../../../news/known.ts';
import { ruleFact } from '../../../news/vars.ts';
import { MARK, mark, type Called, type Fact, type FactOf, type Facts } from '../../facts.ts';
import type { News } from '../../language.ts';
import { names } from '../names.ts';
import { READINGS, USES } from '../objects.ts';
import { signName } from '../report/marvels.ts';
import { BLOW, CRAFT, CRIME, DISASTER, FIRST, goods, house, placeOf, TOOL } from '../report/nouns.ts';
import { act, customName, deed, faith, rule, story, tell } from '../report/tell.ts';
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
const HARVEST: Record<string, string> = { frost: '霜害', drought: '乾旱', rain: '久雨', blight: '枯病' };
/** How the first of them came to be here: a clause of its own, after a comma. */
export const ORIGIN: Record<string, string> = { wreck: '船在礁石上撞散了', war: '為了躲一場戰爭', banished: '原來的地方叫他們走', hunger: '老家已經沒有東西吃', drifted: '在海上漂了十一天', debt: '只比討債的人早走幾步' };
/** What people say about the elder: it follows the name. */
const SLUR: Record<string, string> = { hoard: '偷藏糧食', bribe: '收了禮就給方便', kin: '判案只向著自家人', mad: '開始跟家具講話了', well: '弄髒了泉水' };
/** What a quarrel or a crime was over: it opens a clause, 為了一筆債，. */
const OVER: Record<string, string> = {
  seizure: '為了一筆債', quarrel: '為了一句難聽話', theft: '為了一件竊案', beating: '挨了一頓打以後', 'inheritance-quarrel': '為了分家產', 'moved-stones': '為了一壟田', arson: '一場火以後',
  'elder-contest': '為了頭人的椅子', elopement: '為了一門親事', slander: '為了一個老故事', 'secret-out': '一件瞞著的事傳開以後',
};

/** An old headline stands in 『』, and may have 「」 of its own. */
export const quoted = (headline: string): string => headline.replace(/『/g, '「').replace(/』/g, '」');

function plain(name: string, x: Exclude<Fact, true>, v: Village): string | undefined {
  if (typeof x === 'string') return x;
  switch (x.is) {
    case 'person': return mark(x.id);
    case 'family': return house(v.w.families[x.id]!.name);
    case 'someone': return x.family === null ? '某人' : `${house(v.w.families[x.family]!.name)}的某人`;
    case 'surname': return names.family(x.name);
    case 'surnames': return x.names.map(house).join('和');
    case 'pair': return `${mark(x.ids[0])}和${mark(x.ids[1])}`;
    case 'place': return placeOf(v.w, x.id);
    // A bare number always has its measure word in the line, so two is 兩. Whatever is an age is in figures.
    case 'number': return name.endsWith('age') || name === 'anow' || name === 'athen' ? String(x.n) : count(x.n);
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
    case 'gloss': return READINGS[x.kind]![x.reading]!.gloss;
    case 'use': return USES[x.kind]![x.use];
    case 'goods': return name === 'goods' && x.what === 'land' ? '一塊地' : goods(x.what);
    case 'item': return names.item(x.name);
    case 'craft': return CRAFT[x.id];
    case 'invention': return FIRST[x.id];
    case 'sickness': return names.sickness(x.name);
    case 'food': return names.food(x.name);
    case 'crime': return CRIME[x.of] ?? '犯罪';
    case 'harvest': return HARVEST[x.of];
    case 'origin': return ORIGIN[x.of];
    case 'slur': return SLUR[x.of];
    case 'omen': return signName(x.of);
    case 'over': return x.kind !== null ? `為了${names.reading(x.kind, x.reading!)}` : OVER[x.what];
    case 'blow': return DISASTER[x.of];
    case 'pest': return x.of === 'rats' ? '老鼠' : '發霉';
    case 'disaster': return `${x.year === null ? '' : `${x.year}年的`}${BLOW[x.act] ?? '壞年頭'}`;
    case 'deed': return x.person < 0 ? tell(v.w, x.claim).replace(/。$/, '') : deed(v.w, x.claim, x.person);
    case 'rule': return rule(v.w, x.moral, of(x));
    case 'custom': { const c = v.w.customs[x.id]!; return custom(v, c, x.year, x.as); }
    case 'headline': return quoted(x.text);
    // The rest is for the finale.
    default: return undefined;
  }
}
/** The thing a rule is about, by the name the reader knows. */
const of = (r: FactOf<'rule'>): Called | null => (r.kind === null || r.reading === null ? null : { kind: r.kind, reading: r.reading });
/** A rule keeps the name the thing had when it was made, unless the story around it uses another. */
function custom(v: Village, c: Custom, year: number | null, as: Called | null): string {
  const at = year ?? 9999999, m = c.was.find((x) => at <= x.until)?.moral ?? c.moral;
  return customName(v.w, c, at, of(ruleFact(v, m, as)));
}
/** Words that belong to the one the rule speaks of, and would read as somebody else's in a line about the whole village. */
const OWN = /自己|對方/;
function hole(name: string, f: Facts, v: Village): string | null | undefined {
  if (name.startsWith('他 ')) { const p = f[name.slice(2)]; return p && typeof p === 'object' && p.is === 'person' ? (v.w.people[p.id]!.sex === 'f' ? '她' : '他') : undefined; }
  const x = f[name], r = f['rule'] as FactOf<'rule'> | undefined;
  // A line asks for these with `{?shelf}`. There are no words behind them.
  if (x === true) return undefined;
  if (x) return plain(name, x, v);
  switch (name) {
    // What a feast is about stands in the line already, so there it is only 它.
    case 'act': return r && act(r.moral.act, r.moral.kind === 'thing-feast' ? null : of(r));
    case 'plainact': { const what = r && act(r.moral.act, r.moral.kind === 'thing-feast' ? null : of(r)); return OWN.test(what ?? '') ? undefined : what; }
    case 'fullact': return r && act(r.moral.act, of(r));
    case 'doit': return r && act(r.moral.act);
    case 'tool': { const c = f['toolcraft'] as FactOf<'craft'> | undefined; return c && TOOL[c.id]; }
    case 'blowword': { const b = f['blow'] as FactOf<'blow'> | undefined; return b && DISASTER[b.of]; }
    case 'sign': { const s = f['signs'] as FactOf<'deed'> | undefined; return s && tell(v.w, s.claim).replace(/。$/, ''); }
  }
  return undefined;
}

export const grammar: Omit<News, 'bank' | 'hints' | 'spots'> = {
  hole, finish,
  story: (v, c) => story(v.w, c),
  custom,
  // It stands in the paper's own name, where nobody is named in full.
  faith: (v, c) => faith(v.w, c).replace(MARK, (_, id: string) => names.given(v.w.people[Number(id)]!.name)),
  join: (sentences) => sentences.join(''),
  sentences: (text) => (text.match(/[^。！？]+[。！？]+/g) ?? []).map((x) => x.replace(/^[」』）]+/, '')),
  title: (text) => text,
  keepsTitle: (title, faithName) => !/(見證|明燈)$/.test(title) || (faithName !== undefined && title.includes(faithName)),
  mentions: (text, x) => text.includes(x),
  echoes: alike,
  uses: (text, x) => text.includes(x),
  cites: (text, headline) => text.includes(`『${quoted(headline)}』`),
};
