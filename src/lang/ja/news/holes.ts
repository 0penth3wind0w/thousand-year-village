/** Japanese words for facts. Particles stand in the lines, so a hole is always the bare word. Only what a rule asks for bends: `{act}`, `{act:ない}`, `{act:て}`, `{act:た}`. */
import type { Custom } from '../../../engine/types.ts';
import type { Village } from '../../../news/known.ts';
import { ruleFact } from '../../../news/vars.ts';
import { MARK, mark, type Called, type Fact, type FactOf, type Facts } from '../../facts.ts';
import type { News } from '../../language.ts';
import { names, numeral } from '../names.ts';
import { READINGS, USES } from '../objects.ts';
import { signName } from '../report/marvels.ts';
import { BLOW, CRAFT, CRIME, DISASTER, FIRST, goods, house, placeOf, TOOL } from '../report/nouns.ts';
import { act, customName, deed, faith, rule, story, tell } from '../report/tell.ts';
import { alike, both, finish, people, type Form } from '../words.ts';

const SEASON = ['春', '夏', '秋', '冬'];
type Moments = FactOf<'when'> | FactOf<'when-from'> | FactOf<'when-plain'>;
const when = ({ at, now }: Pick<Moments, 'at' | 'now'>): string => `${at.year === now ? '今年の' : at.year === now - 1 ? '去年の' : `${at.year}年の`}${SEASON[at.season]!}`;
function whenFrom(f: FactOf<'when-from'>): string {
  const { from, at } = f, gone = at.year - from.year, years = Math.abs(gone), s = SEASON[at.season]!;
  if (gone === 0) return at.season === from.season ? (f.again ? 'その季節も終わらぬうちに' : `同じ${s}`) : at.season < from.season ? '同じ年、それより前に' : `その年の${s}`;
  if (years === 1) return gone > 0 ? `${f.again ? 'その' : ''}翌年の${s}` : 'その前の年';
  return years <= 20 ? (gone > 0 ? `${f.again ? (f.odd ? 'その' : 'さらに') : 'それから'}${numeral(years)}年後` : `その${numeral(years)}年前`) : when(f);
}
const LONG: readonly (readonly [number, string, string])[] = [
  [100, '今いる者のほとんどが生まれる前', '百年近く'], [140, '百年あまり前', '百年あまり'], [190, '百五十年かそれより前', '百五十年'], [280, '二百年ほど前', '二百年'], [380, '三百年ほど前', '三百年'], [500, '四百年かそれより前', '四百年'], [Infinity, '誰にも数えられないほど昔', '何百年も'],
];
const HARVEST: Record<string, string> = { frost: '霜', drought: '日照り', rain: '長雨', blight: '立ち枯れ' };
/** How the first of them came to be here: a clause that runs on, "{origin}、浜に上がった". */
export const ORIGIN: Record<string, string> = { wreck: '船を岩で砕かれて', war: '戦を逃れて', banished: 'よそから出ていけと言われて', hunger: '食べ物の尽きた国を出て', drifted: '十一日漂ったすえに', debt: '取り立てより一足早く' };
/** What people say about the elder: after the name and は. */
const SLUR: Record<string, string> = { hoard: '食べ物を隠している', bribe: '贈り物をもらって手心を加えている', kin: '身内の肩しか持たない', mad: '家具に話しかけるようになった', well: '泉を汚した' };
/** What a quarrel or a crime was over: "{over}、". */
const OVER: Record<string, string> = {
  seizure: '借りのことで', quarrel: '悪口がもとで', theft: '盗みがもとで', beating: '殴り合いのあとで', 'inheritance-quarrel': '遺産をめぐって', 'moved-stones': '畝一本の土地をめぐって', arson: '火事のあとで',
  'elder-contest': '村おさの椅子をめぐって', elopement: '縁組のことで', slander: '昔話がもとで', 'secret-out': '隠し事が知れたあとで',
};

/** An old headline stands in 『』, and may have 「」 of its own. */
export const quoted = (headline: string): string => headline.replace(/『/g, '「').replace(/』/g, '」');

function plain(name: string, x: Exclude<Fact, true>, v: Village): string | undefined {
  if (typeof x === 'string') return x;
  switch (x.is) {
    case 'person': return mark(x.id);
    case 'family': return house(v.w.families[x.id]!.name);
    case 'someone': return x.family === null ? '誰か' : `${house(v.w.families[x.family]!.name)}の誰か`;
    case 'surname': return names.family(x.name);
    case 'surnames': return x.names.map(house).join('と');
    case 'pair': return both(mark(x.ids[0]), mark(x.ids[1]));
    case 'place': return placeOf(v.w, x.id);
    case 'number': return name.endsWith('age') || name === 'anow' || name === 'athen' ? String(x.n) : numeral(x.n);
    case 'age': case 'year': return String(x.n);
    case 'in-year': return `${x.n}年`;
    case 'people': case 'deaths': case 'children': return people(x.n);
    case 'others': return `ほか${people(Math.max(1, x.n))}`;
    case 'years': return x.n < 1 ? '一年足らず' : `${numeral(x.n)}年`;
    case 'ago': return LONG.find(([n]) => x.n < n)![1];
    case 'span': return LONG.find(([n]) => x.n < n)![2];
    case 'when': return when(x);
    case 'when-from': return whenFrom(x);
    case 'when-plain': return `${x.at.year === x.now ? '今年の' : `${x.at.year}年の`}${SEASON[x.at.season]!}`;
    case 'reading': return names.reading(x.kind, x.reading);
    case 'gloss': return READINGS[x.kind]![x.reading]!.gloss;
    case 'use': return USES[x.kind]![x.use];
    case 'goods': return name === 'goods' && x.what === 'land' ? '細長い土地' : goods(x.what);
    case 'item': return names.item(x.name);
    case 'craft': return CRAFT[x.id];
    case 'invention': return FIRST[x.id];
    case 'sickness': return names.sickness(x.name);
    case 'food': return names.food(x.name);
    case 'crime': return CRIME[x.of] ?? '罪';
    case 'harvest': return HARVEST[x.of];
    case 'origin': return ORIGIN[x.of];
    case 'slur': return SLUR[x.of];
    case 'omen': return signName(x.of);
    case 'over': return x.kind !== null ? `${names.reading(x.kind, x.reading!)}をめぐって` : OVER[x.what];
    case 'blow': return DISASTER[x.of];
    case 'pest': return x.of === 'rats' ? '鼠' : '黴';
    case 'disaster': return `${x.year === null ? '' : `${x.year}年の`}${BLOW[x.act] ?? '悪い年'}`;
    case 'deed': return x.person < 0 ? tell(v.w, x.claim).replace(/。$/, '') : deed(v.w, x.claim, x.person);
    case 'rule': return rule(v.w, x.moral, of(x));
    case 'custom': return custom(v, v.w.customs[x.id]!, x.year, x.as);
    case 'headline': return quoted(x.text);
    // The rest is for the finale.
    default: return undefined;
  }
}
/** The thing a rule is about, by the name the reader knows. */
export const of = (r: FactOf<'rule'>): Called | null => (r.kind === null || r.reading === null ? null : { kind: r.kind, reading: r.reading });
/** A rule keeps the name the thing had when it was made, unless the story around it uses another. */
function custom(v: Village, c: Custom, year: number | null, as: Called | null): string {
  const at = year ?? 9999999, m = c.was.find((x) => at <= x.until)?.moral ?? c.moral;
  return customName(v.w, c, at, of(ruleFact(v, m, as)));
}
/** Words that belong to the one the rule speaks of, and would read as somebody else's in a line about the whole village. */
const OWN = /自分|こちらから/;
function hole(name: string, f: Facts, v: Village): string | null | undefined {
  const x = f[name], r = f['rule'] as FactOf<'rule'> | undefined;
  // A line asks for these with `{?shelf}`. There are no words behind them.
  if (x === true) return undefined;
  if (x) return plain(name, x, v);
  const [what, as] = name.split(':') as [string, Form | undefined];
  switch (what) {
    // What a feast is about stands in the line already, so there it is only それ.
    case 'act': return r && act(r.moral.act, r.moral.kind === 'thing-feast' ? null : of(r), as);
    case 'plainact': { const all = r && act(r.moral.act, r.moral.kind === 'thing-feast' ? null : of(r), as); return OWN.test(all ?? '') ? undefined : all; }
    case 'fullact': return r && act(r.moral.act, of(r), as);
    case 'doit': return r && act(r.moral.act, null, as);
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
  // A quote that stands alone is closed before the next sentence, or the two would run into each other.
  join: (sentences) => sentences.map((x, i) => (i < sentences.length - 1 && x.endsWith('」') ? `${x}。` : x)).join(''),
  sentences: (text) => (text.match(/[^。！？]+[。！？]+/g) ?? []).map((x) => x.replace(/^[」』）]+/, '')),
  title: (text) => text,
  keepsTitle: (title, faithName) => !/の(あかし|しるべ)$/.test(title) || (faithName !== undefined && title.includes(faithName)),
  mentions: (text, x) => text.includes(x),
  echoes: alike,
  uses: (text, x) => text.includes(x),
  cites: (text, headline) => text.includes(`『${quoted(headline)}』`),
};
